import { waitUntil } from '@vercel/functions';
import {
  guardRequest,
  parseBody,
  str,
  strList,
  isValidEmail,
  isValidPhone,
  isBot,
  escapeHtml,
  postToSheet,
} from './_lib/security.js';
import { mediaStatus } from '../src/data/registration.js';

// Registration (Dec 2026): one endpoint, three forms — visitor, buyer (shown as "professional visitor"), media.
// The Apps Script writes each type to its own sheet. A request without `type` (an older page
// still open in a browser) is a visitor, so it keeps working.
const TYPES = new Set(['visitor', 'buyer', 'media']);

const SUCCESS = {
  visitor: 'Вы успешно зарегистрированы!',
  buyer: 'Заявка профессионального посетителя принята.',
  media: 'Заявка на аккредитацию медиа принята.',
};

export default async function handler(req, res) {
  if (guardRequest(req, res)) return;

  const body = parseBody(req);
  if (!body) {
    return res.status(400).json({ error: 'Некорректный запрос.' });
  }

  const type = TYPES.has(body.type) ? body.type : 'visitor';

  // Honeypot filled => pretend success, drop silently.
  if (isBot(body)) {
    return res.status(200).json({ success: true, message: SUCCESS[type] });
  }

  if (type === 'media' && mediaStatus() !== 'open') {
    return res.status(400).json({
      error: mediaStatus() === 'soon'
        ? 'Приём заявок на аккредитацию медиа откроется 5 апреля 2027 года.'
        : 'Приём заявок на аккредитацию медиа закрыт.',
    });
  }

  const common = {
    type,
    lang: str(body.lang, 5),
    name: str(body.name, 200),
    company: str(body.company, 200),
    countryCity: str(body.countryCity, 200),
    email: str(body.email, 254),
    phone: str(body.phone, 50),
    agreementNewsletter: body.agreementNewsletter === true,
  };

  let entry;
  if (type === 'buyer') {
    entry = {
      ...common,
      website: str(body.website, 300),
      jobTitle: str(body.jobTitle, 200),
      level: str(body.level, 200),
      purchaseRole: str(body.purchaseRole, 200),
      industry: str(body.industry, 200),
      companySize: str(body.companySize, 100),
      offer: str(body.offer, 1000),
      sections: strList(body.sections, 20, 200),
      timeline: str(body.timeline, 100),
      b2b: str(body.b2b, 20),
      comment: str(body.comment, 1000),
      source: str(body.source, 300),
      visited2026: str(body.visited2026, 20),
    };
  } else if (type === 'media') {
    entry = {
      ...common,
      mediaType: str(body.mediaType, 100),
      mediaRole: str(body.mediaRole, 100),
      link: str(body.link, 300),
      audience: str(body.audience, 100),
      crew: str(body.crew, 10),
      camera: str(body.camera, 20),
      comment: str(body.comment, 1000),
    };
  } else {
    entry = {
      ...common,
      jobTitle: str(body.jobTitle, 200),
      category: str(body.category, 200),
      industry: str(body.industry, 200),
      interests: strList(body.interests, 20, 200),
      thematics: strList(body.thematics, 20, 200),
      sideEvents: strList(body.sideEvents, 20, 200),
      source: str(body.source, 300),
      visited2026: str(body.visited2026, 20),
    };
  }

  if (!entry.name || !entry.email || !entry.company) {
    return res.status(400).json({
      error: type === 'media'
        ? 'Пожалуйста, заполните обязательные поля (ФИО, Название медиа, Email).'
        : 'Пожалуйста, заполните обязательные поля (ФИО, Компания, Email).',
    });
  }
  if (type === 'buyer' && (!entry.offer || !entry.comment)) {
    return res.status(400).json({ error: 'Пожалуйста, напишите, что вы предлагаете и что ищете.' });
  }
  if (type === 'media' && !entry.link) {
    return res.status(400).json({ error: 'Пожалуйста, укажите сайт или ссылку на соцсети.' });
  }
  if (!isValidEmail(entry.email)) {
    return res.status(400).json({ error: 'Пожалуйста, укажите корректный Email.' });
  }
  if (entry.phone && !isValidPhone(entry.phone)) {
    return res.status(400).json({ error: 'Пожалуйста, укажите корректный номер телефона.' });
  }

  const now = new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' });
  const ok = await postToSheet(process.env.VISITOR_GOOGLE_SCRIPT_URL, { date: now, ...entry });

  if (!ok) {
    return res.status(502).json({ error: 'Ошибка сервера при регистрации. Пожалуйста, попробуйте позже.' });
  }

  // Professional visitors and media are few and worth a quick look: a Telegram note after the row is saved.
  // The answer to the visitor does not wait for it.
  if (type !== 'visitor') {
    waitUntil(notifyTelegram(entry, now));
  }
  return res.status(200).json({ success: true, message: SUCCESS[type] });
}

async function notifyTelegram(entry, now) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const line = (label, value) => (value ? `• <b>${label}:</b> ${escapeHtml(value)}\n` : '');
  let text;
  if (entry.type === 'buyer') {
    text =
      `🛒 <b>Профессиональный посетитель</b> (сайт)\n🕐 ${escapeHtml(now)}\n\n` +
      line('ФИО', entry.name) +
      line('Компания', entry.company) +
      line('Сайт', entry.website) +
      line('Должность', entry.jobTitle) +
      line('Уровень', entry.level) +
      line('Роль в закупке', entry.purchaseRole) +
      line('Отрасль', entry.industry) +
      line('Что предлагает', entry.offer) +
      line('Что ищет', entry.comment) +
      line('Разделы выставки', entry.sections.join(', ')) +
      line('Сроки закупки', entry.timeline) +
      line('B2B-встречи', entry.b2b) +
      line('Страна и город', entry.countryCity) +
      line('Email', entry.email) +
      line('Телефон', entry.phone) +
      '\nСтатус — в таблице посетителей, лист «Проф. посетители».';
  } else {
    text =
      `📰 <b>Аккредитация медиа</b> (сайт)\n🕐 ${escapeHtml(now)}\n\n` +
      line('ФИО', entry.name) +
      line('Медиа', entry.company) +
      line('Тип', entry.mediaType) +
      line('Роль', entry.mediaRole) +
      line('Ссылка', entry.link) +
      line('Аудитория', entry.audience) +
      line('Человек в группе', entry.crew) +
      line('Место для камеры', entry.camera) +
      line('Комментарий', entry.comment) +
      line('Страна и город', entry.countryCity) +
      line('Email', entry.email) +
      line('Телефон', entry.phone) +
      '\nСтатус — в таблице посетителей, лист «Медиа».';
  }

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) {
      const data = await r.json().catch(() => ({}));
      console.error('Telegram error (registration):', r.status, data.description);
    }
  } catch (err) {
    console.error('Telegram notification error (registration):', err);
  }
}
