import React, { useEffect, useRef, useState } from 'react';
import { CalendarDays, Check, ChevronDown, FileDown, MapPin } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import { useLanguage } from '../contexts/LanguageContext';
import { DIRECTIONS, DIRECTION_IDS, JOIN_PHOTO, getDirectionTexts } from '../data/directions';
import './Directions.css';

// Page of one industry direction: #res, #bat, #wama, #forum (Dec 2026, from the user's mockup).
// Texts, figures and photos live in src/data/directions.js; blocks without data are skipped.
//
// What a section shows on the stands is listed item by item: items are split by ';' when an item itself
// has commas, otherwise by commas (Chinese: 、).
const splitItems = (desc) =>
  desc
    .split(desc.includes(';') || desc.includes('；') ? /[;；]\s*/ : /[,、]\s*/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1));

const DirectionPage = ({ id, onOpenModal, onOpenStand, onOpenVisitor }) => {
  const { t, language } = useLanguage();
  const texts = getDirectionTexts(language);
  const { ui } = texts;
  const d = texts[id];
  const { name, photo, groupPhotos, sectionPhotos = {}, stands } = DIRECTIONS[id];
  const [lead, ...figures] = d.market;
  const pageRef = useRef(null);
  // numbered sections of this direction (the forum has topics without numbers and keeps the plain list)
  const sections = d.groups.flatMap((group, gi) =>
    group.items.filter(({ n }) => n).map((item) => ({ ...item, group: group.title, photo: sectionPhotos[item.n] || groupPhotos[gi] }))
  );
  const [openSection, setOpenSection] = useState(sections[0]?.n);
  const current = sections.find(({ n }) => n === openSection) || sections[0];
  const deckHref = `mailto:office@res-expo.com?subject=${encodeURIComponent(t('about.deals_deck_subject'))}`;

  // The switcher sits right under the fixed header: keep its top padding equal to the header height
  // (the header is taller with the date lockup and shorter on phones).
  useEffect(() => {
    const header = document.querySelector('.header');
    const page = pageRef.current;
    if (!header || !page || typeof ResizeObserver === 'undefined') return undefined;
    const sync = () => page.style.setProperty('--hdr', `${Math.round(header.getBoundingClientRect().height)}px`);
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const previous = document.title;
    document.title = id === 'res' ? 'RES+ EXPO 2027' : `${name} | RES+ EXPO 2027`;
    return () => {
      document.title = previous;
    };
  }, [id, name]);

  const bookStand = () => onOpenStand();

  return (
    <div className={`dp dir--${id}`} ref={pageRef}>
      <Header onOpenModal={onOpenModal} onOpenStand={onOpenStand} onOpenVisitor={onOpenVisitor} />

      <main>
        {/* switcher between the four directions: tiles in each direction's colour; the current one
            is a tab that runs straight into the hero of the same colour */}
        <nav className="dp-switch" aria-label={ui.menu}>
          <div className="container dp-switch-row">
            {DIRECTION_IDS.map((other) => (
              <a
                key={other}
                href={`#${other}`}
                className={`dp-switch-tile dir--${other}`}
                aria-current={other === id ? 'page' : undefined}
              >
                <strong>{DIRECTIONS[other].name}</strong>
                <span>{ui.short[other]}</span>
              </a>
            ))}
          </div>
        </nav>

        <section className="dp-hero">
          <div className="dp-hero-photo">
            <img src={photo} alt="" width="1400" height="933" />
          </div>
          <div className="container">
            <div className="dp-hero-text">
              <h1 className="dp-title">{name}</h1>
              <p className="dp-tagline">{d.tagline}</p>
              <p className="dp-intro">{d.text}</p>
              <ul className="dp-facts">
                <li>
                  <CalendarDays size={18} aria-hidden="true" />
                  {t('hero.date')}
                </li>
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  {t('hero.venue')}
                </li>
              </ul>
              <div className="dp-actions">
                <button type="button" className="dp-btn dp-btn--main" onClick={bookStand}>{t('nav.bookStand')}</button>
                <button type="button" className="dp-btn dp-btn--ghost" onClick={onOpenVisitor}>{t('nav.register')}</button>
              </div>
            </div>
          </div>
        </section>

        <section className="dp-section">
          <div className="container">
            <h2 className="dir-heading">{ui.market}</h2>
            <dl className="dp-market">
              <div className="dp-market-lead">
                <dt>{lead.label}</dt>
                <dd>{lead.num}</dd>
              </div>
              <div className="dp-market-rest">
                {figures.map(({ num, label }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{num}</dd>
                  </div>
                ))}
              </div>
            </dl>
            {d.source && <p className="dp-source">{d.source}</p>}
          </div>
        </section>

        <section className="dp-section dp-section--tint">
          <div className="container">
            <h2 className="dir-heading">{d.sectionsTitle || `${ui.sections} ${d.range}`}</h2>
            {sections.length > 0 ? (
              // list of sections on the left, the chosen one on the right with its photo and what is on the stands;
              // on phones the chosen section opens right under its name
              <div className="dp-explorer" style={{ '--rows': sections.length + d.groups.filter((g) => g.title).length }}>
                {sections.map((section, i) => {
                  const open = section.n === current.n;
                  const groupStart = section.group && section.group !== sections[i - 1]?.group;
                  return (
                    <React.Fragment key={section.n}>
                      {groupStart && <p className="dp-explorer-group">{section.group}</p>}
                      <button
                        type="button"
                        className="dp-explorer-item"
                        aria-expanded={open}
                        aria-controls="dp-section-panel"
                        onClick={() => setOpenSection(section.n)}
                      >
                        <span className="dp-explorer-num">{section.n}</span>
                        <span className="dp-explorer-name">{section.title}</span>
                        <ChevronDown className="dp-explorer-chevron" size={22} aria-hidden="true" />
                      </button>
                      {open && (
                        <div className="dp-explorer-panel" id="dp-section-panel">
                          <img key={section.photo} src={section.photo} alt="" width="1400" height="933" loading="lazy" decoding="async" />
                          <div className="dp-explorer-body">
                            <h3>
                              <span>{section.n}</span> {section.title}
                            </h3>
                            <p className="dp-explorer-caption">{ui.onStands}</p>
                            <ul>
                              {splitItems(section.desc).map((item) => (
                                <li key={item}>
                                  <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                            <button type="button" className="dp-btn dp-btn--solid" onClick={bookStand}>
                              {ui.bookIn.replace('{n}', section.n)}
                            </button>
                          </div>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            ) : (
              d.groups.map((group, i) => (
                <div className="dp-group" key={group.title || i}>
                  {group.title && <h3 className="dp-group-title">{group.title}</h3>}
                  <ul className="dp-tags dp-tags--big">
                    {group.items.map(({ title }) => (
                      <li key={title}>{title}</li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        </section>

        {d.formats && (
          <section className="dp-section">
            <div className="container dp-split">
              <h2 className="dir-heading">{ui.formats}</h2>
              <ul className="dp-formats">
                {d.formats.map(({ title, desc }) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <p>{desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {d.special && (
          <section className="dp-special" id="aral-caspian">
            <div className="container dp-special-grid">
              <div>
                <h2 className="dir-heading">{d.special.title}</h2>
                <p>{d.special.text}</p>
                <button type="button" className="dp-btn dp-btn--main" onClick={bookStand}>{d.special.cta}</button>
              </div>
              <ul>
                {d.special.topics.map(({ title, ref }) => (
                  <li key={title}>
                    <span>{title}</span>
                    <small>{`${ref.includes(',') ? ui.sectionRef : ui.sectionRefOne} ${ref}`}</small>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* exhibitors first: the page sells stands. Photo of the B2B meetings of 2026, results of 2026 and
            who will come to the stand, then a light strip for visitors */}
        <section className="dp-join">
          <div className="dp-join-photo">
            <img src={JOIN_PHOTO} alt="" width="1400" height="933" loading="lazy" decoding="async" />
          </div>
          <div className="container">
            <div className="dp-join-content">
              <p className="dp-join-eyebrow">{ui.forExhibitors}</p>
              <h2 className="dp-join-title">{ui.joinHead}</h2>

              <p className="dp-join-caption">{ui.joinFigures}</p>
              <dl className="dp-join-figures">
                {['stat1', 'stat_b2b', 'stat_countries'].map((key) => (
                  <div key={key}>
                    <dt>{t(`about.${key}_desc`)}</dt>
                    <dd>{t(`about.${key}_num`)}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="dp-join-subtitle">{ui.exhibitHead}</h3>
              <ul className="dp-join-list">
                {d.visit.map((item) => (
                  <li key={item}>
                    <Check size={20} strokeWidth={2.5} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="dp-actions">
                <button type="button" className="dp-btn dp-btn--main" onClick={bookStand}>{t('nav.bookStand')}</button>
                <a className="dp-btn dp-btn--ghost" href={deckHref}>
                  <FileDown size={18} aria-hidden="true" />
                  {t('about.deals_btn_deck')}
                </a>
              </div>
              <p className="dp-join-note">{ui.exhibitNote}</p>
            </div>
          </div>
        </section>

        <section className="dp-section dp-section--visit">
          <div className="container">
            <div className="dp-visit">
              <div>
                <p className="dp-visit-eyebrow">{ui.forVisitors}</p>
                <h2 className="dp-visit-title">{ui.visitHead}</h2>
              </div>
              <ul>
                {d.exhibit.map((item) => (
                  <li key={item}>
                    <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="dp-visit-action">
                <p>{ui.visitNote}</p>
                <button type="button" className="dp-btn dp-btn--solid" onClick={onOpenVisitor}>{t('nav.register')}</button>
              </div>
            </div>
          </div>
        </section>

        <section className="dp-section dp-section--last">
          <div className="container">
            <h2 className="dir-heading">{ui.stands}</h2>
            <div className={`dp-stands dp-stands--${stands.length}`}>
              {stands.map(({ src, name: company }, i) => (
                <figure key={src}>
                  <img src={src} alt="" width="1400" height="933" loading="lazy" decoding="async" />
                  <figcaption>
                    <strong>{company}</strong>
                    {d.stands[i]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenModal={onOpenModal} onOpenStand={onOpenStand} onOpenVisitor={onOpenVisitor} />
    </div>
  );
};

export default DirectionPage;
