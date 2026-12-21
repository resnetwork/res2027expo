// Industry directions of RES+ EXPO 2027 (Dec 2026, from the user's mockups): three exhibitions + a common forum.
// Used by the home block (DirectionsSection.jsx) and by the pages #res, #bat, #wama, #forum (DirectionPage.jsx).
//
// Market figures — where they come from (re-check once in a while):
//   res   — kapital.kz 04.12.2026 and 11.11.2026 (Ministry of Energy data); 169 facilities — gov.kz, Q2 2026
//   bat   — nur.kz 09.12.2025; regtv.kz 31.10.2026 (24 BAT reference documents, IGTIC); 456 bn ₸ — stat.gov.kz
//   wama  — the user's mockup. Public sources give other totals for $24.2 bn (EDB: $12 bn gap) and 374 bn ₸ (350 bn)
//   forum — intellinews.com 01.05.2026 (AIFC Green Finance Centre); $2.1 bn and 17 — results of RES 2026 EXPO

export const DIRECTION_IDS = ['res', 'bat', 'wama', 'forum'];

// Photos are real stands of RES 2026 EXPO: public/directions (picked 18.12.2026 from the photographers' archive)
// and public/gallery-2026; topic pictures — public/zones-photo.
// JOIN_PHOTO — B2B meetings at RES 2026 EXPO, behind the exhibitor block of every direction page.
export const JOIN_PHOTO = '/gallery-2026/photo-43.webp';
export const DIRECTIONS = {
  res: {
    name: 'RES+ EXPO',
    photo: '/directions/res-cover-swiss.webp',
    groupPhotos: ['/zones-photo/energy.webp'],
    sectionPhotos: {
      '01': '/directions/res-01.webp', // solar panel stand
      '02': '/directions/res-02.webp', // Li Auto
      '03': '/directions/res-03.webp', // city model
      '04': '/directions/res-04.webp', // antelope sculpture in the reeds
    },
    stands: [
      { src: '/gallery-2026/photo-99.webp', name: 'LONGi, Solarway' },
      { src: '/directions/res-stand-qaztehna.webp', name: 'QazTehna' },
      { src: '/directions/res-stand-allur.webp', name: 'Allur' },
    ],
  },
  bat: {
    name: 'BAT+ EXPO',
    photo: '/directions/bat-cover.webp',
    groupPhotos: ['/zones-photo/climate.webp'],
    sectionPhotos: {
      '05': '/directions/bat-05.webp', // Kazzinc
      '06': '/directions/bat-06.webp', // emission monitoring (CEMS)
    },
    stands: [
      { src: '/gallery-2026/photo-79.webp', name: 'ERG' },
      { src: '/gallery-2026/photo-102.webp', name: 'AuaSense' },
      { src: '/gallery-2026/photo-56.webp', name: 'IGTIC' },
    ],
  },
  wama: {
    name: 'WAMA+ EXPO',
    photo: '/directions/wama-cover-damu.webp',
    groupPhotos: ['/zones-photo/water.webp', '/zones-photo/waste.webp'],
    sectionPhotos: {
      '07': '/directions/wama-07.webp', // Sulzer pumps
      '08': '/directions/wama-08.webp', // agro stand with visitors
      '09': '/directions/wama-09.webp', // membrane filter
      '10': '/directions/wama-10.webp', // sorting plant model
      '11': '/directions/wama-11.webp', // battery recycling samples, First Recycling
    },
    stands: [
      { src: '/gallery-2026/photo-106.webp', name: 'First Recycling' },
      { src: '/gallery-2026/photo-72.webp', name: 'UNICEF' },
    ],
  },
  forum: {
    name: 'Green Investment Forum',
    photo: '/directions/forum-cover-panel.webp',
    groupPhotos: [],
    stands: [
      { src: '/gallery-2026/photo-80.webp', name: 'Freedom Bank' },
      { src: '/gallery-2026/photo-87.webp', name: 'China Construction Bank' },
      { src: '/gallery-2026/photo-86.webp', name: 'CEBC' },
    ],
  },
};

