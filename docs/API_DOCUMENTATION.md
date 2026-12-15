# API

`POST /api/auth/login`, `GET /api/auth/me`, `GET /api/dashboard`, `GET /api/submissions`, `GET /api/submissions/:id`, `PATCH /api/submissions/:id`, `POST /api/submissions/:id/comment`, `POST /api/submissions/:id/status`, `POST /api/submissions/:id/revision`, `GET /api/reports/export.csv`, and `GET /api/health` require Bearer JWTs where applicable. `POST /api/imports/google` requires `X-Import-Key`.
