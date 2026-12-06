// Точка входа только для сборки: готовые HTML-копии /policy и /oferta (см. scripts/prerender.mjs).
// Роботы (Meta, поисковики) получают полный текст без запуска JavaScript.
import { renderToString } from 'react-dom/server';
import { LanguageProvider } from './contexts/LanguageContext.jsx';
import PolicyPage from './components/PolicyPage.jsx';
import OfertaPage from './components/OfertaPage.jsx';

const PAGES = { policy: PolicyPage, oferta: OfertaPage };

export function render(page, lang) {
  const Page = PAGES[page];
  return renderToString(
    <LanguageProvider initialLanguage={lang}>
      <Page />
    </LanguageProvider>,
  );
}
