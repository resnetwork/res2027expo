import React from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './Sections.css';
import './SpeakersSection.css';
import { useLanguage } from '../contexts/LanguageContext';
import useCardCarousel from '../hooks/useCardCarousel';

// Reviews (Dec 2026): same language as the rest of the redesigned page —
// left two-tone heading + round arrows (as in Speakers), white quote cards on a light mint band.
const IMAGES = [
  '/reviews/torebekov.jpg',
  '/reviews/bekmaganbetov.jpg',
  '/reviews/kaliev.png',
  '/reviews/duisekeev.png',
  '/reviews/kabdoldanov.png',
  '/reviews/yakupbaeva.png',
  '/reviews/zhang.png',
];

const ReviewsSection = () => {
  const { t } = useLanguage();
  const { ref, edges, scrollByCards } = useCardCarousel();

  const list = t('reviews.list');
  const reviews = Array.isArray(list) ? list.map((rev, i) => ({ ...rev, image: IMAGES[i] })) : [];

  return (
    <section className="rv-section" id="reviews">
      <div className="container">
        <div className="spk-head">
          <div className="spk-heading">
            <p className="stats-eyebrow">{t('reviews.eyebrow')}</p>
            <h2 className="stats-heading">
              <span>{t('reviews.headingMain')}</span>
              <span className="stats-heading-accent">{t('reviews.headingAccent')}</span>
            </h2>
          </div>
          <div className="spk-arrows">
            <button type="button" className="spk-arrow" onClick={() => scrollByCards(-1)} disabled={edges.start} aria-label={t('speakers.prev')}>
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button type="button" className="spk-arrow" onClick={() => scrollByCards(1)} disabled={edges.end} aria-label={t('speakers.next')}>
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="rv-track" ref={ref}>
          {reviews.map((rev, i) => (
            <article className="rv-card" key={i}>
              <Quote className="rv-quote-icon" size={34} aria-hidden="true" />
              <p className="rv-text">{rev.text}</p>
              <div className="rv-author">
                {rev.image && <img className="rv-photo" src={rev.image} alt={rev.name} loading="lazy" decoding="async" />}
                <div>
                  <p className="rv-name">{rev.name}</p>
                  <p className="rv-role">{rev.title}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
