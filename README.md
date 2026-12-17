# Malaya Integrated Newsroom Management System

MINMS is a demonstrable paperless newsroom intake and editorial workflow prototype. Reporters submit only through Gmail, with one or more Google Drive links in the message body; only authorized editorial, management, and MIS personnel use the applications.

## Quick start

1. Start MongoDB Community Edition locally.
2. Copy `backend/.env.example` to `backend/.env` and set secure values.
3. Run `npm install` in `backend`, `web`, and `mobile`.
4. Run `npm run seed` from the repository root.
5. In separate terminals, run `npm run dev:api` and `npm run dev:web`.

Open `http://localhost:5173`. Demo password for every account is `Demo123!`.

| Role | Demo account |
|---|---|
| Editor | mara.editor@malaya.demo |
| Chief Editor | chief.editor@malaya.demo |
| Management | management@malaya.demo |
| MIS | mis.admin@malaya.demo |

## Architecture

```mermaid
flowchart LR
 R[Reporter Gmail + Drive links] --> G[Apps Script]
 G -->|HTTPS import key| A[Express API]
 A --> M[(MongoDB metadata)]
 G --> D[Reporter-provided Google Drive links]
 W[Web / Expo mobile] --> A
 A --> C[Mock CMS adapter]
```

```mermaid
flowchart TD
 N[New]-->U[Under review]-->Q[Revision requested]-->R[Resubmitted]-->U
 U-->K[Recommended]-->A[Approved]-->C[Ready for CMS]-->T[Transferred]
```

## Google Apps Script / CLASP

Run `clasp create` from `google-apps-script`, then `clasp push`. Set Script Properties: `BACKEND_URL` and `IMPORT_API_KEY`. Create Gmail label `MINMS/Submit`, authorize the listed scopes, and run `installSyncTrigger` once. The trigger is configured to run every minute (Apps Script may schedule individual runs slightly later). An authorized reporter must include a Google Drive link or attach one or more files. For each import, the script creates or reuses `MINMS Submissions / Reporter Name — email / MLY-year-messageId`; Gmail attachments are copied there, while existing Drive links are only recorded and never moved. The script only labels a message `MINMS_IMPORTED` after a successful API response. Production needs HTTPS, organization-managed Drive permissions, sender allowlisting, and an API key distinct from development.

## Security notes and limitations

The prototype includes JWT sessions, Helmet, CORS, rate limiting, backend RBAC, workflow transition enforcement, import-key protection, and no reporter login. Google OAuth identity-token verification and real CMS transfer are intentionally stubbed until company client IDs, CMS API contract, retention policy, sender allowlist, and Drive ownership rules are supplied. MINMS stores Drive links and metadata only; MongoDB never stores reporter files.

See [docs](docs/SYSTEM_ARCHITECTURE.md) for implementation detail.
