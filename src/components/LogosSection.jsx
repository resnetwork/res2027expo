import React, { useState } from 'react';
import './LogosSection.css';
import partnerData from '../data/partner_logos.json';
import { useLanguage } from '../contexts/LanguageContext';

const LogosCategory = ({ category, t }) => {
  const { name, logos } = category;
  const [showAll, setShowAll] = useState(false);

  // Layout type
  let layoutClass = 'logos-grid-multi';
  if (name === 'ОРГАНИЗАТОРЫ') layoutClass = 'logos-row-organizers';
  else if (logos.length <= 2) layoutClass = 'logos-row-single';
  else if (name === 'GOLDEN SPONSOR') layoutClass = 'logos-row-golden';
  else if (name === 'BRONZE SPONSOR') layoutClass = 'logos-row-bronze';
  else if (name === 'VIP LOUNGE SPONSOR') layoutClass = 'logos-row-vip';
  else if (name === 'OFFICIAL PARTNER') layoutClass = 'logos-grid-official';
  else if (name === 'ECO-SYSTEM ПАРТНЕРЫ' || name === 'Участники' || name.includes('Медиа')) layoutClass = 'logos-grid-5col';

  const isGrid = layoutClass.startsWith('logos-grid');
  // 2 rows initially: desktop has 6 columns (5-col grid) / 8 (others) — see minimal.css; phones have 3.
  const isDesktop = typeof window !== 'undefined' && window.innerWidth > 992;
  const initialCount = isDesktop ? (layoutClass === 'logos-grid-5col' ? 12 : 16) : 9;
  const visibleLogos = (isGrid && logos.length > initialCount && !showAll)
    ? logos.slice(0, initialCount)
    : logos;

  const getTranslatedName = (categoryName) => {
    switch (categoryName) {
      case 'ОРГАНИЗАТОРЫ': return t('logos.organizers') || categoryName;
      case 'Exclusive Eco-Mobility Партнер': return t('logos.exclusive') || categoryName;
      case 'ECO-SYSTEM ПАРТНЕРЫ': return t('logos.ecosystem') || categoryName;
      case 'Участники': return t('logos.participants') || categoryName;
      case 'Медиа партнеры': return t('logos.media') || categoryName;
      case 'GOLDEN SPONSOR': return t('logos.golden') || categoryName;
      case 'BRONZE SPONSOR': return t('logos.bronze') || categoryName;
      case 'ASTANA ECO FILM SPONSOR': return t('logos.astanaEcoFilm') || categoryName;
      case 'ECO STARTUP COMPETITION SPONSOR': return t('logos.ecoStartup') || categoryName;
      case 'VIP LOUNGE SPONSOR': return t('logos.vipLounge') || categoryName;
      case 'OFFICIAL PARTNER': return t('logos.officialPartner') || categoryName;
      default: return categoryName;
    }
  };

  return (
    <div className="logos-category">
      <h3 className="category-title">{getTranslatedName(name)}</h3>
      <div className={layoutClass}>
        {visibleLogos.map((logo, idx) => (
          <div key={idx} className="logo-card">
            {logo.url && logo.url !== '#' ? (
              <a href={logo.url} target="_blank" rel="noopener noreferrer">
                <img src={logo.image} alt={`${name} ${idx + 1}`} loading="lazy" />
              </a>
            ) : (
              <img src={logo.image} alt={`${name} ${idx + 1}`} loading="lazy" />
            )}
          </div>
        ))}
      </div>
      {isGrid && logos.length > initialCount && (
        <button className="show-more-btn" onClick={() => setShowAll(!showAll)}>
          {showAll ? t('logos.hide') : t('logos.showMore')}
        </button>
      )}
    </div>
  );
};

// Categories with 1–2 logos (e.g. single sponsors) sit side by side in one row instead of one row each.
const isSmallCategory = (category) => category.name !== 'ОРГАНИЗАТОРЫ' && category.logos.length <= 2;

const groupCategories = (categories) =>
  categories.reduce((groups, category, i) => {
    const last = groups[groups.length - 1];
    if (isSmallCategory(category) && last?.small) last.items.push({ category, i });
    else groups.push({ small: isSmallCategory(category), items: [{ category, i }] });
    return groups;
  }, []);

const LogosSection = () => {
  const { t } = useLanguage();
  return (
    <section className="logos-section section-padding" id="logos">
      <div className="logos-container">
        {groupCategories(partnerData).map((group) =>
          group.small && group.items.length > 1 ? (
            <div key={group.items[0].i} className="logos-small-row">
              {group.items.map(({ category, i }) => (
                <LogosCategory key={i} category={category} t={t} />
              ))}
            </div>
          ) : (
            group.items.map(({ category, i }) => <LogosCategory key={i} category={category} t={t} />)
          )
        )}
      </div>
    </section>
  );
};

export default LogosSection;
