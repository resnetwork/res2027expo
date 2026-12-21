import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BadgeSection from './components/BadgeSection';
import StatsSection from './components/StatsSection';
import DirectionsSection from './components/DirectionsSection';
import DealsSection from './components/DealsSection';
import ThematicZones from './components/ThematicZones';
import PastEventSection from './components/PastEventSection';
import SpeakersSection from './components/SpeakersSection';
import ReviewsSection from './components/ReviewsSection';
import PartnersInvite from './components/PartnersInvite';
import StartupCompetitionSection from './components/StartupCompetitionSection';
import LogosSection from './components/LogosSection';
import DelegatesSection from './components/DelegatesSection';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer';

import ParticipationPage from './components/ParticipationPage';
import VisitorRegistrationModal from './components/VisitorRegistrationModal';
import RegistrationChoice from './components/RegistrationChoice';
import { REG_TYPES } from './data/registration';

import PolicyPage from './components/PolicyPage';
import OfertaPage from './components/OfertaPage';
import GalleryPage from './components/GalleryPage';
import ProgramPage from './components/ProgramPage';
import DirectionPage from './components/DirectionPage';
import PaymentResultPage from './components/PaymentResultPage';
import { useLanguage } from './contexts/LanguageContext';

function App() {
  const { language, setLanguage } = useLanguage();
  const [isStandPage, setIsStandPage] = useState(false);
  const [isGalleryPage, setIsGalleryPage] = useState(false);
  const [standArea, setStandArea] = useState('');
  const [participationRole, setParticipationRole] = useState('stand');
  const [isVisitorModalOpen, setIsVisitorModalOpen] = useState(false);
  // Registration: null = choice page (#registrationru), or 'visitor' | 'buyer' | 'media' (#registration-buyer-ru)
  const [registrationType, setRegistrationType] = useState(null);
  // Programme pages from the header "Visitors" menu: '2026' (#program2026), '2027' (#program2027) or null
  const [programYear, setProgramYear] = useState(null);
  // Industry direction pages: 'res' | 'bat' | 'wama' | 'forum' (#wama, with a language: #wama-en) or null
  const [direction, setDirection] = useState(null);
  const homeScroll = useRef(0); // where the home page was when a direction was opened from it
  const prevDirection = useRef(null);
  // Return from Robokassa: { status: 'success' | 'fail' | 'pending', orderId } (#payment-success-ru-1001) or null
  const [paymentResult, setPaymentResult] = useState(null);
  
  // /en/policy, /kk/oferta … — те же страницы, язык берётся из адреса (см. LanguageContext)
  const langPageMatch = window.location.pathname.match(/^\/(ru|kk|en|zh)\/(policy|oferta)\/?$/);
  const currentPath = langPageMatch ? `/${langPageMatch[2]}` : window.location.pathname;

  // Если на /en/policy переключили язык — адрес меняется вместе с ним (ru → /policy)
  useEffect(() => {
    const m = window.location.pathname.match(/^\/(ru|kk|en|zh)\/(policy|oferta)\/?$/);
    if (m && m[1] !== language) {
      const next = language === 'ru' ? `/${m[2]}` : `/${language}/${m[2]}`;
      window.history.replaceState(null, '', next + window.location.search + window.location.hash);
    }
  }, [language]);

  // Leaving a direction page for the home page: go to the anchor from the link (/#zones), or, on "Back", to the same place
  useEffect(() => {
    if (prevDirection.current && !direction) {
      const anchor = window.location.hash.slice(1);
      const target = anchor && document.getElementById(anchor);
      if (target) target.scrollIntoView();
      else if (!anchor) window.scrollTo({ top: homeScroll.current });
    }
    prevDirection.current = direction;
  }, [direction]);

  const handleOpenGallery = () => {
    setIsGalleryPage(true);
    setIsStandPage(false);
    setIsVisitorModalOpen(false);
    const langSuffix = language === 'kk' ? 'kk' : language === 'en' ? 'en' : language === 'zh' ? 'zh' : 'ru';
    window.location.hash = `#gallery${langSuffix}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseGallery = () => {
    setIsGalleryPage(false);
    const cleanUrl = window.location.pathname === '/gallery' ? '/' : window.location.pathname + window.location.search;
    window.history.pushState(null, '', cleanUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseProgram = () => {
    setProgramYear(null);
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0 });
  };

  const handleClosePayment = () => {
    setPaymentResult(null);
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0 });
  };

  // "Try again" after a failed payment: back to the delegate packages block
  const handleRetryPayment = () => {
    setPaymentResult(null);
    window.history.pushState(null, '', '/#delegates');
    setTimeout(() => document.getElementById('delegates')?.scrollIntoView(), 50);
  };

  const handleOpenStand = (area = '', role = 'stand') => {
    if (typeof area === 'string' && area) setStandArea(area);
    setParticipationRole(role);
    setIsStandPage(true);
    setIsGalleryPage(false);
    setIsVisitorModalOpen(false);
    const langSuffix = language === 'kk' ? 'kk' : language === 'en' ? 'en' : language === 'zh' ? 'zh' : 'ru';
    window.location.hash = `#bookstand${langSuffix}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseStand = () => {
    setIsStandPage(false);
    // Remove #bookstand from URL without page reload
    const cleanUrl = window.location.pathname + window.location.search;
    window.history.pushState(null, '', cleanUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // type: 'visitor' | 'buyer' | 'media' opens that form; anything else (a click event too) opens the choice page
  const handleOpenVisitor = (type) => {
    const regType = typeof type === 'string' && REG_TYPES.includes(type) ? type : null;
    setIsVisitorModalOpen(true);
    setRegistrationType(regType);
    const langSuffix = language === 'kk' ? 'kk' : language === 'en' ? 'en' : language === 'zh' ? 'zh' : 'ru';
    window.location.hash = regType ? `#registration-${regType}-${langSuffix}` : `#registration${langSuffix}`;
    window.scrollTo({ top: 0 });
  };

  const handleBackToRegistrationChoice = () => handleOpenVisitor(null);

  const handleCloseVisitor = () => {
    setIsVisitorModalOpen(false);
    const hash = (window.location.hash || '').toLowerCase();
    if (
      hash === '#registration' ||
      hash.startsWith('#registration') ||
      hash === '#visitor' ||
      hash === '#preregistration'
    ) {
      const cleanUrl = window.location.pathname + window.location.search;
      window.history.replaceState(null, '', cleanUrl);
    }
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const checkHashAndParams = () => {
      const hash = (window.location.hash || '').toLowerCase();
      const search = window.location.search;
      const params = new URLSearchParams(search);

      // Check if area was specified in query or hash (e.g. #bookstand?area=18 or #bookstand&area=18)
      let areaParam = params.get('area') || '';
      if (!areaParam && hash.includes('area=')) {
        const match = hash.match(/area=([0-9.]+)/i);
        if (match) areaParam = match[1];
      }

      const isStandHash =
        hash === '#bookstand' ||
        hash.startsWith('#bookstand') ||
        hash === '#book-stand' ||
        hash.startsWith('#book-stand') ||
        hash === '#stand' ||
        hash === '#booking' ||
        currentPath === '/bookstand' ||
        params.has('bookstand') ||
        params.get('modal') === 'bookstand' ||
        params.get('modal') === 'stand';

      const isGalleryHash =
        hash === '#gallery' ||
        hash.startsWith('#gallery') ||
        currentPath === '/gallery' ||
        params.has('gallery');

      const isVisitorHash =
        hash === '#registration' ||
        hash.startsWith('#registration') ||
        hash === '#visitor' ||
        hash === '#preregistration';

      const paymentMatch = hash.match(/^#payment-(success|fail|pending)(?:-(ru|kk|en|zh))?(?:-(\d{1,12}))?$/);
      if (paymentMatch) {
        if (paymentMatch[2]) setLanguage(paymentMatch[2]);
        setPaymentResult({ status: paymentMatch[1], orderId: paymentMatch[3] || '' });
        window.scrollTo({ top: 0 });
      } else {
        setPaymentResult(null);
      }

      const programMatch = hash.match(/^#program-?(2026|2027)/);
      if (programMatch && !isStandHash && !isGalleryHash && !isVisitorHash) {
        setProgramYear(programMatch[1]);
        window.scrollTo({ top: 0 });
      } else {
        setProgramYear(null);
      }

      const directionMatch = hash.match(/^#(res|bat|wama|forum)(?:-(ru|kk|en|zh))?$/);
      if (directionMatch) {
        if (directionMatch[2]) setLanguage(directionMatch[2]);
        setDirection(directionMatch[1]);
        window.scrollTo({ top: 0 });
      } else {
        setDirection(null);
      }

      if (isStandHash) {
        if (hash.includes('bookstandru')) {
          setLanguage('ru');
        } else if (hash.includes('bookstandkk') || hash.includes('bookstandkz')) {
          setLanguage('kk');
        } else if (hash.includes('bookstanden')) {
          setLanguage('en');
        } else if (hash.includes('bookstandzh') || hash.includes('bookstandcn')) {
          setLanguage('zh');
        }

        if (areaParam) setStandArea(areaParam);
        setIsStandPage(true);
        setIsGalleryPage(false);
        setIsVisitorModalOpen(false);
      } else {
        setIsStandPage(false);
      }

      if (isGalleryHash) {
        if (hash.includes('galleryru')) {
          setLanguage('ru');
        } else if (hash.includes('gallerykk') || hash.includes('gallerykz')) {
          setLanguage('kk');
        } else if (hash.includes('galleryen')) {
          setLanguage('en');
        } else if (hash.includes('galleryzh') || hash.includes('gallerycn')) {
          setLanguage('zh');
        }
        setIsGalleryPage(true);
        setIsStandPage(false);
        setIsVisitorModalOpen(false);
      } else {
        setIsGalleryPage(false);
      }

      if (isVisitorHash) {
        if (hash.includes('registrationru')) {
          setLanguage('ru');
        } else if (hash.includes('registrationkk') || hash.includes('registrationkz')) {
          setLanguage('kk');
        } else if (hash.includes('registrationen')) {
          setLanguage('en');
        } else if (hash.includes('registrationzh') || hash.includes('registrationcn')) {
          setLanguage('zh');
        }
        const typeMatch = hash.match(/^#registration-(visitor|buyer|media)(?:-(ru|kk|en|zh))?$/);
        if (typeMatch?.[2]) setLanguage(typeMatch[2]);
        setRegistrationType(typeMatch ? typeMatch[1] : null);
        setIsVisitorModalOpen(true);
      } else if (!isStandHash && !isGalleryHash) {
        setIsVisitorModalOpen(false);
      }
    };

    checkHashAndParams();
    window.addEventListener('hashchange', checkHashAndParams);
    window.addEventListener('popstate', checkHashAndParams);
    return () => {
      window.removeEventListener('hashchange', checkHashAndParams);
      window.removeEventListener('popstate', checkHashAndParams);
    };
  }, [currentPath]);

  // Visitor pre-registration — a separate page now (Dec 2026, GITEX-like), not a modal
  if (isVisitorModalOpen) {
    if (!registrationType) {
      return <RegistrationChoice onSelect={handleOpenVisitor} onClose={handleCloseVisitor} />;
    }
    return (
      <VisitorRegistrationModal
        key={registrationType}
        isOpen
        type={registrationType}
        onClose={handleCloseVisitor}
        onBackToChoice={handleBackToRegistrationChoice}
        onSwitchType={handleOpenVisitor}
        onOpenMediaPartner={() => handleOpenStand('', 'media')}
      />
    );
  }

  // Policy Page
  if (currentPath === '/policy') {
    return (
      <PolicyPage
        onOpenModal={handleOpenStand}
        onOpenStand={handleOpenStand}
        onOpenVisitor={handleOpenVisitor}
      />
    );
  }

  // Oferta Page
  if (currentPath === '/oferta') {
    return (
      <OfertaPage
        onOpenModal={handleOpenStand}
        onOpenStand={handleOpenStand}
        onOpenVisitor={handleOpenVisitor}
      />
    );
  }

  // Dedicated Gallery Full Page (#gallery or /gallery)
  if (isGalleryPage) {
    return (
      <GalleryPage
        onBackToHome={handleCloseGallery}
        onOpenModal={handleOpenStand}
        onOpenStand={handleOpenStand}
        onOpenVisitor={handleOpenVisitor}
      />
    );
  }

  // Return from Robokassa (#payment-success-ru-1001 etc.)
  if (paymentResult) {
    return (
      <PaymentResultPage
        status={paymentResult.status}
        orderId={paymentResult.orderId}
        onBackToHome={handleClosePayment}
        onRetry={handleRetryPayment}
        onOpenModal={handleOpenStand}
        onOpenStand={handleOpenStand}
        onOpenVisitor={handleOpenVisitor}
      />
    );
  }

  // Programme pages (#program2026, #program2027) — "information will come later" for now
  if (programYear) {
    return (
      <ProgramPage
        year={programYear}
        onBackToHome={handleCloseProgram}
        onOpenModal={handleOpenStand}
        onOpenStand={handleOpenStand}
        onOpenVisitor={handleOpenVisitor}
      />
    );
  }

  // Industry direction pages (#res, #bat, #wama, #forum)
  if (direction) {
    return (
      <DirectionPage
        id={direction}
        onOpenModal={handleOpenStand}
        onOpenStand={handleOpenStand}
        onOpenVisitor={handleOpenVisitor}
      />
    );
  }

  // Dedicated Participation / Stand Booking Full Page (#bookstand or /bookstand)
  if (isStandPage) {
    return (
      <ParticipationPage
        onBackToHome={handleCloseStand}
        initialArea={standArea}
        initialRole={participationRole}
      />
    );
  }

  // Main Landing Page
  return (
    <div className="app-container">
      <Header
        onOpenModal={handleOpenStand}
        onOpenStand={handleOpenStand}
        onOpenVisitor={handleOpenVisitor}
        transparentAtTop
      />
      <main>
        <HeroSection
          onOpenModal={handleOpenStand}
          onOpenStand={handleOpenStand}
          onOpenVisitor={handleOpenVisitor}
        />
        <StatsSection />
        <DirectionsSection onOpen={() => { homeScroll.current = window.scrollY; }} />
        <DealsSection onOpenStand={handleOpenStand} />
        <PastEventSection onOpenGallery={handleOpenGallery} />
        <ThematicZones onOpenStand={handleOpenStand} />
        <DelegatesSection />
        <SpeakersSection onBecomeSpeaker={() => handleOpenStand('', 'speaker')} />
        <ReviewsSection />
        <BadgeSection />
        <PartnersInvite />
        <StartupCompetitionSection onOpenStand={handleOpenStand} />
        <LogosSection />
        <NewsSection />
      </main>
      <Footer
        onOpenModal={handleOpenStand}
        onOpenStand={handleOpenStand}
        onOpenVisitor={handleOpenVisitor}
      />

    </div>
  );
}

export default App;
