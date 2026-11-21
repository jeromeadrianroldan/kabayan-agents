/**
 * KabayanDeals Sheet Bridge
 * -------------------------
 * Lets the KabayanDeals agents edit this Control Center in place.
 *
 * How it works (no passwords or keys needed):
 *   1. An agent drops a small "command" text file into the Drive folder
 *      "KabayanDeals Bridge – Inbox" (using the Google Drive connector).
 *   2. Every 5 minutes this script picks up commands addressed to THIS spreadsheet,
 *      applies them, writes a line in the "Log" tab, and moves the command into
 *      "KabayanDeals Bridge – Done" together with a ".result" file.
 *
 * It only ever edits the spreadsheet it is pasted into. It never touches raw sheets.
 *
 * Setup: paste into Extensions → Apps Script, save, choose "setupBridge" and press Run.
 */

const BRIDGE = {
  INBOX: 'KabayanDeals Bridge – Inbox',
  DONE: 'KabayanDeals Bridge – Done',
  ID_HEADER: 'ID',
  LOG_TAB: 'Log',
  EVERY_MINUTES: 5,
};

/** Run once from the Apps Script editor. */
function setupBridge() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();
  props.setProperty('SS_ID', ss.getId());
  props.setProperty('INBOX_ID', getOrCreateFolder_(BRIDGE.INBOX).getId());
  props.setProperty('DONE_ID', getOrCreateFolder_(BRIDGE.DONE).getId());

  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'processInbox')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('processInbox').timeBased().everyMinutes(BRIDGE.EVERY_MINUTES).create();

  log_(ss, 'Bridge', 'Setup', 'Bridge installed. Spreadsheet ID: ' + ss.getId());
  Logger.log('Bridge ready for "%s". Spreadsheet ID: %s', ss.getName(), ss.getId());
}

/** Adds a "Bridge" menu so commands can also be run immediately by hand. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Bridge')
    .addItem('Run pending updates now', 'processInbox')
    .addToUi();
}

/** Called by the timer (and by the menu). */
function processInbox() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;
  try {
    const props = PropertiesService.getScriptProperties();
    const ssId = props.getProperty('SS_ID');
    if (!ssId) throw new Error('Bridge not set up — run setupBridge first.');
    const ss = SpreadsheetApp.openById(ssId);
    const inbox = DriveApp.getFolderById(props.getProperty('INBOX_ID'));
    const done = DriveApp.getFolderById(props.getProperty('DONE_ID'));

    const files = [];
    const it = inbox.getFiles();
    while (it.hasNext()) files.push(it.next());
    files.sort((a, b) => a.getDateCreated() - b.getDateCreated());

    files.forEach(file => {
      let cmd;
      try {
        cmd = JSON.parse(file.getBlob().getDataAsString());
      } catch (e) {
        return; // not a command (or not readable yet) — leave it for a human to look at
      }
      if (cmd.target !== ssId) return; // addressed to another Control Center

      const results = [];
      let error = null;
      for (const op of cmd.ops || []) {
        try {
          results.push(runOp_(ss, op));
        } catch (e) {
          error = 'Step ' + (results.length + 1) + ' (' + op.op + '): ' + e.message;
          break;
        }
      }
      const result = {
        ok: !error,
        error: error,
        applied: results.length,
        total: (cmd.ops || []).length,
        results: results,
        finished: new Date().toISOString(),
      };
      log_(ss, cmd.agent || 'Agent', cmd.action || 'Update',
        (result.ok ? 'OK' : 'FAILED — ' + error) + ' (' + result.applied + '/' + result.total + ' steps)' +
        (cmd.note ? ' — ' + cmd.note : ''));
      done.createFile(file.getName().replace(/\.txt$/, '') + '.result.txt',
        JSON.stringify(result, null, 2), MimeType.PLAIN_TEXT);
      file.moveTo(done);
    });
  } finally {
    lock.releaseLock();
  }
}

/* ---------------- operations ---------------- */

function runOp_(ss, op) {
  switch (op.op) {
    case 'update': return updateRow_(ss, op);
    case 'append': return appendRows_(ss, op);
    case 'delete': return deleteRows_(ss, op);
    case 'highlight': return highlightRow_(ss, op);
    case 'create_sheet': return createSheet_(ss, op);
    case 'rename_sheet': return renameSheet_(ss, op);
    case 'add_column': return addColumn_(ss, op);
    default: throw new Error('Unknown operation "' + op.op + '"');
  }
}

/** {op:'update', sheet, id, values:{Header: value}} — value may be a formula ("=...", "{row}" = this row). */
function updateRow_(ss, op) {
  const sh = sheet_(ss, op.sheet);
  const h = headers_(sh);
  const r = findRow_(sh, h, op.id);
  if (r < 0) throw new Error('ID ' + op.id + ' not found in "' + op.sheet + '"');
  const changed = {};
  Object.keys(op.values || {}).forEach(k => {
    const cell = sh.getRange(r, colIndex_(h, k));
    const before = cell.getFormula() || cell.getValue();
    setCell_(cell, op.values[k], r);
    changed[k] = { old: before, new: op.values[k] };
  });
  return { op: 'update', id: op.id, changed: changed };
}

