// READ-ONLY check of the Bitrix24 portal against the field codes used in api/_lib/bitrix.js.
// Creates/changes nothing. Never prints the webhook URL.
//
//   node scripts/bitrix-check.mjs
//
// BITRIX_WEBHOOK_URL is taken from the environment or from .env.local (not in git).
import { readFileSync } from 'node:fs';

function webhook() {
  let raw = process.env.BITRIX_WEBHOOK_URL || '';
  if (!raw) {
    try {
      const line = readFileSync('.env.local', 'utf8')
        .split(/\r?\n/)
        .find((l) => l.startsWith('BITRIX_WEBHOOK_URL='));
      if (line) raw = line.slice('BITRIX_WEBHOOK_URL='.length).trim().replace(/^["']|["']$/g, '');
    } catch {
      // no .env.local
    }
  }
  if (!raw) {
    console.error('BITRIX_WEBHOOK_URL не найден (ни в окружении, ни в .env.local).');
    process.exit(1);
  }
  return raw.endsWith('/') ? raw : `${raw}/`;
}

const BASE = webhook();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function call(method, params = {}) {
  await sleep(600);
  const r = await fetch(`${BASE}${method}.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  }).catch(() => null);
  if (!r) throw new Error(`${method}: сеть недоступна`);
  const data = await r.json().catch(() => null);
  if (!r.ok || !data || data.error) {
    throw new Error(`${method}: HTTP ${r.status} ${data?.error || ''} ${data?.error_description || ''}`.trim());
  }
  return data.result;
}

const TEXT = 'text';
const EXPECT = {
  deal: {
    method: 'crm.deal.fields',
    fields: {
      UF_CRM_693BFD42D44A6: TEXT, // Вы_хотите (ru)
      UF_CRM_69613EEE3BFD6: TEXT, // You_would_like_to (en)
      UF_CRM_696FBDE4EF31C: TEXT, // kk
      UF_CRM_69D64A0D2F057: TEXT, // kk (дубль)
      UF_CRM_697981369CF7D: TEXT, // zh
      UF_CRM_693BFD42E42A0: TEXT, // Ваша_компания
      UF_CRM_693BFD42F358E: TEXT, // Страна_с_сайта
      UF_CRM_1765536365274: TEXT, // Город
      UF_CRM_693BFD430B682: TEXT, // tranid
      UF_CRM_697A50D350CAF: TEXT, // utm_id
      UF_CRM_69C28D7E05F99: TEXT, // formname
      UF_CRM_1765536454360: ['67'], // Источник обращения = Сайт
      UF_CRM_1765536324577: ['47', '45', '49'], // Язык общения
      UF_CRM_1766558785270: ['1641', '1643', '1647', '1651'], // Отрасль
    },
  },
  contact: {
    method: 'crm.contact.fields',
    fields: {
      UF_CRM_693BFD4299A41: TEXT,
      UF_CRM_69613EEE286C5: TEXT,
      UF_CRM_696FBDE4D787A: TEXT,
      UF_CRM_69798136870AD: TEXT,
      UF_CRM_69D64A0D1183A: TEXT,
      UF_CRM_693BFD42AB021: TEXT,
      UF_CRM_693BFD42B7186: TEXT,
      UF_CRM_693BFD42C5120: TEXT,
      UF_CRM_697A50D33BAE6: TEXT,
      UF_CRM_69C28D7D9F44A: TEXT,
      UF_CRM_1765537476: ['1219', '1217', '1221'],
      UF_CRM_1765537507: TEXT,
      UF_CRM_CONSENT: ['1681', '1683'],
    },
  },
  company: {
    method: 'crm.company.fields',
    fields: {
      UF_CRM_1765774369574: TEXT, // Источник (База) — пишем текст «Сайт res-expo.com»
      UF_CRM_1765537579: TEXT, // Город
    },
  },
};

let problems = 0;
const bad = (msg) => {
  problems++;
  console.log(`  ✗ ${msg}`);
};
const good = (msg) => console.log(`  ✓ ${msg}`);

const scopes = ((await call('scope')) || []).filter(Boolean);
console.log(`Права вебхука: ${scopes.length ? scopes.join(', ') : 'никаких'}`);
if (scopes.some((s) => s !== 'crm')) console.log('  ! по ТЗ нужны только права crm');
if (!scopes.includes('crm')) {
  bad('у вебхука нет права crm: в настройках вебхука отметить «CRM (crm)» и сохранить');
} else {
  await checkPortal();
}

async function checkPortal() {

for (const [entity, { method, fields }] of Object.entries(EXPECT)) {
  console.log(`\n${entity}:`);
  const meta = await call(method);
  for (const [code, expected] of Object.entries(fields)) {
    const f = meta[code];
    const label = f ? f.listLabel || f.formLabel || f.title || '' : '';
    if (!f) {
      bad(`${code} — поля нет на портале`);
      continue;
    }
    const kind = `${f.type}${f.isMultiple ? ', множественное' : ''}`;
    if (expected === TEXT) {
      if (f.type === 'string' && !f.isMultiple) good(`${code} «${label}» (${kind})`);
      else bad(`${code} «${label}» — ожидали одиночную строку, а тип ${kind}`);
      continue;
    }
    if (f.type !== 'enumeration') {
      bad(`${code} «${label}» — ожидали список, а тип ${kind}`);
      continue;
    }
    const items = new Map((f.items || []).map((i) => [String(i.ID), i.VALUE]));
    const missing = expected.filter((id) => !items.has(id));
    if (missing.length) bad(`${code} «${label}» — нет пунктов ${missing.join(', ')}`);
    else good(`${code} «${label}» (${kind}): ${expected.map((id) => `${id}=${items.get(id)}`).join(', ')}`);
  }
}

console.log('\nИсточник и стадии:');
const sources = await call('crm.status.list', { filter: { ENTITY_ID: 'SOURCE' } });
const web = (sources || []).find((s) => s.STATUS_ID === 'WEB');
if (web) good(`источник WEB = «${web.NAME}»`);
else bad('источника WEB нет');

const stages = await call('crm.status.list', { filter: { ENTITY_ID: 'DEAL_STAGE_5' } });
const stageIds = new Set((stages || []).map((s) => s.STATUS_ID));
for (const id of ['C5:NEW', 'C5:WON', 'C5:LOSE']) {
  const s = (stages || []).find((x) => x.STATUS_ID === id);
  if (s) good(`${id} = «${s.NAME}»`);
  else bad(`стадии ${id} нет в воронке 5`);
}
console.log(`  всего стадий в воронке 5: ${stageIds.size}`);
}

console.log(problems ? `\nНайдено расхождений: ${problems}` : '\nВсё совпадает с ТЗ.');
process.exitCode = problems ? 2 : 0;
