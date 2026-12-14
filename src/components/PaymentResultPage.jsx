import React from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import { useLanguage } from '../contexts/LanguageContext';
import './Sections.css';
import './ProgramPage.css';

// Where Robokassa sends the buyer back (via /api/payment-success and /api/payment-fail):
// #payment-success-<lang>-<order>, #payment-fail-…, #payment-pending-… (signature could not be checked).
// Same layout as the programme pages: dark title band + short text + actions.
const TEXTS = {
  ru: {
    success: { title: 'Оплата прошла', text: 'Спасибо! Подтверждение с деталями заказа придёт на ваш email в течение нескольких минут. Менеджер свяжется с вами, чтобы уточнить данные участников для бейджей.' },
    pending: { title: 'Проверяем оплату', text: 'Если деньги списались, подтверждение придёт на ваш email в течение нескольких минут. Если письма нет — напишите нам, укажите номер заказа.' },
    fail: { title: 'Оплата не прошла', text: 'Деньги не списаны. Можно попробовать ещё раз или написать нам — поможем оформить покупку.' },
    order: 'Заказ №',
    contacts: 'Вопросы: office@res-expo.com, WhatsApp +7 775 026 66 88',
    retry: 'Попробовать снова',
    home: 'На главную',
  },
  kk: {
    success: { title: 'Төлем өтті', text: 'Рахмет! Тапсырыс туралы растау бірнеше минут ішінде email-ге келеді. Менеджер бейдждерге арналған қатысушылар деректерін нақтылау үшін сізбен байланысады.' },
    pending: { title: 'Төлемді тексеріп жатырмыз', text: 'Егер ақша есептен шығарылса, растау бірнеше минут ішінде email-ге келеді. Хат келмесе — тапсырыс нөмірін көрсетіп, бізге жазыңыз.' },
    fail: { title: 'Төлем өтпеді', text: 'Ақша есептен шығарылған жоқ. Қайталап көруге немесе бізге жазуға болады — сатып алуды рәсімдеуге көмектесеміз.' },
    order: 'Тапсырыс №',
    contacts: 'Сұрақтар: office@res-expo.com, WhatsApp +7 775 026 66 88',
    retry: 'Қайталап көру',
    home: 'Басты бетке',
  },
  en: {
    success: { title: 'Payment received', text: 'Thank you! A confirmation with your order details will arrive by email within a few minutes. Our manager will contact you to confirm the participants’ details for the badges.' },
    pending: { title: 'Checking your payment', text: 'If you were charged, a confirmation will arrive by email within a few minutes. If it does not, please contact us and quote your order number.' },
    fail: { title: 'Payment failed', text: 'You have not been charged. You can try again or contact us — we will help you complete the purchase.' },
    order: 'Order No. ',
    contacts: 'Questions: office@res-expo.com, WhatsApp +7 775 026 66 88',
    retry: 'Try again',
    home: 'Back to home',
  },
  zh: {
    success: { title: '付款成功', text: '谢谢！订单确认将在几分钟内发送至您的邮箱。我们的经理将与您联系，确认胸卡所需的参会者信息。' },
    pending: { title: '正在核实付款', text: '如已扣款，确认信将在几分钟内发送至您的邮箱。如未收到，请联系我们并提供订单号。' },
    fail: { title: '付款未成功', text: '未扣款。您可以重试，或联系我们协助完成购买。' },
    order: '订单号 ',
    contacts: '咨询：office@res-expo.com，WhatsApp +7 775 026 66 88',
    retry: '重试',
    home: '返回首页',
  },
};

const PaymentResultPage = ({ status, orderId, onBackToHome, onRetry, onOpenModal, onOpenStand, onOpenVisitor }) => {
  const { language } = useLanguage();
  const tx = TEXTS[language] || TEXTS.ru;
  const state = tx[status] || tx.pending;

  return (
    <div className="program-page">
      <Header onOpenModal={onOpenModal} onOpenStand={onOpenStand} onOpenVisitor={onOpenVisitor} />

      <main className="program-main">
        <section className="program-banner">
          <div className="container">
            <h1 className="program-title">{state.title}</h1>
          </div>
        </section>

        <section className="program-body">
          <div className="container">
            {orderId && (
              <p className="program-soon" style={{ marginBottom: '0.75rem' }}>
                {tx.order}
                {orderId}
              </p>
            )}
            <p className="program-soon" style={{ fontWeight: 500 }}>{state.text}</p>
            <p style={{ margin: '0 0 2rem', color: '#5d6b67' }}>{tx.contacts}</p>
            <div className="program-actions">
              {status === 'fail' && (
                <button type="button" className="deals-btn deals-btn-primary" onClick={onRetry}>
                  <RotateCcw size={18} aria-hidden="true" />
                  {tx.retry}
                </button>
              )}
              <button
                type="button"
                className={`deals-btn ${status === 'fail' ? 'deals-btn-secondary' : 'deals-btn-primary'}`}
                onClick={onBackToHome}
              >
                <ArrowLeft size={18} aria-hidden="true" />
                {tx.home}
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenModal={onOpenModal} onOpenStand={onOpenStand} onOpenVisitor={onOpenVisitor} />
    </div>
  );
};

export default PaymentResultPage;
