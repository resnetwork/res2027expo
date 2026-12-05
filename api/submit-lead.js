import { waitUntil } from '@vercel/functions';
import { guardRequest, parseBody, isBot, escapeHtml, postToSheetResult, maskEmail } from './_lib/security.js';
import { normalizeLead, validateLead, normalizeContext, makeOriginId, utmText } from './_lib/lead.js';
import { isBitrixConfigured, deliverLead } from './_lib/bitrix.js';

const TELEGRAM_MAX_CHARS = 4096;
const OK_MESSAGE = 'Заявка успешно отправлена!';

// Order (ТЗ Bitrix24, раздел 5): Google Sheet (+ Telegram) -> answer the visitor ->
// Bitrix24 in the background. A Bitrix failure never changes the visitor's answer:
// the row keeps status «ошибка» and the Apps Script trigger retries via /api/bitrix-retry.
export default async function handler(req, res) {
  if (guardRequest(req, res)) return;

  const body = parseBody(req);
  if (!body) {
    return res.status(400).json({ error: 'Некорректный запрос.' });
  }

  // Honeypot filled => pretend success, drop silently (no sheet, no Telegram, no CRM).
  if (isBot(body)) {
    return res.status(200).json({ success: true, message: OK_MESSAGE });
  }

  const lead = normalizeLead(body);
  const invalid = validateLead(lead);
  if (invalid) {
    return res.status(400).json({ error: invalid });
  }

  const createdAt = new Date();
  const now = createdAt.toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' });
  const rolesText = lead.roles.length > 0 ? lead.roles.join(', ') : 'Экспонент (стенд)';
  if (lead.roles.length === 0) lead.roles = [rolesText];

  const context = normalizeContext(body);
  const meta = {
    originId: makeOriginId(lead.email),
    createdAt: createdAt.toISOString(),
    ...context,
    rowUrl: '',
    attempt: 1,
  };
  const bitrixOn = isBitrixConfigured();
  if (!bitrixOn) console.warn('BITRIX_WEBHOOK_URL is not set: lead is not sent to Bitrix24');

  const [telegramOk, sheet] = await Promise.all([
    sendTelegram(lead, rolesText, now),
    postToSheetResult(process.env.GOOGLE_SCRIPT_URL, {
      date: now,
      ...lead,
      roles: rolesText,
      lang: context.lang,
      pageUrl: context.pageUrl,
      utm: utmText(context.utm),
      originId: meta.originId,
      bitrixStatus: bitrixOn ? 'ожидает' : 'не настроено',
      // Everything /api/bitrix-retry needs to replay this lead later.
      bitrixPayload: bitrixOn ? JSON.stringify({ v: 1, lead, meta: { ...meta, attempt: undefined } }) : '',
    }),
  ]);
  const sheetOk = sheet.ok;
  if (sheetOk && sheet.data && typeof sheet.data.rowUrl === 'string') meta.rowUrl = sheet.data.rowUrl;

  const bitrixTask = bitrixOn ? sendToBitrixAndReport(lead, meta, sheetOk) : Promise.resolve(false);

  // The lead is safe as long as at least one destination received it.
  if (telegramOk || sheetOk) {
    if (!telegramOk || !sheetOk) {
      console.error('Lead delivered partially:', { telegramOk, sheetOk, originId: meta.originId });
    }
    waitUntil(bitrixTask);
    return res.status(200).json({ success: true, message: OK_MESSAGE });
  }

  // Neither Telegram nor the sheet took it: the CRM is the last chance, so wait for it.
  if (await bitrixTask) {
    console.error('Lead saved only in Bitrix24:', { originId: meta.originId });
    return res.status(200).json({ success: true, message: OK_MESSAGE });
  }
  return res.status(502).json({
    error: 'Не удалось отправить заявку. Пожалуйста, попробуйте позже или свяжитесь с нами по WhatsApp.',
  });
}

