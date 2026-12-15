// Checkout: buyer's short form → order row in the «Оплаты» sheet (gets the order number) →
// link to the Robokassa payment page. The amount is computed HERE from src/data/pricing.js,
// never taken from the browser. Personal data stays in our sheet, not in the payment link.
import { randomBytes } from 'node:crypto';
import { guardRequest, parseBody, isBot, str, isValidEmail, isValidPhone, postToSheetResult } from './_lib/security.js';
import { normalizeContext, utmText } from './_lib/lead.js';
import { robokassaConfig, paymentUrl } from './_lib/robokassa.js';
import { PRODUCTS, PRODUCT_NAMES, maxQty, orderAmounts } from '../src/data/pricing.js';

// Error codes; the checkout form shows its own translated text for each.
const fail = (res, status, error) => res.status(status).json({ error });

export default async function handler(req, res) {
  if (guardRequest(req, res)) return;

  const body = parseBody(req);
  if (!body) return fail(res, 400, 'invalid');
  // Honeypot: bots get a neutral refusal, nothing is written.
  if (isBot(body)) return fail(res, 400, 'invalid');

  const product = str(body.product, 20);
  const qty = Number(body.qty);
  const order = {
    name: str(body.name, 200),
    company: str(body.company, 200),
    email: str(body.email, 254),
    phone: str(body.phone, 50),
  };
  if (
    !Object.prototype.hasOwnProperty.call(PRODUCTS, product) ||
    !Number.isInteger(qty) ||
    qty < 1 ||
    qty > maxQty(product) ||
    !order.name ||
    !isValidEmail(order.email) ||
    !isValidPhone(order.phone) ||
    body.consent !== true
  ) {
    return fail(res, 400, 'invalid');
  }

  const cfg = robokassaConfig();
  if (!cfg.ok) {
    console.error('Robokassa is not configured (ROBOKASSA_MERCHANT_LOGIN / passwords)');
    return fail(res, 503, 'unavailable');
  }

  const context = normalizeContext(body);
  const amounts = orderAmounts(product, qty);
  const token = randomBytes(12).toString('hex');
  const nameRu = PRODUCT_NAMES.ru[product];

  const sheet = await postToSheetResult(process.env.GOOGLE_SCRIPT_URL, {
    action: 'order_create',
    date: new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' }),
    product,
    productName: nameRu,
    qty,
    ...amounts,
    ...order,
    lang: context.lang,
    pageUrl: context.pageUrl,
    utm: utmText(context.utm),
    token,
    isTest: cfg.test,
  });
  const invId = sheet.ok && sheet.data ? Number(sheet.data.invId) : 0;
  if (!Number.isInteger(invId) || invId < 1) {
    console.error('Order was not saved to the sheet: payment not started');
    return fail(res, 502, 'server');
  }

  const english = context.lang === 'en' || context.lang === 'zh';
  const productName = (english ? PRODUCT_NAMES.en : PRODUCT_NAMES.ru)[product];
  const url = paymentUrl(cfg, {
    outSum: `${amounts.total}.00`,
    invId,
    description: `${productName}, RES EXPO 2027, ${qty} ${english ? 'pcs' : 'шт'}`,
    culture: english ? 'en' : 'ru',
    shp: { Shp_lang: context.lang || 'ru', Shp_token: token },
    receiptItem: { name: `${productName} RES EXPO 2027`, quantity: qty, sum: amounts.total },
  });

  return res.status(200).json({ url, invId });
}
