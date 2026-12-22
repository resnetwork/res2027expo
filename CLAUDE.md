# RES+ EXPO 2027 — сайт выставки

Сайт международной выставки зелёных технологий RES+ EXPO 2027 (5–7 мая 2027, Астана, МВЦ «EXPO»).
Боевой адрес: **https://res-expo.com** (с ноября 2026). Репозиторий публичный — не коммитить секреты,
адреса вебхуков, персональные данные.

Пользователь общается на русском. Объяснять простым языком, пошагово, с таблицами «что → куда».
Служебные детали (Google Workspace, DNS, аккаунты) — в `CLAUDE.local.md` (не в git).

## Стек и структура

- **Фронтенд:** React 19 + Vite 8, SPA без роутера. Навигация через `#hash` и `?query` в `src/App.jsx`
  (`#bookstand{ru|kk|en|zh}`, `#registration…`, `#gallery…`, пути `/policy`, `/oferta`, `/gallery`, `/bookstand`).
  4 языка: `src/contexts/LanguageContext.jsx`, тексты в `src/locales/translations.js` и внутри компонентов.
  Политика и оферта: `PolicyPage{RU,KK,EN,ZH}.jsx`, `OfertaPage{…}.jsx` (политика — редакция 06.12.2026, оферта — 14.12.2026: п. 5.7 / в ZH 5.5 о фото и видео спикеров; задание —
  `businessfirst/docs/site-policy-oferta-prompt.md`). Адреса `/policy`, `/oferta` + `/{en|kk|zh|ru}/policy|oferta`
  (язык из адреса). Якорь `/policy#delete` — инструкция по удалению данных для Meta (WhatsApp Business).
  Политика сайта = сайт + WhatsApp + почта. Данные кабинета businessfirst.app (сотрудники, ИИН монтажников, транспорт)
  — в отдельной политике платформы https://businessfirst.app/privacy (п. 2.6 и 6.5 ссылаются на неё). Почта для запросов — office@res-expo.com.
  Реквизиты ТОО (Сығанақ 47, н.п. 157) — в оферте, политике и строке `footer.requisites` в подвале: менять везде сразу.
  Для робота Meta: `npm run build` после сборки делает готовые HTML (`src/prerender.jsx` + `scripts/prerender.mjs`
  → `dist/policy.html`, `dist/en/policy.html`, … 8 шт.) с полным текстом и своими title/canonical/hreflang;
  Vercel отдаёт их по `/policy` и т.д. через 8 явных rewrites в `vercel.json` (там же `buildCommand`).
  `cleanUrls` НЕ включать: с ним правило «всё → /index.html» ломается (`/gallery` → 404, проверено на preview).
- **Формы:** `src/components/ParticipationPage.jsx` (заявка участника/экспонента) и регистрация (декабрь 2026, как у WFES):
  `#registration{lang}` → `RegistrationChoice.jsx` (3 карточки) → `#registration-{visitor|buyer|media}-{lang}` →
  `VisitorRegistrationModal.jsx` с `type`. `buyer` на сайте называется «Профессиональный посетитель» (обязательные
  вопросы «Что предлагаете» и «Что ищете»). «Аккредитация медиа» открыта с 05.04 по 02.05.2027 включительно
  (`MEDIA_OPENS`, `MEDIA_DEADLINE`), вне этих дат — сообщение и ссылка «заявка медиапартнёра» (форма участника с ролью
  `media`). Тексты и даты — `src/data/registration.js` (его же читает сервер). В Таблице посетителей три листа:
  «Посетители», «Проф. посетители», «Медиа»; у двух последних колонка «Статус» (выпадающий список, заполняют менеджеры).
  О проф. посетителях и медиа — сообщение в Telegram (тот же чат, что у заявок). `BookingModal.jsx` не используется.
- **Бэкенд:** Vercel serverless функции
  - `api/submit-lead.js` → Telegram-бот + Google Таблица заявок, затем в фоне Bitrix24 (см. раздел «Bitrix24»);
  - `api/bitrix-retry.js` → повтор отправки в Bitrix, вызывает только Apps Script заявок (по `WEBHOOK_SECRET`);
  - `api/submit-visitor.js` → Google Таблица посетителей (поле `type`: visitor/buyer/media; без `type` — посетитель);
  - `api/_lib/security.js` — общие проверки (папка `_lib` не публикуется как маршрут).
