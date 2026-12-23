// Paste into the "Kautilya - Seller Leads" sheet (Extensions > Apps Script), then
// Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
// Put the /exec URL in Vercel as SHEET_WEBHOOK_URL. Keep the URL private: anyone with it can add rows.
function doPost(e) {
  const row = [Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm'), ...JSON.parse(e.postData.contents)];
  // Leading apostrophe stores visitor input as text, never as a formula, and keeps phone numbers intact.
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(row.map((v) => "'" + v));
  return ContentService.createTextOutput('ok');
}
