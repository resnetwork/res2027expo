// Participation leads -> Bitrix24 (deal in pipeline 5 "Продажи 2027", stage "Входящие").
// Spec: ТЗ «заявки с res-expo.com → Bitrix24», v1.0 of 05.12.2026.
//
// The incoming-webhook URL contains a token: it lives ONLY in the server env var
// BITRIX_WEBHOOK_URL and must never be logged, returned to the client or committed.
import { maskEmail } from './security.js';
import { isTestLead, utmText } from './lead.js';

const ORIGINATOR_ID = 'res-expo.com';
const CATEGORY_ID = 5;
const STAGE_NEW = 'C5:NEW';
const CLOSED_STAGES = new Set(['C5:WON', 'C5:LOSE']);
const FORM_NAME = 'submit-lead';
const PAYMENT_FORM_NAME = 'payment';
const SOURCE_TEXT = 'Заявка с res-expo.com';

const MIN_GAP_MS = 550; // incoming webhooks allow ~2 requests per second
const CALL_TIMEOUT_MS = 10000;
const SYNC_DEADLINE_MS = 40000; // stay well inside the function's maxDuration (60 s)

// Errors that will not fix themselves: no retries, notify office@ at once.
const PERMANENT_CODES = new Set([
  'NOT_CONFIGURED',
  'ERROR_WEBHOOK_URL',
  'insufficient_scope',
  'ERROR_METHOD_NOT_FOUND',
  'INVALID_CREDENTIALS',
  'NO_AUTH_FOUND',
  'ACCESS_DENIED',
  'invalid_token',
  'expired_token',
  'WRONG_AUTH_TYPE',
  'PAYMENT_REQUIRED',
  'TEST_FORCED_PERMANENT',
]);

// Deal / contact user fields per form language (Tilda-era fields, reused on purpose).
const DEAL_ROLE_FIELDS = {
  ru: ['UF_CRM_693BFD42D44A6'],
  en: ['UF_CRM_69613EEE3BFD6'],
  kk: ['UF_CRM_696FBDE4EF31C', 'UF_CRM_69D64A0D2F057'],
  zh: ['UF_CRM_697981369CF7D'],
};
const CONTACT_ROLE_FIELDS = {
  ru: ['UF_CRM_693BFD4299A41'],
  en: ['UF_CRM_69613EEE286C5'],
  kk: ['UF_CRM_696FBDE4D787A', 'UF_CRM_69D64A0D1183A'],
  zh: ['UF_CRM_69798136870AD'],
};
const DEAL_LANG_IDS = { ru: '47', en: '45', kk: '49' }; // no Chinese item in the list
const CONTACT_LANG_IDS = { ru: '1219', en: '1217', kk: '1221' };
const DEAL_SOURCE_SITE_ID = '67'; // UF «Источник обращения» = «Сайт»
const CONSENT_YES = '1681';
const CONSENT_NO = '1683';
// Site thematic -> UF «Отрасль» (single value; the first one that maps wins).
const INDUSTRY_IDS = {
  green_energy: '1641',
  water_future: '1643',
  circular_economy: '1647',
  green_finance: '1651',
};

export class BitrixError extends Error {
  constructor(code, message, { permanent = false, method = '' } = {}) {
    super(message);
    this.code = code;
    this.permanent = permanent || PERMANENT_CODES.has(code);
    this.method = method;
  }
}

export function isBitrixConfigured() {
  return Boolean((process.env.BITRIX_WEBHOOK_URL || '').trim());
}