- **Хранилище:** Google Таблицы через веб-приложения Apps Script. Код скриптов лежит в репо:
  `google-script/Code.gs` (заявки, проект «RES 2027 Leads») и
  `google-script/VisitorRegistrationCode.gs` (посетители, проект «RES 2027 Visitors»).
  Изменения в `.gs` НЕ деплоятся автоматически — пользователь вставляет код вручную и делает
  Deploy → Manage deployments → карандаш → New version (URL при этом сохраняется).
- **Деплой:** push в `main` → Vercel собирает автоматически (~30 с). Заголовки безопасности в `vercel.json`.
- **Аналитика:** LinkedIn Insight Tag в `index.html` (конверсия `lintrk('track', { conversion_id: 32660553 })`
  после успешной отправки форм). Баннера cookies нет (осознанно, см. «Открытые вопросы»).
- **Соцсети:** один список `SOCIAL_LINKS` в `src/data/socialLinks.js` (шапка + мобильное меню), аккаунты
  `@resplusexpo` (TG, IG, YT, FB, Threads, LinkedIn showcase) + WhatsApp + WeChat. Иконка WeChat открывает окно с QR
  «добавить в друзья» (`public/wechat-qr.webp`, `SocialLink.jsx`), `href` = ссылка из этого QR: менять вместе. В шапке на десктопе места мало:
  ≤1439px скрыта кнопка «RES Network», ≤1250px — иконки соцсетей (см. `Header.css`); в мобильном меню всё есть.
  Блок после отправки формы (`TelegramCommunityInvite.jsx`, QR `public/telegram-qr.svg`) ведёт на канал
  RES Network Community `t.me/resnetworkorg` — намеренно не менялся.
- **Главный экран (редизайн v7.0, в стиле gitexcac.com):** шапка прозрачная над видео, при прокрутке — сплошная
  полоса с выпадающими меню (`navGroups` в `Header.jsx`). Сразу после главного экрана — блок цифр итогов 2026
  (`StatsSection.jsx`, `id="about"`, тёмная полоса, одна крупная цифра + 4 с тонкими иконками, счётчик при прокрутке;
  пользователь не любит шаблонные карточки с иконками). Дальше — блок «Три отраслевые выставки и общий форум»
  (`DirectionsSection.jsx`, `#directions`) и страницы направлений `#res`, `#bat`, `#wama`, `#forum` (+ `-en|kk|zh`):
  `DirectionPage.jsx`, тексты и фото — `src/data/directions.js` (цифры рынка с источниками в шапке файла),
  фото стендов RES 2026 — `public/directions/`. Блок с президентами удалён (11.12.2026). Страницы программ `#program2026`,
  `#program2027` (`ProgramPage.jsx`, пока «Информация появится позже»). «Стать спикером» в меню = форма участника
  с ролью `speaker`. Порядок фото галереи «Как это было» — `SHOWCASE_PHOTO_IDS` в `PastEventSection.jsx`
  (номер = файл `photo-N.webp`). Фавикон — знак логотипа белым на #082f27.
- Утилиты `scratch/`, `scripts/`, `copy_speakers.cjs` — разовые локальные скрипты, на сайт не влияют.

## Переменные окружения Vercel (Production + Preview)

| Переменная | Назначение |
|---|---|
| `GOOGLE_SCRIPT_URL` | URL веб-приложения Apps Script заявок |
| `VISITOR_GOOGLE_SCRIPT_URL` | URL веб-приложения Apps Script посетителей |
| `WEBHOOK_SECRET` | Общий секрет. Тот же самый должен быть в Script Properties **обоих** Apps Script (`WEBHOOK_SECRET`) |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Уведомления о заявках участников |
| `BITRIX_WEBHOOK_URL` | Входящий вебхук Bitrix24 (`https://resexpo.bitrix24.kz/rest/<user>/<token>/`, права только crm). Секрет: только здесь и в `.env.local`, нигде больше |

| `ROBOKASSA_MERCHANT_LOGIN` | Идентификатор магазина в Робокассе |
| `ROBOKASSA_PASSWORD1`, `ROBOKASSA_PASSWORD2` | Боевые пароли №1 и №2 Робокассы |
| `ROBOKASSA_TEST_PASSWORD1`, `ROBOKASSA_TEST_PASSWORD2` | Тестовые пароли (работают только при `ROBOKASSA_TEST=1`) |
| `ROBOKASSA_TEST` | `1` — тестовые платежи (IsTest=1), иначе настоящие |
| `ROBOKASSA_HASH` | Алгоритм подписи из кабинета Робокассы: `md5` (по умолчанию), `sha256`… |
| `ROBOKASSA_RECEIPT`, `ROBOKASSA_TAX` | `1` — передавать фискальный чек (только после подключения фискализации, 1 450 ₸/мес); ставка, по умолчанию `vat16` |
| `ROBOKASSA_PAY_URL` | Необязательная: адрес страницы оплаты, по умолчанию `https://auth.robokassa.kz/Merchant/Index.aspx` (docs.robokassa.kz) |

