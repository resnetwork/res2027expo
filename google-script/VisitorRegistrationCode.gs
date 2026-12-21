/**
 * =========================================================================
 * RES+ EXPO 2027 — Webhook для Предрегистрации Посетителей (Code.gs)
 * Файл: google-script/VisitorRegistrationCode.gs
 * =========================================================================
 * 
 * ИНСТРУКЦИЯ ПО ПОДКЛЮЧЕНИЮ К НОВОЙ GOOGLE ТАБЛИЦЕ:
 * 1. Создайте новую Google Таблицу (например, "RES+ EXPO 2027 — Посетители").
 * 2. В верхнем меню выберите: Расширения (Extensions) -> Apps Script.
 * 3. Удалите весь существующий код в окне и вставьте код из этого файла.
 * 4. Нажмите «Сохранить» (значок дискеты).
 * 5. В правом верхнем углу нажмите синюю кнопку «Развернуть» (Deploy) -> «Новое развертывание» (New deployment).
 * 6. Нажмите на значок шестерёнки рядом с "Выберите тип" -> выберите «Веб-приложение» (Web app).
 * 7. В поле «Кто имеет доступ» (Who has access) ОБЯЗАТЕЛЬНО выберите: «Все» (Anyone).
 * 8. Нажмите «Развернуть» (Deploy), разрешите доступ (Authorize access), если потребуется.
 * 9. Скопируйте полученный URL веб-приложения (заканчивается на /exec) и передайте мне для подключения.
 *
 * БЕЗОПАСНОСТЬ (обязательно):
 * - «Настройки проекта» (Project Settings) -> «Свойства скрипта» (Script properties) ->
 *   добавьте свойство WEBHOOK_SECRET с тем же значением, что и переменная WEBHOOK_SECRET в Vercel.
 *   Без него скрипт отклоняет все запросы.
 * - URL веб-приложения храните только в переменной VISITOR_GOOGLE_SCRIPT_URL в Vercel, не в коде.
 * - При обновлении кода: «Развернуть» -> «Управление развертываниями» -> карандаш ->
 *   «Версия: Новая версия» (URL останется прежним).
 */

// =========================================================================
// ЛИСТЫ (декабрь 2026): сайт присылает поле type — visitor / buyer / media.
// buyer = «Профессиональный посетитель» на сайте. Каждый тип пишется на свой лист.
// Запрос без type (старая страница) — посетитель.
// Лист «Посетители»: первые 13 колонок те же, что и раньше, новые добавлены справа,
// поэтому старые строки не съезжают.
// У профессиональных посетителей и медиа вторая колонка «Статус» с выпадающим списком — её заполняют менеджеры.
// =========================================================================

function joinList(value, sep) {
  if (Array.isArray(value)) return value.length ? value.join(sep) : '—';
  return value || '—';
}

function yesNo(value) {
  return value ? 'Да' : 'Нет';
}

function val(key) {
  return function (d) { return d[key] || '—'; };
}

