# System architecture

Google Apps Script reads only the authorized central mailbox and designated folders. It transfers file blobs to a managed Drive hierarchy and posts metadata to `POST /api/imports/google`. The Node service records structure in MongoDB and exposes it to authenticated users. The web client is the primary prototype interface; Expo is a companion shell.

Files remain in Drive. MongoDB contains article text, Drive IDs, workflow state, and audits.