function webhookBase() {
  const raw = (process.env.BITRIX_WEBHOOK_URL || '').trim();
  if (!raw) throw new BitrixError('NOT_CONFIGURED', 'BITRIX_WEBHOOK_URL is not set');
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new BitrixError('ERROR_WEBHOOK_URL', 'BITRIX_WEBHOOK_URL is not a valid URL');
  }
  if (url.protocol !== 'https:' || !/\/rest\/\d+\/[^/]+\/?$/.test(url.pathname)) {
    throw new BitrixError('ERROR_WEBHOOK_URL', 'BITRIX_WEBHOOK_URL must look like https://<portal>/rest/<user>/<token>/');
  }
  return { base: raw.endsWith('/') ? raw : `${raw}/`, portal: url.origin };
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Sequential REST client: throttled, waits and repeats on 503/429/QUERY_LIMIT_EXCEEDED. */
function createClient(base) {
  const started = Date.now();
  let lastCall = 0;
  return async function call(method, params = {}) {
    for (let attempt = 0; ; attempt++) {
      if (Date.now() - started > SYNC_DEADLINE_MS) {
        throw new BitrixError('DEADLINE', 'sync took too long', { method });
      }
      const gap = lastCall + MIN_GAP_MS - Date.now();
      if (gap > 0) await sleep(gap);
      lastCall = Date.now();

      let response;
      try {
        response = await fetch(`${base}${method}.json`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params),
          signal: AbortSignal.timeout(CALL_TIMEOUT_MS),
        });
      } catch (err) {
        // Never pass err.message on: undici errors can carry the request URL.
        const timeout = err && (err.name === 'TimeoutError' || err.name === 'AbortError');
        throw new BitrixError(timeout ? 'TIMEOUT' : 'NETWORK', timeout ? 'no answer in 10 s' : 'network error', {
          method,
        });
      }

      const text = await response.text();
      let data = null;
      try {
        data = JSON.parse(text);
      } catch {
        // HTML error page etc.
      }
      const code = data && data.error ? String(data.error) : '';
      const busy = response.status === 503 || response.status === 429 || code === 'QUERY_LIMIT_EXCEEDED';
      if (busy && attempt < 3) {
        await sleep(1000 * (attempt + 1));
        continue;
      }
      if (response.ok && data && !data.error && 'result' in data) return data.result;

      const description = data && data.error_description ? String(data.error_description).slice(0, 300) : '';
      const status = response.status;
      const permanent = !busy && (status === 400 || status === 401 || status === 403 || status === 404);
      throw new BitrixError(code || `HTTP_${status}`, description || `HTTP ${status}`, { method, permanent });
    }
  };
}

// ---------- normalisation ----------

/** Digits only; KZ/RU 11-digit numbers starting with 8 or 7 become +7…; others keep their own form. */
export function normalizePhone(phone) {
  const raw = String(phone || '').trim();
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (raw.startsWith('+')) return `+${digits}`;
  if (digits.length === 11 && (digits[0] === '8' || digits[0] === '7')) return `+7${digits.slice(1)}`;
  return digits;
}

