import React, { useEffect, useRef, useState } from 'react';
import { Users, Store, Globe, Handshake, FileText } from 'lucide-react';
import './Sections.css';
import CountUp from './CountUp';
import { useLanguage } from '../contexts/LanguageContext';

// Key figures of RES 2026 EXPO (Dec 2026, from the user's mockup): centred headline,
// "RES 2026 EXPO results" caption, five light cards — number + label on the left, outline icon on the right.
// Numbers count up every time the row scrolls into view.
const STATS = [
  { num: 'about.stat1_num', desc: 'about.stat1_desc', Icon: Users },
  { num: 'about.stat_exhibitors_num', desc: 'about.stat_exhibitors_desc', Icon: Store },
  { num: 'about.stat_countries_num', desc: 'about.stat_countries_desc', Icon: Globe },
  { num: 'about.stat_b2b_num', desc: 'about.stat_b2b_desc', Icon: Handshake },
  { num: 'about.stat_mou_num', desc: 'about.stat_mou_desc', Icon: FileText },
];

const StatsSection = () => {
  const { t } = useLanguage();
  const rowRef = useRef(null);
  // Without IntersectionObserver (very old browsers) show the final numbers right away.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');
  // Bumped every time the row scrolls into view: remounts the counters so they count up from 0 again.
  const [run, setRun] = useState(0);

  useEffect(() => {
    const node = rowRef.current;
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
    <section className="stats-section">
      <div className="container">
        <h2 className="stats-heading">{t('about.stats_heading')}</h2>
        <p className="stats-caption">{t('about.stats_caption')}</p>

        <dl className="stats-row" ref={rowRef}>
          {STATS.map(({ num, desc, Icon }) => (
            <div className="stats-card" key={num}>
              <dt className="stats-label">{t(desc)}</dt>
              <dd className="stats-number">
                <CountUp key={run} value={t(num)} start={inView} />
              </dd>
              <Icon className="stats-icon" aria-hidden="true" strokeWidth={1.3} />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default StatsSection;
