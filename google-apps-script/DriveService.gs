// Original reporter files are never copied or moved. MINMS creates only its own
// empty, indexed folder structure for each imported submission.
function submissionFolder_(reporter, referenceId) {
  const root = minmsRootFolder_();
  const reporterFolder = childFolder_(root, reporterFolderName_(reporter));
  const submissionFolder = childFolder_(reporterFolder, referenceId);
  return {id: submissionFolder.getId(), url: submissionFolder.getUrl(), name: submissionFolder.getName()};
}

function minmsRootFolder_() {
  const properties = PropertiesService.getScriptProperties();
  const storedId = properties.getProperty('MINMS_DRIVE_ROOT_FOLDER_ID');
  if (storedId) {
    try { return DriveApp.getFolderById(storedId); } catch (error) { properties.deleteProperty('MINMS_DRIVE_ROOT_FOLDER_ID'); }
  }

  const existing = DriveApp.getFoldersByName('MINMS Submissions');
  const root = existing.hasNext() ? existing.next() : DriveApp.createFolder('MINMS Submissions');
  properties.setProperty('MINMS_DRIVE_ROOT_FOLDER_ID', root.getId());
  return root;
}

function childFolder_(parent, name) {
  const existing = parent.getFoldersByName(name);
  return existing.hasNext() ? existing.next() : parent.createFolder(name);
}

function reporterFolderName_(reporter) {
  const displayName = String(reporter.name || reporter.email || 'Unknown reporter')
    .replace(/[\\/:*?"<>|]/g, '-').replace(/\s+/g, ' ').trim();
  const email = String(reporter.email || '').trim().toLowerCase();
  return email ? displayName + ' — ' + email : displayName;
}
