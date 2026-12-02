import React from 'react';
import './Sections.css';
import { useLanguage } from '../contexts/LanguageContext';

// Heads of State at RES+ EXPO 2026 (replaced the President's quote block in v6.2).
const QuoteSection = () => {
  const { t } = useLanguage();

  return (
    <section className="leaders-section">
      <div className="container">
        <figure className="leaders-figure">
          <div className="leaders-photo">
            <img
              src="/heads-of-state-2026.webp"
              srcSet="/heads-of-state-2026-sm.webp 1200w, /heads-of-state-2026.webp 2400w"
              sizes="(max-width: 1300px) 100vw, 1240px"
              width="2400"
              height="1545"
              alt={t('about.leaders_alt')}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="leaders-caption">{t('about.leaders_caption')}</figcaption>
        </figure>
      </div>
    </section>
  );
};

export default QuoteSection;