После изменения переменной в Vercel нужен Redeploy. Значение секрета Vercel повторно не показывает.

## Онлайн-оплата: делегатские пакеты и гала-ужин (Робокасса, декабрь 2026)

- Блок `src/components/DelegatesSection.jsx` (`#delegates`, после «Тематических зон»): 3 пакета + гала-ужин.
  Цены — ОДНА таблица `src/data/pricing.js` (сайт и сервер), без НДС; ранние цены до 19.02.2027 включительно,
  20.02 переключаются сами. Доллары «≈ $» — по курсу Нацбанка 14.12.2026 (`USD_RATE` в DelegatesSection).
- «Купить» → `CheckoutModal.jsx` (ФИО, компания, email, телефон, кол-во 1–10, согласие с офертой) →
  `api/payment-create.js`: сумма с НДС считается на сервере, строка «Ожидает оплаты» в лист «Оплаты» таблицы
  заявок (номер заказа = InvId, счётчик `ORDER_SEQ` в свойствах Apps Script, с 1001) → ссылка на Робокассу (GET:
  в CSP стоит `form-action 'self'`; личных данных в ссылке нет, только `Shp_lang`, `Shp_token`).
- `api/payment-result.js` (Result URL, пароль №2) → Apps Script помечает «Оплачено» и шлёт письмо покупателю →
  Telegram → ответ `OK<InvId>` → Bitrix в фоне (сделка «Оплата с сайта», OPPORTUNITY = сумма). Повтор
  уведомления не дублирует. Тестовые уведомления отклоняются, если `ROBOKASSA_TEST` не `1`.
- `api/payment-success.js` / `api/payment-fail.js` → `/#payment-success|pending|fail-<lang>-<№>` (`PaymentResultPage.jsx`).
- В кабинете Робокассы: Result URL `https://res-expo.com/api/payment-result` (POST), Success URL
  `https://res-expo.com/api/payment-success`, Fail URL `https://res-expo.com/api/payment-fail`.
- Без переменных Робокассы форма отвечает «Онлайн-оплата временно недоступна» (ничего не пишет).
- Условия Робокассы KZ (14.12.2026): 3,9% (KZ-карты, до 5 млн ₸/мес), 4,9% зарубежные (мин. 400 ₸), активация 9 500 ₸,
  вывод 250 ₸, фискализация 1 450 ₸/мес; карты банков РФ не принимаются; для дальнего зарубежья (Китай) нужна
  статистика посещаемости (решили — Instagram @resplusexpo). Новый магазин в действующем аккаунте ТОО (старый — Тильда 2026).
  Активация второго магазина бесплатна. Возвраты — через кабинет, без комиссии, но комиссия Робокассы не возвращается.
  Лимит одной оплаты — 2 × самый дорогой чек; расширять не стали → `MAX_ORDER_TOTAL` (1 252 800 ₸) в `pricing.js`,
  форма ограничивает количество (`maxQty`) и предлагает оплату по счёту через office@.
- Логотип Робокассы со ссылкой и описание оплаты (`RobokassaLogo.jsx`, `public/robokassa-logo.svg` — официальный файл из
  их кабинета) обязательны по договору, п. 4.3.4: под гала-ужином и в форме покупки. Не убирать. UnionPay не упоминать,
  пока Робокасса не подтвердит.
- Возврат через кабинет проходит, только если на балансе магазина хватает денег на всю сумму. Без оплат 6+ месяцев —
  5 000 ₸/мес с баланса магазина: после выставки вывести остаток.

## Bitrix24 (заявки участников, ТЗ v1.0 от 05.12.2026, утверждено Ботой)

