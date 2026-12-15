import React, { useEffect, useRef, useState } from 'react';
import { X, Minus, Plus, Lock, ArrowRight } from 'lucide-react';
import './CheckoutModal.css';
import { useLanguage } from '../contexts/LanguageContext';
import RobokassaLogo from './RobokassaLogo';
import { maxQty, orderAmounts, withVat } from '../data/pricing';
import { getUtm } from '../utils/utm';

// Short checkout form for a delegate package / gala dinner ticket (Dec 2026).
// Buyer's contacts → /api/payment-create → the server saves the order and returns the Robokassa link →
// the browser goes to the payment page. The amount shown here is only a preview: the server recomputes it.

const TEXTS = {
  ru: {
    title: 'Оформление покупки',
    qty: 'Количество',
    qtyHint: 'участников',
    qtyLimit: 'Это максимум для одной оплаты картой. Для оплаты по счёту напишите на office@res-expo.com',
    unit: 'Цена за 1, с НДС',
    net: 'Сумма без НДС',
    vat: 'НДС 16%',
    total: 'К оплате',
    name: 'ФИО',
    company: 'Компания',
    email: 'Email',
    emailHint: 'Сюда придёт подтверждение оплаты',
    phone: 'Телефон или WhatsApp',
    consentBefore: 'Я принимаю условия ',
    oferta: 'публичной оферты',
    consentMiddle: ' и даю согласие на ',
    policy: 'обработку персональных данных',
    pay: 'Перейти к оплате',
    paying: 'Переходим к оплате…',
    secure: 'Оплата картой Visa или Mastercard на защищённой странице Robokassa. Подтверждение придёт на email.',
    close: 'Закрыть',
    errors: {
      required: 'Заполните ФИО, email и телефон.',
      email: 'Проверьте email.',
      phone: 'Проверьте номер телефона.',
      consent: 'Нужно принять условия оферты и согласие на обработку данных.',
      invalid: 'Проверьте, правильно ли заполнены поля.',
      unavailable: 'Онлайн-оплата временно недоступна. Напишите нам на office@res-expo.com или в WhatsApp +7 775 026 66 88.',
      server: 'Не удалось перейти к оплате. Попробуйте ещё раз через минуту.',
    },
  },
  kk: {
    title: 'Сатып алуды рәсімдеу',
    qty: 'Саны',
    qtyHint: 'қатысушы',
    qtyLimit: 'Бір рет картамен төлеуге бұл ең көп сан. Шот бойынша төлеу үшін office@res-expo.com мекенжайына жазыңыз',
    unit: '1 бірлік бағасы, ҚҚС-пен',
    net: 'ҚҚС-сыз сома',
    vat: 'ҚҚС 16%',
    total: 'Төлеуге',
    name: 'Аты-жөні',
    company: 'Компания',
    email: 'Email',
    emailHint: 'Төлем растауы осы мекенжайға келеді',
    phone: 'Телефон немесе WhatsApp',
    consentBefore: 'Мен ',
    oferta: 'жария оферта',
    consentMiddle: ' талаптарын қабылдаймын және ',
    policy: 'дербес деректерді өңдеуге',
    consentAfter: ' келісім беремін',
    pay: 'Төлемге өту',
    paying: 'Төлемге өтудеміз…',
    secure: 'Robokassa қорғалған бетінде Visa немесе Mastercard картасымен төлеу. Растау email-ге келеді.',
    close: 'Жабу',
    errors: {
      required: 'Аты-жөнін, email мен телефонды толтырыңыз.',
      email: 'Email-ді тексеріңіз.',
      phone: 'Телефон нөмірін тексеріңіз.',
      consent: 'Оферта талаптарын және деректерді өңдеуге келісімді қабылдау қажет.',
      invalid: 'Өрістердің дұрыс толтырылғанын тексеріңіз.',
      unavailable: 'Онлайн-төлем уақытша қолжетімсіз. Бізге office@res-expo.com немесе WhatsApp +7 775 026 66 88 арқылы жазыңыз.',
      server: 'Төлемге өту мүмкін болмады. Бір минуттан кейін қайталап көріңіз.',
    },
  },
  en: {
    title: 'Checkout',
    qty: 'Quantity',
    qtyHint: 'participants',
    qtyLimit: 'This is the maximum for one card payment. To pay by invoice, write to office@res-expo.com',
    unit: 'Price per item, incl. VAT',
    net: 'Subtotal excl. VAT',
    vat: 'VAT 16%',
    total: 'Total to pay',
    name: 'Full name',
    company: 'Company',
    email: 'Email',
    emailHint: 'The payment confirmation will be sent here',
    phone: 'Phone or WhatsApp',
    consentBefore: 'I accept the terms of the ',
    oferta: 'public offer',
    consentMiddle: ' and consent to the ',
    policy: 'processing of personal data',
    pay: 'Proceed to payment',
    paying: 'Redirecting to payment…',
    secure: 'Pay by Visa or Mastercard on the secure Robokassa page. A confirmation will be sent to your email.',
    close: 'Close',
    errors: {
      required: 'Please fill in your name, email and phone.',
      email: 'Please check your email.',
      phone: 'Please check your phone number.',
      consent: 'Please accept the offer terms and the consent to data processing.',
      invalid: 'Please check the form fields.',
      unavailable: 'Online payment is temporarily unavailable. Please contact us at office@res-expo.com or WhatsApp +7 775 026 66 88.',
      server: 'Could not start the payment. Please try again in a minute.',
    },
  },
  zh: {
    title: '确认购买',
    qty: '数量',
    qtyHint: '位参会者',
    qtyLimit: '单笔银行卡付款已达上限。如需凭发票转账付款，请发送邮件至 office@res-expo.com',
    unit: '单价（含增值税）',
    net: '不含增值税金额',
    vat: '增值税 16%',
    total: '应付金额',
    name: '姓名',
    company: '公司',
    email: '电子邮箱',
    emailHint: '付款确认将发送至此邮箱',
    phone: '电话或 WhatsApp',
    consentBefore: '我接受',
    oferta: '公开要约',
    consentMiddle: '的条款，并同意',
    policy: '个人信息处理',
    pay: '前往付款',
    paying: '正在前往付款…',
    secure: '在 Robokassa 安全页面使用 Visa 或 Mastercard 付款。确认信将发送至您的邮箱。',
    close: '关闭',
    errors: {
      required: '请填写姓名、电子邮箱和电话。',
      email: '请检查电子邮箱。',
      phone: '请检查电话号码。',
      consent: '请接受要约条款并同意个人信息处理。',
      invalid: '请检查表单填写是否正确。',
      unavailable: '在线付款暂不可用。请通过 office@res-expo.com 或 WhatsApp +7 775 026 66 88 联系我们。',
      server: '无法前往付款，请一分钟后重试。',
    },
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const formatKzt = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₸`;

const CheckoutModal = ({ productId, productTitle, onClose }) => {
  const { language } = useLanguage();
  const tx = TEXTS[language] || TEXTS.ru;
  const legalPrefix = language === 'ru' ? '' : `/${language}`;

  const [qty, setQty] = useState(1);
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', consent: false, hpField: '' });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const firstFieldRef = useRef(null);
  const amounts = orderAmounts(productId, qty);
  // Robokassa limit for one payment (see MAX_ORDER_TOTAL in src/data/pricing.js)
  const qtyMax = maxQty(productId);

  // Lock page scroll, focus the first field, close on Escape, return focus on close.
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstFieldRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
      if (previous && typeof previous.focus === 'function') previous.focus();
    };
  }, [onClose]);

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const digits = phone.replace(/\D/g, '').length;
    if (!name || !email || !phone) return setError(tx.errors.required);
    if (!EMAIL_RE.test(email)) return setError(tx.errors.email);
    if (digits < 5 || digits > 20) return setError(tx.errors.phone);
    if (!form.consent) return setError(tx.errors.consent);

    setError('');
    setSending(true);
    try {
      const r = await fetch('/api/payment-create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: productId,
          qty,
          name,
          company: form.company.trim(),
          email,
          phone,
          consent: true,
          hpField: form.hpField,
          lang: language,
          pageUrl: window.location.href,
          utm: getUtm(),
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (r.ok && typeof data.url === 'string' && /^https:\/\//.test(data.url)) {
        window.location.assign(data.url);
        return; // stay in the "sending" state while the browser leaves
      }
      setError(tx.errors[data.error] || tx.errors.server);
    } catch {
      setError(tx.errors.server);
    }
    setSending(false);
  };

  return (
    <div className="co-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="co-card" role="dialog" aria-modal="true" aria-labelledby="co-title">
        <div className="co-head">
          <div>
            <p className="co-eyebrow">{tx.title}</p>
            <h2 className="co-title" id="co-title">{productTitle}</h2>
          </div>
          <button type="button" className="co-close" onClick={onClose} aria-label={tx.close}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="co-summary">
            <div className="co-qty-row">
              <span className="co-label-inline">{tx.qty}</span>
              <div className="co-qty" role="group" aria-label={tx.qty}>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  aria-label="−1"
                >
                  <Minus size={16} aria-hidden="true" />
                </button>
                <output aria-live="polite">{qty}</output>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(qtyMax, q + 1))}
                  disabled={qty >= qtyMax}
                  aria-label="+1"
                >
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
            {qty >= qtyMax && <p className="co-qty-limit">{tx.qtyLimit}</p>}
            <dl className="co-lines">
              <div><dt>{tx.unit}</dt><dd>{formatKzt(withVat(amounts.unit))}</dd></div>
              <div><dt>{tx.net}</dt><dd>{formatKzt(amounts.net)}</dd></div>
              <div><dt>{tx.vat}</dt><dd>{formatKzt(amounts.vat)}</dd></div>
              <div className="co-total"><dt>{tx.total}</dt><dd>{formatKzt(amounts.total)}</dd></div>
            </dl>
          </div>

          <div className="co-fields">
            <label className="co-field">
              <span>{tx.name} *</span>
              <input ref={firstFieldRef} type="text" autoComplete="name" maxLength={200} value={form.name} onChange={set('name')} />
            </label>
            <label className="co-field">
              <span>{tx.company}</span>
              <input type="text" autoComplete="organization" maxLength={200} value={form.company} onChange={set('company')} />
            </label>
            <label className="co-field">
              <span>{tx.email} *</span>
              <input type="email" autoComplete="email" inputMode="email" maxLength={254} value={form.email} onChange={set('email')} />
              <small>{tx.emailHint}</small>
            </label>
            <label className="co-field">
              <span>{tx.phone} *</span>
              <input type="tel" autoComplete="tel" inputMode="tel" maxLength={50} value={form.phone} onChange={set('phone')} />
            </label>
            {/* Honeypot: hidden from people, bots fill it */}
            <input
              className="co-hp"
              type="text"
              name="company_site"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.hpField}
              onChange={set('hpField')}
            />
            <label className="co-consent">
              <input type="checkbox" checked={form.consent} onChange={set('consent')} />
              <span>
                {tx.consentBefore}
                <a href={`${legalPrefix}/oferta`} target="_blank" rel="noreferrer">{tx.oferta}</a>
                {tx.consentMiddle}
                <a href={`${legalPrefix}/policy`} target="_blank" rel="noreferrer">{tx.policy}</a>
                {tx.consentAfter || ''}
              </span>
            </label>
          </div>

          {error && <p className="co-error" role="alert">{error}</p>}

          <button type="submit" className="co-pay" disabled={sending}>
            {sending ? tx.paying : (
              <>
                {tx.pay} · {formatKzt(amounts.total)}
                <ArrowRight size={18} aria-hidden="true" />
              </>
            )}
          </button>
          <p className="co-secure">
            <Lock size={14} aria-hidden="true" />
            <span>{tx.secure}</span>
          </p>
          <div className="co-rk">
            <RobokassaLogo className="co-rk-logo" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutModal;
