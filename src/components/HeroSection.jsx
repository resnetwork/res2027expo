import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, MapPin } from 'lucide-react';
import './HeroSection.css';
import { useLanguage } from '../contexts/LanguageContext';

const OPENING_TIME = new Date('2027-05-05T00:00:00').getTime();

const getTimeLeft = () => {
  const difference = Math.max(OPENING_TIME - Date.now(), 0);
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
  };
};

const HeroSection = ({ onOpenModal, onOpenStand, onOpenVisitor }) => {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [scale, setScale] = useState(1.35);
  const iframeRef = useRef(null);
  const containerRef = useRef(null);

  const sendCommand = (func, args = []) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({
          event: 'command',
          func,
          args: Array.isArray(args) ? args : [args]
        }),
        '*'
      );
    }
  };

  const enforceQuality = () => {
    sendCommand('setPlaybackQuality', ['hd1080']);
    sendCommand('setPlaybackQualityRange', ['hd1080', 'hd1080']);
    sendCommand('setPlaybackQualityRange', ['hd1080', 'highres']);
    sendCommand('setSuggestedQuality', ['hd1080']);
  };

  const togglePlay = () => {
    const nextState = !playing;
    setPlaying(nextState);
    sendCommand(nextState ? 'playVideo' : 'pauseVideo');
  };

  const toggleMute = () => {
    const nextMute = !muted;
    setMuted(nextMute);
    sendCommand(nextMute ? 'mute' : 'unMute');
  };
  // Countdown to the opening; computed on first render too, so it never flashes "00".
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      const next = getTimeLeft();
      setTimeLeft(next);
      if (!next.days && !next.hours && !next.minutes && !next.seconds) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const hasStartedPlaying = useRef(false);

  useEffect(() => {
    // Dynamic scale calculation to fit 1920x1080 viewport into container with ~35% extra zoom to crop YouTube chrome
    const updateScale = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      if (!clientWidth || !clientHeight) return;
      const s = Math.max(clientWidth / 1920, clientHeight / 1080) * 1.35;
      setScale(s);
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (containerRef.current) {
      ro.observe(containerRef.current);
    }
    window.addEventListener('resize', updateScale);

    // Listen to YouTube IFrame API messages to know when video actually starts playing
    const handleMessage = (event) => {
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (!data) return;

        if (data.event === 'onReady' || data.event === 'initialDelivery') {
          enforceQuality();
        }

        // YouTube API sends info: 1 or playerState: 1 when playing
        if (data.info === 1 || (data.event === 'onStateChange' && data.info === 1) || data.info?.playerState === 1) {
          enforceQuality();
          if (!hasStartedPlaying.current) {
            hasStartedPlaying.current = true;
            setIsVideoPlaying(true);
            // Restart video from beginning so user doesn't miss the first seconds during load
            sendCommand('seekTo', [0, true]);
          }
        }
      } catch (e) {
        // ignore parsing errors from non-json messages
      }
    };
    window.addEventListener('message', handleMessage);

    // Initial quality enforcement timeouts
    const qTimer1 = setTimeout(enforceQuality, 400);
    const qTimer2 = setTimeout(enforceQuality, 1200);
    const qTimer3 = setTimeout(enforceQuality, 2500);

    // Fallback: reveal after 3.5s in case postMessage is blocked
    const fallbackTimer = setTimeout(() => {
      if (!hasStartedPlaying.current) {
        hasStartedPlaying.current = true;
        setIsVideoPlaying(true);
        enforceQuality();
      }
    }, 3500);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateScale);
      window.removeEventListener('message', handleMessage);
      clearTimeout(qTimer1);
      clearTimeout(qTimer2);
      clearTimeout(qTimer3);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <>
      <section className="hero-slush">
        
        {/* Background Video Elements */}
        <div className="video-scale-wrapper" ref={containerRef}>
          <iframe
            ref={iframeRef}
            width="1920"
            height="1080"
            src="https://www.youtube.com/embed/y8pZx1hrPmI?autoplay=1&mute=1&loop=1&playlist=y8pZx1hrPmI&controls=0&showinfo=0&rel=0&modestbranding=1&enablejsapi=1&playsinline=1&disablekb=1&iv_load_policy=3&vq=hd1080"
            title="RES+ EXPO 2027 Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="hero-iframe"
            style={{
              transform: `translate(-50%, -50%) scale(${scale})`
            }}
          />
        </div>
        
        <div className={`video-loading-cover ${isVideoPlaying ? 'fade-out' : ''}`}>
          <div className="video-spinner"></div>
        </div>
        
        <div className="video-blocker" onClick={togglePlay}></div>

        {/* Dark overlay for readability */}
        <div className="hero-overlay"></div>

        {/* Foreground Content — GITEX-style layout: logo + big date, accent line, headline, square CTAs */}
        <div className="hero-content-slush hero-gx">
          <div className="gx-main">
            <div className="gx-lockup">
              <img src="/white-logo.png" alt="RES+ EXPO" className="gx-logo" />
              <span className="gx-divider" aria-hidden="true" />
              <time className="gx-date" dateTime="2027-05-05">
                <span className="gx-date-days">{t('hero.dateDays')}</span>
                <span className="gx-date-month">
                  <span>{t('hero.dateMonth')}</span>
                  <span>2027</span>
                </span>
              </time>
            </div>

            <p className="gx-initiative">{t('hero.initiative')}</p>

            <h1 className="gx-title">
              <span className="gx-title-main">{t('hero.titleMain')}</span>{' '}
              <span className="gx-title-accent">{t('hero.titleAccent')}</span>
            </h1>

            <p className="gx-subtitle">{t('hero.subtitle')}</p>
            <p className="gx-venue">
              <MapPin size={18} aria-hidden="true" />
              {t('hero.venue')}
            </p>

            {/* Partner logos, like "Hosted by / In partnership with" on gitexcac.com (no captions) */}
            <div className="gx-logos">
              <img src="/hero-logos/kazakhstan-emblem.png" alt="Государственный герб Республики Казахстан" className="gx-logo-emblem" />
              <img src="/hero-logos/un-emblem.png" alt="Организация Объединённых Наций" className="gx-logo-un" />
              <img src="/hero-logos/igtic.png" alt="IGTIC" className="gx-logo-igtic" />
            </div>

            <div className="gx-actions">
              <button
                className="gx-btn gx-btn-primary"
                onClick={() => {
                  if (onOpenStand) onOpenStand();
                  else if (onOpenModal) onOpenModal('Забронировать стенд');
                  else window.location.hash = '#bookstand';
                }}
              >
                {t('hero.bookStand')}
              </button>
              <button
                className="gx-btn gx-btn-secondary"
                onClick={() => {
                  if (onOpenVisitor) onOpenVisitor();
                  else window.location.hash = '#registration';
                }}
              >
                {t('hero.registerVisitor') || 'РЕГИСТРАЦИЯ ПОСЕТИТЕЛЕЙ'}
              </button>
            </div>
          </div>

          <div className="gx-bottom">
            <div className="gx-countdown">
              {[
                [timeLeft.days, 'hero.days'],
                [timeLeft.hours, 'hero.hours'],
                [timeLeft.minutes, 'hero.minutes'],
                [timeLeft.seconds, 'hero.seconds'],
              ].map(([value, label]) => (
                <div className="gx-count" key={label}>
                  <span className="gx-count-num">{String(value).padStart(2, '0')}</span>
                  <span className="gx-count-label">{t(label)}</span>
                </div>
              ))}
            </div>

            <div className="hero-video-controls">
              <button className="control-btn" onClick={togglePlay} aria-label="Воспроизвести / Пауза">
                {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
              </button>
              <button className="control-btn" onClick={toggleMute} aria-label="Звук">
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
