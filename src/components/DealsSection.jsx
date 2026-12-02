import React from 'react';
import { ArrowRight, FileDown } from 'lucide-react';
import './Sections.css';
import { useLanguage } from '../contexts/LanguageContext';

// "$2.1 bn in agreements" block (Dec 2026), modelled on the gitexcac.com feature card:
// light mint band → white rounded card → text + CTAs on the left, real RES 2026 EXPO signing photo on the right.
const DealsSection = ({ onOpenStand }) => {
  const { t } = useLanguage();

  // No PDF deck on the site yet — the button opens an e-mail request to the office.
  const deckHref = `mailto:office@res-expo.com?subject=${encodeURIComponent(t('about.deals_deck_subject'))}`;

  return (
    <section className="deals-section">
      <div className="container">
        <div className="deals-card">
          <div className="deals-content">
            <p className="deals-amount">{t('about.deals_amount')}</p>
            <p className="deals-label">{t('about.deals_label')}</p>

            <h2 className="deals-heading">{t('about.deals_heading')}</h2>
            <p className="deals-text">{t('about.deals_text')}</p>

            <div className="deals-actions">
              <button
                type="button"
                className="deals-btn deals-btn-primary"
                onClick={() => (onOpenStand ? onOpenStand() : window.location.assign('#bookstand'))}
              >
                {t('nav.bookStand')}
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <a className="deals-btn deals-btn-secondary" href={deckHref}>
                <FileDown size={18} aria-hidden="true" />
                {t('about.deals_btn_deck')}
              </a>
            </div>
          </div>

          <div className="deals-photo">
            <img
              src="/gallery-2026/photo-24.webp"
              alt={t('about.deals_photo_alt')}
              width="1400"
              height="933"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealsSection;
