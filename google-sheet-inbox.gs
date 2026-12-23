/* Receives notes from the "Want us in your orbit?" form and adds them to a Google Sheet.

   1. Create a Google Sheet. Open Extensions > Apps Script.
   2. Replace what is there with this file and save.
   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
   4. Copy the web app address into INBOX at the top of js/main.js.

   "Anyone" lets visitors add a note. They cannot read the Sheet, so keep the Sheet itself private. */
const HEAD = ['When', 'Name', 'Email', 'WhatsApp', 'Community', 'They are', 'They would love'];

function doPost(e) {
  let ok = false;
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    /* the leading apostrophe stops a value from being read as a formula */
    const t = v => { const s = String(v || '').trim().slice(0, 200); return /^[=+\-@\t]/.test(s) ? "'" + s : s; };
    if (d.website) ok = true; /* hidden field filled in: a bot, so nothing is saved */
    else if (d.name && /^\S+@\S+\.\S+$/.test(d.email || '')) {
      lock.waitLock(10000);
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      if (!sheet.getLastRow()) sheet.appendRow(HEAD);
      sheet.appendRow([new Date(), t(d.name), t(d.email), t(d.whatsapp), t(d.community), t(d.who), t(d.wish)]);
      ok = true;
    }
  } catch (err) { console.error(err); }
  finally { lock.releaseLock(); }
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}
