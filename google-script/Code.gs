/**
 * =========================================================================
 * RES+ EXPO 2027 — Webhook для приёма заявок на участие (Стенды, Спикеры, Партнёры)
 * Файл: google-script/Code.gs
 * =========================================================================
 * 
 * Особенности скрипта:
 * 1. Автоматическое восстановление заголовков и брендовых стилей RES+ EXPO при пустой таблице.
 * 2. Исправление ошибки #ERROR! при добавлении номеров телефонов с плюсом (+).
 * 3. Поиск ближайшей свободной строки (не пропускает строки даже при наличии форматирования ниже).
 * 4. Полная поддержка новых полей: Роли, Стенды (площадь, тип, описание), Спикеры (площадка, тема), Направления, Side events.
 * 5. Блокировка LockService для защиты от одновременных запросов.
 * 6. Приём запросов только с секретом WEBHOOK_SECRET и защита всех ячеек от formula injection.
 *
 * БЕЗОПАСНОСТЬ (обязательно):
 * - «Настройки проекта» (Project Settings) -> «Свойства скрипта» (Script properties) ->
 *   добавьте свойство WEBHOOK_SECRET с тем же значением, что и переменная WEBHOOK_SECRET в Vercel.
 *   Без него скрипт отклоняет все запросы.
 * - URL веб-приложения храните только в переменной GOOGLE_SCRIPT_URL в Vercel, не в коде.
 * - При обновлении кода: «Развернуть» -> «Управление развертываниями» -> карандаш ->
 *   «Версия: Новая версия» (URL останется прежним).
 *
 * BITRIX24 (повторы и письмо на office@):
 * - Сайт сам отправляет заявку в Bitrix и пишет результат в колонки «Bitrix: …».
 * - Если не получилось, триггер retryBitrixLeads (раз в 5 минут) просит сайт повторить
 *   (/api/bitrix-retry): до 3 повторов с паузами ~1 / 5 / 15 минут. Если всё неудачно
 *   или ошибка постоянная (права вебхука и т.п.) — одно письмо на office@res-expo.com.
 * - Один раз после вставки кода: выбрать функцию setupBitrixRetry -> «Выполнить» ->
 *   разрешить доступ (таблица, отправка почты, внешние запросы, триггеры).
 * - Необязательные свойства скрипта: NOTIFY_EMAIL (куда слать письмо вместо office@,
 *   например на время теста), RETRY_URL (по умолчанию https://res-expo.com/api/bitrix-retry).
 * - Ссылки вебхука Bitrix здесь НЕТ и не должно быть: она только в Vercel.
 */

// Название листа для заявок на участие
var SHEET_NAME = 'Заявки на участие';

// Заголовки таблицы (18 колонок)
var HEADERS = [
  'Дата и время',
  'ФИО',
  'Компания',
  'Должность',
  'Страна и город',
  'Email',
  'Телефон / WhatsApp',
  'Сайт',
  'Кем хотите участвовать',
  'Площадь стенда (м²)',
  'Тип стенда',
  'Что планируют представить',
  'Площадка спикера',
  'Тема выступления',
  'Направления',
  'Side events',
  'Комментарий',
  'Согласие на рассылку'
];

// Колонки 19–27: служебные данные заявки и статус отправки в Bitrix24
var EXTRA_HEADERS = [
  'Язык формы',
  'Страница',
  'UTM',
  'ID заявки',
  'Bitrix: статус',
  'Bitrix: результат',
  'Bitrix: попыток',
  'Bitrix: последняя попытка',
  'Bitrix: данные (служебное, не менять)'
];
var EXTRA_WIDTHS = [90, 220, 200, 190, 130, 320, 80, 150, 120];

var COL_ORIGIN_ID = 22;
var COL_BX_STATUS = 23;
var COL_BX_RESULT = 24;
var COL_BX_ATTEMPTS = 25;
var COL_BX_LAST = 26;
var COL_BX_PAYLOAD = 27;
var TOTAL_COLS = 27;

var BX_PENDING = 'ожидает';
var BX_OK = 'отправлено';
var BX_RETRY = 'ошибка';
var BX_FAILED = 'не отправлено';