const normEmail = (v) => String(v || '').trim().toLowerCase();
const normDigits = (v) => String(v || '').replace(/\D/g, '');
const normWeb = (v) =>
  String(v || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');

export function cityFrom(countryCity) {
  const i = String(countryCity || '').indexOf(',');
  return i >= 0 ? countryCity.slice(i + 1).trim() : '';
}

export function industryId(thematics) {
  for (const t of thematics || []) {
    const id = INDUSTRY_IDS[String(t).trim().toLowerCase().replace(/[\s-]+/g, '_')];
    if (id) return id;
  }
  return '';
}

// User text goes into CRM fields that Bitrix renders: neutralise BB-codes and HTML tags.
// '&' stays as is: Bitrix turns COMMENTS into BB-code and would keep '&amp;' inside links.
const plain = (v) => String(v ?? '').replace(/\[/g, '(').replace(/\]/g, ')');
const html = (v) => plain(v).replace(/</g, '&lt;').replace(/>/g, '&gt;');
const orDash = (v) => (v === undefined || v === null || String(v).trim() === '' ? '—' : String(v));

function almatyTime(iso) {
  const d = iso ? new Date(iso) : new Date();
  return (Number.isNaN(d.getTime()) ? new Date() : d).toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' });
}

/** All form fields, one per line (deal COMMENTS and timeline comments). */
export function leadLines(lead, meta) {
  const lang = meta.lang ? (meta.lang === 'zh' ? 'zh (китайский)' : meta.lang) : '';
  return [
    `Страница: ${orDash(meta.pageUrl)}`,
    `Таблица: ${meta.rowUrl || 'нет'}`,
    `Язык формы: ${orDash(lang)}`,
    `ФИО: ${orDash(lead.name)}`,
    `Компания: ${orDash(lead.company)}`,
    `Должность: ${orDash(lead.jobTitle)}`,
    `Страна и город: ${orDash(lead.countryCity)}`,
    `Email: ${orDash(lead.email)}`,
    `Телефон / WhatsApp: ${orDash(lead.phone)}`,
    `Сайт: ${orDash(lead.website)}`,
    `Форматы участия: ${orDash(lead.roles.join(', '))}`,
    `Площадь стенда, м²: ${orDash(lead.standArea)}`,
    `Тип стенда: ${orDash(lead.standType)}`,
    `Что представят: ${orDash(lead.standDescription)}`,
    `Площадка спикера: ${orDash(lead.speakerVenue)}`,
    `Тема выступления: ${orDash(lead.speakerTopic)}`,
    `Направления: ${orDash(lead.thematics.join(', '))}`,
    `Side events: ${orDash(lead.sideEvents.join(', '))}`,
    `Комментарий заявителя: ${orDash(lead.comment)}`,
    `Согласие на рассылку: ${lead.agreementNewsletter ? 'да' : 'нет'}`,
    `UTM: ${orDash(utmText(meta.utm || {}))}`,
    `ID заявки: ${meta.originId}`,
  ];
}

function sourceDescription(meta) {
  return [SOURCE_TEXT, meta.pageUrl, meta.rowUrl].filter(Boolean).join(' ');
}

function rolesFields(map, lang, rolesText) {
  const out = {};
  if (!rolesText) return out;
  for (const code of map[lang] || map.ru) out[code] = rolesText;
  return out;
}

function commFields(email, phone, website) {
  const f = { EMAIL: [{ VALUE: email, VALUE_TYPE: 'WORK' }] };
  if (phone) f.PHONE = [{ VALUE: phone, VALUE_TYPE: 'WORK' }];
  if (website) f.WEB = [{ VALUE: website, VALUE_TYPE: 'WORK' }];
  return f;
}

function contactFields(lead, meta, { email, phone, companyId }) {
  const [first, ...rest] = lead.name.split(/\s+/).filter(Boolean);
  const city = cityFrom(lead.countryCity);
  const rolesText = lead.roles.join(', ');
  const f = {
    NAME: first || lead.name,
    POST: lead.jobTitle,
    ...commFields(email, phone, lead.website),
    SOURCE_ID: 'WEB',
    SOURCE_DESCRIPTION: SOURCE_TEXT,
    OPENED: 'Y',
    COMMENTS: [
      `Компания: ${html(orDash(lead.company))}`,
      `Страна и город: ${html(orDash(lead.countryCity))}`,
      `Роли: ${html(orDash(rolesText))}`,
    ].join('<br>'),
    UF_CRM_693BFD42AB021: lead.company,
    UF_CRM_693BFD42B7186: lead.countryCity,
    UF_CRM_693BFD42C5120: meta.originId,
    UF_CRM_69C28D7D9F44A: meta.payment ? PAYMENT_FORM_NAME : FORM_NAME,
    UF_CRM_CONSENT: lead.agreementNewsletter ? CONSENT_YES : CONSENT_NO,
    ...rolesFields(CONTACT_ROLE_FIELDS, meta.lang, rolesText),
  };
  if (rest.length) f.LAST_NAME = rest.join(' ');
  if (companyId) f.COMPANY_ID = companyId;
  if (meta.utm?.utm_id) f.UF_CRM_697A50D33BAE6 = meta.utm.utm_id;
  if (CONTACT_LANG_IDS[meta.lang]) f.UF_CRM_1765537476 = CONTACT_LANG_IDS[meta.lang];
  if (city) f.UF_CRM_1765537507 = city;
  return f;
}

function companyFields(lead, { email, phone }) {
  const city = cityFrom(lead.countryCity);
  const f = {
    TITLE: lead.company,
    OPENED: 'Y',
    ...commFields(email, phone, lead.website),
    COMMENTS: 'Создана из заявки с res-expo.com',
    UF_CRM_1765774369574: 'Сайт res-expo.com',
  };
  if (city) f.UF_CRM_1765537579 = city;
  return f;
}

export function dealFields(lead, meta, { contactId, companyId }) {
  const city = cityFrom(lead.countryCity);
  const rolesText = lead.roles.join(', ');
  // meta.payment: paid order from /api/payment-result (amount in tenge incl. VAT, test = Robokassa test mode)
  const payment = meta.payment || null;
  const test = isTestLead(lead) || payment?.test ? 'TEST: ' : '';
  const f = {
    TITLE: `${test}${payment ? 'Оплата с сайта' : 'Заявка с сайта'}: ${lead.company || lead.name}`,
    CATEGORY_ID: CATEGORY_ID,
    STAGE_ID: STAGE_NEW,
    TYPE_ID: 'SALE',
    CURRENCY_ID: 'KZT',
    OPENED: 'Y',
    SOURCE_ID: 'WEB',
    SOURCE_DESCRIPTION: sourceDescription(meta),
    CONTACT_ID: contactId,
    COMMENTS: [payment ? 'Оплата на сайте res-expo.com (Робокасса)' : 'Заявка с сайта res-expo.com', ...leadLines(lead, meta).map(html)].join('<br>'),
    ORIGINATOR_ID,
    ORIGIN_ID: meta.originId,
    UF_CRM_693BFD42E42A0: lead.company,
    UF_CRM_693BFD42F358E: lead.countryCity,
    UF_CRM_693BFD430B682: meta.originId,
    UF_CRM_69C28D7E05F99: payment ? PAYMENT_FORM_NAME : FORM_NAME,
    UF_CRM_1765536454360: DEAL_SOURCE_SITE_ID,
    ...rolesFields(DEAL_ROLE_FIELDS, meta.lang, rolesText),
  };
  if (payment?.amount) f.OPPORTUNITY = payment.amount;
  if (companyId) f.COMPANY_ID = companyId;
  if (city) f.UF_CRM_1765536365274 = city;
  if (DEAL_LANG_IDS[meta.lang]) f.UF_CRM_1765536324577 = DEAL_LANG_IDS[meta.lang];
  const industry = industryId(lead.thematics);
  if (industry) f.UF_CRM_1766558785270 = industry;
  const utm = meta.utm || {};
  if (utm.utm_id) f.UF_CRM_697A50D350CAF = utm.utm_id;
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    if (utm[key]) f[key.toUpperCase()] = utm[key];
  }
  return f;
}