/** {op:'append', sheet, rows:[{Header: value}]} */
function appendRows_(ss, op) {
  const sh = sheet_(ss, op.sheet);
  const h = headers_(sh);
  const added = [];
  (op.rows || []).forEach(obj => {
    Object.keys(obj).forEach(k => colIndex_(h, k)); // fail early on unknown headers
    const r = sh.getLastRow() + 1;
    const row = h.map(name => (name in obj ? fill_(obj[name], r) : ''));
    sh.getRange(r, 1, 1, row.length).setValues([row]);
    added.push(obj[BRIDGE.ID_HEADER] || ('row ' + r));
  });
  return { op: 'append', added: added };
}

/** {op:'delete', sheet, ids:[...]} */
function deleteRows_(ss, op) {
  const sh = sheet_(ss, op.sheet);
  const h = headers_(sh);
  const rows = (op.ids || []).map(id => {
    const r = findRow_(sh, h, id);
    if (r < 0) throw new Error('ID ' + id + ' not found in "' + op.sheet + '"');
    return r;
  }).sort((a, b) => b - a);
  rows.forEach(r => sh.deleteRow(r));
  return { op: 'delete', deleted: op.ids };
}

/** {op:'highlight', sheet, id, color:'#FFF2CC' | null} — null clears the highlight. */
function highlightRow_(ss, op) {
  const sh = sheet_(ss, op.sheet);
  const h = headers_(sh);
  const r = findRow_(sh, h, op.id);
  if (r < 0) throw new Error('ID ' + op.id + ' not found in "' + op.sheet + '"');
  sh.getRange(r, 1, 1, h.length).setBackground(op.color || null);
  return { op: 'highlight', id: op.id, color: op.color || 'none' };
}

/** {op:'create_sheet', name, headers:[...]} */
function createSheet_(ss, op) {
  if (ss.getSheetByName(op.name)) throw new Error('Tab "' + op.name + '" already exists');
  const sh = ss.insertSheet(op.name);
  if (op.headers && op.headers.length) {
    sh.getRange(1, 1, 1, op.headers.length).setValues([op.headers])
      .setFontWeight('bold').setFontColor('#FFFFFF').setBackground('#1F3A93');
    sh.setFrozenRows(1);
  }
  return { op: 'create_sheet', name: op.name };
}

/** {op:'rename_sheet', from, to} */
function renameSheet_(ss, op) {
  sheet_(ss, op.from).setName(op.to);
  return { op: 'rename_sheet', from: op.from, to: op.to };
}

/** {op:'add_column', sheet, header, after?} */
function addColumn_(ss, op) {
  const sh = sheet_(ss, op.sheet);
  const h = headers_(sh);
  if (h.indexOf(op.header) >= 0) throw new Error('Column "' + op.header + '" already exists');
  const after = op.after ? colIndex_(h, op.after) : h.length;
  sh.insertColumnAfter(after);
  sh.getRange(1, after + 1).setValue(op.header)
    .setFontWeight('bold').setFontColor('#FFFFFF').setBackground('#1F3A93');
  return { op: 'add_column', header: op.header };
}

/* ---------------- helpers ---------------- */

function sheet_(ss, name) {
  const sh = ss.getSheetByName(name);
  if (!sh) throw new Error('No tab named "' + name + '"');
  return sh;
}

function headers_(sh) {
  return sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
}

function colIndex_(headers, name) {
  const i = headers.indexOf(name);
  if (i < 0) throw new Error('No column "' + name + '"');
  return i + 1;
}

function findRow_(sh, headers, id) {
  const c = colIndex_(headers, BRIDGE.ID_HEADER);
  const last = sh.getLastRow();
  if (last < 2) return -1;
  const ids = sh.getRange(2, c, last - 1, 1).getValues().map(r => String(r[0]));
  const i = ids.indexOf(String(id));
  return i < 0 ? -1 : i + 2;
}

function fill_(v, row) {
  return typeof v === 'string' ? v.replace(/\{row\}/g, String(row)) : v;
}

function setCell_(cell, v, row) {
  v = fill_(v, row);
  if (typeof v === 'string' && v.charAt(0) === '=') cell.setFormula(v);
  else cell.setValue(v);
}

function getOrCreateFolder_(name) {
  const it = DriveApp.getFoldersByName(name);
  return it.hasNext() ? it.next() : DriveApp.createFolder(name);
}

function log_(ss, agent, action, details) {
  let sh = ss.getSheetByName(BRIDGE.LOG_TAB);
  if (!sh) {
    sh = ss.insertSheet(BRIDGE.LOG_TAB);
    sh.appendRow(['Time', 'Agent', 'Action', 'Details']);
  }
  const now = Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd HH:mm');
  sh.appendRow([now, agent, action, details]);
}
