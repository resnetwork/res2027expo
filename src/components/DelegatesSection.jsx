import React, { useCallback, useState } from 'react';
import { Check, Minus, ArrowRight } from 'lucide-react';
import './DelegatesSection.css';
import { useLanguage } from '../contexts/LanguageContext';
import CheckoutModal from './CheckoutModal';
import RobokassaLogo from './RobokassaLogo';
import { PRODUCTS, PACKAGE_IDS, isEarlyBird, withVat } from '../data/pricing';

// Delegate packages + RES Networking Gala Dinner ticket (Dec 2026).
// Content: "Comparison of delegate packages" (RES+ EXPO 2027); the "industry roundtable seat" row was dropped
// on purpose. Prices in src/data/pricing.js are per participant for 3 days, in tenge, WITHOUT VAT; the cards show
// them WITH 16% VAT (user's decision 14.12.2026: people see the amount they pay), the checkout form shows the split.
// Early-bird prices run until 19.02.2027 inclusive (Astana time) and switch to the regular ones automatically.
// "Buy" opens the checkout form → Robokassa payment page.

// Checked once per page load: the prices switch on 20.02.2027 for anyone who opens the site after that.
const IS_EARLY_BIRD = isEarlyBird();
const PACKAGES = PACKAGE_IDS.map((id) => ({ id, ...PRODUCTS[id] }));
const GALA_PRICE = withVat(PRODUCTS.gala.regular); // shown with VAT

// Dollar prices are for reference only (payment is in tenge): official National Bank of Kazakhstan rate
// on 14.12.2026, rounded to the nearest $10. Update USD_RATE when the rate moves noticeably.
const USD_RATE = 469.33;
const formatUsd = (kzt, lang) => {
  const usd = Math.round(kzt / USD_RATE / 10) * 10;
  return `≈ $${String(usd).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '\u00a0')}`;
};