const ru = {
  ui: {
    menu: 'Направления',
    homeTitle: 'Три отраслевые выставки и общий форум',
    homeLead: 'Одна площадка и одни даты. Выберите свою отрасль: на её странице цифры рынка, разделы экспозиции и список тех, кто придёт на стенды.',
    more: 'Подробнее',
    market: 'Рынок в цифрах',
    sections: 'Разделы экспозиции',
    exhibit: 'Кто экспонирует',
    visit: 'Кто посещает',
    stands: 'Отрасль на RES 2026 EXPO',
    formats: 'Спецформаты',
    sectionRef: 'Разделы',
    sectionRefOne: 'Раздел',
    forExhibitors: 'Экспонентам',
    forVisitors: 'Посетителям',
    exhibitHead: 'Кто придёт к вашему стенду',
    visitHead: 'Кого вы встретите на стендах',
    exhibitNote: 'Оставьте заявку, и менеджер свяжется с вами, чтобы подобрать место и формат стенда.',
    visitNote: 'Вход на выставку бесплатный, нужна предрегистрация.',
    onStands: 'На стендах',
    bookIn: 'Забронировать стенд в разделе {n}',
    joinHead: 'Покажите своё решение тем, кто его закупает',
    joinFigures: 'Итоги RES 2026 EXPO',
    short: { res: 'Энергия, транспорт, города', bat: 'Промышленная экология', wama: 'Вода и отходы', forum: 'Зелёные финансы' },
  },
  res: {
    range: '01–04',
    tagline: 'Чистая энергия, экомобильность, умные города, биоразнообразие',
    text: 'Казахстан планирует больше чем вдвое нарастить мощность возобновляемой энергетики к 2035 году. Здесь поставщики техники встречаются с энергокомпаниями, застройщиками и акиматами.',
    market: [
      { num: '8,4 ГВт', label: 'мощность ВИЭ в Казахстане к 2035 году по плану' },
      { num: '26 ГВт', label: 'новых мощностей всех видов введут до 2035 года' },
      { num: '6 ГВт', label: 'проектов законтрактовано на аукционах ВИЭ с 2018 года' },
      { num: '169', label: 'объектов ВИЭ работало в середине 2026 года' },
      { num: '8,5%', label: 'доля ВИЭ в выработке электроэнергии за 11 месяцев 2026 года' },
    ],
    source: 'Источники: Минэнерго РК, «Капитал», ноябрь и декабрь 2026 года',
    groups: [{ items: [
      { n: '01', title: 'Чистая энергетика и накопители энергии', desc: 'Солнечная энергетика; ветроэнергетика; гидроэнергетика; BESS; водород; интеллектуальные сети; энергоэффективность' },
      { n: '02', title: 'Экомобильность и электротранспорт', desc: 'Электромобили, электробусы, электрогрузовики, зарядные станции, тяговые батареи' },
      { n: '03', title: 'Умные города и городская инфраструктура', desc: 'Smart City, IoT, цифровые платформы, умное освещение, цифровизация ЖКХ, зелёное строительство' },
      { n: '04', title: 'Биоразнообразие и охрана природы', desc: 'Спутниковый и дроновый мониторинг, фотоловушки, раннее обнаружение пожаров, лесовосстановление, рыборазводные заводы' },
    ] }],
    exhibit: ['Производители солнечных панелей, ветротурбин и накопителей энергии', 'Автопроизводители, поставщики электробусов и зарядных станций', 'Разработчики платформ для умного города и ЖКХ', 'Компании по мониторингу природы и лесовосстановлению'],
    visit: ['Энергокомпании и девелоперы проектов ВИЭ', 'Акиматы, коммунальные службы и транспортные операторы', 'Застройщики и промышленные потребители энергии', 'Инвесторы и международные организации'],
    stands: ['Солнечные панели', 'Электробусы', 'Электромобили'],
  },
  bat: {
    range: '05–06',
    tagline: 'Наилучшие доступные техники (НДТ) для промышленности',
    text: 'Крупнейшие заводы Казахстана обязаны перейти на НДТ, с 2031 года требование коснётся всей I категории. Им нужны оборудование, подрядчики и системы контроля выбросов.',
    market: [
      { num: '50', label: 'крупнейших предприятий первыми внедряют НДТ и получают комплексные экологические разрешения' },
      { num: '2031', label: 'год, с которого НДТ обязательны для всех предприятий I категории' },
      { num: '24', label: 'отраслевых справочника по НДТ утверждено в Казахстане' },
      { num: '456 млрд ₸', label: 'потрачено в Казахстане на охрану природы за 2024 год' },
    ],
    source: 'Источники: NUR.KZ, декабрь 2025 года; IGTIC, октябрь 2026 года; Бюро национальной статистики РК',
    groups: [{ items: [
      { n: '05', title: 'Промышленная экология и НДТ', desc: 'Ресурсосберегающее оборудование, утилизация тепла, частотные приводы, улавливание CO₂ (CCUS), малоотходные технологии' },
      { n: '06', title: 'Очистка воздуха и экологический мониторинг', desc: 'Промышленные фильтры, газоочистка, пылеулавливание, газоанализаторы, автоматизированный мониторинг выбросов' },
    ] }],
    exhibit: ['Производители фильтров, газоочистки и пылеулавливания', 'Поставщики газоанализаторов и систем мониторинга выбросов', 'Разработчики решений для утилизации тепла и улавливания CO₂', 'Инжиниринговые и экологические консалтинговые компании'],
    visit: ['Металлургия, горнодобыча, нефтегаз и энергетика', 'Главные экологи, инженеры и руководители производств', 'Государственные органы в сфере экологии и промышленности', 'Банки, которые финансируют модернизацию'],
    stands: ['Горно-металлургическая группа', 'Мониторинг качества воздуха', 'Сессия о роли Бюро НДТ'],
  },
  wama: {
    range: '07–11',
    tagline: 'Water & Waste Management: управление водными ресурсами и отходами',
    text: 'Вода стала главной темой региона: потери в каналах, повторное использование, водосбережение. Здесь оборудование и решения для водоканалов, водхозов, акиматов и операторов отходов.',
    market: [
      { num: '$24,2 млрд', label: 'нужно на питьевую воду и канализацию в Центральной Азии в 2025–2030 годах' },
      { num: '228 млрд ₸', label: 'на водосбережение в Казахстане в 2026–2028 годах' },
      { num: '$418 млн', label: 'опреснительный завод на Каспии в Азербайджане, 300 000 м³ в сутки' },
      { num: '67', label: 'проектов по отходам в Казахстане: 41 по переработке, 15 по сортировке, 11 по парку для сбора' },
      { num: '374 млрд ₸', label: 'льготного финансирования проектов по отходам в Казахстане' },
      { num: '$933 млн', label: 'шесть планируемых проектов «энергия из отходов» в Узбекистане' },
    ],
    groups: [
      { title: 'Вода', items: [
        { n: '07', title: 'Водоснабжение и водоочистка', desc: 'Насосы, трубы и арматура, фильтрация, водоподготовка, очистка сточных вод, опреснение' },
        { n: '08', title: 'Управление водными ресурсами и водосбережение', desc: 'Облицовка каналов, снижение потерь, учёт воды, поиск утечек, капельное орошение, гидромониторинг, защита от паводков' },
        { n: '09', title: 'Повторное использование воды', desc: 'Оборотное водоснабжение, повторное использование сточных и промышленных вод, мембранные технологии' },
      ] },
      { title: 'Отходы', items: [
        { n: '10', title: 'Сбор и управление отходами', desc: 'Мусоровозы, контейнеры, коммунальная техника, перегрузочные станции, полигоны и рекультивация' },
        { n: '11', title: 'Переработка и вторичное сырьё', desc: 'Сортировочные линии; шредеры; переработка пластика, металла, стекла и шин; энергия из отходов' },
      ] },
    ],
    formats: [
      { title: 'Демо водных технологий', desc: 'Показ оборудования в работе на площадке' },
      { title: 'Каспийское опреснение', desc: 'Презентации проектов и технологий опреснения' },
      { title: 'Живая сортировка отходов', desc: 'Сортировочное оборудование в действии' },
      { title: 'Встречи с покупателями вторсырья', desc: 'Целевые встречи переработчиков и покупателей' },
      { title: 'Брифинги по муниципальным проектам', desc: 'Проекты акиматов в сфере воды и отходов' },
    ],
    special: {
      title: 'Спецпроект «Арал и Каспий»',
      text: 'Тематическая зона в зале и отдельная сессия деловой программы о двух главных водоёмах региона. Компании показывают технологии, а инициаторы проектов встречаются с госорганами, международными организациями и инвесторами.',
      cta: 'Участвовать в спецпроекте',
      topics: [
        { title: 'Опреснение', ref: '07, 09' },
        { title: 'Восстановление осушенного дна Арала, посадка саксаула', ref: '04' },
        { title: 'Мониторинг Каспия', ref: '04, 06, 08' },
        { title: 'Рыбное хозяйство', ref: '04' },
        { title: 'Финансирование проектов', ref: '12' },
      ],
    },
    exhibit: ['Производители насосов, труб, арматуры, систем фильтрации и водоподготовки', 'Поставщики решений для каналов, учёта воды, поиска утечек и капельного орошения', 'Разработчики мембранных технологий и оборотного водоснабжения', 'Производители мусоровозов, контейнеров, сортировочных линий и шредеров'],
    visit: ['Водоканалы, водхозы и ирригационные службы', 'Промышленные предприятия, горнодобыча, нефтегаз, энергетика', 'Акиматы, коммунальные службы, операторы отходов и полигоны', 'Переработчики и покупатели вторсырья', 'Девелоперы проектов опреснения на Каспии'],
    stands: ['Переработка литий-ионных батарей', 'Раздельный сбор отходов в школах'],
  },
  forum: {
    range: '12',
    tagline: 'Зелёные финансы, инвестиционные проекты и углеродный рынок',
    text: 'Общая деловая программа для всех трёх выставок. Проекты в энергетике, промышленности, воде и отходах находят здесь банки, фонды и международные организации.',
    market: [
      { num: '$2,9 млрд', label: 'рынок устойчивых облигаций Казахстана' },
      { num: '$3,5 млрд', label: 'рынок устойчивых облигаций всей Центральной Азии' },
      { num: '$2,1 млрд', label: 'сумма соглашений на RES 2026 EXPO' },
      { num: '17', label: 'меморандумов подписано на RES 2026 EXPO' },
    ],
    source: 'Источники: AIFC Green Finance Centre, май 2026 года; итоги RES 2026 EXPO',
    sectionsTitle: 'Зелёные финансы и углеродный рынок',
    groups: [{ items: [
      { title: 'Банки и лизинг' }, { title: 'Зелёные облигации и климатическое финансирование' }, { title: 'Учёт и верификация выбросов (MRV)' }, { title: 'Снижение выбросов и углеродные кредиты' }, { title: 'ESG-консалтинг' },
    ] }],
    exhibit: ['Банки, лизинговые компании и институты развития', 'Эмитенты и организаторы зелёных облигаций', 'Верификаторы выбросов и разработчики углеродных проектов', 'ESG-консультанты и рейтинговые агентства'],
    visit: ['Инициаторы проектов в энергетике, воде и отходах', 'Инвестиционные фонды и международные организации', 'Государственные органы и национальные компании', 'Финансовые директора и ESG-менеджеры'],
    stands: ['Экологические проекты банка', 'Банк из Китая', 'Китайско-Евразийский деловой совет'],
  },
};

