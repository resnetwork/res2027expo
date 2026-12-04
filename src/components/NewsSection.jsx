import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './Sections.css';
import './NewsSection.css';
import { useLanguage } from '../contexts/LanguageContext';

// News (Dec 2026): white band, left two-tone heading, three white cards (photo + title + text + link).
// On phones the cards become a swipeable row. Links intentionally point to the 2026 site pages.
const MEDIA = [
  { image: '/news/news1.png', url: 'https://res2026expo.kz/page221633103.html' },
  { image: '/news/news2.png', url: 'https://res2026expo.kz/page139192823.html' },
  { image: '/news/news3.png', url: 'https://res2026expo.kz/page139165293.html' },
];

const NewsSection = () => {
  const { t } = useLanguage();
  const list = t('news.list');
  const news = Array.isArray(list) ? list.map((item, i) => ({ ...item, ...MEDIA[i] })) : [];

  return (
    <section className="nw-section" id="news">
      <div className="container">
        <div className="stats-head">
          <p className="stats-eyebrow">{t('news.eyebrow')}</p>
          <h2 className="stats-heading">
            <span>{t('news.headingMain')}</span>
            <span className="stats-heading-accent">{t('news.headingAccent')}</span>
          </h2>
        </div>

        <div className="nw-grid">
          {news.map((item, i) => (
            <a className="nw-card" key={i} href={item.url} target="_blank" rel="noopener noreferrer">
              <span className="nw-photo">
                <img src={item.image} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="nw-body">
                <span className="nw-title">{item.title}</span>
                <span className="nw-text">{item.desc}</span>
                <span className="nw-more">
                  {t('news.readMore')}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
