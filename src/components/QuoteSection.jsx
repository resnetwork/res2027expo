import React from 'react';
import './Sections.css';
import { useLanguage } from '../contexts/LanguageContext';

// "About" block, editorial layout (variant A, Dec 2026):
// headline + text, the Heads of State photo with a photo credit, then one row of key figures.
// Replaced the President's quote (v6.2) and the separate stat-cards section.
const STATS = [
  ['about.stat1_num', 'about.stat1_desc'],
  ['about.stat4_num', 'about.stat4_desc'],
  ['about.stat_countries_num', 'about.stat_countries_desc'],
  ['about.stat3_num', 'about.stat3_desc'],
  ['about.stat_deals_num', 'about.stat_deals_desc'],
];

const QuoteSection = () => {
  const { t } = useLanguage();

  return (
    <section className="leaders-section" id="about">
      <div className="container">
        <div className="leaders-intro">
          <h2 className="leaders-heading">{t('about.leaders_heading')}</h2>
          <p className="leaders-text">{t('about.leaders_text')}</p>
        </div>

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
          <figcaption className="leaders-credit">{t('about.leaders_credit')}</figcaption>
        </figure>

        <dl className="leaders-stats">
          {STATS.map(([num, desc], i) => (
            <div className={`leaders-stat ${i === STATS.length - 1 ? 'leaders-stat--accent' : ''}`} key={num}>
              <dt className="leaders-stat-label">{t(desc)}</dt>
              <dd className="leaders-stat-number">{t(num)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default QuoteSection;
