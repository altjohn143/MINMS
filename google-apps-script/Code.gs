function synchronizeSubmissions() { return {gmail:syncGmailSubmissions_()}; }
function manualSync() { return synchronizeSubmissions(); }
function sendRevisionRequest(submission) { return sendRevisionEmail_(submission); }
