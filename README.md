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

Both dev servers proxy `/api` to the PHP backend at `http://localhost:8000`:

```bash
cp backend/.env.example backend/.env   # then fill in DB credentials
php -S localhost:8000 -t backend/public
```

Without the backend the public site still renders using its bundled fallback content.

## Production build

```bash
npm run build:all    # builds site + admin into dist/ (admin at dist/admin)
npm run preview      # serves dist/ at http://localhost:4173
```

## Deployment

- **Frontend + admin:** Vercel (config in `vercel.json`). `/api/*`, `/uploads/*` and `/storage/*`
  are proxied to the PHP backend — replace `REPLACE-WITH-YOUR-BACKEND-DOMAIN` in `vercel.json`.
- **Backend (PHP + MySQL):** any PHP host, e.g. Hostinger — see `deployment/hostinger-deployment.md`.

Never commit `backend/.env`, database dumps, or anything under `backend/storage/private_uploads/`.
