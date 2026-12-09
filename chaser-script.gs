// Daily GP-records chaser. Creates Gmail DRAFTS (never sends) for rows marked "Chase due".
// Uses dummy data only. Column numbers match the Tracker tab.
const SHEET = 'Tracker';
const COL = { id: 1, name: 2, practice: 4, email: 5, sent: 8, lastChased: 9, deadline: 12, action: 13 };

function createChaserDrafts() {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const rows = sh.getDataRange().getValues();
  const fmt = d => Utilities.formatDate(new Date(d), 'Europe/London', 'd MMM yyyy');
  let made = 0;
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    if (row[COL.action - 1] !== 'Chase due') continue;
    const initials = String(row[COL.name - 1]).charAt(0) + '.';
    const subject = 'Follow-up: records request for ' + initials + ', sent ' + fmt(row[COL.sent - 1]);
    const body =
      'Dear ' + row[COL.practice - 1] + ' team,\n\n' +
      'I am following up on our request sent on ' + fmt(row[COL.sent - 1]) +
      '. Could you confirm it has been received and when we can expect the records?\n\n' +
      'The statutory deadline is ' + fmt(row[COL.deadline - 1]) +
      '. If there is a problem I can help with, please call me.\n\nThanks,\nMember Operations';
    GmailApp.createDraft(row[COL.email - 1], subject, body);
    sh.getRange(r + 1, COL.lastChased).setValue(new Date());
    made++;
  }
  Logger.log(made + ' chaser drafts created');
}

function createDailyTrigger() {
  ScriptApp.newTrigger('createChaserDrafts').timeBased().everyDays(1).atHour(8).create();
}
