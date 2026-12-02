import React, { useEffect, useRef, useState } from 'react';
import { Users, Store, Globe2, LandPlot, Handshake } from 'lucide-react';
import './Sections.css';
import { useLanguage } from '../contexts/LanguageContext';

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
  { num: 'about.stat1_num', desc: 'about.stat1_desc', Icon: Users },
  { num: 'about.stat4_num', desc: 'about.stat4_desc', Icon: Store },
  { num: 'about.stat_countries_num', desc: 'about.stat_countries_desc', Icon: Globe2 },
  { num: 'about.stat3_num', desc: 'about.stat3_desc', Icon: LandPlot },
  { num: 'about.stat_deals_num', desc: 'about.stat_deals_desc', Icon: Handshake, featured: true },
];

const AboutSection = () => {
  const { t } = useLanguage();
  const gridRef = useRef(null);
  // Without IntersectionObserver (very old browsers) show the final numbers right away.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const node = gridRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <h2 className="visually-hidden">{t('about.title')}</h2>

        <div ref={gridRef} className="about-stats">
          {STATS.map(({ num, desc, Icon, featured }) => (
            <div
              key={num}
              className={`about-stat ${featured ? 'about-stat--featured' : ''}`}
            >
              <div className="about-stat-top">
                <div className="about-stat-number">
                  <CountUp value={t(num)} start={inView} />
                </div>
                <span className="about-stat-icon" aria-hidden="true">
                  <Icon size={30} strokeWidth={1.6} />
                </span>
              </div>
              <div className="about-stat-label">{t(desc)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