- Только `submit-lead`. Посетители (`submit-visitor`) в Bitrix НЕ отправляются — решение Боты.
- Порядок: таблица + Telegram → ответ пользователю → в фоне (`waitUntil`) `api/_lib/bitrix.js`:
  поиск контакта по email, затем по телефону → компания (у контакта / по точному названию / по email /
  создать) → открытая сделка воронки 5 у контакта, иначе у его компании → **комментарий в таймлайн**
  (коллега привязывается к сделке) — иначе новая сделка `C5:NEW`. Менеджер не назначается.
- Без дублей: `ORIGINATOR_ID=res-expo.com` + `ORIGIN_ID=originId` (`lead-<unix>-<hex>`); при повторе
  проверяется и сделка, и комментарий с этим id.
- Ответ формы от Bitrix не зависит. Если не дошло ни в таблицу, ни в Telegram — сервер ждёт Bitrix.
- Повторы (вариант Б): колонки 19–27 таблицы («ID заявки», «Bitrix: статус/результат/попыток/…»).
  Триггер Apps Script `retryBitrixLeads` (раз в 5 мин, ставится функцией `setupBitrixRetry`) вызывает
  `/api/bitrix-retry`: до 3 повторов (~1/5/15 мин), потом одно письмо на office@res-expo.com
  (свойство скрипта `NOTIFY_EMAIL` меняет адрес, `RETRY_URL` — адрес эндпоинта). Постоянные ошибки
  (права, неверный вебхук, 400/401/403/404) — письмо сразу, без повторов.
- Тест: имя или компания начинается с `TEST`/`ТЕСТ` → сделка `TEST: …`. В комментарии тестовой заявки
  `BITRIX_FAIL` — имитация временной ошибки, `BITRIX_FAIL_PERMANENT` — постоянной (для проверки писем).
  Тестовые сделки/контакты/строки удаляет только Бота.
- Коды полей — в `api/_lib/bitrix.js`. Сверка с порталом (только чтение): `node scripts/bitrix-check.mjs`
  (берёт `BITRIX_WEBHOOK_URL` из `.env.local`).
- Форма шлёт `lang`, `pageUrl`, `utm` (UTM запоминаются на вкладку в `src/utils/utm.js`).

## Защита (аудит и исправления, ноябрь 2026, коммит `0b80c81`)

- Сервер подписывает запросы к Apps Script полем `secret`; скрипты без верного секрета отвечают
  `{"status":"error","message":"Unauthorized"}` и ничего не пишут. Если свойство `WEBHOOK_SECRET` в
  скрипте не задано — отклоняются ВСЕ запросы (так однажды и сломалось — первым делом проверять это).
- Apps Script экранирует каждую ячейку, начинающуюся с `= + - @ \t \r` (защита от formula injection).
- API: только `POST` с `Content-Type: application/json` (иначе 415), лимит тела 20 КБ, лимиты длины полей,
  проверка email/телефона (телефон мягко: 5–20 цифр), скрытое поле-ловушка `hpField` (бот получает
  фальшивый «успех»), rate limit 20 запросов / 10 мин на IP (в памяти инстанса), CORS только для
  `res-expo.com`, `www.res-expo.com` и старых `res2027expo.kz`, `www.res2027expo.kz`.
- `submit-lead` отвечает 200, если заявка дошла хотя бы в Telegram ИЛИ в таблицу (ИЛИ в Bitrix); 502 — если никуда.
  `submit-visitor` — 200 только при подтверждённой записи в таблицу. Поэтому 200 у заявки участника
  не доказывает запись в таблицу — проверять таблицу глазами.
- Заголовки: `frame-ancestors 'self'`, `X-Frame-Options: SAMEORIGIN`, `nosniff`, `Referrer-Policy`,
  `Permissions-Policy`. Полной CSP нет (чтобы не сломать YouTube/LinkedIn/Google Fonts).
- `npm audit` = 0 уязвимостей на момент аудита; `cheerio` — devDependency, `node-fetch` удалён.

## Домены (переезд 16.11.2026, коммит `d586a70`)

| Домен | Состояние |
|---|---|
| `res-expo.com` | **Основной.** Vercel, Production |
| `www.res-expo.com` | 308 → `res-expo.com` |
| `res2027expo.kz`, `www.res2027expo.kz` | 308 → `res-expo.com` (путь, query и `#hash` сохраняются). Продлевать домен! |
| `res2026expo.kz` | Сайт прошлой выставки на Тильде, **без переадресации** (решение пользователя). Почта Google Workspace |

В коде: canonical/OG/Twitter → `https://res-expo.com/`, `public/robots.txt`, `public/sitemap.xml`.
Ссылки в `NewsSection.jsx` на страницы `res2026expo.kz` и LinkedIn `company/res2026expo` — намеренно старые.