var BX_MAX_ATTEMPTS = 4; // первая попытка сайта + 3 повтора
var BX_FIRST_WAIT_MIN = 3; // «ожидает» без ответа от сайта — повторить через 3 минуты
var BX_RETRY_WAIT_MIN = { 1: 1, 2: 5, 3: 15 }; // после попытки N ждать столько минут
var BX_ROWS_PER_RUN = 5;
var DEFAULT_RETRY_URL = 'https://res-expo.com/api/bitrix-retry';
var DEFAULT_NOTIFY_EMAIL = 'office@res-expo.com';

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
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: 'Сервер занят, повторите попытку позже.'
    })).setMimeType(ContentService.MimeType.JSON);
  }

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = getTargetSheet(ss);

    // 1. Проверяем наличие строки заголовков. Если таблица пуста — создаем шапку
    ensureHeaders(sheet);
    ensureExtraHeaders(sheet);

    // 2. Сайт сообщает результат первой отправки в Bitrix24
    if (data.action === 'bitrix_status') {
      return jsonOutput(handleBitrixStatus(ss, sheet, data));
    }


    // 3. Форматируем телефон, чтобы Google Таблицы не воспринимали '+' как формулу (#ERROR!)
    var rawPhone = data.phone ? String(data.phone).trim() : '';
    var safePhone = rawPhone;

    // 4. Форматируем площадь стенда
    var standArea = data.standArea ? String(data.standArea).trim() : '';
    if (standArea && !standArea.toLowerCase().includes('м') && !standArea.toLowerCase().includes('m')) {
      standArea = standArea + ' м²';
    }

    // 5. Текущая дата и время
    var rawDate = data.date ? String(data.date).trim() : Utilities.formatDate(new Date(), 'Asia/Almaty', 'dd.MM.yyyy, HH:mm:ss');
    var dateStr = rawDate.replace(/\s*\(?Астана\)?/gi, '').trim();

    // Преобразуем массивы в строки
    var rolesStr = Array.isArray(data.roles) ? data.roles.join(', ') : (data.roles || data.intent || '—');
    var thematicsStr = Array.isArray(data.thematics) ? data.thematics.join('\n') : (data.thematics || '—');
    var sideEventsStr = Array.isArray(data.sideEvents) ? data.sideEvents.join('\n') : (data.sideEvents || '—');

    // 6. Формируем строку для записи
    var newRow = [
      dateStr,
      data.name || '—',
      data.company || '—',
      data.jobTitle || '—',
      data.countryCity || data.country || '—',
      data.email || '—',
      safePhone || '—',
      data.website || '—',
      rolesStr,
      standArea || '—',
      data.standType || '—',
      data.standDescription || '—',
      data.speakerVenue || '—',
      data.speakerTopic || '—',
      thematicsStr,
      sideEventsStr,
      data.comment || '—',
      data.agreementNewsletter ? 'Да' : 'Нет'
    ];

    // Служебные колонки 19–27 (их присылает только новая версия сайта)
    var bxStatus = data.bitrixStatus ? String(data.bitrixStatus) : '';
    var bxPending = bxStatus === BX_PENDING && !!data.bitrixPayload;
    newRow = newRow.concat([
      data.lang || '',
      data.pageUrl || '',
      data.utm || '',
      data.originId || '',
      bxStatus,
      '',
      bxPending ? 0 : '',
      bxPending ? new Date() : '',
      bxPending ? String(data.bitrixPayload) : ''
    ]);

    // 7. Находим ближайшую свободную строку
    var targetRow = findNextEmptyRow(sheet);

    // 8. Записываем данные в целевую строку
    // Защита от formula injection: любая ячейка, начинающаяся с = + - @, пишется как текст
    newRow = newRow.map(escapeCell);

    var range = sheet.getRange(targetRow, 1, 1, newRow.length);
    range.setValues([newRow]);

    // Задаем текстовый формат отображения для телефона
    sheet.getRange(targetRow, 7).setNumberFormat('@');
    sheet.getRange(targetRow, COL_BX_LAST).setNumberFormat('dd.MM.yyyy HH:mm:ss');

    // Центрируем дату и площадь
    sheet.getRange(targetRow, 1).setHorizontalAlignment('center');
    sheet.getRange(targetRow, 10).setHorizontalAlignment('center');
    sheet.getRange(targetRow, 18).setHorizontalAlignment('center');

    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      row: targetRow,
      rowUrl: rowLink(ss, sheet, targetRow),
      message: 'Заявка успешно записана'
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log('Error in doPost: ' + error.toString());
    return jsonOutput({ status: 'error', message: 'Internal error' });

  } finally {
    lock.releaseLock();
  }
}