function repeatComment(lead, meta) {
  return [
    meta.payment
      ? `${meta.payment.test ? 'ТЕСТ: ' : ''}Оплата на res-expo.com через Робокассу (${almatyTime(meta.createdAt)}, Asia/Almaty).`
      : `Повторная заявка с res-expo.com (${almatyTime(meta.createdAt)}, Asia/Almaty).`,
    ...leadLines(lead, meta).map(plain),
  ].join('\n');
}

// ---------- CRM steps ----------

async function findByComm(call, entityType, type, value) {
  if (!value) return [];
  const result = await call('crm.duplicate.findbycomm', { entity_type: entityType, type, values: [value] });
  const ids = result && !Array.isArray(result) ? result[entityType] : null;
  return (Array.isArray(ids) ? ids : [])
    .map(Number)
    .filter((n) => n > 0)
    .sort((a, b) => a - b);
}

async function findContactId(call, email, phone) {
  const byEmail = await findByComm(call, 'CONTACT', 'EMAIL', email);
  if (byEmail.length) return byEmail[0];
  if (normDigits(phone).length < 7) return 0;
  const byPhone = await findByComm(call, 'CONTACT', 'PHONE', phone);
  return byPhone[0] || 0;
}

async function findCompanyId(call, title, email) {
  const byTitle = await call('crm.company.list', {
    filter: { '=TITLE': title },
    select: ['ID'],
    order: { ID: 'ASC' },
  });
  if (Array.isArray(byTitle) && byTitle.length) return Number(byTitle[0].ID);
  const byEmail = await findByComm(call, 'COMPANY', 'EMAIL', email);
  return byEmail[0] || 0;
}

/** Fields to append to an existing contact; never overwrites name, company or filled values. */
function missingContactFields(contact, { email, phone, website, companyId }) {
  const f = {};
  const has = (list, value, norm) => (Array.isArray(list) ? list : []).some((x) => norm(x.VALUE) === norm(value));
  if (email && !has(contact.EMAIL, email, normEmail)) f.EMAIL = [{ VALUE: email, VALUE_TYPE: 'WORK' }];
  if (phone && !has(contact.PHONE, phone, normDigits)) f.PHONE = [{ VALUE: phone, VALUE_TYPE: 'WORK' }];
  if (website && !has(contact.WEB, website, normWeb)) f.WEB = [{ VALUE: website, VALUE_TYPE: 'WORK' }];
  if (companyId && !(Number(contact.COMPANY_ID) > 0)) f.COMPANY_ID = companyId;
  return f;
}

async function findOpenDeal(call, filter) {
  const deals = await call('crm.deal.list', {
    filter: { ...filter, CATEGORY_ID: CATEGORY_ID, CLOSED: 'N' },
    select: ['ID', 'STAGE_ID'],
    order: { ID: 'DESC' },
  });
  return (Array.isArray(deals) ? deals : []).find((d) => !CLOSED_STAGES.has(d.STAGE_ID)) || null;
}

async function commentAlreadyAdded(call, dealId, originId) {
  const comments = await call('crm.timeline.comment.list', {
    filter: { ENTITY_ID: dealId, ENTITY_TYPE: 'deal' },
    select: ['ID', 'COMMENT'],
  });
  return (Array.isArray(comments) ? comments : []).some((c) => String(c.COMMENT || '').includes(originId));
}

/**
 * Puts one lead into Bitrix24. Idempotent per meta.originId, so a retry after a
 * half-finished attempt neither creates a second deal nor a second comment.
 * meta: { originId, createdAt, lang, pageUrl, utm, rowUrl, attempt }
 */
