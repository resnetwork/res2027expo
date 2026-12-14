// Sends the buyer back to the site's payment result page: /#payment-<status>-<lang>-<order number>.
// (Robokassa may come back with POST; the site itself is a static page, so a function answers and redirects.)
const LANGS = new Set(['ru', 'kk', 'en', 'zh']);

export function returnRedirect(res, status, params) {
  const lang = LANGS.has(params.Shp_lang) ? params.Shp_lang : 'ru';
  const invId = String(params.InvId || '').replace(/\D/g, '').slice(0, 12);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Location', `/#payment-${status}-${lang}${invId ? `-${invId}` : ''}`);
  return res.status(303).end();
}
