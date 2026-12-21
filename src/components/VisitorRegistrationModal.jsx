import React, { useState, useEffect } from 'react';
import { Send } from 'lucide-react';
import FormPageShell from './FormPageShell';
import { useLanguage } from '../contexts/LanguageContext';
import { countryName, getCountryOptions } from '../data/countries';
import TelegramCommunityInvite from './TelegramCommunityInvite';
import { REG_TEXTS, regTexts, mediaStatus, MEDIA_EMAIL, CREW_OPTIONS } from '../data/registration';

const VISITOR_TRANSLATIONS = {
  ru: {
    title: 'Предрегистрация посетителей',
    subtitle: 'Бесплатный вход на Международную выставку зелёных технологий RES+ EXPO 2027 и открытые сессии деловой программы',
    contactTitle: '👤 Контактные данные',
    nameLabel: 'ФИО',
    companyLabel: 'Компания / Организация',
    companyHint: 'Студентам: укажите вуз',
    jobTitleLabel: 'Должность',
    countryLabel: 'Страна',
    countryPlaceholder: 'Выберите страну',
    cityLabel: 'Город',
    emailLabel: 'Email',
    phoneLabel: 'Телефон',
    whoAreYouTitle: '🎯 Категория посетителя',
    categories: [
      { id: 'business', title: 'Представитель бизнеса', desc: 'компания, специалист' },
      { id: 'gov', title: 'Представитель госоргана' },
      { id: 'investor', title: 'Инвестор / финансовая организация' },
      { id: 'intl', title: 'Международная организация' },
      { id: 'expert', title: 'Эксперт / учёный' },
      { id: 'media', title: 'СМИ' },
      { id: 'student', title: 'Студент' },
      { id: 'other', title: 'Другое' }
    ],
    otherCategoryPlaceholder: 'Укажите вашу сферу деятельности...',
    orgTitle: 'Ваша организация',
    industryLabel: 'Отрасль организации',
    industryPlaceholder: 'Выберите отрасль',
    industries: [
      { id: 'renewables', title: 'Возобновляемая энергетика (ВИЭ)' },
      { id: 'power', title: 'Традиционная энергетика и сети' },
      { id: 'water', title: 'Водное хозяйство и водоканалы' },
      { id: 'waste', title: 'Отходы и переработка' },
      { id: 'oil_mining', title: 'Нефтегаз и горнодобыча' },
      { id: 'manufacturing', title: 'Промышленность и производство' },
      { id: 'construction', title: 'Строительство и ЖКХ' },
      { id: 'transport', title: 'Транспорт и логистика' },
      { id: 'agriculture', title: 'Сельское хозяйство' },
      { id: 'finance', title: 'Финансы и инвестиции' },
      { id: 'government', title: 'Госуправление' },
      { id: 'science', title: 'Наука и образование' },
      { id: 'consulting', title: 'Консалтинг и услуги' },
      { id: 'other', title: 'Другое' }
    ],
    otherIndustryPlaceholder: 'Укажите отрасль...',
    purchaseRoleLabel: 'Роль в закупках',
    purchaseRoles: [
      { id: 'decides', title: 'Принимаю решения о закупках' },
      { id: 'influences', title: 'Влияю на решение' },
      { id: 'none', title: 'Не участвую в закупках' }
    ],
    companySizeLabel: 'Размер организации',
    companySizes: [
      { id: 's50', title: 'До 50 сотрудников' },
      { id: 's250', title: '51–250' },
      { id: 's1000', title: '251–1000' },
      { id: 's1000plus', title: 'Более 1000' }
    ],
    interestsTitle: '🔍 Что интересует? (можно несколько)',
    interests: [
      { id: 'exhibition', title: 'Выставка' },
      { id: 'plenary', title: 'Пленарная сессия' },
      { id: 'panels', title: 'Панельные сессии', desc: 'открытые сессии — бесплатно, закрытые — по делегатскому пакету' },
      { id: 'forum', title: 'Green Investment Forum', desc: 'по делегатскому пакету' }
    ],
    thematicsTitle: '🌱 Направления (можно несколько)',
    thematics: [
      {
        id: 'green_energy',
        title: 'Green Energy',
        desc: 'возобновляемая энергия, водород, энергоэффективность, энергопереход'
      },
      {
        id: 'water_future',
        title: 'Water Future',
        desc: 'водная безопасность, ледники, Арал и Каспий и т.д.'
      },
      {
        id: 'circular_economy',
        title: 'Circular Economy',
        desc: 'управление отходами, переработка, экономика замкнутого цикла'
      },
      {
        id: 'climate_action',
        title: 'Climate Action',
        desc: 'декарбонизация промышленности, карбоновые рынки, адаптация'
      },
      {
        id: 'green_finance',
        title: 'Green Finance',
        desc: 'инвестиции, ESG, зелёное финансирование'
      },
      {
        id: 'eco_culture',
        title: 'Eco Culture',
        desc: 'эко-кино, устойчивая мода, образование и молодёжь'
      }
    ],
    sideEventsTitle: '✨ Side events (можно несколько)',
    sideEvents: [
      { id: 'film_festival', title: 'Astana Eco Film Festival' },
      { id: 'fashion_show', title: 'Green Runway Fashion Show' },
      { id: 'green_talks', title: 'Подкаст Green Talks' },
      { id: 'culture', title: 'Культурная программа' }
    ],
    sourceTitle: '📢 Откуда узнали о выставке?',
    sources: [
      { id: 'email', title: 'Email-рассылка' },
      { id: 'social', title: 'Соцсети' },
      { id: 'web', title: 'Сайт / поиск' },
      { id: 'partners', title: 'Коллеги / партнёры' },
      { id: 'association', title: 'Отраслевая ассоциация / палата' },
      { id: 'media', title: 'СМИ' },
      { id: 'exhibitor', title: 'Приглашение экспонента' },
      { id: 'other', title: 'Другое' }
    ],
    otherSourcePlaceholder: 'Уточните источник...',
    visited2026Label: 'Были на RES 2026?',
    visited2026: [
      { id: 'yes', title: 'Да' },
      { id: 'no', title: 'Нет' }
    ],
    policyAgreement: 'Я согласен(на) на сбор и обработку персональных данных в соответствии с',
    policyLink: 'Политикой конфиденциальности',
    policyAfter: '',
    newsletterAgreement: 'Согласен получать новости и рассылку RES+ EXPO',
    submitBtn: 'Зарегистрироваться бесплатно',
    submittingBtn: 'Регистрация...',
    successTitle: 'Вы успешно зарегистрированы!',
    successDesc: 'Спасибо за интерес к выставке «RES+ EXPO 2027». Электронный бейдж и подробная информация о посещении будут направлены на указанный Email накануне мероприятия.',
    closeBtn: 'Закрыть',
    policyRequiredError: 'Необходимо подтвердить согласие на обработку персональных данных.',
    errors: {
      fill: 'Заполните это поле',
      pick: 'Выберите один вариант',
      email: 'Проверьте адрес: нужен вид name@company.com',
      phone: 'Укажите номер полностью, с кодом страны',
      form: 'Заполните поля, отмеченные красным.'
    }
  },
  kk: {
    title: 'Келушілерді алдын ала тіркеу',
    subtitle: 'RES+ EXPO 2027 халықаралық жасыл технологиялар көрмесіне және іскерлік бағдарламаның ашық сессияларына тегін кіру',
    contactTitle: '👤 Байланыс деректері',
    nameLabel: 'Аты-жөні',
    companyLabel: 'Компания / Ұйым',
    companyHint: 'Студенттерге: оқу орнын көрсетіңіз',
    jobTitleLabel: 'Лауазымы',
    countryLabel: 'Ел',
    countryPlaceholder: 'Елді таңдаңыз',
    cityLabel: 'Қала',
    emailLabel: 'Email',
    phoneLabel: 'Телефон',
    whoAreYouTitle: '🎯 Келуші санаты',
    categories: [
      { id: 'business', title: 'Бизнес өкілі', desc: 'компания, маман' },
      { id: 'gov', title: 'Мемлекеттік орган өкілі' },
      { id: 'investor', title: 'Инвестор / қаржы ұйымы' },
      { id: 'intl', title: 'Халықаралық ұйым' },
      { id: 'expert', title: 'Сарапшы / ғалым' },
      { id: 'media', title: 'БАҚ' },
      { id: 'student', title: 'Студент' },
      { id: 'other', title: 'Басқа' }
    ],
    otherCategoryPlaceholder: 'Қызмет саласын көрсетіңіз...',
    orgTitle: 'Сіздің ұйымыңыз',
    industryLabel: 'Ұйымның саласы',
    industryPlaceholder: 'Саланы таңдаңыз',
    industries: [
      { id: 'renewables', title: 'Жаңартылатын энергетика (ЖЭК)' },
      { id: 'power', title: 'Дәстүрлі энергетика және желілер' },
      { id: 'water', title: 'Су шаруашылығы және сумен жабдықтау' },
      { id: 'waste', title: 'Қалдықтар және қайта өңдеу' },
      { id: 'oil_mining', title: 'Мұнай-газ және тау-кен өндіру' },
      { id: 'manufacturing', title: 'Өнеркәсіп және өндіріс' },
      { id: 'construction', title: 'Құрылыс және ТКШ' },
      { id: 'transport', title: 'Көлік және логистика' },
      { id: 'agriculture', title: 'Ауыл шаруашылығы' },
      { id: 'finance', title: 'Қаржы және инвестиция' },
      { id: 'government', title: 'Мемлекеттік басқару' },
      { id: 'science', title: 'Ғылым және білім' },
      { id: 'consulting', title: 'Консалтинг және қызметтер' },
      { id: 'other', title: 'Басқа' }
    ],
    otherIndustryPlaceholder: 'Саланы көрсетіңіз...',
    purchaseRoleLabel: 'Сатып алудағы рөліңіз',
    purchaseRoles: [
      { id: 'decides', title: 'Сатып алу туралы шешім қабылдаймын' },
      { id: 'influences', title: 'Шешімге ықпал етемін' },
      { id: 'none', title: 'Сатып алуға қатыспаймын' }
    ],
    companySizeLabel: 'Ұйымның көлемі',
    companySizes: [
      { id: 's50', title: '50 қызметкерге дейін' },
      { id: 's250', title: '51–250' },
      { id: 's1000', title: '251–1000' },
      { id: 's1000plus', title: '1000-нан астам' }
    ],
    interestsTitle: '🔍 Не қызықтырады? (бірнешеуін таңдауға болады)',
    interests: [
      { id: 'exhibition', title: 'Көрме' },
      { id: 'plenary', title: 'Пленарлық сессия' },
      { id: 'panels', title: 'Панельдік сессиялар', desc: 'ашық сессиялар — тегін, жабық сессиялар — делегаттық пакетпен' },
      { id: 'forum', title: 'Green Investment Forum', desc: 'делегаттық пакетпен' }
    ],
    thematicsTitle: '🌱 Бағыттар (бірнешеуін таңдауға болады)',
    thematics: [
      {
        id: 'green_energy',
        title: 'Green Energy',
        desc: 'жаңартылатын энергия, сутегі, энергия тиімділігі, энергетикалық көшу'
      },
      {
        id: 'water_future',
        title: 'Water Future',
        desc: 'су қауіпсіздігі, мұздықтар, Арал және Каспий т.б.'
      },
      {
        id: 'circular_economy',
        title: 'Circular Economy',
        desc: 'қалдықтарды басқару, қайта өңдеу, тұйық цикл экономикасы'
      },
      {
        id: 'climate_action',
        title: 'Climate Action',
        desc: 'өнеркәсіпті декарбонизациялау, көміртегі нарығы, бейімделу'
      },
      {
        id: 'green_finance',
        title: 'Green Finance',
        desc: 'инвестициялар, ESG, жасыл қаржыландыру'
      },
      {
        id: 'eco_culture',
        title: 'Eco Culture',
        desc: 'эко-кино, тұрақты сән, білім және жастар'
      }
    ],
    sideEventsTitle: '✨ Side events (бірнешеуін таңдауға болады)',
    sideEvents: [
      { id: 'film_festival', title: 'Astana Eco Film Festival' },
      { id: 'fashion_show', title: 'Green Runway Fashion Show' },
      { id: 'green_talks', title: 'Green Talks подкасты' },
      { id: 'culture', title: 'Мәдени бағдарлама' }
    ],
    sourceTitle: '📢 Көрме туралы қайдан білдіңіз?',
    sources: [
      { id: 'email', title: 'Email тарату' },
      { id: 'social', title: 'Әлеуметтік желілер' },
      { id: 'web', title: 'Сайт / іздеу жүйесі' },
      { id: 'partners', title: 'Әріптестер / серіктестер' },
      { id: 'association', title: 'Салалық қауымдастық / палата' },
      { id: 'media', title: 'БАҚ' },
      { id: 'exhibitor', title: 'Экспоненттің шақыруы' },
      { id: 'other', title: 'Басқа' }
    ],
    otherSourcePlaceholder: 'Ақпарат көзін көрсетіңіз...',
    visited2026Label: 'RES 2026 көрмесінде болдыңыз ба?',
    visited2026: [
      { id: 'yes', title: 'Иә' },
      { id: 'no', title: 'Жоқ' }
    ],
    policyAgreement: '',
    policyLink: 'Құпиялылық саясатына',
    policyAfter: 'сәйкес дербес деректерімді жинауға және өңдеуге келісемін',
    newsletterAgreement: 'RES+ EXPO жаңалықтары мен хабарламаларын алуға келісемін',
    submitBtn: 'Тегін тіркелу',
    submittingBtn: 'Тіркелуде...',
    successTitle: 'Сіз сәтті тіркелдіңіз!',
    successDesc: '«RES+ EXPO 2027» көрмесіне қызығушылық танытқаныңыз үшін рақмет. Электронды бейдж бен толық ақпарат іс-шара қарсаңында Email-ге жіберіледі.',
    closeBtn: 'Жабу',
    policyRequiredError: 'Дербес деректерді өңдеуге келісім беру қажет.',
    errors: {
      fill: 'Осы өрісті толтырыңыз',
      pick: 'Бір нұсқаны таңдаңыз',
      email: 'Мекенжайды тексеріңіз: name@company.com түрінде болуы керек',
      phone: 'Нөмірді ел кодымен толық көрсетіңіз',
      form: 'Қызылмен белгіленген өрістерді толтырыңыз.'
    }
  },
  en: {
    title: 'Visitor Pre-registration',
    subtitle: 'Free admission to the RES+ EXPO 2027 International Green Technologies Exhibition and the open sessions of the business program',
    contactTitle: '👤 Contact Details',
    nameLabel: 'Full Name',
    companyLabel: 'Company / Organization',
    companyHint: 'Students: enter your university',
    jobTitleLabel: 'Job Title',
    countryLabel: 'Country',
    countryPlaceholder: 'Select a country',
    cityLabel: 'City',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    whoAreYouTitle: '🎯 Visitor category',
    categories: [
      { id: 'business', title: 'Business representative', desc: 'company, specialist' },
      { id: 'gov', title: 'Government representative' },
      { id: 'investor', title: 'Investor / financial institution' },
      { id: 'intl', title: 'International organization' },
      { id: 'expert', title: 'Expert / researcher' },
      { id: 'media', title: 'Media' },
      { id: 'student', title: 'Student' },
      { id: 'other', title: 'Other' }
    ],
    otherCategoryPlaceholder: 'Specify your field of activity...',
    orgTitle: 'Your organization',
    industryLabel: 'Industry',
    industryPlaceholder: 'Select an industry',
    industries: [
      { id: 'renewables', title: 'Renewable energy' },
      { id: 'power', title: 'Conventional energy and grids' },
      { id: 'water', title: 'Water management and utilities' },
      { id: 'waste', title: 'Waste and recycling' },
      { id: 'oil_mining', title: 'Oil, gas and mining' },
      { id: 'manufacturing', title: 'Industry and manufacturing' },
      { id: 'construction', title: 'Construction and housing utilities' },
      { id: 'transport', title: 'Transport and logistics' },
      { id: 'agriculture', title: 'Agriculture' },
      { id: 'finance', title: 'Finance and investment' },
      { id: 'government', title: 'Public administration' },
      { id: 'science', title: 'Science and education' },
      { id: 'consulting', title: 'Consulting and services' },
      { id: 'other', title: 'Other' }
    ],
    otherIndustryPlaceholder: 'Specify your industry...',
    purchaseRoleLabel: 'Role in purchasing',
    purchaseRoles: [
      { id: 'decides', title: 'I make purchasing decisions' },
      { id: 'influences', title: 'I influence the decision' },
      { id: 'none', title: 'I am not involved in purchasing' }
    ],
    companySizeLabel: 'Organization size',
    companySizes: [
      { id: 's50', title: 'Up to 50 employees' },
      { id: 's250', title: '51–250' },
      { id: 's1000', title: '251–1,000' },
      { id: 's1000plus', title: 'More than 1,000' }
    ],
    interestsTitle: '🔍 What interests you? (select multiple)',
    interests: [
      { id: 'exhibition', title: 'Exhibition' },
      { id: 'plenary', title: 'Plenary session' },
      { id: 'panels', title: 'Panel sessions', desc: 'open sessions are free, closed sessions require a delegate package' },
      { id: 'forum', title: 'Green Investment Forum', desc: 'with a delegate package' }
    ],
    thematicsTitle: '🌱 Tracks (select multiple)',
    thematics: [
      {
        id: 'green_energy',
        title: 'Green Energy',
        desc: 'renewable energy, hydrogen, energy efficiency, transition'
      },
      {
        id: 'water_future',
        title: 'Water Future',
        desc: 'water security, glaciers, Aral & Caspian Sea, etc.'
      },
      {
        id: 'circular_economy',
        title: 'Circular Economy',
        desc: 'waste management, recycling, circular economy solutions'
      },
      {
        id: 'climate_action',
        title: 'Climate Action',
        desc: 'industrial decarbonization, carbon markets, adaptation'
      },
      {
        id: 'green_finance',
        title: 'Green Finance',
        desc: 'investments, ESG, green financing mechanisms'
      },
      {
        id: 'eco_culture',
        title: 'Eco Culture',
        desc: 'eco-cinema, sustainable fashion, education and youth'
      }
    ],
    sideEventsTitle: '✨ Side events (select multiple)',
    sideEvents: [
      { id: 'film_festival', title: 'Astana Eco Film Festival' },
      { id: 'fashion_show', title: 'Green Runway Fashion Show' },
      { id: 'green_talks', title: 'Green Talks Podcast' },
      { id: 'culture', title: 'Cultural Program' }
    ],
    sourceTitle: '📢 How did you hear about the exhibition?',
    sources: [
      { id: 'email', title: 'Email newsletter' },
      { id: 'social', title: 'Social media' },
      { id: 'web', title: 'Website / search' },
      { id: 'partners', title: 'Colleagues / partners' },
      { id: 'association', title: 'Industry association / chamber' },
      { id: 'media', title: 'Media' },
      { id: 'exhibitor', title: 'Invitation from an exhibitor' },
      { id: 'other', title: 'Other' }
    ],
    otherSourcePlaceholder: 'Specify the source...',
    visited2026Label: 'Did you visit RES 2026?',
    visited2026: [
      { id: 'yes', title: 'Yes' },
      { id: 'no', title: 'No' }
    ],
    policyAgreement: 'I consent to the collection and processing of my personal data in accordance with the',
    policyLink: 'Privacy Policy',
    policyAfter: '',
    newsletterAgreement: 'I agree to receive news and updates from RES+ EXPO',
    submitBtn: 'Register for Free',
    submittingBtn: 'Registering...',
    successTitle: 'You are successfully registered!',
    successDesc: 'Thank you for your interest in «RES+ EXPO 2027». Your electronic badge and visiting details will be sent to your email prior to the event.',
    closeBtn: 'Close',
    policyRequiredError: 'Consent to personal data processing is required.',
    errors: {
      fill: 'Please fill in this field',
      pick: 'Please select one option',
      email: 'Check the address: it should look like name@company.com',
      phone: 'Enter the full number with the country code',
      form: 'Please complete the fields marked in red.'
    }
  },
  zh: {
    title: '观众预登记',
    subtitle: '免费入场参观 RES+ EXPO 2027 国际绿色技术展览会，并参加商务活动的公开会议',
    contactTitle: '👤 联系方式',
    nameLabel: '姓名',
    companyLabel: '公司 / 机构',
    companyHint: '学生请填写所在院校',
    jobTitleLabel: '职务',
    countryLabel: '国家',
    countryPlaceholder: '请选择国家',
    cityLabel: '城市',
    emailLabel: '电子邮箱',
    phoneLabel: '电话',
    whoAreYouTitle: '🎯 观众类别',
    categories: [
      { id: 'business', title: '企业代表', desc: '企业、专业人员' },
      { id: 'gov', title: '政府机构代表' },
      { id: 'investor', title: '投资者 / 金融机构' },
      { id: 'intl', title: '国际组织' },
      { id: 'expert', title: '专家 / 学者' },
      { id: 'media', title: '媒体' },
      { id: 'student', title: '学生' },
      { id: 'other', title: '其他' }
    ],
    otherCategoryPlaceholder: '请注明所在领域...',
    orgTitle: '您的机构',
    industryLabel: '所属行业',
    industryPlaceholder: '请选择行业',
    industries: [
      { id: 'renewables', title: '可再生能源' },
      { id: 'power', title: '传统能源与电网' },
      { id: 'water', title: '水利与供水' },
      { id: 'waste', title: '废弃物与回收利用' },
      { id: 'oil_mining', title: '油气与采矿' },
      { id: 'manufacturing', title: '工业与制造' },
      { id: 'construction', title: '建筑与市政公用' },
      { id: 'transport', title: '交通与物流' },
      { id: 'agriculture', title: '农业' },
      { id: 'finance', title: '金融与投资' },
      { id: 'government', title: '公共管理' },
      { id: 'science', title: '科研与教育' },
      { id: 'consulting', title: '咨询与服务' },
      { id: 'other', title: '其他' }
    ],
    otherIndustryPlaceholder: '请注明所属行业...',
    purchaseRoleLabel: '采购中的角色',
    purchaseRoles: [
      { id: 'decides', title: '我做采购决策' },
      { id: 'influences', title: '我影响采购决策' },
      { id: 'none', title: '不参与采购' }
    ],
    companySizeLabel: '机构规模',
    companySizes: [
      { id: 's50', title: '50人以下' },
      { id: 's250', title: '51–250人' },
      { id: 's1000', title: '251–1000人' },
      { id: 's1000plus', title: '1000人以上' }
    ],
    interestsTitle: '🔍 您的兴趣方向？（可多选）',
    interests: [
      { id: 'exhibition', title: '展览' },
      { id: 'plenary', title: '全体大会' },
      { id: 'panels', title: '专题论坛', desc: '公开会议免费，闭门会议需购买代表套餐' },
      { id: 'forum', title: '绿色投资论坛', desc: '需购买代表套餐' }
    ],
    thematicsTitle: '🌱 专题板块（可多选）',
    thematics: [
      {
        id: 'green_energy',
        title: 'Green Energy',
        desc: '可再生能源、氢能、能效提升、能源转型'
      },
      {
        id: 'water_future',
        title: 'Water Future',
        desc: '水资源安全、冰川保护、咸海与里海治理'
      },
      {
        id: 'circular_economy',
        title: 'Circular Economy',
        desc: '固废管理、资源循环、循环经济解决方案'
      },
      {
        id: 'climate_action',
        title: 'Climate Action',
        desc: '工业脱碳、碳交易市场、气候适应'
      },
      {
        id: 'green_finance',
        title: 'Green Finance',
        desc: '绿色投资、ESG评估、绿色金融工具'
      },
      {
        id: 'eco_culture',
        title: 'Eco Culture',
        desc: '生态电影节、可持续时尚、环保教育与青年'
      }
    ],
    sideEventsTitle: '✨ 边会活动（可多选）',
    sideEvents: [
      { id: 'film_festival', title: '阿斯塔纳生态电影节' },
      { id: 'fashion_show', title: '绿色T台生态时装秀' },
      { id: 'green_talks', title: 'Green Talks播客访谈' },
      { id: 'culture', title: '文化体验项目' }
    ],
    sourceTitle: '📢 从何处获悉本届展会？',
    sources: [
      { id: 'email', title: '邮件资讯' },
      { id: 'social', title: '社交媒体' },
      { id: 'web', title: '网站 / 搜索引擎' },
      { id: 'partners', title: '同事 / 合作伙伴' },
      { id: 'association', title: '行业协会 / 商会' },
      { id: 'media', title: '新闻媒体' },
      { id: 'exhibitor', title: '参展商邀请' },
      { id: 'other', title: '其他' }
    ],
    otherSourcePlaceholder: '请注明信息来源...',
    visited2026Label: '您是否参观过 RES 2026？',
    visited2026: [
      { id: 'yes', title: '是' },
      { id: 'no', title: '否' }
    ],
    policyAgreement: '我同意根据',
    policyLink: '《隐私政策》',
    policyAfter: '收集和处理我的个人信息',
    newsletterAgreement: '同意接收RES+ EXPO展会资讯与电子简报',
    submitBtn: '免费登记',
    submittingBtn: '正在提交...',
    successTitle: '登记成功！',
    successDesc: '感谢您关注«RES+ EXPO 2027»。电子入场胸牌及详细参会指南将在展会开幕前发送至您的电子邮箱。',
    closeBtn: '关闭',
    policyRequiredError: '请先勾选并同意个人信息处理政策。',
    errors: {
      fill: '请填写此项',
      pick: '请选择一项',
      email: '请检查邮箱格式，例如 name@company.com',
      phone: '请填写完整号码（含国家代码）',
      form: '请填写标红的项目。'
    }
  }
};

