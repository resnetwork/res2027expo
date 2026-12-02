import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import './Header.css';
import { useLanguage } from '../contexts/LanguageContext';

// Official RES+ EXPO social accounts — single source for the desktop header and the mobile menu.
const SOCIAL_LINKS = [
  {
    label: 'WhatsApp',
    href: 'https://api.whatsapp.com/send/?phone=77750266688&text&type=phone_number&app_absent=0',
    path: 'M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/showcase/resplusexpo/',
    path: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/resplusexpo/',
    path: 'M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/resplusexpo/',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    label: 'Threads',
    href: 'https://www.threads.com/@resplusexpo',
    path: 'M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@resplusexpo',
    path: 'M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z',
  },
  {
    label: 'Telegram',
    href: 'https://t.me/resplusexpo',
    scale: 1.15,
    path: 'M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l-.313 4.672c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.411z',
  },
];

const SocialLinks = ({ className, iconSize, linkClassName = 'social-circle', ariaLabel }) => (
  <div className={className} aria-label={ariaLabel}>
    {SOCIAL_LINKS.map(({ label, href, path, scale = 1 }) => (
      <a key={label} href={href} target="_blank" rel="noreferrer" className={linkClassName} aria-label={label} title={label}>
        <svg width={Math.round(iconSize * scale)} height={Math.round(iconSize * scale)} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={path} />
        </svg>
      </a>
    ))}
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
      label: t('nav.exhibitors'),
      items: [
        { label: t('nav.bookStand'), action: 'stand' },
        { label: t('nav.participate'), href: '/#participate' },
        { label: t('nav.startup'), href: '/#startup-competition' },
        { label: t('nav.partnersList'), href: '/#logos' },
        { label: t('nav.reviews'), href: '/#reviews' },
      ],
    },
    {
      label: t('nav.visitors'),
      items: [
        { label: t('nav.register'), action: 'visitor' },
        { label: t('nav.location'), href: '/#location' },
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
                        onClick={() => (item.action === 'stand' ? handleStandClick() : handleVisitorClick())}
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

