import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import { useLanguage } from '../contexts/LanguageContext';
import './Sections.css';
import './ProgramPage.css';

// Programme pages (Dec 2026): "Programme 2026" (#program2026) and "Preliminary programme 2027" (#program2027).
// The programmes are not ready yet, so the page says the information will come later and offers
// the next useful step — visitor registration — plus a way back home.
const ProgramPage = ({ year, onBackToHome, onOpenModal, onOpenStand, onOpenVisitor }) => {
  const { t } = useLanguage();
  const title = year === '2026' ? t('program.title2026') : t('program.title2027');

  return (
    <div className="program-page">
      <Header onOpenModal={onOpenModal} onOpenStand={onOpenStand} onOpenVisitor={onOpenVisitor} />

      <main className="program-main">
        <section className="program-banner">
          <div className="container">
            <h1 className="program-title">{title}</h1>
          </div>
        </section>

        <section className="program-body">
          <div className="container">
            <p className="program-soon">{t('program.soon')}</p>
            <div className="program-actions">
              <button type="button" className="deals-btn deals-btn-primary" onClick={onOpenVisitor}>
                {t('nav.register')}
              </button>
              <button type="button" className="deals-btn deals-btn-secondary" onClick={onBackToHome}>
                <ArrowLeft size={18} aria-hidden="true" />
                {t('program.back')}
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenModal={onOpenModal} onOpenStand={onOpenStand} onOpenVisitor={onOpenVisitor} />
    </div>
  );
};

export default ProgramPage;