const kk = {
  ui: {
    menu: 'Бағыттар',
    homeTitle: 'Үш салалық көрме және ортақ форум',
    homeLead: 'Бір алаң, бір мерзім. Өз салаңызды таңдаңыз: оның бетінде нарық көрсеткіштері, экспозиция бөлімдері және стендтерге кімдер келетіні жазылған.',
    more: 'Толығырақ',
    market: 'Нарық цифрлармен',
    sections: 'Экспозиция бөлімдері',
    exhibit: 'Кімдер қатысады',
    visit: 'Кімдер келеді',
    stands: 'RES 2026 EXPO көрмесіндегі сала',
    formats: 'Арнайы форматтар',
    sectionRef: 'Бөлімдер',
    sectionRefOne: 'Бөлім',
    forExhibitors: 'Экспоненттерге',
    forVisitors: 'Келушілерге',
    exhibitHead: 'Стендіңізге кімдер келеді',
    visitHead: 'Стендтерде кімдерді кездестіресіз',
    exhibitNote: 'Өтінім қалдырыңыз, менеджер сізбен байланысып, стендтің орны мен форматын таңдауға көмектеседі.',
    visitNote: 'Көрмеге кіру тегін, алдын ала тіркелу қажет.',
    onStands: 'Стендтерде',
    bookIn: '{n} бөлімінде стенд брондау',
    joinHead: 'Шешіміңізді оны сатып алатындарға көрсетіңіз',
    joinFigures: 'RES 2026 EXPO қорытындысы',
    short: { res: 'Энергия, көлік, қалалар', bat: 'Өнеркәсіптік экология', wama: 'Су және қалдықтар', forum: 'Жасыл қаржы' },
  },
  res: {
    range: '01–04',
    tagline: 'Таза энергия, экомобильділік, ақылды қалалар, биоалуантүрлілік',
    text: 'Қазақстан 2035 жылға қарай жаңартылатын энергетика қуатын екі еседен астам арттыруды жоспарлап отыр. Мұнда техника жеткізушілер энергетикалық компаниялармен, құрылыс салушылармен және әкімдіктермен кездеседі.',
    market: [
      { num: '8,4 ГВт', label: '2035 жылға қарай Қазақстандағы ЖЭК қуаты, жоспар бойынша' },
      { num: '26 ГВт', label: '2035 жылға дейін іске қосылатын барлық жаңа қуаттар' },
      { num: '6 ГВт', label: '2018 жылдан бері ЖЭК аукциондарында келісімшарт жасалған жобалар' },
      { num: '169', label: 'ЖЭК нысаны 2026 жылдың ортасында жұмыс істеді' },
      { num: '8,5%', label: '2026 жылдың 11 айында электр энергиясын өндірудегі ЖЭК үлесі' },
    ],
    source: 'Дереккөздер: ҚР Энергетика министрлігі, «Капитал», 2026 жылғы қараша мен желтоқсан',
    groups: [{ items: [
      { n: '01', title: 'Таза энергетика және энергия жинақтағыштар', desc: 'Күн энергетикасы; жел энергетикасы; су энергетикасы; BESS; сутегі; интеллектуалды желілер; энергия тиімділігі' },
      { n: '02', title: 'Экомобильділік және электр көлігі', desc: 'Электромобильдер, электробустар, электр жүк көліктері, зарядтау станциялары, тартқыш батареялар' },
      { n: '03', title: 'Ақылды қалалар және қала инфрақұрылымы', desc: 'Smart City, IoT, цифрлық платформалар, ақылды жарықтандыру, ТКШ цифрландыру, жасыл құрылыс' },
      { n: '04', title: 'Биоалуантүрлілік және табиғатты қорғау', desc: 'Спутниктік және дронмен мониторинг, фототұзақтар, өртті ерте анықтау, орманды қалпына келтіру, балық өсіру зауыттары' },
    ] }],
    exhibit: ['Күн панельдерін, жел турбиналарын және энергия жинақтағыштарды өндірушілер', 'Автоөндірушілер, электробус және зарядтау станцияларын жеткізушілер', 'Ақылды қала мен ТКШ платформаларын әзірлеушілер', 'Табиғат мониторингі және орманды қалпына келтіру компаниялары'],
    visit: ['Энергетикалық компаниялар және ЖЭК жобаларының девелоперлері', 'Әкімдіктер, коммуналдық қызметтер және көлік операторлары', 'Құрылыс салушылар және өнеркәсіптік энергия тұтынушылар', 'Инвесторлар және халықаралық ұйымдар'],
    stands: ['Күн панельдері', 'Электробустар', 'Электромобильдер'],
  },
  bat: {
    range: '05–06',
    tagline: 'Өнеркәсіпке арналған ең үздік қолжетімді техникалар (ЕҚТ)',
    text: 'Қазақстанның ірі зауыттары ЕҚТ-ға көшуге міндетті, 2031 жылдан бастап талап I санаттағы барлық кәсіпорынға қатысты болады. Оларға жабдық, мердігерлер және шығарындыларды бақылау жүйелері қажет.',
    market: [
      { num: '50', label: 'ең ірі кәсіпорын ЕҚТ-ны алғаш болып енгізіп, кешенді экологиялық рұқсат алады' },
      { num: '2031', label: 'ЕҚТ I санаттағы барлық кәсіпорынға міндетті болатын жыл' },
      { num: '24', label: 'ЕҚТ бойынша салалық анықтамалық Қазақстанда бекітілді' },
      { num: '456 млрд ₸', label: '2024 жылы Қазақстанда табиғатты қорғауға жұмсалды' },
    ],
    source: 'Дереккөздер: NUR.KZ, 2025 жылғы желтоқсан; IGTIC, 2026 жылғы қазан; ҚР Ұлттық статистика бюросы',
    groups: [{ items: [
      { n: '05', title: 'Өнеркәсіптік экология және ЕҚТ', desc: 'Ресурс үнемдейтін жабдық, жылуды кәдеге жарату, жиілік жетектері, CO₂ ұстау (CCUS), аз қалдықты технологиялар' },
      { n: '06', title: 'Ауаны тазарту және экологиялық мониторинг', desc: 'Өнеркәсіптік сүзгілер, газ тазарту, шаң ұстау, газ талдағыштар, шығарындылардың автоматты мониторингі' },
    ] }],
    exhibit: ['Сүзгі, газ тазарту және шаң ұстау жабдығын өндірушілер', 'Газ талдағыштар мен шығарындылар мониторингі жүйелерін жеткізушілер', 'Жылуды кәдеге жарату және CO₂ ұстау шешімдерін әзірлеушілер', 'Инжинирингтік және экологиялық консалтинг компаниялары'],
    visit: ['Металлургия, тау-кен, мұнай-газ және энергетика', 'Бас экологтар, инженерлер және өндіріс басшылары', 'Экология және өнеркәсіп саласындағы мемлекеттік органдар', 'Жаңғыртуды қаржыландыратын банктер'],
    stands: ['Тау-кен металлургия тобы', 'Ауа сапасының мониторингі', 'ЕҚТ бюросының рөлі туралы сессия'],
  },
  wama: {
    range: '07–11',
    tagline: 'Water & Waste Management: су ресурстары мен қалдықтарды басқару',
    text: 'Су өңірдің басты тақырыбына айналды: арналардағы шығын, қайта пайдалану, су үнемдеу. Мұнда су арналарына, су шаруашылықтарына, әкімдіктер мен қалдық операторларына арналған жабдықтар мен шешімдер бар.',
    market: [
      { num: '$24,2 млрд', label: '2025–2030 жылдары Орталық Азияда ауыз су мен кәрізге қажет' },
      { num: '228 млрд ₸', label: '2026–2028 жылдары Қазақстанда су үнемдеуге' },
      { num: '$418 млн', label: 'Әзербайжандағы Каспий суын тұщыландыру зауыты, тәулігіне 300 000 м³' },
      { num: '67', label: 'Қазақстандағы қалдық жобасы: 41 қайта өңдеу, 15 сұрыптау, 11 жинау паркі' },
      { num: '374 млрд ₸', label: 'Қазақстандағы қалдық жобаларын жеңілдетілген қаржыландыру' },
      { num: '$933 млн', label: 'Өзбекстанда жоспарланған алты «қалдықтан энергия» жобасы' },
    ],
    groups: [
      { title: 'Су', items: [
        { n: '07', title: 'Сумен жабдықтау және су тазарту', desc: 'Сорғылар, құбырлар мен арматура, сүзу, су дайындау, ағынды суларды тазарту, тұщыландыру' },
        { n: '08', title: 'Су ресурстарын басқару және су үнемдеу', desc: 'Арналарды қаптау, шығынды азайту, су есебі, ағуды іздеу, тамшылатып суару, гидромониторинг, тасқыннан қорғау' },
        { n: '09', title: 'Суды қайта пайдалану', desc: 'Айналымды сумен жабдықтау, ағынды және өнеркәсіптік суды қайта пайдалану, мембраналық технологиялар' },
      ] },
      { title: 'Қалдықтар', items: [
        { n: '10', title: 'Қалдықтарды жинау және басқару', desc: 'Қоқыс таситын көліктер, контейнерлер, коммуналдық техника, қайта тиеу станциялары, полигондар және рекультивация' },
        { n: '11', title: 'Қайта өңдеу және қайталама шикізат', desc: 'Сұрыптау желілері; шредерлер; пластик, металл, шыны және шина өңдеу; қалдықтан энергия алу' },
      ] },
    ],
    formats: [
      { title: 'Су технологияларының демосы', desc: 'Жабдықты алаңда жұмыс күйінде көрсету' },
      { title: 'Каспий суын тұщыландыру', desc: 'Тұщыландыру жобалары мен технологияларының таныстырылымы' },
      { title: 'Қалдықтарды тікелей сұрыптау', desc: 'Сұрыптау жабдығы жұмыс үстінде' },
      { title: 'Қайталама шикізат сатып алушылармен кездесулер', desc: 'Қайта өңдеушілер мен сатып алушылардың мақсатты кездесулері' },
      { title: 'Муниципалдық жобалар брифингтері', desc: 'Әкімдіктердің су және қалдық саласындағы жобалары' },
    ],
    special: {
      title: '«Арал және Каспий» арнайы жобасы',
      text: 'Өңірдің екі басты су айдынына арналған залдағы тақырыптық аймақ және іскерлік бағдарламаның жеке сессиясы. Компаниялар технологияларын көрсетеді, ал жоба бастамашылары мемлекеттік органдармен, халықаралық ұйымдармен және инвесторлармен кездеседі.',
      cta: 'Арнайы жобаға қатысу',
      topics: [
        { title: 'Тұщыландыру', ref: '07, 09' },
        { title: 'Аралдың құрғаған табанын қалпына келтіру, сексеуіл отырғызу', ref: '04' },
        { title: 'Каспий мониторингі', ref: '04, 06, 08' },
        { title: 'Балық шаруашылығы', ref: '04' },
        { title: 'Жобаларды қаржыландыру', ref: '12' },
      ],
    },
    exhibit: ['Сорғы, құбыр, арматура, сүзу және су дайындау жүйелерін өндірушілер', 'Арналар, су есебі, ағуды іздеу және тамшылатып суару шешімдерін жеткізушілер', 'Мембраналық технологиялар мен айналымды сумен жабдықтау жүйелерін әзірлеушілер', 'Қоқыс таситын көлік, контейнер, сұрыптау желісі және шредер өндірушілер'],
    visit: ['Су арналары, су шаруашылықтары және ирригация қызметтері', 'Өнеркәсіп, тау-кен, мұнай-газ, энергетика кәсіпорындары', 'Әкімдіктер, коммуналдық қызметтер, қалдық операторлары мен полигондар', 'Қайта өңдеушілер және қайталама шикізат сатып алушылар', 'Каспийдегі тұщыландыру жобаларының девелоперлері'],
    stands: ['Литий-ион батареяларын қайта өңдеу', 'Мектептерде қалдықты бөлек жинау'],
  },
  forum: {
    range: '12',
    tagline: 'Жасыл қаржы, инвестициялық жобалар және көміртек нарығы',
    text: 'Үш көрмеге ортақ іскерлік бағдарлама. Энергетика, өнеркәсіп, су және қалдық жобалары мұнда банктерді, қорларды және халықаралық ұйымдарды табады.',
    market: [
      { num: '$2,9 млрд', label: 'Қазақстандағы тұрақты облигациялар нарығы' },
      { num: '$3,5 млрд', label: 'бүкіл Орталық Азиядағы тұрақты облигациялар нарығы' },
      { num: '$2,1 млрд', label: 'RES 2026 EXPO көрмесіндегі келісімдер сомасы' },
      { num: '17', label: 'меморандумға RES 2026 EXPO көрмесінде қол қойылды' },
    ],
    source: 'Дереккөздер: AIFC Green Finance Centre, 2026 жылғы мамыр; RES 2026 EXPO қорытындысы',
    sectionsTitle: 'Жасыл қаржы және көміртек нарығы',
    groups: [{ items: [
      { title: 'Банктер және лизинг' }, { title: 'Жасыл облигациялар және климаттық қаржыландыру' }, { title: 'Шығарындыларды есепке алу және верификация (MRV)' }, { title: 'Шығарындыларды азайту және көміртек кредиттері' }, { title: 'ESG-консалтинг' },
    ] }],
    exhibit: ['Банктер, лизинг компаниялары және даму институттары', 'Жасыл облигация эмитенттері мен ұйымдастырушылары', 'Шығарынды верификаторлары және көміртек жобаларын әзірлеушілер', 'ESG-кеңесшілер және рейтинг агенттіктері'],
    visit: ['Энергетика, су және қалдық саласындағы жоба бастамашылары', 'Инвестициялық қорлар және халықаралық ұйымдар', 'Мемлекеттік органдар және ұлттық компаниялар', 'Қаржы директорлары және ESG-менеджерлер'],
    stands: ['Банктің экологиялық жобалары', 'Қытай банкі', 'Қытай-Еуразия іскерлік кеңесі'],
  },
};

