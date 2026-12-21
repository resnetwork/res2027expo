import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import FormPageShell from './FormPageShell';
import { useLanguage } from '../contexts/LanguageContext';
import { REG_TYPES, regTexts, mediaStatus } from '../data/registration';

// Registration choice page (Dec 2026, like the WFES registration page): visitor, buyer or media.
// Each card opens its form (#registration-<type>-<lang>); old #registration<lang> links land here.
const RegistrationChoice = ({ onSelect, onClose }) => {
  const { language, setLanguage } = useLanguage();
  const r = regTexts(language);
  const media = mediaStatus(); // 'soon' | 'open' | 'closed'

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const handleLanguageChange = (code) => {
    setLanguage(code);
    window.location.hash = `#registration${code}`;
  };

  return (
    <FormPageShell
      title={r.choice.title}
      intro={r.choice.intro}
      backLabel={r.choice.back}
      onBack={onClose}
      onLanguageChange={handleLanguageChange}
    >
      <div className="rc-grid">
        {REG_TYPES.map((type, i) => {
          const card = r.choice.cards[type];
          const state = type === 'media' ? media : 'open';
          const closed = state !== 'open';
          return (
            <article key={type} className={`rc-card${closed ? ' is-closed' : ''}`}>
              <span className="rc-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="rc-title">{card.title}</h2>
              <p className="rc-text">{card.text}</p>
              <button type="button" className="rc-btn" onClick={() => onSelect(type)}>
                <span>{state === 'soon' ? card.soon : state === 'closed' ? card.closed : card.cta}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </FormPageShell>
  );
};

export default RegistrationChoice;
