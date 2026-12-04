import React from 'react';
import { ArrowLeft } from 'lucide-react';
import './FormPage.css';
import { useLanguage } from '../contexts/LanguageContext';
import Footer from './Footer';

// Shared layout of the form pages (Dec 2026, modelled on GITEX "Get involved" pages):
// slim top bar → light banner (logo, date, organisers) → centered title + intro → white form column → site footer.
const LANGS = [
  { code: 'kk', label: 'ҚАЗ' },
  { code: 'ru', label: 'РУС' },
  { code: 'en', label: 'ENG' },
  { code: 'zh', label: '中文' },
];

const FormPageShell = ({ title, intro, backLabel, onBack, onLanguageChange, children, footerProps }) => {
  const { t, language } = useLanguage();

  return (
    <div className="fp-page">
      <div className="fp-topbar">
        <button type="button" className="fp-back" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{backLabel}</span>
        </button>
        <div className="fp-langs" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              className={`fp-lang${language === l.code ? ' is-active' : ''}`}
              onClick={() => onLanguageChange(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="fp-sheet">
        <header className="fp-banner">
          <span className="fp-tri fp-tri--1" aria-hidden="true" />
          <span className="fp-tri fp-tri--2" aria-hidden="true" />
          <span className="fp-tri fp-tri--3" aria-hidden="true" />
          <span className="fp-tri fp-tri--4" aria-hidden="true" />
          <span className="fp-tri fp-tri--5" aria-hidden="true" />

          <a
            href="/"
            className="fp-banner-logo"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
          >
            <img src="/logo.png" alt="RES+ EXPO 2027" />
          </a>
          <p className="fp-banner-date">
            {t('hero.date')} <span aria-hidden="true">·</span> {t('hero.venue')}
          </p>
          <div className="fp-banner-orgs">
            <span className="fp-banner-orgs-label">{t('logos.organizers')}</span>
            <img src="/logos/organizers/org_0.png" alt="" />
            <span className="fp-banner-orgs-divider" aria-hidden="true" />
            <img src="/logos/organizers/org_1.png" alt="IGTIC" />
          </div>
        </header>

        <div className="fp-intro">
          <h1 className="fp-title">{title}</h1>
          {intro && <p className="fp-lead">{intro}</p>}
        </div>

        <main className="fp-body">{children}</main>
      </div>

      <Footer {...footerProps} />
    </div>
  );
};

export default FormPageShell;
