import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Sections.css';
import { useLanguage } from '../contexts/LanguageContext';

// Thematic tracks (Dec 2026, from the user's reference): dark green section, eyebrow with date/place,
// 4×2 grid of photo cards — number + title over the photo, description revealed on hover — and a CTA.
// Photos: public/zones-photo/*.webp (cut from the image the user supplied).
const ZONE_PHOTOS = ['energy', 'water', 'smart-city', 'waste', 'climate', 'esg', 'agro', 'construction'];

const ThematicZones = ({ onOpenStand }) => {
  const { t } = useLanguage();
  const zonesText = t('thematic.zones') || [];

  return (
    <section className="zones-section" id="zones">
      <div className="container">
        <p className="zones-eyebrow">{t('thematic.eyebrow')}</p>
        <h2 className="zones-heading">{t('thematic.title')}</h2>

        <div className="zones-grid">
          {ZONE_PHOTOS.map((photo, i) => (
            <article className="zone-tile" key={photo}>
              <img
                src={`/zones-photo/${photo}.webp`}
                alt={zonesText[i]?.title || ''}
                className="zone-tile-img"
                loading="lazy"
                decoding="async"
              />
              <div className="zone-tile-body">
                <h3 className="zone-tile-title">
                  <span className="zone-tile-num">{String(i + 1).padStart(2, '0')}</span>
                  {zonesText[i]?.title}
                </h3>
                <p className="zone-tile-desc">{zonesText[i]?.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="zones-cta">
          <button
            type="button"
            className="zones-cta-btn"
            onClick={() => (onOpenStand ? onOpenStand() : window.location.assign('#bookstand'))}
          >
            {t('thematic.cta')}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ThematicZones;
