import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Directions.css';
import { useLanguage } from '../contexts/LanguageContext';
import { DIRECTIONS, getDirectionTexts } from '../data/directions';

// Home block (Dec 2026, from the user's mockup): three industry exhibitions side by side and the forum
// they share as a full-width strip below. Every panel is one link to the page of that direction.
const DirectionLink = ({ id, texts, more, onOpen }) => {
  const { name, photo } = DIRECTIONS[id];
  const { tagline, market } = texts[id];

  return (
    <a className={`dir-card dir--${id}`} href={`#${id}`} onClick={onOpen}>
      <span className="dir-card-photo">
        <img src={photo} alt="" width="1400" height="933" loading="lazy" decoding="async" />
      </span>
      <span className="dir-card-body">
        <h3 className="dir-card-name">{name}</h3>
        <span className="dir-card-tagline">{tagline}</span>
        <span className="dir-card-fact">
          <strong>{market[0].num}</strong>
          <span>{market[0].label}</span>
        </span>
        <span className="dir-card-more">
          {more}
          <ArrowRight size={18} aria-hidden="true" />
        </span>
      </span>
    </a>
  );
};

const DirectionsSection = ({ onOpen }) => {
  const { language } = useLanguage();
  const texts = getDirectionTexts(language);
  const { ui } = texts;

  return (
    <section className="dir-section" id="directions">
      <div className="container">
        <div className="dir-head">
          <h2 className="dir-heading">{ui.homeTitle}</h2>
          <p className="dir-lead">{ui.homeLead}</p>
        </div>

        <div className="dir-grid">
          {['res', 'bat', 'wama', 'forum'].map((id) => (
            <DirectionLink key={id} id={id} texts={texts} more={ui.more} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DirectionsSection;