const formatKzt = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₸`;

const TEXTS = {
  ru: {
    title: 'Делегатские пакеты',
    subtitle: '5–7 мая 2027 · Астана, МВЦ «EXPO» · цена за одного участника на 3 дня',
    early: 'Ранняя цена −10% до 19 февраля 2027 включительно',
    recommended: 'Рекомендуем',
    inclVat: 'с НДС',
    regularFrom: (p) => `С 20 февраля — ${p}`,
    meetings: { 3: '3 гарантированные B2B-встречи', 5: '5 гарантированных B2B-встреч', 10: '10 гарантированных B2B-встреч' },
    meetingsNote: 'организует оргкомитет RES+ EXPO',
    buy: 'Купить пакет',
    packageWord: 'Делегатский пакет',
    names: { basic: 'Базовый', standard: 'Стандарт', premium: 'Премиум' },
    plus: { standard: 'Всё из пакета «Базовый», плюс:', premium: 'Всё из пакета «Стандарт», плюс:' },
    items: {
      basic: [
        'Выставка, онлайн-каталог и открытые сессии',
        'Вход на закрытые сессии конференции',
        'Green Investment Forum',
        'Каталог делегатов и запросы на B2B-встречи',
        'Бейдж делегата',
        'RES+ EXPO Welcome Kit',
        { text: 'Гала-ужин — билет отдельно', muted: true },
      ],
      standard: [
        'Закрытые сессии: вход и приоритетная рассадка',
        'Профиль в каталоге делегатов',
        'VIP-бейдж',
        'Бизнес-лаунж',
        'Электронный сертификат участника',
        { text: 'Гала-ужин — билет отдельно', muted: true },
      ],
      premium: [
        'Расширенный профиль в каталоге делегатов',
        'Бейдж VIP · Спикер',
        'Выступление: 15 минут на Green Talks или место панелиста в согласованной сессии',
        'Персональный менеджер',
        '1 билет на гала-ужин включён',
      ],
    },
    galaEyebrow: 'Отдельный билет',
    galaText: 'Билет на одного гостя. В пакет «Премиум» один билет уже входит. Участие в ужине нужно подтвердить.',
    galaPer: 'за гостя, с НДС',
    galaBuy: 'Купить билет',
    payNote: 'Оплата картой Visa или Mastercard через Robokassa. Данные карты вводятся на защищённой странице Robokassa, мы их не видим и не храним. Подтверждение придёт на email.',
    footnoteBefore: 'Цены указаны в тенге с НДС 16%, оплата производится в тенге. Цены в долларах — ориентировочные: при оплате картой в другой валюте сумма списания зависит от курса вашего банка. Покупка означает согласие с условиями ',
    footnoteLink: 'публичной оферты',
    footnoteAfter: ', включая порядок возврата (раздел 3).',
  },
  kk: {
    title: 'Делегаттық пакеттер',
    subtitle: '2027 жылғы 5–7 мамыр · Астана, «EXPO» ХКО · бір қатысушыға 3 күнге арналған баға',
    early: 'Ерте баға −10% — 2027 жылғы 19 ақпанды қоса алғанда',
    recommended: 'Ұсынамыз',
    inclVat: 'ҚҚС-пен',
    regularFrom: (p) => `20 ақпаннан бастап — ${p}`,
    meetings: { 3: '3 кепілдендірілген B2B кездесу', 5: '5 кепілдендірілген B2B кездесу', 10: '10 кепілдендірілген B2B кездесу' },
    meetingsNote: 'RES+ EXPO ұйымдастыру комитеті ұйымдастырады',
    buy: 'Пакетті сатып алу',
    packageWord: 'Делегаттық пакет',
    names: { basic: 'Базалық', standard: 'Стандарт', premium: 'Премиум' },
    plus: { standard: '«Базалық» пакеттегінің бәрі, сонымен қатар:', premium: '«Стандарт» пакеттегінің бәрі, сонымен қатар:' },
    items: {
      basic: [
        'Көрме, онлайн-каталог және ашық сессиялар',
        'Конференцияның жабық сессияларына кіру',
        'Green Investment Forum',
        'Делегаттар каталогы және B2B кездесуге сұраныстар',
        'Делегат бейджі',
        'RES+ EXPO Welcome Kit',
        { text: 'Гала-кешкі ас — билет бөлек', muted: true },
      ],
      standard: [
        'Жабық сессиялар: кіру және басым орындар',
        'Делегаттар каталогындағы профиль',
        'VIP бейдж',
        'Бизнес-лаунж',
        'Қатысушының электрондық сертификаты',
        { text: 'Гала-кешкі ас — билет бөлек', muted: true },
      ],
      premium: [
        'Делегаттар каталогындағы кеңейтілген профиль',
        'VIP · Спикер бейджі',
        'Бағдарламада сөз сөйлеу: Green Talks-та 15 минут немесе келісілген сессияда панелист орны',
        'Жеке менеджер',
        'Гала-кешкі асқа 1 билет кіреді',
      ],
    },
    galaEyebrow: 'Жеке билет',
    galaText: 'Бір қонаққа арналған билет. «Премиум» пакетіне бір билет кіреді. Кешкі асқа қатысуды растау қажет.',
    galaPer: 'бір қонаққа, ҚҚС-пен',
    galaBuy: 'Билет сатып алу',
    payNote: 'Visa немесе Mastercard картасымен Robokassa арқылы төлеу. Карта деректері Robokassa қорғалған бетінде енгізіледі, біз оларды көрмейміз және сақтамаймыз. Растау email-ге келеді.',
    footnoteBefore: 'Бағалар теңгемен, ҚҚС 16%-бен көрсетілген, төлем теңгемен жүргізіледі. Доллардағы бағалар — шамамен алынған: басқа валютадағы картамен төлегенде есептен шығарылатын сома банкіңіздің бағамына байланысты. Сатып алу ',
    footnoteLink: 'жария оферта',
    footnoteAfter: ' талаптарымен, соның ішінде қайтару тәртібімен (3-бөлім) келісуді білдіреді.',
  },
  en: {
    title: 'Delegate packages',
    subtitle: 'May 5–7, 2027 · Astana, EXPO IEC · price per participant for 3 days',
    early: 'Early bird −10% until February 19, 2027 inclusive',
    recommended: 'Recommended',
    inclVat: 'incl. VAT',
    regularFrom: (p) => `From February 20 — ${p}`,
    meetings: { 3: '3 guaranteed B2B meetings', 5: '5 guaranteed B2B meetings', 10: '10 guaranteed B2B meetings' },
    meetingsNote: 'arranged by the RES+ EXPO organising committee',
    buy: 'Buy package',
    packageWord: 'Delegate package',
    names: { basic: 'Basic', standard: 'Standard', premium: 'Premium' },
    plus: { standard: 'Everything in Basic, plus:', premium: 'Everything in Standard, plus:' },
    items: {
      basic: [
        'Exhibition, online catalogue and open sessions',
        'Access to closed conference sessions',
        'Green Investment Forum',
        'Delegate directory and B2B meeting requests',
        'Delegate badge',
        'RES+ EXPO Welcome Kit',
        { text: 'Gala dinner — ticket sold separately', muted: true },
      ],
      standard: [
        'Closed sessions: entry and priority seating',
        'Profile in the delegate directory',
        'VIP badge',
        'Business lounge',
        'Electronic participation certificate',
        { text: 'Gala dinner — ticket sold separately', muted: true },
      ],
      premium: [
        'Dedicated profile in the delegate directory',
        'VIP · Speaker badge',
        'Speaking slot: 15 minutes at Green Talks or a panelist seat in an agreed session',
        'Personal manager',
        '1 gala dinner ticket included',
      ],
    },
    galaEyebrow: 'Separate ticket',
    galaText: 'Ticket for one guest. One ticket is already included in the Premium package. Attendance must be confirmed.',
    galaPer: 'per guest, incl. VAT',
    galaBuy: 'Buy ticket',
    payNote: 'Pay by Visa or Mastercard via Robokassa. Card details are entered on the secure Robokassa page; we never see or store them. A confirmation will be sent to your email.',
    footnoteBefore: 'Prices are in tenge including 16% VAT; payment is made in tenge. Dollar prices are approximate: if you pay with a card in another currency, the amount charged depends on your bank’s exchange rate. By purchasing you accept the terms of the ',
    footnoteLink: 'public offer',
    footnoteAfter: ', including the refund procedure (section 3).',
  },
  zh: {
    title: '代表套餐',
    subtitle: '2027年5月5日至7日 · 阿斯塔纳EXPO国际展览中心 · 每位参会者3天价格',
    early: '早鸟价优惠10%，截至2027年2月19日（含）',
    recommended: '推荐',
    inclVat: '含增值税',
    regularFrom: (p) => `2月20日起 — ${p}`,
    meetings: { 3: '3场保证安排的B2B会议', 5: '5场保证安排的B2B会议', 10: '10场保证安排的B2B会议' },
    meetingsNote: '由RES+ EXPO组委会安排',
    buy: '购买套餐',
    packageWord: '代表套餐',
    names: { basic: '基础版', standard: '标准版', premium: '高级版' },
    plus: { standard: '包含基础版全部内容，另加：', premium: '包含标准版全部内容，另加：' },
    items: {
      basic: [
        '展览、在线目录及公开会议',
        '进入会议闭门环节',
        '绿色投资论坛（Green Investment Forum）',
        '代表名录及B2B会议申请',
        '代表胸卡',
        'RES+ EXPO 欢迎礼包',
        { text: '晚宴门票另售', muted: true },
      ],
      standard: [
        '闭门会议：入场及优先座位',
        '代表名录中的个人简介',
        'VIP胸卡',
        '商务休息室',
        '电子参会证书',
        { text: '晚宴门票另售', muted: true },
      ],
      premium: [
        '代表名录中的专属简介',
        'VIP · 演讲嘉宾胸卡',
        '议程发言：Green Talks 15分钟或在议定会议中担任嘉宾',
        '专属客户经理',
        '含1张晚宴门票',
      ],
    },
    galaEyebrow: '单独门票',
    galaText: '单人门票。高级版套餐已含1张门票。出席晚宴需提前确认。',
    galaPer: '每位嘉宾，含增值税',
    galaBuy: '购买门票',
    payNote: '通过 Robokassa 使用 Visa 或 Mastercard 付款。银行卡信息在 Robokassa 的安全页面上输入，我们不会看到或保存。确认信将发送至您的邮箱。',
    footnoteBefore: '价格以坚戈计，含16%增值税，以坚戈付款。美元价格仅供参考：使用其他币种的银行卡付款时，实际扣款金额取决于您的发卡银行汇率。购买即表示您同意',
    footnoteLink: '公开要约',
    footnoteAfter: '的条款，包括退款程序（第3节）。',
  },
};

const DelegatesSection = () => {
  const { language } = useLanguage();
  const tx = TEXTS[language] || TEXTS.ru;
  const isEarly = IS_EARLY_BIRD;
  const ofertaHref = language === 'ru' ? '/oferta' : `/${language}/oferta`;

  // { id, title } of the item being bought, or null when the checkout form is closed
  const [checkout, setCheckout] = useState(null);
  const closeCheckout = useCallback(() => setCheckout(null), []);

  return (
    <section className="dlg-section" id="delegates" aria-labelledby="dlg-title">
      <div className="container">
        <div className="dlg-head">
          <h2 className="section-title dlg-title" id="dlg-title">{tx.title}</h2>
          <p className="dlg-subtitle">{tx.subtitle}</p>
          {isEarly && <p className="dlg-early">{tx.early}</p>}
        </div>

        <div className="dlg-grid">
          {PACKAGES.map((pkg) => {
            const price = withVat(isEarly ? pkg.early : pkg.regular);
            const name = tx.names[pkg.id];
            return (
              <article key={pkg.id} className={`dlg-card${pkg.featured ? ' dlg-card--featured' : ''}`}>
                <div className="dlg-card-top">
                  <h3 className="dlg-name">{name}</h3>
                  {pkg.featured && <span className="dlg-tag">{tx.recommended}</span>}
                </div>

                <p className="dlg-price">
                  <span className="dlg-price-num">{formatKzt(price)}</span>
                  <span className="dlg-price-vat">{tx.inclVat}</span>
                </p>
                <p className="dlg-price-usd">{formatUsd(price, language)}</p>
                {isEarly && <p className="dlg-price-later">{tx.regularFrom(formatKzt(withVat(pkg.regular)))}</p>}

                <div className="dlg-highlight">
                  <p className="dlg-highlight-main">{tx.meetings[pkg.meetings]}</p>
                  <p className="dlg-highlight-note">{tx.meetingsNote}</p>
                </div>

                {tx.plus[pkg.id] && <p className="dlg-plus">{tx.plus[pkg.id]}</p>}
                <ul className="dlg-list">
                  {tx.items[pkg.id].map((item) => {
                    const text = typeof item === 'string' ? item : item.text;
                    const muted = typeof item !== 'string' && item.muted;
                    return (
                      <li key={text} className={muted ? 'is-muted' : undefined}>
                        {muted ? <Minus size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}
                        <span>{text}</span>
                      </li>
                    );
                  })}
                </ul>

                <button type="button" className="dlg-btn" onClick={() => setCheckout({ id: pkg.id, title: `${tx.packageWord} «${name}»` })}>
                  {tx.buy}
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>


        <div className="dlg-gala">
          <div className="dlg-gala-info">
            <p className="dlg-gala-eyebrow">{tx.galaEyebrow}</p>
            <h3 className="dlg-gala-title">RES Networking Gala Dinner</h3>
            <p className="dlg-gala-text">{tx.galaText}</p>
          </div>
          <div className="dlg-gala-buy">
            <p className="dlg-gala-price">{formatKzt(GALA_PRICE)}</p>
            <p className="dlg-gala-usd">{formatUsd(GALA_PRICE, language)}</p>
            <p className="dlg-gala-per">{tx.galaPer}</p>
            <button type="button" className="dlg-btn dlg-btn--mint" onClick={() => setCheckout({ id: 'gala', title: 'RES Networking Gala Dinner' })}>
              {tx.galaBuy}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="dlg-pay">
          <RobokassaLogo className="dlg-pay-logo" />
          <p>{tx.payNote}</p>
        </div>

        <p className="dlg-footnote">
          {tx.footnoteBefore}
          <a href={ofertaHref}>{tx.footnoteLink}</a>
          {tx.footnoteAfter}
        </p>
      </div>

      {checkout && (
        <CheckoutModal productId={checkout.id} productTitle={checkout.title} onClose={closeCheckout} />
      )}
    </section>
  );
};

export default DelegatesSection;
