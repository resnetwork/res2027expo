// Participation lead: one normalisation used by /api/submit-lead and /api/bitrix-retry,
// so a lead replayed from the sheet is cleaned exactly like a fresh one.
import { createHash, randomBytes } from 'node:crypto';
import { str, strList, isValidEmail, isValidPhone } from './security.js';

export const LANGS = ['ru', 'kk', 'en', 'zh'];
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'];

export function normalizeLead(body) {
  return {
    name: str(body.name, 200),
    company: str(body.company, 200),
    jobTitle: str(body.jobTitle, 200),
    countryCity: str(body.countryCity || body.country, 200),
    email: str(body.email, 254),
    phone: str(body.phone, 50),
    website: str(body.website, 300),
    roles: strList(body.roles || body.intent, 10, 300),
    standArea: str(body.standArea, 20),
    standType: str(body.standType, 200),
    standDescription: str(body.standDescription, 1000),
    speakerVenue: str(body.speakerVenue, 200),
    speakerTopic: str(body.speakerTopic, 500),
    thematics: strList(body.thematics, 20, 200),
    sideEvents: strList(body.sideEvents, 20, 200),
    comment: str(body.comment, 1500),
    agreementNewsletter: body.agreementNewsletter === true,
  };
}

/** Returns a user-facing error message, or null when the lead is valid. */
export function validateLead(lead) {
  if (!lead.name || !lead.email) return 'Пожалуйста, заполните обязательные поля (ФИО, Email).';
  if (!isValidEmail(lead.email)) return 'Пожалуйста, укажите корректный Email.';
  if (lead.phone && !isValidPhone(lead.phone)) return 'Пожалуйста, укажите корректный номер телефона.';
  return null;
}

/** Page, language and UTM tags sent by the form (all optional). */
export function normalizeContext(body) {
  const lang = str(body.lang, 5).toLowerCase();
  const pageUrl = str(body.pageUrl, 500);
  const utmIn = body.utm && typeof body.utm === 'object' && !Array.isArray(body.utm) ? body.utm : {};
  const utm = {};
  for (const key of UTM_KEYS) {
    const value = str(utmIn[key], 200);
    if (value) utm[key] = value;
  }
  return {
    lang: LANGS.includes(lang) ? lang : '',
    pageUrl: /^https?:\/\//i.test(pageUrl) ? pageUrl : '',
    utm,
  };
}

/** Stable id of one submission: lead-<unix seconds>-<6 hex>. */
export function makeOriginId(email) {
  const unix = Math.floor(Date.now() / 1000);
  const hash = createHash('sha256')
    .update(`${email.toLowerCase()}|${unix}|${randomBytes(8).toString('hex')}`)
    .digest('hex')
    .slice(0, 6);
  return `lead-${unix}-${hash}`;
}

export function isValidOriginId(id) {
  return typeof id === 'string' && /^lead-\d{9,11}-[0-9a-f]{6}$/.test(id);
}

/** Team test submissions: name or company starts with TEST / ТЕСТ. */
export function isTestLead(lead) {
  const re = /^\s*(test|тест)(?=$|[\s:\-_.,!])/i;
  return re.test(lead.name) || re.test(lead.company);
}

export function utmText(utm) {
  return UTM_KEYS.filter((k) => utm[k])
    .map((k) => `${k === 'utm_id' ? k : k.replace('utm_', '')}=${utm[k]}`)
    .join(' ');
}