var SHEETS = {
  visitor: {
    name: 'Посетители',
    columns: [
      ['Дата и время', 160, function (d) { return d.dateStr; }],
      ['ФИО', 200, val('name')],
      ['Компания', 200, val('company')],
      ['Должность', 180, val('jobTitle')],
      ['Страна и город', 180, val('countryCity')],
      ['Email', 200, val('email')],
      ['Телефон', 160, val('phone')],
      ['Кто вы (Категория)', 220, val('category')],
      ['Что интересует', 240, function (d) { return joinList(d.interests, ', '); }],
      ['Направления', 260, function (d) { return joinList(d.thematics, '\n'); }],
      ['Side events', 240, function (d) { return joinList(d.sideEvents, '\n'); }],
      ['Откуда узнали о выставке', 180, val('source')],
      ['Согласие на рассылку', 140, function (d) { return yesNo(d.agreementNewsletter); }],
      ['Отрасль', 220, val('industry')],
      ['Был на RES 2026', 120, val('visited2026')],
      ['Язык формы', 90, val('lang')]
    ]
  },
  buyer: {
    name: 'Проф. посетители',
    statuses: ['На проверке', 'Одобрен', 'Посетитель'],
    columns: [
      ['Дата и время', 160, function (d) { return d.dateStr; }],
      ['Статус', 130, function () { return 'На проверке'; }],
      ['ФИО', 200, val('name')],
      ['Компания', 200, val('company')],
      ['Сайт компании', 180, val('website')],
      ['Должность', 180, val('jobTitle')],
      ['Уровень в компании', 220, val('level')],
      ['Роль в закупке', 220, val('purchaseRole')],
      ['Отрасль', 220, val('industry')],
      ['Размер компании', 140, val('companySize')],
      ['Что предлагает', 280, val('offer')],
      ['Что ищет', 280, val('comment')],
      ['Разделы выставки', 300, function (d) { return joinList(d.sections, '\n'); }],
      ['Сроки закупки', 160, val('timeline')],
      ['B2B-встречи', 110, val('b2b')],
      ['Страна и город', 180, val('countryCity')],
      ['Email', 200, val('email')],
      ['Телефон', 160, val('phone')],
      ['Откуда узнали о выставке', 180, val('source')],
      ['Был на RES 2026', 120, val('visited2026')],
      ['Согласие на рассылку', 140, function (d) { return yesNo(d.agreementNewsletter); }],
      ['Язык формы', 90, val('lang')]
    ]
  },
  media: {
    name: 'Медиа',
    statuses: ['На проверке', 'Аккредитован', 'Отклонён'],
    columns: [
      ['Дата и время', 160, function (d) { return d.dateStr; }],
      ['Статус', 130, function () { return 'На проверке'; }],
      ['ФИО', 200, val('name')],
      ['Медиа', 200, val('company')],
      ['Тип медиа', 160, val('mediaType')],
      ['Роль', 140, val('mediaRole')],
      ['Сайт / соцсети', 240, val('link')],
      ['Аудитория', 160, val('audience')],
      ['Человек в группе', 120, val('crew')],
      ['Место для камеры', 120, val('camera')],
      ['Комментарий', 260, val('comment')],
      ['Страна и город', 180, val('countryCity')],
      ['Email', 200, val('email')],
      ['Телефон', 160, val('phone')],
      ['Согласие на рассылку', 140, function (d) { return yesNo(d.agreementNewsletter); }],
      ['Язык формы', 90, val('lang')]
    ]
  }
};

/**
 * Обработка входящих POST-запросов от сайта
 */
function doPost(e) {
  // 0. Проверка секрета: принимаем запросы только от нашего сервера (Vercel)
  var data = parseRequest(e);
  if (!isAuthorized(data)) {
    return jsonOutput({ status: 'error', message: 'Unauthorized' });
  }
  delete data.secret;

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (err) {
    return jsonOutput({ status: 'error', message: 'Сервер занят, повторите попытку позже.' });
  }

  try {
    var type = SHEETS[data.type] ? data.type : 'visitor';
    var config = SHEETS[type];
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = getTargetSheet(ss, type);

    // 1. Шапка: создаём, если лист пустой; дописываем новые колонки справа, если их нет
    ensureHeaders(sheet, config);

    // 2. Дата и время
    var rawDate = data.date ? String(data.date).trim() : Utilities.formatDate(new Date(), 'Asia/Almaty', 'dd.MM.yyyy, HH:mm:ss');
    data.dateStr = rawDate.replace(/\s*\(?Астана\)?/gi, '').trim();
    data.phone = data.phone ? String(data.phone).trim() : '';

    // 3. Строка в порядке колонок. Защита от formula injection: ячейка, начинающаяся с = + - @, пишется как текст
    var newRow = config.columns.map(function (col) { return escapeCell(col[2](data)); });

    // 4. Находим свободную строку и записываем
    var targetRow = findNextEmptyRow(sheet);
    var phoneCol = columnIndex(config, 'Телефон');
    // Текстовый формат телефона ДО записи, чтобы Таблицы не превратили его в число
    sheet.getRange(targetRow, phoneCol).setNumberFormat('@');
    sheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow]);

    // Дата по центру
    sheet.getRange(targetRow, 1).setHorizontalAlignment('center');

    // Статус: выпадающий список
    if (config.statuses) {
      var rule = SpreadsheetApp.newDataValidation()
        .requireValueInList(config.statuses, true)
        .setAllowInvalid(false)
        .build();
      sheet.getRange(targetRow, 2).setDataValidation(rule).setHorizontalAlignment('center');
    }

    return jsonOutput({
      status: 'success',
      row: targetRow,
      sheet: config.name,
      message: 'Регистрация успешно записана'
    });

  } catch (error) {
    Logger.log('Error in doPost: ' + error.toString());
    return jsonOutput({ status: 'error', message: 'Internal error' });

  } finally {
    lock.releaseLock();
  }
}

