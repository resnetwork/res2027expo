import React, { useEffect, useRef, useState } from 'react';
import './Sections.css';
import CountUp from './CountUp';
import { Users, Store, Globe, Handshake, FileSignature } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// Key figures of RES 2026 EXPO — the first block after the hero (Dec 2026), so it has to catch the eye:
// dark band that continues the hero, one lead figure (visitors) set very large, the other four
// smaller in a 2×2 grid next to it. No cards: each figure gets only a thin outline icon above it
// (mint, no coloured circle behind it) so the topic of a number reads at a glance (Dec 2026).
// Numbers count up every time the figures scroll into view.
const LEAD = { num: 'about.stat1_num', desc: 'about.stat1_desc', Icon: Users };
const STATS = [
  { num: 'about.stat_exhibitors_num', desc: 'about.stat_exhibitors_desc', Icon: Store },
  { num: 'about.stat_countries_num', desc: 'about.stat_countries_desc', Icon: Globe },
  { num: 'about.stat_b2b_num', desc: 'about.stat_b2b_desc', Icon: Handshake },
  { num: 'about.stat_mou_num', desc: 'about.stat_mou_desc', Icon: FileSignature },
];

const StatsSection = () => {
  const { t } = useLanguage();
  const gridRef = useRef(null);
  // Without IntersectionObserver (very old browsers) show the final numbers right away.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');
  // Bumped every time the figures scroll into view: remounts the counters so they count up from 0 again.
  const [run, setRun] = useState(0);

  useEffect(() => {
    const node = gridRef.current;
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
    <section className="stats-section" id="about">
      <div className="container">
        <div className="stats-head">
          <p className="stats-eyebrow">{t('about.stats_caption')}</p>
          <h2 className="stats-heading">
            <span>{t('about.stats_heading_main')}</span>{' '}
            <span className="stats-heading-accent">{t('about.stats_heading_accent')}</span>
          </h2>
        </div>

        {/* dt comes first for screen readers; CSS (column-reverse) shows the number above the label */}
        <dl className="stats-grid" ref={gridRef}>
          <div className="stats-item stats-item--lead">
            <dt className="stats-label">{t(LEAD.desc)}</dt>
            <dd className="stats-number">
              <LEAD.Icon className="stats-icon" size={44} strokeWidth={1.5} aria-hidden="true" />
              <CountUp key={run} value={t(LEAD.num)} start={inView} />
            </dd>
          </div>
          {STATS.map(({ num, desc, Icon }) => (
            <div className="stats-item" key={num}>
              <dt className="stats-label">{t(desc)}</dt>
              <dd className="stats-number">
                <Icon className="stats-icon" size={30} strokeWidth={1.5} aria-hidden="true" />
                <CountUp key={run} value={t(num)} start={inView} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default StatsSection;
