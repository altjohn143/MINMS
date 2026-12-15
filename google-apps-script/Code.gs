function synchronizeSubmissions() { const out=syncGmailSubmissions_(); const drive=syncDriveFolder_(); return {gmail:out,drive:drive}; }
function manualSync() { return synchronizeSubmissions(); }
function sendRevisionRequest(submission) { return sendRevisionEmail_(submission); }
