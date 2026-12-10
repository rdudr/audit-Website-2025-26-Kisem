/**
 * KISEM "Apply for an audit" — Google Apps Script for the response sheet.
 * Not part of the website build: paste this into the sheet (Extensions → Apps Script).
 *
 * The page foxauditiitgn.com/apply sends each application here as JSON; this adds one row to
 * the "Applications" tab with a timestamp and a reference number (KISEM-APP-0001, ...).
 * COLUMNS must use the same keys, in the same order, as src/apply/fields.ts.
 *
 * Optional e-mail alert: Project Settings → Script properties → add NOTIFY_EMAIL
 * (one address, or several separated by commas).
 */
const SHEET_NAME = 'Applications';
const COLUMNS = [
  ['company', 'Company name'],
  ['address', 'Plant address'],
  ['district', 'District'],
  ['state', 'State'],
  ['pincode', 'PIN code'],
  ['mapLink', 'Google Maps link'],
  ['sector', 'Sector'],
  ['products', 'Main products'],
  ['udyam', 'Udyam number'],
  ['shifts', 'Working hours'],
  ['discom', 'Electricity supplier'],
  ['contractDemand', 'Contract demand (kVA)'],
  ['elecBill', 'Yearly electricity bill'],
  ['fuelBill', 'Yearly fuel bill'],
  ['fuels', 'Fuels used'],
  ['equipment', 'Main energy users'],
  ['pastAudit', 'Audit done before'],
  ['help', 'What to look at'],
  ['name', 'Contact name'],
  ['role', 'Designation'],
  ['phone', 'Mobile'],
  ['email', 'E-mail'],
  ['heardFrom', 'Heard about KISEM from'],
];
const REQUIRED = ['company', 'address', 'district', 'state', 'pincode', 'sector', 'products', 'shifts',
  'discom', 'contractDemand', 'elecBill', 'fuelBill', 'pastAudit', 'name', 'role', 'phone', 'email'];
const HEADER = ['Submitted at', 'Reference', ...COLUMNS.map(c => c[1]), 'Consent', 'Status', 'Team notes'];

/** Run once by hand (Run ▶ setup) to make the tab and give the script its permissions. */
function setup() {
  sheet_();
}

function doGet() {
  return ContentService.createTextOutput('KISEM apply form endpoint is running.');
}

function doPost(e) {
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad request' }); }
  const a = (data && data.answers) || {};

  // Bots: the hidden "website" box is filled, or the form was sent within seconds of opening.
  // Answer "ok" so they move on, but keep nothing.
  if (data.website || Number(data.seconds) < 4) return json_({ ok: true, ref: '' });

  for (const k of REQUIRED) if (!clean_(a[k])) return json_({ ok: false, error: 'missing ' + k });
  if (data.consent !== true) return json_({ ok: false, error: 'consent' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_();
    const ref = 'KISEM-APP-' + String(sh.getLastRow()).padStart(4, '0');
    sh.appendRow([new Date(), ref, ...COLUMNS.map(c => clean_(a[c[0]])), 'Yes', 'New', '']);
    notify_(ref, a);
    return json_({ ok: true, ref: ref });
  } finally {
    lock.releaseLock();
  }
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADER);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADER.length).setFontWeight('bold');
  }
  return sh;
}

/** Trim, cap the length, and stop a cell from being read as a formula. */
function clean_(v) {
  let s = String(v == null ? '' : v).trim().slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function notify_(ref, a) {
  const to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL');
  if (!to) return;
  const body = COLUMNS.map(c => c[1] + ': ' + clean_(a[c[0]])).join('\n');
  MailApp.sendEmail({
    to: to,
    subject: 'New audit application ' + ref + ' — ' + clean_(a.company),
    body: body + '\n\nSheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