/**
 * Для быстрой проверки работоспособности через браузер (GET)
 */
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'ok',
    message: 'RES+ EXPO 2027 Application Webhook is active and ready!'
  })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Получает лист 'Заявки на участие' или использует текущий активный лист
 */
function getTargetSheet(ss) {
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (sheet) return sheet;
  var firstSheet = ss.getActiveSheet() || ss.getSheets()[0];
  try {
    firstSheet.setName(SHEET_NAME);
  } catch (e) {}
  return firstSheet;
}

/**
 * Проверяет наличие строки заголовков. Если пусто — строит стилизованную шапку
 */
function ensureHeaders(sheet) {
  var lastRow = sheet.getLastRow();
  var needsHeader = false;

  if (lastRow === 0) {
    needsHeader = true;
  } else {
    var firstCell = sheet.getRange(1, 1).getValue();
    if (!firstCell || firstCell.toString().trim() === '') {
      needsHeader = true;
    }
  }

  if (needsHeader) {
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);

    // Фирменное оформление шапки RES+ EXPO 2027
    headerRange
      .setBackground('#12453a') // Темно-зеленый брендовый цвет
      .setFontColor('#ffffff') // Белый текст
      .setFontWeight('bold')
      .setFontSize(10)
      .setHorizontalAlignment('center')
      .setVerticalAlignment('middle')
      .setWrap(true);

    sheet.setFrozenRows(1);
    sheet.setRowHeight(1, 42);

    // Устанавливаем удобную ширину колонок
    sheet.setColumnWidth(1, 160);  // Дата и время
    sheet.setColumnWidth(2, 200);  // ФИО
    sheet.setColumnWidth(3, 200);  // Компания
    sheet.setColumnWidth(4, 170);  // Должность
    sheet.setColumnWidth(5, 170);  // Страна и город
    sheet.setColumnWidth(6, 200);  // Email
    sheet.setColumnWidth(7, 170);  // Телефон / WhatsApp
    sheet.setColumnWidth(8, 160);  // Сайт
    sheet.setColumnWidth(9, 220);  // Роли
    sheet.setColumnWidth(10, 140); // Площадь стенда
    sheet.setColumnWidth(11, 180); // Тип стенда
    sheet.setColumnWidth(12, 240); // Что планируют представить
    sheet.setColumnWidth(13, 180); // Площадка спикера
    sheet.setColumnWidth(14, 240); // Тема выступления
    sheet.setColumnWidth(15, 260); // Направления
    sheet.setColumnWidth(16, 240); // Side events
    sheet.setColumnWidth(17, 240); // Комментарий
    sheet.setColumnWidth(18, 140); // Рассылка
  }
}

/**
 * Ищет ближайшую пустую строку в таблице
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

// =========================================================================
// Bitrix24: статус, повторы, письмо на office@
// =========================================================================

/**
 * Добавляет заголовки колонок 19–27, если их ещё нет (существующие не трогает)
 */
function ensureExtraHeaders(sheet) {
  var first = HEADERS.length + 1;
  var current = sheet.getRange(1, first, 1, EXTRA_HEADERS.length).getValues()[0];
  for (var i = 0; i < EXTRA_HEADERS.length; i++) {
    if (current[i] && String(current[i]).trim() !== '') continue;
    var cell = sheet.getRange(1, first + i);
    cell.setValue(EXTRA_HEADERS[i])
      .setBackground('#12453a')
      .setFontColor('#ffffff')
      .setFontWeight('bold')
      .setFontSize(10)
      .setHorizontalAlignment('center')
      .setVerticalAlignment('middle')
      .setWrap(true);
    sheet.setColumnWidth(first + i, EXTRA_WIDTHS[i]);
  }
}