// section titles in the translations start with an emoji — the page design shows numbers instead
const plain = (text = '') => text.replace(/^[^\p{L}\p{N}]+/u, '');

// "СМИ" has its own form now (Dec 2026): the visitor form no longer offers it as a category
const VISITOR_CATEGORY_EXCLUDE = ['media'];

const LINK_RE = /^(https?:\/\/)?[^\s/@]+\.[^\s/]{2,}(\/\S*)?$/i;

const INITIAL_FORM = {
  name: '',
  company: '',
  website: '',
  jobTitle: '',
  country: '',
  city: '',
  email: '',
  phone: '',
  // nothing is preselected: an untouched question must not look like an answer
  category: '',
  otherCategory: '',
  industry: '',
  otherIndustry: '',
  level: '',
  purchaseRole: '',
  companySize: '',
  sections: [],
  timeline: '',
  b2b: '',
  mediaType: '',
  mediaRole: '',
  link: '',
  audience: '',
  crew: '1',
  camera: '',
  comment: '',
  offer: '',
  interests: [],
  thematics: [],
  sideEvents: [],
  source: '',
  otherSource: '',
  visited2026: '',
  agreementPolicy: false,
  agreementNewsletter: false,
  hpField: ''
};

// type: 'visitor' | 'buyer' (professional visitor) | 'media' — App renders it with key={type}, so a new type starts
// with a clean form. onOpenMediaPartner: the participation form with "Media partner" ticked.
const VisitorRegistrationModal = ({ isOpen, type = 'visitor', onClose, onBackToChoice, onSwitchType, onOpenMediaPartner }) => {
  const { language, setLanguage } = useLanguage();
  const currentLang = VISITOR_TRANSLATIONS[language] ? language : 'ru';
  const t = VISITOR_TRANSLATIONS[currentLang];
  const r = regTexts(currentLang);
  const isBuyer = type === 'buyer';
  const isMedia = type === 'media';
  const isVisitor = !isBuyer && !isMedia;
  // media form: 'soon' before 5 April 2027, 'open', 'closed' after 2 May 2027
  const mediaState = isMedia ? mediaStatus() : 'open';

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // full page now (Dec 2026): start at the top
  useEffect(() => {
    if (isOpen) window.scrollTo({ top: 0 });
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLanguageChange = (langCode) => {
    setLanguage(langCode);
    window.location.hash = `#registration-${type}-${langCode}`;
  };

  const clearError = (name) => {
    setFieldErrors(prev => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const setField = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    clearError(name);
  };

  const handleInputChange = (e) => {
    const { name, value, type: inputType, checked } = e.target;
    setField(name, inputType === 'checkbox' ? checked : value);
  };

  // multi-choice answers hold option ids, so a language switch keeps the choice
  const toggleOption = (name, id) => {
    setFormData(prev => ({
      ...prev,
      [name]: prev[name].includes(id) ? prev[name].filter(x => x !== id) : [...prev[name], id]
    }));
    clearError(name);
  };

  // error codes are translated on render, so they follow a language switch
  const validate = () => {
    const errors = {};
    const fill = ['name', 'city', 'email', 'phone', 'company'];
    const pick = ['country'];
    if (isVisitor) {
      fill.push('jobTitle');
      pick.push('category', 'industry');
    }
    if (isBuyer) {
      fill.push('jobTitle', 'offer', 'comment');
      pick.push('level', 'purchaseRole', 'industry');
      if (!formData.sections.length) errors.sections = 'pickMany';
    }
    if (isMedia) {
      fill.push('link');
      pick.push('mediaType', 'mediaRole');
    }
    fill.forEach(name => {
      if (!formData[name].trim()) errors[name] = 'fill';
    });
    pick.forEach(name => {
      if (!formData[name]) errors[name] = 'pick';
    });
    if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) errors.email = 'email';
    const digits = formData.phone.replace(/\D/g, '').length;
    if (!errors.phone && (digits < 5 || digits > 20)) errors.phone = 'phone';
    if (isMedia && !errors.link && !LINK_RE.test(formData.link.trim())) errors.link = 'link';
    return errors;
  };

  const errorText = (code) => t.errors[code] || r.errors[code] || '';

  const errorProps = (name) =>
    fieldErrors[name] ? { 'aria-invalid': true, 'aria-describedby': `vrm-${name}-error` } : {};

  const renderError = (name) =>
    fieldErrors[name] ? (
      <div className="vrm-field-error" id={`vrm-${name}-error`}>{errorText(fieldErrors[name])}</div>
    ) : null;

  const req = <span className="vrm-req">*</span>;

  // ── field builders ──
  const textField = (name, label, { required = false, inputType = 'text', maxLength = 200, hint, full = false, placeholder, autoComplete } = {}) => (
    <div className={`vrm-field${full ? ' full-width' : ''}`}>
      <label className="vrm-label" htmlFor={`vrm-${name}`}>
        {label} {required && req}
      </label>
      <input
        id={`vrm-${name}`}
        type={inputType}
        name={name}
        maxLength={maxLength}
        value={formData[name]}
        onChange={handleInputChange}
        className="vrm-input"
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        {...errorProps(name)}
      />
      {renderError(name)}
      {hint && <div className="vrm-check-desc">{hint}</div>}
    </div>
  );

  const textArea = (name, label, placeholder, { required = false } = {}) => (
    <div className="vrm-field full-width">
      <label className="vrm-label" htmlFor={`vrm-${name}`}>
        {label} {required && req}
      </label>
      <textarea
        id={`vrm-${name}`}
        name={name}
        maxLength={1000}
        rows={3}
        value={formData[name]}
        onChange={handleInputChange}
        className="vrm-input vrm-textarea"
        placeholder={placeholder}
        required={required}
        {...errorProps(name)}
      />
      {renderError(name)}
    </div>
  );

  const selectField = (name, label, options, placeholder, { full = false } = {}) => (
    <div className={`vrm-field${full ? ' full-width' : ''}`}>
      <label className="vrm-label" htmlFor={`vrm-${name}`}>
        {label} {req}
      </label>
      <select
        id={`vrm-${name}`}
        name={name}
        value={formData[name]}
        onChange={handleInputChange}
        className={`vrm-input vrm-select ${formData[name] ? '' : 'is-empty'}`}
        required
        {...errorProps(name)}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {renderError(name)}
    </div>
  );

  // one answer, shown as rows; `one` puts them in a single column (for half-width fields)
  const radioField = (name, label, options, { required = false, full = false, one = false } = {}) => (
    <div className={`vrm-field${full ? ' full-width' : ''}`}>
      {label && (
        <div className="vrm-label" id={`vrm-${name}-label`}>
          {label} {required && req}
        </div>
      )}
      <div
        className={`vrm-chips-grid${one ? ' vrm-chips-grid--one' : ''}`}
        role="radiogroup"
        aria-labelledby={label ? `vrm-${name}-label` : undefined}
        aria-required={required || undefined}
        {...errorProps(name)}
      >
        {options.map((opt) => (
          <label key={opt.id} className={`vrm-chip ${formData[name] === opt.id ? 'selected' : ''}`}>
            <input
              type="radio"
              name={name}
              value={opt.id}
              checked={formData[name] === opt.id}
              onChange={() => setField(name, opt.id)}
              className="vrm-chip-radio"
            />
            <div className="vrm-check-text">
              <div className="vrm-check-title">{opt.title}</div>
              {opt.desc && <div className="vrm-check-desc">{opt.desc}</div>}
            </div>
          </label>
        ))}
      </div>
      {renderError(name)}
    </div>
  );

  // several answers
  const checkField = (name, options, { label, required = false, list = false } = {}) => (
    <div className="vrm-field full-width">
      {label && (
        <div className="vrm-label" id={`vrm-${name}-label`}>
          {label} {required && req}
        </div>
      )}
      <div
        className={list ? 'vrm-checklist' : 'vrm-chips-grid'}
        role="group"
        aria-labelledby={label ? `vrm-${name}-label` : undefined}
        {...errorProps(name)}
      >
        {options.map((item) => {
          const isChecked = formData[name].includes(item.id);
          return (
            <label key={item.id} className={`${list ? 'vrm-check-item' : 'vrm-chip'} ${isChecked ? 'selected' : ''}`}>
              <input
                type="checkbox"
                name={name}
                checked={isChecked}
                onChange={() => toggleOption(name, item.id)}
                className={list ? 'vrm-checkbox' : 'vrm-chip-radio'}
              />
              <div className="vrm-check-text">
                <div className="vrm-check-title">{item.title}</div>
                {item.desc && <div className="vrm-check-desc">{item.desc}</div>}
              </div>
            </label>
          );
        })}
      </div>
      {renderError(name)}
    </div>
  );

  const section = (title, children, { titleId, required = false } = {}) => (
    <div className="vrm-section">
      <div className="vrm-sec-title" id={titleId}>
        <span>{title} {required && req}</span>
      </div>
      {children}
    </div>
  );

  const countryOptions = getCountryOptions(currentLang).map(c => ({ value: c.code, label: c.name }));
  const industryOptions = t.industries.map(o => ({ value: o.id, label: o.title }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    const firstInvalid = [...e.currentTarget.elements].find(el => errors[el.name]);
    if (Object.keys(errors).length) {
      setSubmitError(t.errors.form);
      if (firstInvalid) {
        firstInvalid.focus({ preventScroll: true });
        firstInvalid.scrollIntoView({ block: 'center' });
      }
      return;
    }
    if (!formData.agreementPolicy) {
      setSubmitError(t.policyRequiredError);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    // answers go to the table in Russian whatever the form language is, so they can be counted together
    const ru = VISITOR_TRANSLATIONS.ru;
    const rr = REG_TEXTS.ru;
    const titleOf = (options, id, other = '') => {
      const title = options.find(o => o.id === id)?.title || '';
      return id === 'other' && other.trim() ? `${title}: ${other.trim()}` : title;
    };
    const titlesOf = (options, ids) => options.filter(o => ids.includes(o.id)).map(o => o.title);
    const country = countryName(formData.country, 'ru');

    const payload = {
      type,
      lang: currentLang,
      name: formData.name,
      company: formData.company,
      countryCity: `${country}, ${formData.city.trim()}`,
      country,
      city: formData.city,
      email: formData.email,
      phone: formData.phone,
      agreementNewsletter: formData.agreementNewsletter,
      hpField: formData.hpField
    };
    if (isVisitor) {
      Object.assign(payload, {
        jobTitle: formData.jobTitle,
        category: titleOf(ru.categories, formData.category, formData.otherCategory),
        industry: titleOf(ru.industries, formData.industry, formData.otherIndustry),
        interests: titlesOf(ru.interests, formData.interests),
        thematics: titlesOf(ru.thematics, formData.thematics),
        sideEvents: titlesOf(ru.sideEvents, formData.sideEvents),
        source: titleOf(ru.sources, formData.source, formData.otherSource),
        visited2026: titleOf(ru.visited2026, formData.visited2026)
      });
    } else if (isBuyer) {
      Object.assign(payload, {
        website: formData.website,
        jobTitle: formData.jobTitle,
        level: titleOf(rr.buyer.levels, formData.level),
        purchaseRole: titleOf(rr.buyer.purchaseRoles, formData.purchaseRole),
        industry: titleOf(ru.industries, formData.industry, formData.otherIndustry),
        companySize: titleOf(ru.companySizes, formData.companySize),
        sections: titlesOf(rr.buyer.sections, formData.sections),
        offer: formData.offer,
        timeline: titleOf(rr.buyer.timelines, formData.timeline),
        b2b: titleOf(rr.buyer.b2b, formData.b2b),
        comment: formData.comment,
        source: titleOf(ru.sources, formData.source, formData.otherSource),
        visited2026: titleOf(ru.visited2026, formData.visited2026)
      });
    } else {
      Object.assign(payload, {
        mediaType: titleOf(rr.media.types, formData.mediaType),
        mediaRole: titleOf(rr.media.roles, formData.mediaRole),
        link: formData.link,
        audience: formData.audience,
        crew: formData.crew,
        camera: titleOf(rr.media.camera, formData.camera),
        comment: formData.comment
      });
    }

    try {
      const res = await fetch('/api/submit-visitor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Ошибка при отправке');
      }

      setSubmitted(true);
      window.scrollTo({ top: 0 });
    } catch (err) {
      console.error('Registration error:', err);
      if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        setSubmitted(true);
        window.scrollTo({ top: 0 });
      } else {
        setSubmitError(err.message || 'Произошла ошибка при отправке. Пожалуйста, попробуйте снова.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const page = isBuyer ? r.buyer : isMedia ? r.media : null;
  const title = page ? page.title : t.title;
  const intro = page ? page.intro : t.subtitle;
  const successTitle = page ? page.successTitle : t.successTitle;
  const successDesc = page ? page.successDesc : t.successDesc;
  const submitLabel = page ? page.submitBtn : t.submitBtn;
  const submittingLabel = page ? page.submittingBtn : t.submittingBtn;

  // shared by the visitor and buyer forms
  const industryBlock = (
    <div className="vrm-field full-width">
      <label className="vrm-label" htmlFor="vrm-industry">
        {t.industryLabel} {req}
      </label>
      <select
        id="vrm-industry"
        name="industry"
        value={formData.industry}
        onChange={handleInputChange}
        className={`vrm-input vrm-select ${formData.industry ? '' : 'is-empty'}`}
        required
        {...errorProps('industry')}
      >
        <option value="" disabled>{t.industryPlaceholder}</option>
        {industryOptions.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {renderError('industry')}
      {formData.industry === 'other' && (
        <input
          type="text"
          name="otherIndustry"
          maxLength={150}
          placeholder={t.otherIndustryPlaceholder}
          aria-label={t.otherIndustryPlaceholder}
          value={formData.otherIndustry}
          onChange={handleInputChange}
          className="vrm-input"
          style={{ marginTop: '10px' }}
        />
      )}
    </div>
  );

  // shared by the visitor and buyer forms
  const sourceSection = section(plain(t.sourceTitle), (
    <>
      {radioField('source', null, t.sources, { full: true })}
      {formData.source === 'other' && (
        <input
          type="text"
          name="otherSource"
          placeholder={t.otherSourcePlaceholder}
          aria-label={t.otherSourcePlaceholder}
          maxLength={200}
          value={formData.otherSource}
          onChange={handleInputChange}
          className="vrm-input"
          style={{ marginTop: '10px' }}
        />
      )}
      <div style={{ marginTop: '1.6rem' }}>
        {radioField('visited2026', t.visited2026Label, t.visited2026)}
      </div>
    </>
  ));

  // media partners apply through the participation form ("Медиапартнёр" ticked)
  const mediaPartnerNote = onOpenMediaPartner ? (
    <p className="vrm-switch">
      {r.media.partnerText}{' '}
      <button type="button" className="vrm-switch-link" onClick={onOpenMediaPartner}>
        {r.media.partnerLink}
      </button>
    </p>
  ) : null;

  // ── sections of each form ──
  const visitorSections = (
    <>
      {section(plain(t.contactTitle), (
        <div className="vrm-grid-2">
          {textField('name', t.nameLabel, { required: true, full: true, autoComplete: 'name' })}
          {textField('company', t.companyLabel, { required: true, hint: t.companyHint, autoComplete: 'organization' })}
          {textField('jobTitle', t.jobTitleLabel, { required: true, autoComplete: 'organization-title' })}
          {selectField('country', t.countryLabel, countryOptions, t.countryPlaceholder)}
          {textField('city', t.cityLabel, { required: true, maxLength: 100 })}
          {textField('email', t.emailLabel, { required: true, inputType: 'email', maxLength: 254, autoComplete: 'email' })}
          {textField('phone', t.phoneLabel, { required: true, inputType: 'tel', maxLength: 50, autoComplete: 'tel' })}
        </div>
      ))}

      {section(plain(t.whoAreYouTitle), (
        <>
          {radioField('category', null, t.categories.filter(c => !VISITOR_CATEGORY_EXCLUDE.includes(c.id)), { full: true })}
          {formData.category === 'other' && (
            <input
              type="text"
              name="otherCategory"
              placeholder={t.otherCategoryPlaceholder}
              aria-label={t.otherCategoryPlaceholder}
              maxLength={150}
              value={formData.otherCategory}
              onChange={handleInputChange}
              className="vrm-input"
              style={{ marginTop: '10px' }}
            />
          )}
        </>
      ), { required: true })}

      {section(t.orgTitle, (
        <div className="vrm-grid-2">
          {industryBlock}
        </div>
      ))}

      {section(plain(t.interestsTitle), checkField('interests', t.interests))}
      {section(plain(t.thematicsTitle), checkField('thematics', t.thematics, { list: true }))}
      {section(plain(t.sideEventsTitle), checkField('sideEvents', t.sideEvents))}
      {sourceSection}
    </>
  );

  const buyerSections = (
    <>
      {section(plain(t.contactTitle), (
        <div className="vrm-grid-2">
          {textField('name', t.nameLabel, { required: true, full: true, autoComplete: 'name' })}
          {textField('company', t.companyLabel, { required: true, autoComplete: 'organization' })}
          {textField('website', r.buyer.websiteLabel, { maxLength: 300, placeholder: 'https://' })}
          {textField('jobTitle', t.jobTitleLabel, { required: true, autoComplete: 'organization-title' })}
          {selectField('country', t.countryLabel, countryOptions, t.countryPlaceholder)}
          {textField('city', t.cityLabel, { required: true, maxLength: 100 })}
          {textField('email', t.emailLabel, { required: true, inputType: 'email', maxLength: 254, autoComplete: 'email', hint: r.buyer.emailHint })}
          {textField('phone', t.phoneLabel, { required: true, inputType: 'tel', maxLength: 50, autoComplete: 'tel' })}
        </div>
      ))}

      {section(r.buyer.roleTitle, (
        <div className="vrm-grid-2">
          {radioField('level', r.buyer.levelLabel, r.buyer.levels, { required: true, one: true })}
          {radioField('purchaseRole', r.buyer.purchaseRoleLabel, r.buyer.purchaseRoles, { required: true, one: true })}
        </div>
      ))}

      {section(t.orgTitle, (
        <div className="vrm-grid-2">
          {industryBlock}
          {radioField('companySize', t.companySizeLabel, t.companySizes, { full: true })}
        </div>
      ))}

      {section(r.buyer.offerTitle, (
        <div className="vrm-grid-2">
          {textArea('offer', r.buyer.offerLabel, r.buyer.offerPlaceholder, { required: true })}
        </div>
      ))}

      {section(r.buyer.needsTitle, (
        <div className="vrm-grid-2">
          {textArea('comment', r.buyer.commentLabel, r.buyer.commentPlaceholder, { required: true })}
          {checkField('sections', r.buyer.sections, { label: r.buyer.sectionsLabel, required: true })}
          {radioField('timeline', r.buyer.timelineLabel, r.buyer.timelines, { one: true })}
          {radioField('b2b', r.buyer.b2bLabel, r.buyer.b2b, { one: true })}
        </div>
      ))}

      {sourceSection}
    </>
  );

  const mediaSections = (
    <>
      {section(plain(t.contactTitle), (
        <div className="vrm-grid-2">
          {textField('name', t.nameLabel, { required: true, full: true, autoComplete: 'name' })}
          {textField('company', r.media.outletLabel, { required: true, full: true, autoComplete: 'organization' })}
          {selectField('country', t.countryLabel, countryOptions, t.countryPlaceholder)}
          {textField('city', t.cityLabel, { required: true, maxLength: 100 })}
          {textField('email', t.emailLabel, { required: true, inputType: 'email', maxLength: 254, autoComplete: 'email' })}
          {textField('phone', t.phoneLabel, { required: true, inputType: 'tel', maxLength: 50, autoComplete: 'tel' })}
        </div>
      ))}

      {section(r.media.aboutTitle, (
        <div className="vrm-grid-2">
          {radioField('mediaType', r.media.typeLabel, r.media.types, { required: true, one: true })}
          {radioField('mediaRole', r.media.roleLabel, r.media.roles, { required: true, one: true })}
          {textField('link', r.media.linkLabel, { required: true, maxLength: 300, placeholder: 'https://', inputType: 'url' })}
          {textField('audience', r.media.audienceLabel, { maxLength: 100, placeholder: r.media.audiencePlaceholder })}
        </div>
      ))}

      {section(r.media.visitTitle, (
        <div className="vrm-grid-2">
          <div className="vrm-field">
            <label className="vrm-label" htmlFor="vrm-crew">{r.media.crewLabel}</label>
            <select id="vrm-crew" name="crew" value={formData.crew} onChange={handleInputChange} className="vrm-input vrm-select">
              {CREW_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          {radioField('camera', r.media.cameraLabel, r.media.camera, { one: true })}
          {textArea('comment', r.media.commentLabel, r.media.commentPlaceholder)}
        </div>
      ))}
    </>
  );


  return (
    <FormPageShell
      title={title}
      intro={intro}
      backLabel={r.backToChoice}
      onBack={onBackToChoice || onClose}
      onLanguageChange={handleLanguageChange}
    >
      {submitted ? (
        <div className="vrm-success">
          <div className="vrm-success-icon">✓</div>
          <h3 className="vrm-success-title">{successTitle}</h3>
          <p className="vrm-success-desc">{successDesc}</p>

          <TelegramCommunityInvite lang={currentLang} />

          <button type="button" className="vrm-submit-btn" style={{ marginTop: '24px' }} onClick={onClose}>
            {t.closeBtn}
          </button>
        </div>
      ) : mediaState !== 'open' ? (
        <div className="vrm-success">
          <h3 className="vrm-success-title">{mediaState === 'soon' ? r.media.soonTitle : r.media.closedTitle}</h3>
          <p className="vrm-success-desc">
            {mediaState === 'soon' ? r.media.soonText : r.media.closedText}{' '}
            <a href={`mailto:${MEDIA_EMAIL}`}>{MEDIA_EMAIL}</a>
          </p>
          {mediaPartnerNote}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="vrm-form" noValidate>
          {/* Honeypot: скрытое поле-ловушка для ботов. Люди его не видят и не заполняют. */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', top: 'auto', width: '1px', height: '1px', overflow: 'hidden' }}>
            <label htmlFor="hp-res-field-visitor">Leave this field empty</label>
            <input id="hp-res-field-visitor" type="text" name="hpField" tabIndex={-1} autoComplete="off" value={formData.hpField} onChange={handleInputChange} />
          </div>

          {isVisitor && onSwitchType && (
            <p className="vrm-switch">
              {r.visitor.buyerHint}{' '}
              <button type="button" className="vrm-switch-link" onClick={() => onSwitchType('buyer')}>
                {r.visitor.buyerHintLink}
              </button>
            </p>
          )}

          {isMedia && mediaPartnerNote}

          {isBuyer ? buyerSections : isMedia ? mediaSections : visitorSections}

          <div className="vrm-consents">
            <label className="vrm-consent">
              <input
                type="checkbox"
                name="agreementPolicy"
                checked={formData.agreementPolicy}
                onChange={handleInputChange}
                className="vrm-checkbox"
                required
              />
              <span>
                {t.policyAgreement} <a href="/policy" target="_blank" rel="noopener noreferrer">{t.policyLink}</a> {t.policyAfter} {req}
              </span>
            </label>

            <label className="vrm-consent">
              <input
                type="checkbox"
                name="agreementNewsletter"
                checked={formData.agreementNewsletter}
                onChange={handleInputChange}
                className="vrm-checkbox"
              />
              <span>{t.newsletterAgreement}</span>
            </label>
          </div>

          {submitError && <div className="vrm-error">{submitError}</div>}

          <div className="vrm-actions">
            <button type="submit" className="vrm-submit-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                submittingLabel
              ) : (
                <>
                  <Send size={18} />
                  <span>{submitLabel}</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </FormPageShell>
  );
};

export default VisitorRegistrationModal;
