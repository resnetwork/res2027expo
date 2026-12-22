import React from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import './Footer.css';
import { useLanguage } from '../contexts/LanguageContext';
import SOCIAL_LINKS from '../data/socialLinks';
import SocialLink from './SocialLink';
import { getDirectionTexts } from '../data/directions';

// Footer (Dec 2026, modelled on gitexcac.com): brand column (logo, date, CTAs, socials) ·
// quick links · "contact us" pairs (inquiry type → e-mail) · bottom bar with copyright and policies.
const Footer = ({ onOpenModal, onOpenStand, onOpenVisitor }) => {
  const { t, language } = useLanguage();
  // Policy / offer pages exist per language: /policy (ru), /en/policy, /kk/policy, /zh/policy
  const docPrefix = language === 'ru' ? '' : `/${language}`;

  const openStand = () => {
    if (onOpenStand) onOpenStand();
    else if (onOpenModal) onOpenModal('Забронировать стенд');
    else window.location.hash = '#bookstand';
  };

  const openVisitor = () => {
    if (onOpenVisitor) onOpenVisitor();
    else window.location.hash = '#registration';
  };

  const openMediaAccreditation = () => {
    if (onOpenVisitor) onOpenVisitor('media');
    else window.location.hash = `#registration-media-${language}`;
  };

  const quickLinks = [
    { label: t('nav.bookStand'), onClick: openStand },
    { label: t('nav.register'), onClick: openVisitor },
    { label: getDirectionTexts(language).ui.menu, href: '/#directions' },
    { label: t('nav.zones'), href: '/#zones' },
    { label: t('nav.speakers'), href: '/#speakers' },
    { label: t('nav.startup'), href: '/#startup-competition' },
    { label: t('nav.pastEvent'), href: '/#past-event' },
    { label: t('nav.partnersList'), href: '/#logos' },
    { label: t('nav.news'), href: '/#news' },
  ];

  const contacts = [
    { label: t('footer.inqGeneral'), email: 'office@res-expo.com' },
    { label: t('footer.inqSales'), email: 'sales@res-expo.com' },
    { label: t('footer.inqMedia'), email: 'marketing@res-expo.com', extra: { label: t('footer.mediaAccreditation'), onClick: openMediaAccreditation } },
  ];

  return (
    <footer className="ft" id="footer">
      <img className="ft-art" src="/white-logo.png" alt="" aria-hidden="true" />

      <div className="container ft-grid">
        <div className="ft-brand">
          <a href="/" className="ft-logo-link">
            <img src="/white-logo.png" alt="RES+ EXPO 2027" className="ft-logo" />
          </a>
          <p className="ft-date">{t('hero.date')}</p>
          <p className="ft-venue">{t('hero.venue')}</p>

          <div className="ft-ctas">
            <button type="button" className="ft-btn ft-btn--primary" onClick={openVisitor}>
              {t('nav.register')}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <button type="button" className="ft-btn ft-btn--ghost" onClick={openStand}>
              {t('nav.bookStand')}
            </button>
          </div>

          <p className="ft-follow">{t('footer.follow')}</p>
          <div className="ft-socials">
            {SOCIAL_LINKS.map((item) => {
              const { label, path, scale = 1 } = item;
              return (
                <SocialLink key={label} item={item}>
                  <svg viewBox="0 0 24 24" width={18 * scale} height={18 * scale} fill="currentColor" aria-hidden="true">
                    <path d={path} />
                  </svg>
                </SocialLink>
              );
            })}
          </div>
        </div>

        <nav className="ft-col" aria-label={t('footer.quickLinks')}>
          <h3 className="ft-heading">{t('footer.quickLinks')}</h3>
          <ul className="ft-links">
            {quickLinks.map((l) => (
              <li key={l.label}>
                {l.href ? (
                  <a href={l.href}>{l.label}</a>
                ) : (
                  <button type="button" onClick={l.onClick}>{l.label}</button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="ft-col">
          <h3 className="ft-heading">{t('footer.contactUs')}</h3>
          <dl className="ft-contacts">
            {contacts.map((c) => (
              <div key={c.email}>
                <dt>{c.label}</dt>
                <dd><a href={`mailto:${c.email}`}>{c.email}</a></dd>
                {c.extra && (
                  <dd>
                    <button type="button" className="ft-contacts-link" onClick={c.extra.onClick}>
                      {c.extra.label} →
                    </button>
                  </dd>
                )}
              </div>
            ))}
            <div>
              <dt>{t('footer.inqPhone')}</dt>
              {/* Opens a WhatsApp chat with this number instead of a phone call */}
              <dd><a href="https://wa.me/77750266688" target="_blank" rel="noreferrer">+7 775 026 66 88</a></dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="ft-bottom">
        <div className="container ft-bottom-row">
          <p className="ft-copy">
            © 2027 RES+ EXPO. {t('footer.rights')}
            <span className="ft-sep" aria-hidden="true">|</span>
            <a href={`${docPrefix}/policy`}>{t('footer.privacy')}</a>
            <span className="ft-sep" aria-hidden="true">|</span>
            <a href={`${docPrefix}/oferta`}>{t('footer.oferta')}</a>
          </p>
          <button type="button" className="ft-up" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={t('footer.up')}>
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>
        <p className="container ft-disclaimer">{t('footer.disclaimer')}</p>
        {/* Company details (also in the offer and the policy) — change everywhere at once */}
        <p className="container ft-requisites">{t('footer.requisites')}</p>
      </div>
    </footer>
  );
};

export default Footer;
