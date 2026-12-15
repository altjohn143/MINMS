# Malaya Integrated Newsroom Management System

MINMS is a demonstrable paperless newsroom intake and editorial workflow prototype. Reporters continue to submit through Gmail or approved Google Drive folders; only authorized editorial, management, and MIS personnel use the applications.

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
 R[Reporter Gmail / Drive] --> G[Apps Script]
 G -->|HTTPS import key| A[Express API]
 A --> M[(MongoDB metadata)]
 G --> D[Managed Google Drive files]
 W[Web / Expo mobile] --> A
 A --> C[Mock CMS adapter]
```

```mermaid
flowchart TD
 N[New]-->U[Under review]-->Q[Revision requested]-->R[Resubmitted]-->U
 U-->K[Recommended]-->A[Approved]-->C[Ready for CMS]-->T[Transferred]
```

## Google Apps Script / CLASP

Run `clasp create` from `google-apps-script`, then `clasp push`. Set Script Properties: `BACKEND_URL`, `IMPORT_API_KEY`, and `DRIVE_ROOT_FOLDER_ID`. Create Gmail label `MINMS/Submit`, authorize the listed scopes, and run `installSyncTrigger` once. The script only labels a message `MINMS_IMPORTED` after a successful API response. Production needs HTTPS, organization-managed Drive permissions, sender allowlisting, and an API key distinct from development.

## Security notes and limitations

The prototype includes JWT sessions, Helmet, CORS, rate limiting, backend RBAC, workflow transition enforcement, import-key protection, and no reporter login. Google OAuth identity-token verification and real CMS transfer are intentionally stubbed until company client IDs, CMS API contract, retention policy, sender allowlist, and Drive ownership rules are supplied. Mock attachments are metadata only; MongoDB never stores binary files.

See [docs](docs/SYSTEM_ARCHITECTURE.md) for implementation detail.
