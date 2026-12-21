import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import './Header.css';
import { useLanguage } from '../contexts/LanguageContext';
import SOCIAL_LINKS from '../data/socialLinks';
import SocialLink from './SocialLink';
import { DIRECTIONS, DIRECTION_IDS, getDirectionTexts } from '../data/directions';

// Social icons: the list itself lives in src/data/socialLinks.js (shared with the footer).

const SocialLinks = ({ className, iconSize, linkClassName = 'social-circle', ariaLabel }) => (
  <div className={className} aria-label={ariaLabel}>
    {SOCIAL_LINKS.map((item) => {
      const { label, path, scale = 1 } = item;
      return (
        <SocialLink key={label} item={item} className={linkClassName}>
          <svg width={Math.round(iconSize * scale)} height={Math.round(iconSize * scale)} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={path} />
          </svg>
        </SocialLink>
      );
    })}
  </div>
);

// transparentAtTop (home page only): GITEX-style — at the top of the hero the header has no background,
// no logo and no CTA (the hero shows them big); after scrolling it turns into a solid full-width bar.
// Other pages (gallery, policy…) keep the solid bar all the time.
const Header = ({ onOpenModal, onOpenStand, onOpenVisitor, transparentAtTop = false }) => {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStandClick = () => {
    if (onOpenStand) {
      onOpenStand();
    } else if (onOpenModal) {
      onOpenModal('Забронировать стенд');
    } else {
      window.location.assign('#bookstand');
    }
  };

  // "Become a speaker" opens the same participation form as "Book a stand", with the speaker role preselected
  const handleSpeakerClick = () => {
    if (onOpenStand) {
      onOpenStand('', 'speaker');
    } else {
      window.location.assign('#bookstand');
    }
  };

  const handleVisitorClick = () => {
    if (onOpenVisitor) {
      onOpenVisitor();
    } else {
      window.location.assign('#registration');
    }
  };

  const navGroups = [
    {
      label: t('nav.about'),
      items: [
        { label: t('nav.about'), href: '/#about' },
        { label: t('nav.pastEvent'), href: '/#past-event' },
        { label: t('nav.zones'), href: '/#zones' },
        { label: t('nav.speakers'), href: '/#speakers' },
        { label: t('nav.news'), href: '/#news' },
      ],
    },
    {
      label: getDirectionTexts(language).ui.menu,
      items: DIRECTION_IDS.map((id) => ({ label: DIRECTIONS[id].name, href: `/#${id}` })),
    },
    {
      label: t('nav.exhibitors'),
      items: [
        { label: t('nav.bookStand'), action: 'stand' },
        { label: t('nav.becomeSpeaker'), action: 'speaker' },
        { label: t('nav.startup'), href: '/#startup-competition' },
        { label: t('nav.partnersList'), href: '/#logos' },
        { label: t('nav.reviews'), href: '/#reviews' },
      ],
    },
    {
      label: t('nav.visitors'),
      items: [
        { label: t('nav.register'), action: 'visitor' },
        { label: t('nav.delegates'), href: '/#delegates' },
        { label: t('nav.program2026'), href: '/#program2026' },
        { label: t('nav.program2027'), href: '/#program2027' },
      ],
    },
  ];

  return (
    <>
      <header className={`header ${transparentAtTop && !scrolled ? 'header--top' : 'header--solid'}`}>
      <div className="header-content">
        <div className="header-left">
          <a 
            href="/" 
            className="logo header-lockup" 
            onClick={(e) => {
              if (window.location.pathname === '/' && !window.location.hash) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            title="RES+ EXPO 2027"
          >
            <img src="/white-logo.png" alt="RES+ EXPO 2027" className="header-logo-img" />
            {/* Logo + date lockup (GITEX-style): large over the hero, shrinks smoothly into the bar on scroll */}
            <span className="header-lockup-divider" aria-hidden="true" />
            <span className="header-lockup-date">
              <span className="header-lockup-days">{t('hero.dateDays')}</span>
              <span className="header-lockup-month">
                <span>{t('hero.dateMonth')}</span>
                <span>2027</span>
              </span>
            </span>
          </a>

        </div>

        <div className="header-right">
          <nav className="desktop-nav" aria-label="Main">
            {navGroups.map((group) => (
              <div className="nav-group" key={group.label}>
                <button type="button" className="nav-trigger" aria-haspopup="true">
                  {group.label}
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
                <div className="nav-dropdown">
                  {group.items.map((item) =>
                    item.action ? (
                      <button
                        type="button"
                        key={item.label}
                        className="nav-dropdown-item"
                        onClick={() => {
                          if (item.action === 'stand') handleStandClick();
                          else if (item.action === 'speaker') handleSpeakerClick();
                          else handleVisitorClick();
                        }}
                      >
                        {item.label}
                      </button>
                    ) : (
                      <a key={item.label} className="nav-dropdown-item" href={item.href}>
                        {item.label}
                      </a>
                    )
                  )}
                </div>
              </div>
            ))}
            <a className="nav-link" href="/#footer">{t('nav.contacts')}</a>
          </nav>

          <div className="header-actions">
            <button
              className="btn btn-primary btn-sm header-btn"
              onClick={handleStandClick}
            >
              {t('header.bookStand')}
            </button>

            <div className="language-selector" style={{ position: 'relative' }} 
                 onMouseEnter={() => setLangDropdownOpen(true)}
                 onMouseLeave={() => setLangDropdownOpen(false)}>
              <div className="lang-switch" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {language === 'ru' ? 'RUS' : language === 'kk' ? 'KAZ' : language === 'zh' ? '中文' : 'ENG'}
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              {langDropdownOpen && (
                <div className="lang-dropdown" style={{
                  position: 'absolute', top: '100%', right: '0',
                  backgroundColor: 'white', color: '#333', padding: '10px 0',
                  borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                  display: 'flex', flexDirection: 'column', minWidth: '120px', zIndex: 100
                }}>
                  {[
                    { code: 'kk', label: 'Қазақша' },
                    { code: 'ru', label: 'Русский' },
                    { code: 'en', label: 'English' },
                    { code: 'zh', label: '中文' }
                  ].map(l => (
                    <div 
                      key={l.code} 
                      onClick={() => {
                        setLanguage(l.code);
                        const hash = (window.location.hash || '').toLowerCase();
                        if (hash.startsWith('#registration')) {
                          window.location.hash = `#registration${l.code}`;
                        } else if (hash.startsWith('#bookstand')) {
                          window.location.hash = `#bookstand${l.code}`;
                        }
                      }}
                      style={{ 
                        cursor: 'pointer', fontSize: '14px', fontWeight: '500', 
                        padding: '8px 20px',
                        backgroundColor: language === l.code ? '#f5f5f5' : 'transparent',
                        color: language === l.code ? 'var(--primary-green)' : '#333'
                      }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                      onMouseLeave={(e) => {
                        if (language !== l.code) e.target.style.backgroundColor = 'transparent';
                      }}
                    >
                      {l.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </header>

      {/* Desktop: vertical social rail pinned to the right edge (hidden ≤992px — icons live in the mobile menu) */}
      <SocialLinks className="social-rail" linkClassName="social-rail-link" iconSize={18} ariaLabel="Social media" />

      {/* Mobile Menu Overlay / Drawer - outside <header> to escape transform stacking context */}
      {mobileMenuOpen && (
        <div className="mobile-nav-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-nav-card" onClick={(e) => e.stopPropagation()}>
            {/* Card Header: Logo + Close Button */}
            <div className="mobile-nav-card-top">
              <img src="/white-logo.png" alt="RES+ EXPO 2027" className="mobile-nav-logo" />
              <button 
                type="button" 
                className="mobile-nav-close-btn" 
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Закрыть меню"
              >
                <X size={22} />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="mobile-nav-links">
              <a href="/#about" onClick={() => setMobileMenuOpen(false)}>{t('nav.about')}</a>
              <a href="/#directions" onClick={() => setMobileMenuOpen(false)}>{getDirectionTexts(language).ui.menu}</a>
              <a href="/#delegates" onClick={() => setMobileMenuOpen(false)}>{t('nav.delegates')}</a>
              <a href="/#program2026" onClick={() => setMobileMenuOpen(false)}>{t('nav.program2026')}</a>
              <a href="/#program2027" onClick={() => setMobileMenuOpen(false)}>{t('nav.program2027')}</a>
              <a href="/#reviews" onClick={() => setMobileMenuOpen(false)}>{t('nav.partners')}</a>
              <a href="/#footer" onClick={() => setMobileMenuOpen(false)}>{t('nav.contacts')}</a>
            </nav>

            {/* Action Buttons */}
            <div className="mobile-menu-actions">
              <button 
                className="btn btn-primary mobile-menu-btn-primary"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleStandClick();
                }}
              >
                {t('header.bookStand')}
              </button>
              <button 
                className="btn-register-mobile"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleVisitorClick();
                }}
              >
                {t('header.register') || 'РЕГИСТРАЦИЯ ПОСЕТИТЕЛЕЙ'}
              </button>
              <a 
                href="https://resnetwork.org/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mobile-btn-network"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Globe size={18} />
                <span>RES Network</span>
              </a>
            </div>

            {/* Language Switcher Bar */}
            <div className="mobile-lang-row">
              <span className="mobile-lang-label">Язык / Тіл / Lang:</span>
              <div className="mobile-lang-pills">
                {[
                  { code: 'kk', label: 'ҚАЗ' },
                  { code: 'ru', label: 'РУС' },
                  { code: 'en', label: 'ENG' },
                  { code: 'zh', label: '中文' }
                ].map(l => (
                  <button
                    key={l.code}
                    type="button"
                    className={`mobile-lang-pill ${language === l.code ? 'active' : ''}`}
                    onClick={() => {
                      setLanguage(l.code);
                      const hash = (window.location.hash || '').toLowerCase();
                      if (hash.startsWith('#registration')) {
                        window.location.hash = `#registration${l.code}`;
                      } else if (hash.startsWith('#bookstand')) {
                        window.location.hash = `#bookstand${l.code}`;
                      }
                    }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Social Mini Links */}
            <SocialLinks className="mobile-menu-socials" iconSize={18} />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;

