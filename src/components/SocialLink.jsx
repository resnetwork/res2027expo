import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import './SocialLink.css';

// One social icon link (side rail, mobile menu, footer). A link with `qr` (WeChat) opens a small window with
// the QR code instead of leaving the site: WeChat contacts are added by scanning. The link inside the window
// is for phones, where the code on the same screen cannot be scanned.
const QR_TEXTS = {
  ru: { title: 'Напишите нам в WeChat', text: 'Отсканируйте QR-код в приложении WeChat, чтобы добавить нас в контакты.', open: 'Открыть в WeChat', close: 'Закрыть' },
  kk: { title: 'Бізге WeChat-та жазыңыз', text: 'Бізді контактілерге қосу үшін WeChat қолданбасында QR-кодты сканерлеңіз.', open: 'WeChat-та ашу', close: 'Жабу' },
  en: { title: 'Message us on WeChat', text: 'Scan the QR code in WeChat to add us as a contact.', open: 'Open in WeChat', close: 'Close' },
  zh: { title: '在微信上联系我们', text: '请用微信扫描二维码，添加我们为好友。', open: '在微信中打开', close: '关闭' },
};

const QrDialog = ({ label, href, qr, onClose }) => {
  const { language } = useLanguage();
  const t = QR_TEXTS[language] || QR_TEXTS.ru;
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="qr-dialog"
      aria-labelledby="qr-dialog-title"
      onClose={onClose}
      // a click on the backdrop lands on the dialog element itself
      onClick={(e) => { if (e.target === e.currentTarget) ref.current.close(); }}
    >
      <div className="qr-dialog-card">
        <button type="button" className="qr-dialog-close" onClick={() => ref.current.close()} aria-label={t.close}>
          <X size={20} aria-hidden="true" />
        </button>
        <h2 id="qr-dialog-title" className="qr-dialog-title">{t.title}</h2>
        <img className="qr-dialog-img" src={qr} alt={`QR ${label}`} width="600" height="825" />
        <p className="qr-dialog-text">{t.text}</p>
        <a className="qr-dialog-open" href={href} target="_blank" rel="noreferrer">{t.open}</a>
      </div>
    </dialog>
  );
};

const SocialLink = ({ item, className, children }) => {
  const { label, href, qr } = item;
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={className}
        aria-label={label}
        title={label}
        aria-haspopup={qr ? 'dialog' : undefined}
        onClick={qr ? (e) => { e.preventDefault(); setOpen(true); } : undefined}
      >
        {children}
      </a>
      {/* mounted on <body>: inside the icon row the row's own styles for links would apply to it */}
      {qr && open && createPortal(<QrDialog label={label} href={href} qr={qr} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
};

export default SocialLink;
