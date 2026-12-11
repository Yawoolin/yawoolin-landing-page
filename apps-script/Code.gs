/** @OnlyCurrentDoc */
// Limits the authorization scope to this spreadsheet instead of every spreadsheet of the deploying account.

// Bound script of the leads Google Sheet (Extensions > Apps Script).
// Deploy > New deployment > Web app: Execute as "Me", Who has access "Anyone".
// Paste the /exec URL into config.js `sheetEndpoint`.

const SHEET_NAME = "상담신청";
const HEADERS = ["접수일시(KST)", "병의원명", "성함", "전화번호", "개인정보 동의", "유입 페이지", "이전 페이지"];
const MAX_LEN = 300;
// Same phone number again within this window is dropped (double clicks, scripted flooding).
const DEDUP_SECONDS = 600;

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Honeypot: real visitors never see the "website" field.
  if (p.website) return json({ ok: true });

  const phoneRaw = String(p.phone || "").trim();
  const hospital = clean(p.hospital);
  const name = clean(p.name);
  const phone = clean(phoneRaw);
  if (!hospital || !name || !/^[0-9+() -]{9,20}$/.test(phoneRaw) || p.privacy_consent !== "yes") {
    return json({ ok: false, error: "invalid" });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    // Checked inside the lock so two simultaneous posts of one number cannot both pass.
    const cache = CacheService.getScriptCache();
    const dedupKey = "phone:" + phoneRaw.replace(/\D/g, "");
    if (cache.get(dedupKey)) return json({ ok: true });
    cache.put(dedupKey, "1", DEDUP_SECONDS);

    const sheet = getSheet();
    sheet.appendRow([
      Utilities.formatDate(new Date(), "Asia/Seoul", "yyyy-MM-dd HH:mm:ss"),
      hospital,
      name,
      phone,
      "동의",
      clean(p.page),
      clean(p.referrer),
    ]);
  } finally {
    lock.releaseLock();
  }
  return json({ ok: true });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Trim, cap length, and neutralize spreadsheet formula injection (=, +, -, @).
function clean(v) {
  const s = String(v || "").trim().slice(0, MAX_LEN);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