## Почта (Google Workspace, общий для res2026expo.kz и res-expo.com)

`res-expo.com` добавлен как **дополнительный домен** (не alias-домен). Ящики **переименованы**,
старые адреса стали псевдонимами тех же ящиков (это не пересылка — один ящик, вся история на месте).

| Старый адрес | Ящик сейчас |
|---|---|
| office@res2026expo.kz | office@res-expo.com |
| sales@res2026expo.kz | sales@res-expo.com |
| partnership@res2026expo.kz | partnership@res-expo.com |
| tech@res2026expo.kz | tech@res-expo.com |
| marketing@res2026expo.kz | marketing@res-expo.com |
| pr@res2026expo.kz | **media@res-expo.com** |
| accounting@res2026expo.kz | accounting@res-expo.com |

DNS `res-expo.com`: MX `smtp.google.com` (1), SPF `v=spf1 include:_spf.google.com ~all`,
DKIM `google._domainkey` (2048, аутентификация включена), DMARC `p=none` с отчётами на tech@res-expo.com.
В подвале сайта: «Общие вопросы, партнёрство и спонсорство» → office@, «Бронирование стендов» → sales@,
«Пресса и медиа» → marketing@res-expo.com; телефон открывает чат WhatsApp (wa.me). partnership@ и media@ на сайте не показаны.
Нельзя: удалять res2026expo.kz из Workspace, менять его MX, давать домену истечь.

## Открытые вопросы / возможные следующие шаги

- Google Search Console для res-expo.com + отправка sitemap; «Смена адреса» для res2027expo.kz.
- Плашка «RES+ EXPO 2027 → res-expo.com» на сайте 2026 (Тильда); смена URL страницы LinkedIn.
- Пиксель Meta и тег Google Ads с сайта 2026 на новый сайт (перенос рекламных аудиторий) — ждёт решения.
- Cloudflare Turnstile — только если появится спам. Лимит запросов в Vercel Firewall на `/api/*`.
- Баннер cookies — не обязателен для РК, нужен при работе с аудиторией ЕС (GDPR).
- Полная Content-Security-Policy — сначала в режиме Report-Only.
- Старые развёртывания Apps Script — архивировать, если остались.

## Соглашения

- Коммиты: `fix: website vX.Y (кратко)` / `feat: website vX.Y (кратко)`, последняя на сайте — **v7.11** (дисклеймер о независимости от Регионального экологического саммита (RES) на 4 языках: главный экран под адресом + подвал, ключ `footer.disclaimer`; v7.10 — новые обложки направлений: RES+ — швейцарский павильон, WAMA+ — павильон «Жасыл Даму», форум — панельная сессия; фото из архива RES 2026, разбор — `Desktop\RES2026_Фото_разбор` вне репо; v7.9 — регистрация: страница выбора + формы посетителя, профессионального посетителя и аккредитации медиа,
  три листа в Таблице посетителей; v7.8 — страницы направлений RES+/BAT+/WAMA+/форум, иконки у цифр, окно с QR WeChat,
  исправлены белые заголовки на светлых блоках; v7.7 — логотип Робокассы и описание оплаты; v7.6 — лимит суммы одного заказа под Робокассу; v7.5 — оплата под Робокассу Казахстан: auth.robokassa.kz, чек по желанию; v7.4 — цены пакетов с НДС, в оферте п. 5.7 о фото/видео спикеров; v7.3 — WeChat в соцсетях; v7.2 — делегатские пакеты + гала-ужин, оплата через Робокассу — ждёт подключения магазина; v7.1 — подзаголовок главной про водные ресурсы, «© 2027 RES+ EXPO» в подвале; v7.0 — редизайн из ветки `design-gitex` + всё из v6.3–v6.5: Bitrix24, политика/оферта, готовые HTML для Meta; выложен 11.12.2026). Ветка `design-a` устарела.
- Коммитить и пушить только по просьбе пользователя; push в `main` = выкладка на боевой сайт.
- Проверять API на боевом сайте только запросами, которые ничего не пишут (GET → 405, OPTIONS → 204,
  `hpField` → фальшивый 200). Тестовые заявки — только с согласия пользователя и с пометкой «ТЕСТ — удалить».
- Сборка: `npm run build`; линт: `npm run lint` (предупреждения в App.jsx/ParticipationPage.jsx — старые).