const en = {
  ui: {
    menu: 'Industries',
    homeTitle: 'Three industry exhibitions and one shared forum',
    homeLead: 'One venue, same dates. Pick your industry: its page has the market figures, the exhibition sections and who will visit the stands.',
    more: 'Learn more',
    market: 'The market in figures',
    sections: 'Exhibition sections',
    exhibit: 'Who exhibits',
    visit: 'Who visits',
    stands: 'The industry at RES 2026 EXPO',
    formats: 'Special formats',
    sectionRef: 'Sections',
    sectionRefOne: 'Section',
    forExhibitors: 'For exhibitors',
    forVisitors: 'For visitors',
    exhibitHead: 'Who will come to your stand',
    visitHead: 'Who you will meet at the stands',
    exhibitNote: 'Leave a request and a manager will contact you to choose the location and format of your stand.',
    visitNote: 'Entry to the exhibition is free with pre-registration.',
    onStands: 'On the stands',
    bookIn: 'Book a stand in section {n}',
    joinHead: 'Show your solution to the people who buy it',
    joinFigures: 'RES 2026 EXPO results',
    short: { res: 'Energy, transport, cities', bat: 'Industrial ecology', wama: 'Water and waste', forum: 'Green finance' },
  },
  res: {
    range: '01–04',
    tagline: 'Clean energy, e-mobility, smart cities, biodiversity',
    text: 'Kazakhstan plans to more than double its renewable capacity by 2035. Here, equipment suppliers meet energy companies, developers and city administrations.',
    market: [
      { num: '8.4 GW', label: 'planned renewable capacity in Kazakhstan by 2035' },
      { num: '26 GW', label: 'of new capacity of all types to be commissioned by 2035' },
      { num: '6 GW', label: 'of projects contracted at renewable auctions since 2018' },
      { num: '169', label: 'renewable facilities in operation in mid-2026' },
      { num: '8.5%', label: 'renewable share of power generation, January–November 2026' },
    ],
    source: 'Sources: Ministry of Energy of Kazakhstan, Kapital.kz, November and December 2026',
    groups: [{ items: [
      { n: '01', title: 'Clean energy and storage', desc: 'Solar power; wind power; hydropower; BESS; hydrogen; smart grids; energy efficiency' },
      { n: '02', title: 'E-mobility and electric transport', desc: 'Electric cars; electric buses; electric trucks; charging stations; traction batteries' },
      { n: '03', title: 'Smart cities and urban infrastructure', desc: 'Smart City, IoT, digital platforms, smart lighting, digital utilities, green construction' },
      { n: '04', title: 'Biodiversity and nature conservation', desc: 'Satellite and drone monitoring, camera traps, early fire detection, reforestation, fish hatcheries' },
    ] }],
    exhibit: ['Manufacturers of solar panels, wind turbines and energy storage', 'Carmakers and suppliers of electric buses and charging stations', 'Developers of smart city and utility platforms', 'Nature monitoring and reforestation companies'],
    visit: ['Energy companies and renewable project developers', 'City administrations, utilities and transport operators', 'Construction developers and industrial energy users', 'Investors and international organisations'],
    stands: ['Solar panels', 'Electric buses', 'Electric cars'],
  },
  bat: {
    range: '05–06',
    tagline: 'Best available techniques (BAT) for industry',
    text: 'The largest plants in Kazakhstan must switch to BAT, and from 2031 the rule covers every Category I site. They need equipment, contractors and emission control systems.',
    market: [
      { num: '50', label: 'largest enterprises are the first to adopt BAT and obtain integrated environmental permits' },
      { num: '2031', label: 'the year BAT become mandatory for all Category I enterprises' },
      { num: '24', label: 'industry BAT reference documents approved in Kazakhstan' },
      { num: '₸456 bn', label: 'spent on environmental protection in Kazakhstan in 2024' },
    ],
    source: 'Sources: NUR.KZ, December 2025; IGTIC, October 2026; Bureau of National Statistics of Kazakhstan',
    groups: [{ items: [
      { n: '05', title: 'Industrial ecology and BAT', desc: 'Resource-saving equipment, heat recovery, variable frequency drives, carbon capture (CCUS), low-waste technologies' },
      { n: '06', title: 'Air purification and environmental monitoring', desc: 'Industrial filters, gas cleaning, dust collection, gas analysers, automated emission monitoring' },
    ] }],
    exhibit: ['Manufacturers of filters, gas cleaning and dust collection', 'Suppliers of gas analysers and emission monitoring systems', 'Developers of heat recovery and carbon capture solutions', 'Engineering and environmental consulting companies'],
    visit: ['Metals, mining, oil and gas, power generation', 'Chief environmental officers, engineers and plant managers', 'Government bodies for environment and industry', 'Banks that finance modernisation'],
    stands: ['Mining and metals group', 'Air quality monitoring', 'Session on the role of the BAT Bureau'],
  },
  wama: {
    range: '07–11',
    tagline: 'Water & Waste Management',
    text: 'Water has become the main issue of the region: losses in canals, reuse, conservation. Here you will find equipment and solutions for water utilities, irrigation services, city administrations and waste operators.',
    market: [
      { num: '$24.2 bn', label: 'needed for drinking water and sanitation in Central Asia in 2025–2030' },
      { num: '₸228 bn', label: 'for water conservation in Kazakhstan in 2026–2028' },
      { num: '$418 m', label: 'Caspian desalination plant in Azerbaijan, 300,000 m³ per day' },
      { num: '67', label: 'waste projects in Kazakhstan: 41 recycling, 15 sorting, 11 collection fleet' },
      { num: '₸374 bn', label: 'of concessional financing for waste projects in Kazakhstan' },
      { num: '$933 m', label: 'six planned waste-to-energy projects in Uzbekistan' },
    ],
    groups: [
      { title: 'Water', items: [
        { n: '07', title: 'Water supply and treatment', desc: 'Pumps, pipes and valves, filtration, water treatment, wastewater treatment, desalination' },
        { n: '08', title: 'Water management and conservation', desc: 'Canal lining, loss reduction, metering, leak detection, drip irrigation, hydrological monitoring, flood protection' },
        { n: '09', title: 'Water reuse', desc: 'Closed-loop water supply, reuse of wastewater and industrial water, membrane technologies' },
      ] },
      { title: 'Waste', items: [
        { n: '10', title: 'Waste collection and management', desc: 'Collection trucks, containers, municipal vehicles, transfer stations, landfills and reclamation' },
        { n: '11', title: 'Recycling and secondary materials', desc: 'Sorting lines; shredders; recycling of plastic, metal, glass and tyres; waste-to-energy' },
      ] },
    ],
    formats: [
      { title: 'Water technology demos', desc: 'Equipment shown in operation on site' },
      { title: 'Caspian desalination', desc: 'Presentations of desalination projects and technologies' },
      { title: 'Live waste sorting', desc: 'Sorting equipment in action' },
      { title: 'Meetings with secondary material buyers', desc: 'Targeted meetings of recyclers and buyers' },
      { title: 'Municipal project briefings', desc: 'Water and waste projects of city administrations' },
    ],
    special: {
      title: 'Aral and Caspian special project',
      text: 'A themed area in the hall and a dedicated session about the two main water bodies of the region. Companies show their technologies, and project initiators meet government bodies, international organisations and investors.',
      cta: 'Join the special project',
      topics: [
        { title: 'Desalination', ref: '07, 09' },
        { title: 'Restoring the dried Aral seabed, planting saxaul', ref: '04' },
        { title: 'Caspian monitoring', ref: '04, 06, 08' },
        { title: 'Fisheries', ref: '04' },
        { title: 'Project financing', ref: '12' },
      ],
    },
    exhibit: ['Manufacturers of pumps, pipes, valves, filtration and water treatment systems', 'Suppliers of canal, metering, leak detection and drip irrigation solutions', 'Developers of membrane technologies and closed-loop water supply', 'Manufacturers of collection trucks, containers, sorting lines and shredders'],
    visit: ['Water utilities and irrigation services', 'Industrial plants, mining, oil and gas, power generation', 'City administrations, municipal services, waste operators and landfills', 'Recyclers and buyers of secondary materials', 'Developers of Caspian desalination projects'],
    stands: ['Lithium-ion battery recycling', 'Separate waste collection in schools'],
  },
  forum: {
    range: '12',
    tagline: 'Green finance, investment projects and the carbon market',
    text: 'A shared business programme for all three exhibitions. Energy, industry, water and waste projects find banks, funds and international organisations here.',
    market: [
      { num: '$2.9 bn', label: 'sustainable bond market of Kazakhstan' },
      { num: '$3.5 bn', label: 'sustainable bond market of Central Asia as a whole' },
      { num: '$2.1 bn', label: 'in agreements at RES 2026 EXPO' },
      { num: '17', label: 'memoranda signed at RES 2026 EXPO' },
    ],
    source: 'Sources: AIFC Green Finance Centre, May 2026; results of RES 2026 EXPO',
    sectionsTitle: 'Green finance and the carbon market',
    groups: [{ items: [
      { title: 'Banks and leasing' }, { title: 'Green bonds and climate finance' }, { title: 'Emissions accounting and verification (MRV)' }, { title: 'Emission reduction and carbon credits' }, { title: 'ESG consulting' },
    ] }],
    exhibit: ['Banks, leasing companies and development institutions', 'Issuers and arrangers of green bonds', 'Emission verifiers and carbon project developers', 'ESG consultants and rating agencies'],
    visit: ['Initiators of energy, water and waste projects', 'Investment funds and international organisations', 'Government bodies and national companies', 'Chief financial officers and ESG managers'],
    stands: ['Environmental projects of the bank', 'Bank from China', 'China-Eurasian Business Council'],
  },
};

