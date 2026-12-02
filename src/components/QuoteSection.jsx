import React from 'react';
import './Sections.css';
import { useLanguage } from '../contexts/LanguageContext';

// "About" block (Dec 2026, from the user's mockup): dark title band (place/date, two-tone headline,
// short text) and a full-bleed Heads of State photo. The key figures live in StatsSection below it.

const QuoteSection = () => {
  const { t } = useLanguage();

  return (
    <section className="leaders-section" id="about">
      {/* Dark title band: place/date line, two-tone headline on the left, short text on the right */}
      <div className="leaders-band">
        <div className="container leaders-intro">
          <div>
            <p className="leaders-eyebrow">{t('about.leaders_eyebrow')}</p>
            <h2 className="leaders-heading">
              <span>{t('about.leaders_heading_main')}</span>{' '}
              <span className="leaders-heading-accent">{t('about.leaders_heading_accent')}</span>
            </h2>
          </div>
          <p className="leaders-text">{t('about.leaders_text')}</p>
        </div>
      </div>

      {/* Full-bleed photo, edge to edge */}
      <figure className="leaders-figure">
        <img
          className="leaders-photo"
          src="/heads-of-state-2026.webp"
          srcSet="/heads-of-state-2026-sm.webp 1200w, /heads-of-state-2026.webp 2400w"
          sizes="100vw"
          width="2400"
          height="1545"
          alt={t('about.leaders_alt')}
          loading="lazy"
          decoding="async"
        />
      </figure>
    </section>
  );
};

export default QuoteSection;
