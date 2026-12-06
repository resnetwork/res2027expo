// После `vite build`: кладёт в dist готовые HTML-страницы политики и оферты на 4 языках
// (dist/policy.html, dist/en/policy.html, …). Vercel отдаёт их по адресам /policy, /en/policy
// (8 отдельных rewrites в vercel.json стоят раньше общего правила «всё → index.html»;
// cleanUrls не использовать — с ним общее правило перестаёт работать и /gallery отдаёт 404). Робот Meta видит текст
// сразу, без JavaScript; у людей сайт после загрузки работает как обычно.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const SITE = 'https://res-expo.com';

const { render } = await import(pathToFileURL(join(ssrDir, 'prerender.js')).href);
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const LANGS = ['ru', 'en', 'kk', 'zh'];
const LOCALE = { ru: 'ru_RU', en: 'en_US', kk: 'kk_KZ', zh: 'zh_CN' };
const META = {
  policy: {
    ru: ['Политика конфиденциальности — RES+ EXPO 2027', 'Политика конфиденциальности и обработки персональных данных ТОО «BUSINESSFIRST»: сайт res-expo.com, платформа businessfirst.app, WhatsApp +7 775 026 66 88. Порядок удаления данных.'],
    en: ['Privacy Policy — RES+ EXPO 2027', 'Privacy Policy of BUSINESSFIRST LLP: res-expo.com, businessfirst.app and WhatsApp +7 775 026 66 88. How to request deletion of your data.'],
    kk: ['Құпиялылық саясаты — RES+ EXPO 2027', '«BUSINESSFIRST» ЖШС құпиялылық және дербес деректерді өңдеу саясаты: res-expo.com, businessfirst.app, WhatsApp +7 775 026 66 88.'],
    zh: ['隐私政策 — RES+ EXPO 2027', 'BUSINESSFIRST LLP 隐私政策：res-expo.com、businessfirst.app 及 WhatsApp +7 775 026 66 88，含数据删除说明。'],
  },
  oferta: {
    ru: ['Публичная оферта — RES+ EXPO 2027', 'Публичная оферта ТОО «BUSINESSFIRST» на приобретение билетов на выставку RES+ EXPO 2027.'],
    en: ['Public Offer — RES+ EXPO 2027', 'Public offer of BUSINESSFIRST LLP for tickets to the RES+ EXPO 2027 exhibition.'],
    kk: ['Жария оферта — RES+ EXPO 2027', '«BUSINESSFIRST» ЖШС-нің RES+ EXPO 2027 көрмесіне билет сатып алу туралы жария офертасы.'],
    zh: ['公开要约 — RES+ EXPO 2027', 'BUSINESSFIRST LLP 关于购买 RES+ EXPO 2027 展会门票的公开要约。'],
  },
};

const urlPath = (page, lang) => (lang === 'ru' ? `/${page}` : `/${lang}/${page}`);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Заменяет content/href у тега, который точно есть в index.html; если тега нет — сборка падает,
// чтобы не выложить страницу с заголовками главной.
function setAttr(html, re, value) {
  if (!re.test(html)) throw new Error(`prerender: в index.html не найден тег ${re}`);
  return html.replace(re, (_, before) => `${before}"${esc(value)}"`);
}

let count = 0;
for (const page of Object.keys(META)) {
  for (const lang of LANGS) {
    const [title, description] = META[page][lang];
    const url = SITE + urlPath(page, lang);
    let html = template;
    html = html.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`);
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
    html = setAttr(html, /(<meta name="description" content=)"[^"]*"/, description);
    html = setAttr(html, /(<link rel="canonical" href=)"[^"]*"/, url);
    html = setAttr(html, /(<meta property="og:url" content=)"[^"]*"/, url);
    html = setAttr(html, /(<meta property="og:title" content=)"[^"]*"/, title);
    html = setAttr(html, /(<meta property="og:description" content=)"[^"]*"/, description);
    html = setAttr(html, /(<meta property="og:locale" content=)"[^"]*"/, LOCALE[lang]);
    html = setAttr(html, /(<meta name="twitter:url" content=)"[^"]*"/, url);
    html = setAttr(html, /(<meta name="twitter:title" content=)"[^"]*"/, title);
    html = setAttr(html, /(<meta name="twitter:description" content=)"[^"]*"/, description);
    const alternates = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${urlPath(page, l)}" />`)
      .concat(`<link rel="alternate" hreflang="x-default" href="${SITE}${urlPath(page, 'ru')}" />`)
      .join('\n    ');
    html = html.replace('</head>', `    ${alternates}\n  </head>`);

    const body = render(page, lang);
    if (!html.includes('<div id="root"></div>')) throw new Error('prerender: нет <div id="root"></div> в index.html');
    html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

    const out = join(dist, `${urlPath(page, lang).slice(1)}.html`);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html);
    count++;
  }
}
console.log(`prerender: ${count} страниц (политика и оферта × ${LANGS.length} языка)`);
