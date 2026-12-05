// Replays a participation lead into Bitrix24. Called only by the leads Apps Script
// (time trigger retryBitrixLeads) for rows whose first attempt failed.
// Auth: the same WEBHOOK_SECRET the site uses towards Apps Script.
import { parseBody, safeEqual, str } from './_lib/security.js';
import { normalizeLead, validateLead, normalizeContext, isValidOriginId } from './_lib/lead.js';
import { deliverLead } from './_lib/bitrix.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ status: 'error', message: 'Method not allowed' });
  }
  if (!String(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) {
    return res.status(415).json({ status: 'error', message: 'Unsupported content type' });
  }

  const body = parseBody(req);
  if (!body || !safeEqual(body.secret, process.env.WEBHOOK_SECRET || '')) {
    return res.status(401).json({ status: 'error', permanent: true, message: 'Unauthorized' });
  }

  let saved = null;
  try {
    saved = typeof body.payload === 'string' ? JSON.parse(body.payload) : null;
  } catch {
    saved = null;
  }
  const savedLead = saved && saved.lead && typeof saved.lead === 'object' ? saved.lead : null;
  const savedMeta = saved && saved.meta && typeof saved.meta === 'object' ? saved.meta : null;
  if (!savedLead || !savedMeta || !isValidOriginId(savedMeta.originId)) {
    return res.status(400).json({ status: 'error', permanent: true, message: 'Bad payload' });
  }

  const lead = normalizeLead(savedLead);
  const invalid = validateLead(lead);
  if (invalid) {
    return res.status(400).json({ status: 'error', permanent: true, message: 'Invalid lead in payload' });
  }

  const rowUrl = str(body.rowUrl, 500);
  const attempt = Math.min(Math.max(parseInt(body.attempt, 10) || 2, 2), 20);
  const meta = {
    originId: savedMeta.originId,
    createdAt: str(savedMeta.createdAt, 40),
    ...normalizeContext(savedMeta),
    rowUrl: rowUrl.startsWith('https://docs.google.com/') ? rowUrl : '',
    attempt,
  };

  const result = await deliverLead(lead, meta);
  if (result.ok) {
    return res.status(200).json({
      status: 'success',
      bitrixAction: result.action,
      dealId: result.dealId,
      dealUrl: result.dealUrl,
    });
  }
  return res.status(200).json({ status: 'error', permanent: result.permanent, message: result.message });
}