/**
 * Ссылка на строку таблицы (для Bitrix и письма)
 */
function rowLink(ss, sheet, row) {
  return ss.getUrl() + '#gid=' + sheet.getSheetId() + '&range=A' + row;
}

function findRowByOriginId(sheet, originId) {
  if (!originId) return 0;
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return 0;
  var cell = sheet.getRange(2, COL_ORIGIN_ID, lastRow - 1, 1)
    .createTextFinder(String(originId))
    .matchEntireCell(true)
    .findNext();
  return cell ? cell.getRow() : 0;
}

/**
 * action=bitrix_status: сайт сообщает итог первой попытки (вызывается из doPost под блокировкой)
 */
function handleBitrixStatus(ss, sheet, data) {
  var row = findRowByOriginId(sheet, data.originId);
  if (!row) return { status: 'error', message: 'Row not found' };
  applyBitrixResult(ss, sheet, row, {
    ok: data.ok === true,
    permanent: data.permanent === true,
    message: String(data.message || ''),
    bitrixAction: String(data.bitrixAction || ''),
    dealUrl: String(data.dealUrl || '')
  }, Number(data.attempt) || 1);
  return { status: 'success', row: row };
}

/**
 * Записывает результат попытки в строку; при окончательной неудаче — одно письмо на office@
 */
function applyBitrixResult(ss, sheet, row, result, attempt) {
  var prevStatus = String(sheet.getRange(row, COL_BX_STATUS).getValue() || '');
  if (prevStatus === BX_OK || prevStatus === BX_FAILED) return; // уже закрыта — не трогаем

  sheet.getRange(row, COL_BX_ATTEMPTS).setValue(attempt);
  sheet.getRange(row, COL_BX_LAST).setValue(new Date()).setNumberFormat('dd.MM.yyyy HH:mm:ss');

  if (result.ok) {
    var label = result.bitrixAction === 'commented' ? 'Комментарий в открытой сделке: ' :
      result.bitrixAction === 'exists' ? 'Сделка уже была: ' : 'Создана сделка: ';
    sheet.getRange(row, COL_BX_STATUS).setValue(BX_OK);
    sheet.getRange(row, COL_BX_RESULT).setValue(escapeCell(label + result.dealUrl));
    return;
  }

  var message = (result.message || 'неизвестная ошибка').slice(0, 450);
  if (result.permanent || attempt >= BX_MAX_ATTEMPTS) {
    var mailNote = sendBitrixFailureEmail(ss, sheet, row, message, attempt) ? 'письмо отправлено' : 'ПИСЬМО НЕ ОТПРАВЛЕНО';
    sheet.getRange(row, COL_BX_STATUS).setValue(BX_FAILED);
    sheet.getRange(row, COL_BX_RESULT).setValue(escapeCell(message + ' (' + mailNote + ')'));
    return;
  }
  sheet.getRange(row, COL_BX_STATUS).setValue(BX_RETRY);
  sheet.getRange(row, COL_BX_RESULT).setValue(escapeCell(message));
}

/**
 * Триггер (раз в 5 минут): повторяет отправку строк со статусом «ожидает»/«ошибка».
 * Ссылки вебхука Bitrix скрипт не знает — повтор делает сайт (/api/bitrix-retry).
 */
