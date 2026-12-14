// Delegate packages and the gala dinner ticket: ONE price table for the site (DelegatesSection, checkout form)
// and the server (api/payment-create.js computes the amount to pay from it — never from the browser).
// Prices are per participant for 3 days, in tenge, WITHOUT VAT. The buyer pays the price + 16% VAT.
// Plain JS without browser or Node APIs: imported by both Vite and the Vercel functions.

export const VAT_RATE = 0.16;

// Early-bird prices until 19.02.2027 inclusive, Astana time (UTC+5).
export const EARLY_BIRD_END = Date.parse('2027-02-20T00:00:00+05:00');

export const MAX_QTY = 10;

export const PRODUCTS = {
  basic: { early: 135000, regular: 150000, meetings: 3 },
  standard: { early: 270000, regular: 300000, meetings: 5, featured: true },
  premium: { early: 540000, regular: 600000, meetings: 10 },
  gala: { early: 100000, regular: 100000 },
};

export const PACKAGE_IDS = ['basic', 'standard', 'premium'];

// Names for Robokassa, the order sheet, Telegram, Bitrix and the buyer's e-mail.
export const PRODUCT_NAMES = {
  ru: {
    basic: 'Делегатский пакет «Базовый»',
    standard: 'Делегатский пакет «Стандарт»',
    premium: 'Делегатский пакет «Премиум»',
    gala: 'Билет на RES Networking Gala Dinner',
  },
  en: {
    basic: 'Basic delegate package',
    standard: 'Standard delegate package',
    premium: 'Premium delegate package',
    gala: 'RES Networking Gala Dinner ticket',
  },
};

export function isEarlyBird(now = Date.now()) {
  return now < EARLY_BIRD_END;
}

/** Price of one item without VAT, or 0 for an unknown product. */
export function unitPrice(productId, now = Date.now()) {
  const p = Object.prototype.hasOwnProperty.call(PRODUCTS, productId) ? PRODUCTS[productId] : null;
  if (!p) return 0;
  return isEarlyBird(now) ? p.early : p.regular;
}

/** Amount with 16% VAT, whole tenge (the price shown on the site and charged by Robokassa). */
export function withVat(amount) {
  return Math.round(amount * (1 + VAT_RATE));
}

/** Order amounts in whole tenge: net (without VAT), vat and total to pay. */
export function orderAmounts(productId, qty, now = Date.now()) {
  const net = unitPrice(productId, now) * qty;
  const total = withVat(net);
  return { unit: unitPrice(productId, now), net, vat: total - net, total };
}
