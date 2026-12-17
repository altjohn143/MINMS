const CONFIG = { LABEL: 'MINMS/Submit', INTERVAL_MINUTES: 1, IMPORTED_LABEL: 'MINMS_IMPORTED', REVIEW_LABEL: 'MINMS_MANUAL_REVIEW' };
function prop_(key) { const value = PropertiesService.getScriptProperties().getProperty(key); if (!value) throw new Error('Missing Script Property: ' + key); return value; }
function propOptional_(key, fallback) { return PropertiesService.getScriptProperties().getProperty(key) || fallback; }
function allowlisted_(email) { const list=propOptional_('SENDER_ALLOWLIST','').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean); return list.indexOf(email.toLowerCase())!==-1; }
function automaticInboxMode_() { return propOptional_('SYNC_MODE','automatic').toLowerCase()==='automatic'; }
