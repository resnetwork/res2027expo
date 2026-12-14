// Robokassa: settings from Vercel environment variables, signatures, payment link.
// Docs (Robokassa Kazakhstan): https://docs.robokassa.kz/pay-interface , /notifications-and-redirects ,
// /testing-mode , /fiscalization (checked 14.12.2026).
//
// Variables (Vercel → Settings → Environment Variables, Production + Preview):
//   ROBOKASSA_MERCHANT_LOGIN            shop id ("Идентификатор магазина")
//   ROBOKASSA_PASSWORD1 / _PASSWORD2    live passwords #1 and #2
//   ROBOKASSA_TEST_PASSWORD1 / _2       test passwords (used only while ROBOKASSA_TEST=1)
//   ROBOKASSA_TEST                      "1" = test payments (IsTest=1), anything else = real payments
//   ROBOKASSA_HASH                      md5 (Robokassa default) | sha1 | sha256 | sha384 | sha512
//   ROBOKASSA_PAY_URL                   optional, default https://auth.robokassa.kz/Merchant/Index.aspx
//   ROBOKASSA_RECEIPT                   "1" = send the fiscal receipt (Receipt) — only after fiscalization
//                                       is connected in the Robokassa account (1 450 ₸/month)
//   ROBOKASSA_TAX                       VAT code for the receipt, default vat16 (none | vat0 | vat5 | vat12 | vat16)
import { createHash } from 'node:crypto';
import { safeEqual } from './security.js';

const DEFAULT_PAY_URL = 'https://auth.robokassa.kz/Merchant/Index.aspx';
const TAXES = new Set(['none', 'vat0', 'vat5', 'vat12', 'vat16']);
const HASHES = new Set(['md5', 'sha1', 'sha256', 'sha384', 'sha512']);

export function robokassaConfig() {
  const env = process.env;
  const test = env.ROBOKASSA_TEST === '1';
  const hash = String(env.ROBOKASSA_HASH || 'md5').toLowerCase();
  const cfg = {
    login: env.ROBOKASSA_MERCHANT_LOGIN || '',
    password1: (test ? env.ROBOKASSA_TEST_PASSWORD1 : env.ROBOKASSA_PASSWORD1) || '',
    password2: (test ? env.ROBOKASSA_TEST_PASSWORD2 : env.ROBOKASSA_PASSWORD2) || '',
    test,
    hash: HASHES.has(hash) ? hash : 'md5',
    payUrl: env.ROBOKASSA_PAY_URL || DEFAULT_PAY_URL,
    receipt: env.ROBOKASSA_RECEIPT === '1',
    tax: TAXES.has(env.ROBOKASSA_TAX) ? env.ROBOKASSA_TAX : 'vat16',
  };
  cfg.ok = Boolean(cfg.login && cfg.password1 && cfg.password2);
  return cfg;
}

function digest(cfg, text) {
  return createHash(cfg.hash).update(text, 'utf8').digest('hex');
}

/** Shp_* parameters as "Shp_a=1:Shp_b=2", sorted by name (Robokassa rule). */
function shpPart(params) {
  return Object.keys(params)
    .filter((k) => /^shp_/i.test(k))
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join(':');
}

function withShp(base, params) {
  const shp = shpPart(params);
  return shp ? `${base}:${shp}` : base;
}

/** Text for Description / receipt item names: Robokassa asks for no special characters. */
export function plainText(text, maxLen) {
  return String(text)
    .replace(/[^\p{L}\p{N} .,-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .replace(/ ,/g, ',')
    .trim()
    .slice(0, maxLen);
}

/**
 * Link to the Robokassa payment page (GET; the site's CSP forbids posting forms to other sites).
 * Signature: MerchantLogin:OutSum:InvId[:Receipt]:Password#1[:Shp_* sorted]. Receipt (one item for the whole
 * order) is URL-encoded once for the signature and sent as that encoded string, as in the Robokassa examples.
 */
export function paymentUrl(cfg, { outSum, invId, description, culture, shp, receiptItem }) {
  const receipt =
    cfg.receipt && receiptItem
      ? encodeURIComponent(
          JSON.stringify({
            items: [{ name: plainText(receiptItem.name, 128), quantity: receiptItem.quantity, sum: receiptItem.sum, tax: cfg.tax }],
          })
        )
      : '';
  const base = `${cfg.login}:${outSum}:${invId}${receipt ? `:${receipt}` : ''}:${cfg.password1}`;
  const params = new URLSearchParams({
    MerchantLogin: cfg.login,
    OutSum: outSum,
    InvId: String(invId),
    Description: plainText(description, 100),
    SignatureValue: digest(cfg, withShp(base, shp)),
    Culture: culture,
    Encoding: 'utf-8',
  });
  if (receipt) params.set('Receipt', receipt);
  if (cfg.test) params.set('IsTest', '1');
  for (const [k, v] of Object.entries(shp)) params.set(k, v);
  return `${cfg.payUrl}?${params.toString()}`;
}

/** Request parameters (query + form body) as a flat object of strings. */
export function readParams(req) {
  const out = {};
  const add = (src) => {
    if (!src || typeof src !== 'object') return;
    for (const [k, v] of Object.entries(src)) out[k] = Array.isArray(v) ? String(v[0]) : String(v ?? '');
  };
  add(req.query);
  let body = req.body;
  if (typeof body === 'string') body = Object.fromEntries(new URLSearchParams(body));
  else if (Buffer.isBuffer(body)) body = Object.fromEntries(new URLSearchParams(body.toString('utf8')));
  add(body);
  return out;
}

/** Checks SignatureValue of ResultURL (password #2) or SuccessURL (password #1) notifications. */
export function checkSignature(cfg, params, which) {
  const password = which === 2 ? cfg.password2 : cfg.password1;
  const { OutSum, InvId, SignatureValue } = params;
  if (!OutSum || !InvId || !SignatureValue || !password) return false;
  const shp = {};
  for (const k of Object.keys(params)) if (/^shp_/i.test(k)) shp[k] = params[k];
  const expected = digest(cfg, withShp(`${OutSum}:${InvId}:${password}`, shp));
  return safeEqual(expected.toLowerCase(), String(SignatureValue).toLowerCase());
}
