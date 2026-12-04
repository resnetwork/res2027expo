import React, { useState } from 'react';
import './LogosSection.css';
import partnerData from '../data/partner_logos.json';
import partnerNames from '../data/partner_names.json';
import { useLanguage } from '../contexts/LanguageContext';

// "Thank you to our 2026 sponsors & exhibitors" (Dec 2026, inspired by cop31.tr partner cards):
// every logo sits in its own white card with the company name underneath.
// - big categories → 1–5 auto-scrolling rows (5 cards visible), "Show all" turns them into a grid;
// - small categories (≤ 5 logos) → a static row;
// - the four one-logo sponsor categories are merged into one row, each card labelled with its category.
// The organisers' logos are intentionally not shown here.

const CATEGORY_KEYS = {
  'Exclusive Eco-Mobility Партнер': 'logos.exclusive',
  'ECO-SYSTEM ПАРТНЕРЫ': 'logos.ecosystem',
  'Участники': 'logos.participants',
  'Медиа партнеры': 'logos.media',
  'GOLDEN SPONSOR': 'logos.golden',
  'BRONZE SPONSOR': 'logos.bronze',
  'ASTANA ECO FILM SPONSOR': 'logos.astanaEcoFilm',
  'ECO STARTUP COMPETITION SPONSOR': 'logos.ecoStartup',
  'VIP LOUNGE SPONSOR': 'logos.vipLounge',
  'OFFICIAL PARTNER': 'logos.officialPartner',
};

const HIDDEN = ['ОРГАНИЗАТОРЫ'];
const STATIC_MAX = 5; // up to 5 logos fit in one row without scrolling

const toHref = (url) => {
  if (!url || url === '#' || url.includes('interdict')) return null;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
};

// how many scrolling rows a category gets: ~13–40 logos per row, at most 5 rows
const rowsFor = (n) => Math.min(5, Math.max(1, Math.ceil(n / 25)), Math.ceil(n / 8));

const splitRows = (logos, rows) => {
  const out = Array.from({ length: rows }, () => []);
  logos.forEach((logo, i) => out[i % rows].push(logo));
  return out;
};

const LogoCard = ({ logo, tag, hidden }) => {
  const name = partnerNames[logo.image] || '';
  const href = toHref(logo.url);
  const inner = (
    <>
      {tag && <span className="lg-card-tag">{tag}</span>}
      <span className="lg-card-logo">
        <img src={logo.image} alt={hidden ? '' : name} loading="lazy" decoding="async" />
      </span>
      <span className="lg-card-name">{name || ' '}</span>
    </>
  );
  const props = { className: `lg-card${tag ? ' lg-card--tagged' : ''}`, 'aria-hidden': hidden || undefined };
  return href ? (
    <a {...props} href={href} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>
      {inner}
    </a>
  ) : (
    <div {...props}>{inner}</div>
  );
};

const MarqueeRow = ({ logos, index }) => {
  // the list is rendered twice so the -50% loop is seamless; the copy is hidden from screen readers
  const duration = Math.max(30, logos.length * 4.5);
  return (
    <div className="lg-marquee">
      <div
        className={`lg-marquee-track${index % 2 ? ' lg-marquee-track--reverse' : ''}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {logos.map((logo, i) => <LogoCard key={`a${i}`} logo={logo} />)}
        {logos.map((logo, i) => <LogoCard key={`b${i}`} logo={logo} hidden />)}
      </div>
    </div>
  );
};

const LogosCategory = ({ title, logos, t }) => {
  const [showAll, setShowAll] = useState(false);
  const scrolling = logos.length > STATIC_MAX;
  const rows = splitRows(logos, rowsFor(logos.length));

  return (
    <div className="lg-category">
      <div className="lg-category-head">
        <h3 className="lg-category-title">
          {title}
          <span className="lg-category-count">{logos.length}</span>
        </h3>
        {scrolling && (
          <button type="button" className="lg-toggle" onClick={() => setShowAll((v) => !v)}>
            {showAll ? t('logos.hide') : t('logos.showAll')}
          </button>
        )}
      </div>

      {!scrolling || showAll ? (
        <div
          className={`lg-grid${!scrolling ? ' lg-grid--static' : ''}`}
          style={!scrolling ? { '--lg-cols': logos.length } : undefined}
        >
          {logos.map((logo, i) => <LogoCard key={i} logo={logo} />)}
        </div>
      ) : (
        <div className="lg-rows">
          {rows.map((row, i) => <MarqueeRow key={i} logos={row} index={i} />)}
        </div>
      )}
    </div>
  );
};

const LogosSection = () => {
  const { t } = useLanguage();

  const visible = partnerData.filter((c) => !HIDDEN.includes(c.name));
  const singles = visible.filter((c) => c.logos.length === 1);
  const titleOf = (name) => t(CATEGORY_KEYS[name]) || name;

  // keep the original order; the one-logo categories are collected into one row where the first of them stood
  const blocks = [];
  let singlesPlaced = false;
  visible.forEach((c) => {
    if (c.logos.length === 1) {
      if (!singlesPlaced) {
        blocks.push({ kind: 'singles' });
        singlesPlaced = true;
      }
    } else {
      blocks.push({ kind: 'category', category: c });
    }
  });

  return (
    <section className="logos-section" id="logos">
      <div className="container">
        <div className="stats-head lg-head">
          <p className="stats-eyebrow">{t('logos.eyebrow')}</p>
          <h2 className="stats-heading">
            <span>{t('logos.headingMain')}</span>
            <span className="stats-heading-accent">{t('logos.headingAccent')}</span>
          </h2>
        </div>

        {blocks.map((b, i) =>
          b.kind === 'singles' ? (
            <div className="lg-category" key={`s${i}`}>
              <div className="lg-category-head">
                <h3 className="lg-category-title">{t('logos.special')}</h3>
              </div>
              <div className="lg-grid lg-grid--static" style={{ '--lg-cols': singles.length }}>
                {singles.map((c) => (
                  <LogoCard key={c.name} logo={c.logos[0]} tag={titleOf(c.name)} />
                ))}
              </div>
            </div>
          ) : (
            <LogosCategory key={b.category.name} title={titleOf(b.category.name)} logos={b.category.logos} t={t} />
          )
        )}
      </div>
    </section>
  );
};

export default LogosSection;