/** First Bitrix attempt; writes the outcome into the sheet row. Resolves true on success. */
async function sendToBitrixAndReport(lead, meta, sheetOk) {
  const result = await deliverLead(lead, meta);
  if (!sheetOk) {
    if (!result.ok) {
      // No row => the retry trigger cannot see this lead. Telegram still has it.
      console.error('Bitrix failed and the sheet row is missing: no automatic retry', {
        originId: meta.originId,
        email: maskEmail(lead.email),
      });
    }
    return result.ok;
  }
  const reported = await postToSheetResult(process.env.GOOGLE_SCRIPT_URL, {
    action: 'bitrix_status',
    originId: meta.originId,
    attempt: 1,
    ok: result.ok,
    permanent: Boolean(result.permanent),
    message: result.ok ? '' : result.message,
    bitrixAction: result.ok ? result.action : '',
    dealId: result.ok ? result.dealId : '',
    dealUrl: result.ok ? result.dealUrl : '',
  });
  if (!reported.ok) {
    // Row stays «ожидает»; the trigger replays it, and the replay is idempotent.
    console.error('Could not write Bitrix status to the sheet', { originId: meta.originId });
  }
  return result.ok;
}

async function sendTelegram(lead, rolesText, now) {
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
  if (!BOT_TOKEN || !CHAT_ID) {
    console.warn('Telegram env vars missing: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
    return false;
  }

  let text = buildTelegramMessage(lead, rolesText, now);
  let parseMode = 'HTML';
  if (text.length > TELEGRAM_MAX_CHARS) {
    // Fallback: plain text (cutting HTML could break tags and make Telegram reject it).
    text = htmlToPlain(text).slice(0, TELEGRAM_MAX_CHARS - 1) + '…';
    parseMode = undefined;
  }

  try {
    const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        ...(parseMode ? { parse_mode: parseMode } : {}),
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) {
      const data = await r.json().catch(() => ({}));
      console.error('Telegram error:', r.status, data.description);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Telegram notification error:', err);
    return false;
  }
}

function buildTelegramMessage(lead, rolesText, now) {
  let exhibitorSection = '';
  if (lead.standArea || lead.standType || lead.standDescription) {
    exhibitorSection =
      `\n📐 <b>Параметры стенда (Экспонент):</b>\n` +
      (lead.standArea ? `• <b>Площадь:</b> ${escapeHtml(lead.standArea)} м²\n` : '') +
      (lead.standType ? `• <b>Тип стенда:</b> ${escapeHtml(lead.standType)}\n` : '') +
      (lead.standDescription ? `• <b>Что представят:</b> ${escapeHtml(lead.standDescription)}\n` : '');
  }

  let speakerSection = '';
  if (lead.speakerVenue || lead.speakerTopic) {
    speakerSection =
      `\n🎤 <b>Параметры выступления (Спикер):</b>\n` +
      (lead.speakerVenue ? `• <b>Площадка:</b> ${escapeHtml(lead.speakerVenue)}\n` : '') +
      (lead.speakerTopic ? `• <b>Тема:</b> ${escapeHtml(lead.speakerTopic)}\n` : '');
  }

  const thematicsSection = lead.thematics.length
    ? `\n🌱 <b>Направления:</b>\n• ${escapeHtml(lead.thematics.join('\n• '))}\n`
    : '';
  const sideEventsSection = lead.sideEvents.length
    ? `\n✨ <b>Side events:</b>\n• ${escapeHtml(lead.sideEvents.join('\n• '))}\n`
    : '';
  const commentSection = lead.comment ? `\n💬 <b>Комментарий:</b> ${escapeHtml(lead.comment)}\n` : '';

  return (
    `🔔 <b>Новая заявка на участие в RES+ EXPO 2027!</b>\n\n` +
    `👤 <b>ФИО:</b> ${escapeHtml(lead.name)}\n` +
    `🏢 <b>Компания:</b> ${escapeHtml(lead.company || '—')}\n` +
    `💼 <b>Должность:</b> ${escapeHtml(lead.jobTitle || '—')}\n` +
    `🌍 <b>Страна и город:</b> ${escapeHtml(lead.countryCity || '—')}\n` +
    `✉️ <b>Email:</b> ${escapeHtml(lead.email)}\n` +
    `📞 <b>Телефон / WhatsApp:</b> ${escapeHtml(lead.phone || '—')}\n` +
    (lead.website ? `🌐 <b>Сайт:</b> ${escapeHtml(lead.website)}\n` : '') +
    `\n🎯 <b>Кем хочет участвовать:</b>\n<b>${escapeHtml(rolesText)}</b>\n` +
    exhibitorSection +
    speakerSection +
    thematicsSection +
    sideEventsSection +
    commentSection +
    `\n📬 <b>Подписка на новости:</b> ${lead.agreementNewsletter ? 'Да' : 'Нет'}\n\n` +
    `🕒 <i>${now} (Астана)</i>`
  );
}

function htmlToPlain(html) {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}
