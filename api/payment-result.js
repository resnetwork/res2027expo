// Robokassa ResultURL: Robokassa calls this after a successful payment (server to server).
// Set in the Robokassa account: Result URL = https://res-expo.com/api/payment-result (method POST).
// Order: check the signature (password #2) → mark the order paid in the «Оплаты» sheet (the sheet's
// script also e-mails the buyer) → Telegram → answer "OK<InvId>" → Bitrix24 in the background.
// A repeated notification for an order already marked paid only gets "OK" again (no duplicates).
import { waitUntil } from '@vercel/functions';
import { escapeHtml, postToSheetResult } from './_lib/security.js';
import { robokassaConfig, readParams, checkSignature } from './_lib/robokassa.js';
import { isBitrixConfigured, deliverLead } from './_lib/bitrix.js';

const fmt = (n) => `${String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₸`;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' && req.method !== 'GET') {
    res.setHeader('Allow', 'POST, GET');
    return res.status(405).send('Method not allowed');
  }

  const cfg = robokassaConfig();
  if (!cfg.ok) {
    console.error('Robokassa ResultURL called, but Robokassa is not configured');
    return res.status(503).send('not configured');
  }

  const p = readParams(req);
  // Robokassa KZ does not document IsTest in ResultURL: while ROBOKASSA_TEST=1 every payment is a test one.
  const isTest = p.IsTest === '1' || cfg.test;
  if (p.IsTest === '1' && !cfg.test) {
    console.error('Test payment notification while ROBOKASSA_TEST is off', { invId: p.InvId });
    return res.status(400).send('test payments are disabled');
  }
  if (!checkSignature(cfg, p, 2)) {
    console.error('Robokassa ResultURL: bad signature', { invId: p.InvId });
    return res.status(400).send('bad sign');
  }
  const invId = String(p.InvId).replace(/\D/g, '');

  const sheet = await postToSheetResult(process.env.GOOGLE_SCRIPT_URL, {
    action: 'order_paid',
    invId,
    token: p.Shp_token || '',
    outSum: p.OutSum,
    fee: p.Fee || '',
    method: p.PaymentMethod || p.IncCurrLabel || '',
    payerEmail: p.Email || p.EMail || '',
    isTest,
  });
  const order = sheet.ok && sheet.data ? sheet.data.order : null;

  if (sheet.ok && sheet.data.alreadyPaid) return ok(res, invId);

  const telegramOk = await sendTelegram(buildMessage({ invId, order, p, isTest, sheetOk: sheet.ok }));
  if (!sheet.ok && !telegramOk) {
    // Nowhere recorded: do not confirm, so the notification can be repeated.
    console.error('Paid order recorded nowhere', { invId });
    return res.status(500).send('temporary error');
  }
  if (!sheet.ok) console.error('Paid order is NOT in the sheet (Telegram only)', { invId });

  if (order && isBitrixConfigured()) waitUntil(sendToBitrix(invId, order, isTest));
  return ok(res, invId);
}

/** The answer Robokassa waits for: plain text "OK<InvId>". */
function ok(res, invId) {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  return res.status(200).send(`OK${invId}`);
}

function buildMessage({ invId, order, p, isTest, sheetOk }) {
  const lines = [`💳 <b>Оплата на сайте RES+ EXPO 2027${isTest ? ' — ТЕСТ (деньги не списаны)' : ''}</b>`, ''];
  lines.push(`🧾 <b>Заказ №${escapeHtml(invId)}</b>`);
  if (order) {
    lines.push(`📦 ${escapeHtml(order.productName)} × ${escapeHtml(String(order.qty))}`);
    lines.push(`💰 <b>Оплачено: ${fmt(p.OutSum)}</b> (без НДС ${fmt(order.net)}, НДС ${fmt(order.vat)})`);
    if (order.mismatch) lines.push(`⚠️ <b>Сумма не совпадает с заказом (${fmt(order.total)})!</b>`);
    lines.push('');
    lines.push(`👤 <b>ФИО:</b> ${escapeHtml(order.name)}`);
    lines.push(`🏢 <b>Компания:</b> ${escapeHtml(order.company || '—')}`);
    lines.push(`✉️ <b>Email:</b> ${escapeHtml(order.email)}`);
    lines.push(`📞 <b>Телефон / WhatsApp:</b> ${escapeHtml(order.phone)}`);
    lines.push('');
    lines.push(`📧 Письмо покупателю: ${order.emailSent ? 'отправлено' : '<b>НЕ отправлено — напишите вручную</b>'}`);
    if (order.rowUrl) lines.push(`📊 <a href="${escapeHtml(order.rowUrl)}">Строка в таблице «Оплаты»</a>`);
  } else {
    lines.push(`💰 <b>Оплачено: ${fmt(p.OutSum)}</b>`);
    lines.push('');
    lines.push(
      sheetOk
        ? '⚠️ Данные покупателя не получены из таблицы.'
        : '⚠️ <b>Таблица «Оплаты» недоступна</b>: оплата НЕ отмечена, письмо покупателю НЕ ушло. ' +
            'Найдите заказ по номеру в таблице и в кабинете Робокассы.'
    );
  }
  if (p.PaymentMethod || p.IncCurrLabel) lines.push(`💳 Способ оплаты: ${escapeHtml(p.PaymentMethod || p.IncCurrLabel)}`);
  lines.push('', `🕒 <i>${new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' })} (Астана)</i>`);
  return lines.join('\n');
}

async function sendTelegram(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.warn('Telegram env vars missing: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
    return false;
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
      console.error('Telegram error:', r.status, data.description);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Telegram notification error:', err);
    return false;
  }
}

/** Paid order → Bitrix24 deal (or a comment on the buyer's open deal); result goes to the sheet row. */
async function sendToBitrix(invId, order, isTest) {
  const lead = {
    name: order.name,
    company: order.company || '',
    jobTitle: '',
    countryCity: '',
    email: order.email,
    phone: order.phone,
    website: '',
    roles: [`Делегат — оплачено онлайн: ${order.productName} × ${order.qty}`],
    standArea: '',
    standType: '',
    standDescription: '',
    speakerVenue: '',
    speakerTopic: '',
    thematics: [],
    sideEvents: [],
    comment:
      `Оплата через Робокассу, заказ №${invId}: ${order.productName} × ${order.qty}. ` +
      `Оплачено ${fmt(order.total)} с НДС (${fmt(order.net)} без НДС).` +
      (isTest ? ' ТЕСТОВЫЙ ПЛАТЁЖ, деньги не списаны.' : ''),
    agreementNewsletter: false,
  };
  const meta = {
    originId: `pay-${invId}`,
    createdAt: new Date().toISOString(),
    lang: order.lang || '',
    pageUrl: order.pageUrl || '',
    utm: {},
    rowUrl: order.rowUrl || '',
    attempt: 1,
    payment: { amount: Number(order.total) || 0, test: isTest },
  };
  const result = await deliverLead(lead, meta);
  const reported = await postToSheetResult(process.env.GOOGLE_SCRIPT_URL, {
    action: 'order_bitrix',
    invId,
    ok: result.ok,
    message: result.ok ? '' : result.message,
    dealUrl: result.ok ? result.dealUrl : '',
  });
  if (!reported.ok) console.error('Could not write the Bitrix result to the order row', { invId });
}
