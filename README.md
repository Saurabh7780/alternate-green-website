# Alternate Green — Website

Public marketing site, admin portal, and PHP REST API for Alternate Green.

## Structure

```
.
├── src/, public/, index.html   Public website (React 19 + Vite)      → served at /
├── admin/                      Admin portal (React 19 + Vite)         → served at /admin
├── backend/                    PHP 8.3 REST API + MySQL               → served at /api/v1
├── deployment/                 Hostinger/Apache configs, SQL migrations, checklists
├── docs/                       Architecture, API reference, guides
├── scripts/                    Build helpers
└── vercel.json                 Vercel build + routing config
```

## Local development

Requires Node.js 20.19+ (and PHP 8.3 + MySQL if you want the live API).

```bash
npm install
npm install --prefix admin

npm run dev          # public site  → http://localhost:5173
npm run dev:admin    # admin portal → http://localhost:5174/admin/
```

Both dev servers proxy `/api` to the PHP backend at `http://localhost:8000`. The easiest way to
run the backend is Docker (PHP 8.3 + MariaDB; drop a `.sql` dump into `docker/initdb/` first to seed it):

```bash
docker compose up -d --build           # API → http://localhost:8000/api/v1/health
docker compose exec api php bin/create-admin.php --name="Me" --email="me@example.test" --password="<pw>" --role="super_admin"
docker compose exec api php tests/run_tests.php
```

Without the backend the public site still renders using its bundled fallback content.

## Production build

```bash
npm run build:all    # builds site + admin into dist/ (admin at dist/admin)
npm run serve        # serves dist/ at http://localhost:4173 with the same routing as Vercel
```

## Deployment

**Step-by-step: [DEPLOYMENT.md](DEPLOYMENT.md).**

- **Frontend + admin:** Vercel (config in `vercel.json`). `/api/*`, `/uploads/*` and `/storage/*`
  are proxied to the PHP backend. Replace `REPLACE-WITH-YOUR-BACKEND-DOMAIN` in `vercel.json`.
- **Backend (PHP + MySQL):** Hostinger at `api.yourdomain.com`, using `deployment/api-subdomain/.htaccess`.

Never commit `backend/.env`, database dumps, or anything under `backend/storage/private_uploads/`.
