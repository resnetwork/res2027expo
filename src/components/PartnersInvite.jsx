import React, { useState } from 'react';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import './Sections.css';
import './SpeakersSection.css';
import { useLanguage } from '../contexts/LanguageContext';
import useCardCarousel from '../hooks/useCardCarousel';

// "Our partners invite you" (Dec 2026): dark green band like Thematic tracks, left heading + round arrows,
// portrait video cards in the Speakers style (photo + green panel with name/role); click plays the YouTube video in place.
const MEDIA = [
  { url: 'iB3IymXl59g', image: '/partners/oshurbaev.png' },
  { url: 'jAU1aWs9oYA', image: '/partners/kenesova.png' },
  { url: 'q4mT-CuxSXQ', image: '/partners/torebekov.png' },
  { url: 'IGq8L-DmRMk', image: '/partners/wu.png' },
  { url: 'ngMzlE68Z40', image: '/partners/chan.png' },
  { url: '9qR1eA5_jCg', image: '/partners/sahmetov.png' },
  { url: 'r0r9B2xZ-uQ', image: '/partners/sadirov.png' },
  { url: 'k8d9R4mF_pM', image: '/partners/altaev.png' },
  { url: 'b2m5K8lP_xN', image: '/partners/izbasarov.png' },
  { url: 'v7n4C1sT_bV', image: '/partners/serikov.png' },
];

const PartnersInvite = () => {
  const { t } = useLanguage();
  const [playingIndex, setPlayingIndex] = useState(null);
  const { ref, edges, scrollByCards } = useCardCarousel();

  const list = t('partnersInvite.list');
  const partners = Array.isArray(list) ? list.map((p, i) => ({ ...p, ...MEDIA[i] })) : [];

  return (
    <section className="pi-section" id="partners-invite">
      <div className="container">
        <div className="spk-head">
          <div className="spk-heading">
            <p className="zones-eyebrow">{t('partnersInvite.subtitle')}</p>
            <h2 className="zones-heading pi-heading">{t('partnersInvite.title')}</h2>
          </div>
          <div className="spk-arrows pi-arrows">
            <button type="button" className="spk-arrow" onClick={() => scrollByCards(-1)} disabled={edges.start} aria-label={t('speakers.prev')}>
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button type="button" className="spk-arrow" onClick={() => scrollByCards(1)} disabled={edges.end} aria-label={t('speakers.next')}>
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pi-track" ref={ref}>
          {partners.map((p, i) => {
            const name = (p.name || '').replace(/\n/g, ' ');
            return (
              <article className="spk-card pi-card" key={i}>
                {playingIndex === i && p.url ? (
                  <iframe
                    className="pi-iframe"
                    src={`https://www.youtube.com/embed/${p.url}?autoplay=1`}
                    title={name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button type="button" className="pi-open" onClick={() => p.url && setPlayingIndex(i)} aria-label={`${t('partnersInvite.play')}: ${name}`}>
                    <img className="spk-photo" src={p.image} alt="" loading="lazy" decoding="async" />
                    <span className="pi-play">
                      <Play size={26} fill="currentColor" aria-hidden="true" />
                    </span>
                    <span className="spk-info">
                      <span className="spk-name">{name}</span>
                      <span className="spk-role">{p.role}</span>
                    </span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PartnersInvite;
