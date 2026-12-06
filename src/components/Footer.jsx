import React from 'react';
import { Globe, MessageCircle, Send, AtSign, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = ({ onOpenModal, onOpenStand, onOpenVisitor }) => {
  const { t, language } = useLanguage();
  const docPrefix = language === 'ru' ? '' : `/${language}`;
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-ws" id="footer">
      <div className="container footer-ws-content">
        <div className="footer-ws-top">
          <div className="footer-ws-left">
            <img src="/white-logo.png" alt="RES+ EXPO 2027" className="footer-ws-logo" />
            <p className="footer-ws-copyright">&copy; Regional Ecological Summit+ EXPO 2027</p>
          </div>
          
          <div className="footer-ws-middle">
            <div className="footer-btns-row">
              <button 
                className="btn-ws-primary footer-btn"
                onClick={() => {
                  if (onOpenStand) onOpenStand();
                  else if (onOpenModal) onOpenModal('Забронировать стенд');
                  else window.location.hash = '#bookstand';
                }}
              >
                {t('header.bookStand')}
              </button>
              <button 
                className="btn-footer-register footer-btn"
                onClick={() => {
                  if (onOpenVisitor) onOpenVisitor();
                  else window.location.hash = '#registration';
                }}
              >
                {t('header.register') || 'РЕГИСТРАЦИЯ'}
              </button>
            </div>
            <div className="footer-ws-contacts">
              <p>+ 7 775 026 66 88</p>
              <p>office@res-expo.com</p>
              <p>media@res-expo.com</p>
            </div>
          </div>

          <div className="footer-ws-right">
            <div className="footer-ws-info">
              <p className="footer-ws-date">{t('footer.date')}</p>
              <p className="footer-ws-location">{t('footer.location')}</p>
            </div>
          </div>
        </div>
        
        <div className="footer-ws-bottom">
          <div className="footer-ws-links">
            <a href={`${docPrefix}/policy`}>{t('footer.privacy')}</a>
            <a href={`${docPrefix}/oferta`}>{t('footer.oferta')}</a>
          </div>
          <button className="footer-ws-up" onClick={scrollToTop}>{t('footer.up')}</button>
        </div>
        <p className="footer-ws-requisites">{t('footer.requisites')}</p>
      </div>
    </footer>
  );
};

export default Footer;
