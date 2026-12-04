import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import './SpeakersSection.css';
import { useLanguage } from '../contexts/LanguageContext';

const speakers = [
  {
    name: 'Ерлан Нысанбаев',
    title: 'Внештатный советник Премьер-Министра Республики Казахстан',
    image: '/speakers/erlan_nysanbaev.jpg'
  },
  {
    name: 'Саясат Нурбек',
    title: 'Министр науки и высшего образования Республики Казахстан',
    image: '/speakers/speaker1.jpeg'
  },
  {
    name: 'Жомарт Алиев',
    title: 'Вице-министр экологии и природных ресурсов Республики Казахстан',
    image: '/speakers/speaker2.jpg'
  },
  {
    name: 'Tomas Lamanauskas',
    title: 'Заместитель Генерального секретаря Международного союза электросвязи (ITU), ООН',
    image: '/speakers/speaker3.jpg'
  },
  {
    name: 'Gayane Minasyan',
    title: 'Региональный менеджер по вопросам окружающей среды, регион Европы и Центральной Азии, Всемирный банк',
    image: '/speakers/speaker4.webp'
  },
  {
    name: 'Rashad Allahverdiyev',
    title: 'Руководитель аппарата Министерства экологии и природных ресурсов Азербайджанской Республики',
    image: '/speakers/speaker5.jpg'
  },
  {
    name: 'Gulnoza Callens',
    title: 'Директор представительства Французского агентства развития (AFD) в Казахстане',
    image: '/speakers/speaker6.jpg'
  },
  {
    name: 'Giorgio Pompilio',
    title: 'Временный поверенный в делах Швейцарии в Республике Казахстан и Республике Таджикистан',
    image: '/speakers/speaker7.jpg'
  },
  {
    name: 'Асель Тасмагамбетова',
    title: 'Основатель Центрально-Азиатского института экологических исследований (ЦАИЭИ)',
    image: '/speakers/speaker8.jpeg'
  },
  {
    name: 'Талгат Торебеков',
    title: 'Директор департамента охраны окружающей среды, Eurasian Resources Group (ERG) в Казахстане',
    image: '/speakers/speaker9.jpeg'
  },
  {
    name: 'Айжан Балабатырова',
    title: 'Председатель правления, ТОО «KAZ Minerals Management»',
    image: '/speakers/speaker10.jpg'
  },
  {
    name: 'Цзоминь У (Ziomin Wu)',
    title: 'Руководитель международного бизнеса, Li Auto',
    image: '/speakers/speaker11.jpeg'
  },
  {
    name: 'Юлия Якупбаева',
    title: 'Председатель Совета по устойчивому развитию, НПП «Атамекен»',
    image: '/speakers/speaker12.webp'
  },
  {
    name: 'Арман Кашкинбеков',
    title: 'Генеральный директор SUNEL Energy Kazakhstan, почётный гендиректор Ассоциации возобновляемой энергетики Казахстана',
    image: '/speakers/speaker13.jpg'
  },
  {
    name: 'Кундус Кырбашева',
    title: 'Председатель Ассоциации зелёных электростанций ВИЭ Кыргызской Республики',
    image: '/speakers/speaker14.jpg'
  },
  {
    name: 'Жулдыз Саулебекова',
    title: 'Генеральный директор, Almaty Air Initiative / Taza Initiative',
    image: '/speakers/speaker15.jpg'
  },
  {
    name: 'Манас Гиждуаниев',
    title: 'Генеральный директор Центра зеленых финансов МФЦА',
    image: '/speakers/speaker16.png'
  }
];

// Speakers (Dec 2026, GITEX-like, in RES style): left two-tone heading + arrows, a scrollable row of
// portrait cards — photo, vertical country/organisation tag, slanted green panel with name and role —
// "All speakers" (expands into a grid) and "Become a speaker" (participation form with the speaker type).
const SpeakersSection = ({ onBecomeSpeaker }) => {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });
  const trackRef = useRef(null);

  const names = t('speakers.names');
  const roles = t('speakers.roles');
  const tags = t('speakers.tags');

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    updateEdges();
    el.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    return () => {
      el.removeEventListener('scroll', updateEdges);
      window.removeEventListener('resize', updateEdges);
    };
  }, [showAll]);

  const scrollByCards = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.spk-card');
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    const max = el.scrollWidth - el.clientWidth;
    const target = Math.max(0, Math.min(max, Math.round(el.scrollLeft + dir * step)));
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  return (
    <section className="spk-section" id="speakers">
      <div className="container">
        <div className="spk-head">
          <h2 className="stats-heading spk-heading">
            <span>{t('speakers.headingMain')}</span>{' '}
            <span className="stats-heading-accent">{t('speakers.headingAccent')}</span>
          </h2>
          {!showAll && (
            <div className="spk-arrows">
              <button type="button" className="spk-arrow" onClick={() => scrollByCards(-1)} disabled={edges.start} aria-label={t('speakers.prev')}>
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button type="button" className="spk-arrow" onClick={() => scrollByCards(1)} disabled={edges.end} aria-label={t('speakers.next')}>
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className={showAll ? 'spk-grid' : 'spk-track'} ref={trackRef}>
          {speakers.map((speaker, idx) => {
            const name = Array.isArray(names) ? names[idx] : speaker.name;
            const role = Array.isArray(roles) ? roles[idx] : speaker.title;
            const tag = Array.isArray(tags) ? tags[idx] : '';
            return (
              <article className="spk-card" key={speaker.image}>
                <img src={speaker.image} alt={name} className="spk-photo" loading="lazy" decoding="async" />
                {tag && <span className="spk-tag">{tag}</span>}
                <div className="spk-info">
                  <h3 className="spk-name">{name}</h3>
                  <p className="spk-role">{role}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="spk-actions">
          <button
            type="button"
            className="deals-btn deals-btn-secondary"
            onClick={() => {
              if (showAll) document.getElementById('speakers')?.scrollIntoView({ behavior: 'smooth' });
              setShowAll(!showAll);
            }}
          >
            {showAll ? t('speakers.hideBtn') : t('speakers.allBtn')}
          </button>
          <button type="button" className="deals-btn deals-btn-primary" onClick={() => onBecomeSpeaker?.()}>
            {t('speakers.becomeBtn')}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SpeakersSection;