/**
 * Запустить один раз вручную из редактора (выбрать setupSheets → «Выполнить»):
 * создаёт листы «Проф. посетители» и «Медиа» с шапкой и дописывает новые колонки
 * на лист «Посетители». Данные не трогает. Без запуска листы появятся сами при первой заявке.
 */
function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(function (type) {
    ensureHeaders(getTargetSheet(ss, type), SHEETS[type]);
  });
}

function columnIndex(config, header) {
  for (var i = 0; i < config.columns.length; i++) {
    if (config.columns[i][0] === header) return i + 1;
  }
  return 1;
}

/**
 * Проверка доступности вебхука через браузер (GET)
 */
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'ok',
    message: 'RES+ EXPO 2027 Visitor Pre-registration Webhook is active and ready!'
  })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Лист для типа регистрации. Посетители: лист «Посетители» (если его нет — переименовываем
 * первый лист, как раньше). Проф. посетители и медиа: свой лист, создаётся при первой заявке.
 */
function getTargetSheet(ss, type) {
  var name = SHEETS[type].name;
  var sheet = ss.getSheetByName(name);
  if (sheet) return sheet;
  if (type === 'visitor') {
    var firstSheet = ss.getSheets()[0];
    try {
      firstSheet.setName(name);
      return firstSheet;
    } catch (e) {}
  }
  return ss.insertSheet(name);
}

/**
 * Брендированная шапка. Пустой лист — пишем всю шапку; если колонок в шапке меньше,
 * чем в списке (лист создан старой версией скрипта), — дописываем недостающие справа.
 */
function ensureHeaders(sheet, config) {
  var headers = config.columns.map(function (c) { return c[0]; });
  var current = sheet.getLastRow() === 0
    ? []
    : sheet.getRange(1, 1, 1, headers.length).getValues()[0];

  var from = 0;
  while (from < headers.length && current[from] && String(current[from]).trim() !== '') from++;
  if (from >= headers.length) return;

  var range = sheet.getRange(1, from + 1, 1, headers.length - from);
  range.setValues([headers.slice(from)]);

  // Фирменное изумрудно-зеленое оформление RES+ EXPO 2027
  range
    .setBackground('#064e3b')
    .setFontColor('#ffffff')
    .setFontWeight('bold')
    .setFontSize(10)
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setWrap(true);

  for (var i = from; i < headers.length; i++) {
    sheet.setColumnWidth(i + 1, config.columns[i][1]);
  }

  if (from === 0) {
    sheet.setFrozenRows(1);
    sheet.setRowHeight(1, 40);
  }
}

/**
 * Ищет ближайшую свободную строку
 */
function findNextEmptyRow(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) {
    return 2;
  }

  var dateColValues = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (var i = 0; i < dateColValues.length; i++) {
    var val = dateColValues[i][0];
    if (!val || val.toString().trim() === '') {
      return i + 2;
    }
  }

  return lastRow + 1;
}

/**
 * Извлекает данные из запроса (JSON или URL-encoded)
 */
function parseRequest(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      var parsed = JSON.parse(e.postData.contents);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch (parseErr) {}
  }
  return {};
}

/**
 * Сверяет секрет из запроса со свойством скрипта WEBHOOK_SECRET
 * (Настройки проекта -> Свойства скрипта). Без свойства все запросы отклоняются.
 */
function isAuthorized(data) {
  var expected = PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET');
  if (!expected || !data || typeof data.secret !== 'string') return false;
  var given = data.secret;
  if (given.length !== expected.length) return false;
  var diff = 0;
  for (var i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ given.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Экранирует значение ячейки, чтобы Google Таблицы не исполняли его как формулу
 */
function escapeCell(value) {
  if (typeof value !== 'string') return value;
  if (/^[=+\-@\t\r]/.test(value)) return "'" + value;
  return value;
}

function jsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
