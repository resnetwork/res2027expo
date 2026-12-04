import React from 'react';
import { ArrowRight, Sparkles, Check } from 'lucide-react';
import './StartupCompetitionSection.css';
import { useLanguage } from '../contexts/LanguageContext';

// Eco Startup Competition (Dec 2026 redesign): a dark green feature card on a white band —
// left: date/venue eyebrow, title, pitch, CTA + "limited slots"; right: competition tracks as small tiles.
const StartupCompetitionSection = ({ onOpenStand }) => {
  const { t } = useLanguage();

  const handleApplyClick = () => {
    if (onOpenStand) onOpenStand('Eco Startup Competition');
    else window.location.hash = '#bookstand';
  };

  const focusAreas = t('startupCompetition.focusAreas');
  const areas = Array.isArray(focusAreas) ? focusAreas : [];

  return (
    <section className="st-section" id="startup-competition">
      <div className="container">
        <div className="st-card">
          <svg className="st-leaf" viewBox="0 0 200 200" aria-hidden="true">
            <path d="M170 20C120 20 40 40 30 120c-3 25 5 45 15 60 10-50 40-90 95-120-45 35-70 75-80 115 60 5 110-40 110-110 0-20-0-35 0-45z" />
          </svg>

          <div className="st-content">
            <p className="st-eyebrow">
              {t('startupCompetition.dates')} <span aria-hidden="true">·</span> {t('startupCompetition.venue')}
            </p>
            <h2 className="st-title">{t('startupCompetition.title')}</h2>
            <p className="st-text">{t('startupCompetition.subtitle')}</p>

            <div className="st-actions">
              <button type="button" className="st-btn" onClick={handleApplyClick}>
                {t('startupCompetition.cta')}
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <span className="st-slots">
                <Sparkles size={15} aria-hidden="true" />
                {t('startupCompetition.limitedSlots')}
              </span>
            </div>
          </div>

          <div className="st-tracks">
            <p className="st-tracks-title">{t('startupCompetition.focusTitle')}</p>
            <ul className="st-tracks-grid">
              {areas.map((area, i) => (
                <li className="st-track" key={i}>
                  <span className="st-track-icon">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StartupCompetitionSection;