const zh = {
  ui: {
    menu: '行业方向',
    homeTitle: '三大行业展与一个共同论坛',
    homeLead: '同一场地，同一档期。选择您的行业，即可查看市场数据、展区划分以及观众构成。',
    more: '了解详情',
    market: '市场数据',
    sections: '展区划分',
    exhibit: '参展商',
    visit: '观众',
    stands: 'RES 2026 EXPO 行业现场',
    formats: '特色活动',
    sectionRef: '展区',
    sectionRefOne: '展区',
    forExhibitors: '致参展商',
    forVisitors: '致观众',
    exhibitHead: '谁会来到您的展位',
    visitHead: '您将在展位上见到谁',
    exhibitNote: '提交申请后，经理将与您联系，帮助选择展位位置和形式。',
    visitNote: '免费参观，需提前预注册。',
    onStands: '展出内容',
    bookIn: '预订{n}展区展位',
    joinHead: '向采购方展示您的解决方案',
    joinFigures: 'RES 2026 EXPO 成果',
    short: { res: '能源、交通、城市', bat: '工业生态', wama: '水与废弃物', forum: '绿色金融' },
  },
  res: {
    range: '01–04',
    tagline: '清洁能源、绿色出行、智慧城市、生物多样性',
    text: '哈萨克斯坦计划到2035年将可再生能源装机容量提高一倍以上。设备供应商可在此与能源公司、开发商和地方政府直接对接。',
    market: [
      { num: '8.4 GW', label: '哈萨克斯坦2035年可再生能源规划装机容量' },
      { num: '26 GW', label: '2035年前计划投产的各类新增装机' },
      { num: '6 GW', label: '2018年以来可再生能源拍卖签约项目总容量' },
      { num: '169', label: '2026年年中在运可再生能源设施数量' },
      { num: '8.5%', label: '2026年1至11月可再生能源发电占比' },
    ],
    source: '来源：哈萨克斯坦能源部、Kapital.kz,2026年11月和12月',
    groups: [{ items: [
      { n: '01', title: '清洁能源与储能', desc: '太阳能、风能、水电、BESS、氢能、智能电网、能效' },
      { n: '02', title: '绿色出行与电动交通', desc: '电动汽车、电动客车、电动卡车、充电站、动力电池' },
      { n: '03', title: '智慧城市与城市基础设施', desc: 'Smart City、物联网、数字平台、智能照明、公用事业数字化、绿色建筑' },
      { n: '04', title: '生物多样性与自然保护', desc: '卫星与无人机监测、红外相机、火灾早期预警、森林恢复、鱼类繁育' },
    ] }],
    exhibit: ['太阳能板、风力发电机和储能设备制造商', '汽车制造商、电动客车和充电站供应商', '智慧城市与公用事业平台开发商', '自然监测与森林恢复企业'],
    visit: ['能源公司与可再生能源项目开发商', '地方政府、公用事业和交通运营商', '房地产开发商与工业用能企业', '投资者与国际组织'],
    stands: ['太阳能板', '电动客车', '电动汽车'],
  },
  bat: {
    range: '05–06',
    tagline: '面向工业的最佳可行技术(BAT)',
    text: '哈萨克斯坦最大的工厂必须采用BAT,自2031年起该要求将覆盖所有一类企业。这些企业需要设备、承包商和排放监控系统。',
    market: [
      { num: '50', label: '家最大企业率先采用BAT并取得综合环境许可' },
      { num: '2031', label: '年起，BAT对所有一类企业强制适用' },
      { num: '24', label: '部行业BAT参考文件已在哈萨克斯坦获批' },
      { num: '4560亿坚戈', label: '2024年哈萨克斯坦环境保护支出' },
    ],
    source: '来源:NUR.KZ,2025年12月;IGTIC,2026年10月;哈萨克斯坦国家统计局',
    groups: [{ items: [
      { n: '05', title: '工业生态与BAT', desc: '节能节材设备、余热回收、变频驱动、碳捕集(CCUS)、低废技术' },
      { n: '06', title: '空气净化与环境监测', desc: '工业过滤器、气体净化、除尘、气体分析仪、排放自动监测' },
    ] }],
    exhibit: ['过滤、气体净化和除尘设备制造商', '气体分析仪与排放监测系统供应商', '余热回收与碳捕集方案开发商', '工程与环境咨询公司'],
    visit: ['冶金、采矿、油气和电力企业', '环保负责人、工程师和生产管理者', '环境与工业主管部门', '为技术改造提供融资的银行'],
    stands: ['矿业冶金集团', '空气质量监测', 'BAT局作用专题会议'],
  },
  wama: {
    range: '07–11',
    tagline: 'Water & Waste Management:水资源与废弃物管理',
    text: '水已成为本地区的首要议题：渠道渗漏、循环利用、节约用水。这里汇集面向水务公司、灌溉部门、地方政府和废弃物运营商的设备与方案。',
    market: [
      { num: '242亿美元', label: '2025至2030年中亚饮用水与排水所需投资' },
      { num: '2280亿坚戈', label: '2026至2028年哈萨克斯坦节水投入' },
      { num: '4.18亿美元', label: '阿塞拜疆里海海水淡化厂，日产30万立方米' },
      { num: '67', label: '个哈萨克斯坦废弃物项目:41个回收、15个分拣、11个收运车队' },
      { num: '3740亿坚戈', label: '哈萨克斯坦废弃物项目优惠融资' },
      { num: '9.33亿美元', label: '乌兹别克斯坦六个规划中的垃圾发电项目' },
    ],
    groups: [
      { title: '水', items: [
        { n: '07', title: '供水与水处理', desc: '水泵、管道与阀门、过滤、给水处理、污水处理、海水淡化' },
        { n: '08', title: '水资源管理与节水', desc: '渠道衬砌、降低损耗、用水计量、检漏、滴灌、水文监测、防洪' },
        { n: '09', title: '水的循环利用', desc: '循环供水、污水与工业用水回用、膜技术' },
      ] },
      { title: '废弃物', items: [
        { n: '10', title: '废弃物收集与管理', desc: '垃圾车、容器、市政车辆、转运站、填埋场与生态修复' },
        { n: '11', title: '回收与再生资源', desc: '分拣线；破碎机；塑料、金属、玻璃和轮胎回收；垃圾发电' },
      ] },
    ],
    formats: [
      { title: '水技术演示', desc: '现场展示设备运行' },
      { title: '里海海水淡化', desc: '淡化项目与技术推介' },
      { title: '现场垃圾分拣', desc: '分拣设备实际运行' },
      { title: '再生资源买家对接会', desc: '回收企业与买家的定向会面' },
      { title: '市政项目简报会', desc: '地方政府的水务与废弃物项目' },
    ],
    special: {
      title: '“咸海与里海”专项',
      text: '展厅内的主题区域以及商务日程中的专场会议，聚焦本地区两大水体。企业展示技术，项目发起方与政府机构、国际组织和投资者会面。',
      cta: '参与专项',
      topics: [
        { title: '海水淡化', ref: '07, 09' },
        { title: '咸海干涸湖底修复与梭梭种植', ref: '04' },
        { title: '里海监测', ref: '04, 06, 08' },
        { title: '渔业', ref: '04' },
        { title: '项目融资', ref: '12' },
      ],
    },
    exhibit: ['水泵、管道、阀门、过滤与水处理系统制造商', '渠道、用水计量、检漏和滴灌方案供应商', '膜技术与循环供水系统开发商', '垃圾车、容器、分拣线和破碎机制造商'],
    visit: ['水务公司与灌溉部门', '工业、采矿、油气和电力企业', '地方政府、市政服务、废弃物运营商与填埋场', '回收企业与再生资源买家', '里海淡化项目开发商'],
    stands: ['锂离子电池回收', '校园垃圾分类'],
  },
  forum: {
    range: '12',
    tagline: '绿色金融、投资项目与碳市场',
    text: '三大展会共同的商务日程。能源、工业、水务和废弃物项目可在此对接银行、基金和国际组织。',
    market: [
      { num: '29亿美元', label: '哈萨克斯坦可持续债券市场规模' },
      { num: '35亿美元', label: '整个中亚可持续债券市场规模' },
      { num: '21亿美元', label: 'RES 2026 EXPO 签约金额' },
      { num: '17', label: '份备忘录在 RES 2026 EXPO 签署' },
    ],
    source: '来源:AIFC Green Finance Centre,2026年5月;RES 2026 EXPO 成果',
    sectionsTitle: '绿色金融与碳市场',
    groups: [{ items: [
      { title: '银行与租赁' }, { title: '绿色债券与气候融资' }, { title: '排放核算与核查(MRV)' }, { title: '减排与碳信用' }, { title: 'ESG咨询' },
    ] }],
    exhibit: ['银行、租赁公司和开发机构', '绿色债券发行人与承销商', '排放核查机构与碳项目开发商', 'ESG顾问与评级机构'],
    visit: ['能源、水务和废弃物项目发起方', '投资基金与国际组织', '政府机构与国有企业', '财务总监与ESG经理'],
    stands: ['银行的环保项目', '来自中国的银行', '中国欧亚商务理事会'],
  },
};

const TEXTS = { ru, kk, en, zh };

export const getDirectionTexts = (language) => TEXTS[language] || ru;