function retryBitrixLeads() {
  var lock = LockService.getDocumentLock();
  if (!lock || !lock.tryLock(1000)) return; // предыдущий запуск ещё работает
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) return;
    var lastRow = sheet.getLastRow();
    if (lastRow < 2) return;

    var values = sheet.getRange(2, COL_ORIGIN_ID, lastRow - 1, TOTAL_COLS - COL_ORIGIN_ID + 1).getValues();
    var now = new Date().getTime();
    var done = 0;
    for (var i = 0; i < values.length && done < BX_ROWS_PER_RUN; i++) {
      var v = values[i];
      var status = String(v[COL_BX_STATUS - COL_ORIGIN_ID] || '');
      var payload = String(v[COL_BX_PAYLOAD - COL_ORIGIN_ID] || '');
      if ((status !== BX_PENDING && status !== BX_RETRY) || !payload) continue;

      var attempts = Number(v[COL_BX_ATTEMPTS - COL_ORIGIN_ID]) || 0;
      var last = v[COL_BX_LAST - COL_ORIGIN_ID];
      var lastMs = last instanceof Date ? last.getTime() : 0;
      var waitMin = attempts === 0 ? BX_FIRST_WAIT_MIN : (BX_RETRY_WAIT_MIN[attempts] || 15);
      if (lastMs && now - lastMs < waitMin * 60 * 1000) continue;

      var row = i + 2;
      var attempt = attempts + 1;
      var result = callRetryEndpoint(payload, rowLink(ss, sheet, row), Math.max(attempt, 2));
      applyBitrixResult(ss, sheet, row, result, attempt);
      done++;
    }
  } finally {
    lock.releaseLock();
  }
}

function callRetryEndpoint(payload, rowUrl, attempt) {
  var props = PropertiesService.getScriptProperties();
  var url = props.getProperty('RETRY_URL') || DEFAULT_RETRY_URL;
  var secret = props.getProperty('WEBHOOK_SECRET');
  if (!secret) return { ok: false, permanent: true, message: 'WEBHOOK_SECRET не задан в свойствах скрипта' };
  try {
    var resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({ secret: secret, payload: payload, rowUrl: rowUrl, attempt: attempt }),
      muteHttpExceptions: true,
      followRedirects: true
    });
    var code = resp.getResponseCode();
    var body = null;
    try { body = JSON.parse(resp.getContentText()); } catch (e) {}
    if (code === 200 && body && body.status === 'success') {
      return { ok: true, bitrixAction: body.bitrixAction, dealUrl: body.dealUrl || '' };
    }
    return {
      ok: false,
      permanent: !!(body && body.permanent === true),
      message: (body && body.message) ? String(body.message) : ('сайт ответил HTTP ' + code)
    };
  } catch (err) {
    return { ok: false, permanent: false, message: 'сайт недоступен: ' + String(err).slice(0, 200) };
  }
}

/**
 * Письмо об окончательной неудаче (без секретов). Возвращает true, если письмо ушло.
 */
function sendBitrixFailureEmail(ss, sheet, row, message, attempt) {
  try {
    var to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || DEFAULT_NOTIFY_EMAIL;
    var r = sheet.getRange(row, 1, 1, TOTAL_COLS).getValues()[0];
    var body = [
      'Заявку с сайта не удалось отправить в Bitrix24. Она сохранена в Google-таблице — внесите её в CRM вручную.',
      '',
      'Время (Asia/Almaty): ' + Utilities.formatDate(new Date(), 'Asia/Almaty', 'dd.MM.yyyy HH:mm'),
      'Эндпоинт: submit-lead',
      'Дата заявки: ' + r[0],
      'Компания: ' + r[2],
      'Имя: ' + r[1],
      'Email: ' + r[5],
      'Телефон: ' + r[6],
      'ID заявки (originId): ' + r[COL_ORIGIN_ID - 1],
      'Строка таблицы: ' + rowLink(ss, sheet, row),
      'Попыток: ' + attempt,
      'Ошибка: ' + message
    ].join('\n');
    MailApp.sendEmail(to, 'RES+ EXPO: не удалось отправить заявку в Bitrix', body);
    return true;
  } catch (err) {
    Logger.log('Bitrix failure email error: ' + err);
    return false;
  }
}

/**
 * Запустить ОДИН раз вручную после вставки кода: создаёт триггер повторов
 * и запрашивает разрешения (почта, внешние запросы, триггеры).
 */
function setupBitrixRetry() {
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'retryBitrixLeads') ScriptApp.deleteTrigger(triggers[i]);
  }
  ScriptApp.newTrigger('retryBitrixLeads').timeBased().everyMinutes(5).create();

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getTargetSheet(ss);
  ensureHeaders(sheet);
  ensureExtraHeaders(sheet);

  Logger.log('Готово: триггер retryBitrixLeads (каждые 5 минут) создан. Осталось писем на сегодня: ' +
    MailApp.getRemainingDailyQuota());
}