export async function syncLeadToBitrix(lead, meta) {
  // Team-only switches to rehearse the failure path (lead must be a TEST lead).
  if (isTestLead(lead) && lead.comment.includes('BITRIX_FAIL_PERMANENT')) {
    throw new BitrixError('TEST_FORCED_PERMANENT', 'test: permanent failure requested');
  }
  if (isTestLead(lead) && lead.comment.includes('BITRIX_FAIL')) {
    throw new BitrixError('TEST_FORCED_FAILURE', 'test: temporary failure requested');
  }

  const { base, portal } = webhookBase();
  const call = createClient(base);
  const dealUrl = (id) => `${portal}/crm/deal/details/${id}/`;

  // 0. Delivered already (earlier attempt succeeded but the answer was lost)?
  const delivered = await call('crm.deal.list', {
    filter: { ORIGINATOR_ID, ORIGIN_ID: meta.originId },
    select: ['ID'],
  });
  if (Array.isArray(delivered) && delivered.length) {
    const dealId = Number(delivered[0].ID);
    return { action: 'exists', dealId, dealUrl: dealUrl(dealId) };
  }

  const email = normEmail(lead.email);
  const phone = normalizePhone(lead.phone);

  // 1. Contact (search only; created after the company so it can be linked at once).
  let contactId = await findContactId(call, email, phone);
  const contact = contactId ? await call('crm.contact.get', { id: contactId }) : null;

  // 2. Company.
  let companyId = contact && Number(contact.COMPANY_ID) > 0 ? Number(contact.COMPANY_ID) : 0;
  if (!companyId && lead.company) {
    companyId = await findCompanyId(call, lead.company, email);
    if (!companyId) {
      companyId = Number(await call('crm.company.add', { fields: companyFields(lead, { email, phone }) }));
    }
  }

  // 3. Create or complete the contact.
  if (!contactId) {
    contactId = Number(
      await call('crm.contact.add', { fields: contactFields(lead, meta, { email, phone, companyId }) })
    );
  } else {
    const update = missingContactFields(contact, { email, phone, website: lead.website, companyId });
    if (Object.keys(update).length) await call('crm.contact.update', { id: contactId, fields: update });
  }

  // 4. Open deal in pipeline 5: of this contact, else of the same company -> timeline comment.
  let deal = await findOpenDeal(call, { CONTACT_ID: contactId });
  let viaCompany = false;
  if (!deal && companyId) {
    deal = await findOpenDeal(call, { COMPANY_ID: companyId });
    viaCompany = Boolean(deal);
  }
  if (deal) {
    const dealId = Number(deal.ID);
    if ((meta.attempt || 1) > 1 && (await commentAlreadyAdded(call, dealId, meta.originId))) {
      return { action: 'commented', dealId, dealUrl: dealUrl(dealId) };
    }
    await call('crm.timeline.comment.add', {
      fields: { ENTITY_TYPE: 'deal', ENTITY_ID: dealId, COMMENT: repeatComment(lead, meta) },
    });
    if (viaCompany) {
      // A colleague of the deal's contact: link them to the deal too (not critical).
      try {
        await call('crm.deal.contact.add', { id: dealId, fields: { CONTACT_ID: contactId } });
      } catch (err) {
        console.warn('Bitrix: could not link contact to deal', { dealId, code: err.code });
      }
    }
    return { action: 'commented', dealId, dealUrl: dealUrl(dealId) };
  }

  // 5. New deal.
  const dealId = Number(
    await call('crm.deal.add', { fields: dealFields(lead, meta, { contactId, companyId }) })
  );
  return { action: 'created', dealId, dealUrl: dealUrl(dealId) };
}

/** Never throws. { ok, action, dealId, dealUrl } or { ok: false, permanent, code, message }. */
export async function deliverLead(lead, meta) {
  try {
    const result = await syncLeadToBitrix(lead, meta);
    console.log('Bitrix: lead delivered', { originId: meta.originId, action: result.action, dealId: result.dealId });
    return { ok: true, ...result };
  } catch (err) {
    const e = err instanceof BitrixError ? err : new BitrixError('INTERNAL', 'internal error');
    if (!(err instanceof BitrixError)) console.error('Bitrix: unexpected error', err && err.stack);
    const message = `${e.method ? `${e.method}: ` : ''}${e.code}${e.message ? ` — ${e.message}` : ''}`.slice(0, 500);
    console.error('Bitrix: delivery failed', {
      originId: meta.originId,
      attempt: meta.attempt || 1,
      email: maskEmail(lead.email),
      permanent: e.permanent,
      message,
    });
    return { ok: false, permanent: e.permanent, code: e.code, message };
  }
}
