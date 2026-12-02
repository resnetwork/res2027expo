import React, { useEffect, useRef, useState } from 'react';
import './Sections.css';
import { useLanguage } from '../contexts/LanguageContext';

// "About" block (Dec 2026, from the user's mockup): dark title band (place/date, two-tone headline,
// short text), full-bleed Heads of State photo, then a full-width band of key figures that count up
// every time it scrolls into view.

// Splits a stat string like "20 000+", "$3 млрд+", "12 000 м²", "30亿美元+"
// into prefix / number / suffix so only the number is animated.
const parseStat = (value) => {
  const match = String(value).match(/^(\D*?)(\d[\d\s  ]*\d|\d)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  return {
    prefix,
    target: parseInt(digits.replace(/\D/g, ''), 10),
    grouped: /[\s  ]/.test(digits),
    suffix,
  };
};

const formatNumber = (n, grouped) =>
  grouped ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(n);

const DURATION_MS = 2000;

const CountUp = ({ value, start }) => {
  const parsed = parseStat(value);
  const [current, setCurrent] = useState(0);
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!parsed || !start || reduceMotion) return undefined;
    let frame;
    const begin = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - begin) / DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCurrent(Math.round(parsed.target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // Re-run when the language (and therefore the string) changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, start]);

  if (!parsed) return <>{value}</>;
  return (
    <>
      {parsed.prefix}
      {/* Until the animation starts (or if it never does) show the final number, never "0" */}
      {formatNumber(!start || reduceMotion ? parsed.target : current, parsed.grouped)}
      {parsed.suffix}
    </>
  );
};

const STATS = [
  ['about.stat1_num', 'about.stat1_desc'],
  ['about.stat4_num', 'about.stat4_desc'],
  ['about.stat_countries_num', 'about.stat_countries_desc'],
  ['about.stat3_num', 'about.stat3_desc'],
  ['about.stat_deals_num', 'about.stat_deals_desc'],
];

const QuoteSection = () => {
  const { t } = useLanguage();
  const statsRef = useRef(null);
  // Without IntersectionObserver (very old browsers) show the final numbers right away.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');
  // Bumped every time the band scrolls into view: remounts the counters so they count up from 0 again.
  const [run, setRun] = useState(0);

  useEffect(() => {
    const node = statsRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          setRun((r) => r + 1);
        } else {
          setInView(false);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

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

      {/* Key figures: their own full-width darker band so they don't get lost under the photo */}
      <div className="leaders-stats-band">
        <div className="container">
          <dl className="leaders-stats" ref={statsRef}>
            {STATS.map(([num, desc], i) => (
              <div className={`leaders-stat ${i === STATS.length - 1 ? 'leaders-stat--accent' : ''}`} key={num}>
                <dt className="leaders-stat-label">{t(desc)}</dt>
                <dd className="leaders-stat-number">
                  <CountUp key={run} value={t(num)} start={inView} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
