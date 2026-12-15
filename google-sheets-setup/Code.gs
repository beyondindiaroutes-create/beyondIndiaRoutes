// NOT part of the app. Paste into your Google Sheet: Extensions -> Apps Script.
// Deploy -> New deployment -> Web app -> Execute as: Me, Who has access: Anyone -> copy the /exec URL
// into NEXT_PUBLIC_SHEETS_URL (.env.local). After editing this code: Deploy -> Manage deployments -> New version.
//
// Bookings (sites selected in the trip planner)  -> tab "Bookings"
// General enquiries (no sites / room enquiries) -> tab "Enquiries"

const OWNER_EMAIL = 'freeac.2916@gmail.com';            
const TABS = { booking: 'Bookings', enquiry: 'Enquiries' };
const HEADERS = ['Time', 'Ref', 'Type', 'Status', 'Name', 'Phone', 'Email', 'Travel date', 'Pickup', 'Sites',
  'Vehicle', 'Travellers', 'Nights', 'Room', 'Meals', 'Guide', 'Km', 'Estimate (₹)', 'Message'];

// stop formula injection + oversized text
const safe = (v) => {
  if (typeof v !== 'string') return v;
  v = v.slice(0, 500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
};

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d.name || !d.phone) return out({ ok: false, error: 'missing name/phone' });
    const t = d.trip || {};
    const tab = TABS[d.type] || TABS.enquiry;

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(tab) || ss.insertSheet(tab);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#e6efe9');
      sh.setFrozenRows(1);
    }
    sh.appendRow([
      new Date(), d.ref || '', d.type || '', d.status || 'new', d.name, d.phone, d.email || '', d.travelDate || '',
      t.pickup || '', (t.sites || []).join(', '), t.vehicle || '', t.travellers || '', t.nights ?? '', t.room || '',
      t.meals ? 'Yes' : 'No', t.guide ? 'Yes' : 'No', t.km || '', t.estimate || '', d.message || '',
    ].map(safe));

    if (OWNER_EMAIL) {
      MailApp.sendEmail(OWNER_EMAIL, 'New ' + (d.type || 'enquiry') + ' #' + (d.ref || '') + ' - ' + d.name,
        'Name: ' + d.name + '\nPhone: ' + d.phone + '\nEmail: ' + (d.email || '-') + '\nTravel date: ' + (d.travelDate || '-') +
        '\nSites: ' + (t.sites || []).join(', ') + '\nPickup: ' + (t.pickup || '-') + '\nRoom: ' + (t.room || '-') +
        '\nEstimate: Rs ' + (t.estimate || 0) + '\nMessage: ' + (d.message || '-'));
    }
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
