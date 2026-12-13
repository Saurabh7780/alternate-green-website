# Going live: Vercel (site + admin) + Hostinger (API + database)

```
Browser ──► yourdomain.com (Vercel)
              ├── /            public website (static)
              ├── /admin       admin portal (static)
              ├── /api/*       ──proxy──► api.yourdomain.com (Hostinger, PHP 8.3)
              └── /storage/*   ──proxy──► api.yourdomain.com          │
                                                                      ▼
                                                               MySQL / MariaDB
```

Vercel can't run this PHP API or host MySQL, so the API lives on Hostinger and Vercel proxies to it.
Because the browser only ever talks to `yourdomain.com`, admin login cookies and CSRF just work.

Replace `yourdomain.com` below with the real domain.

---

## 1. Push the code to GitHub

1. Go to https://github.com/new, name the repo (e.g. `alternate-green-website`), choose **Private**,
   and **don't** add a README, .gitignore or licence.
2. In this folder:

   ```bash
   git remote add origin https://github.com/<your-username>/alternate-green-website.git
   git push -u origin main
   ```

   Windows will open a browser window to sign in to GitHub the first time.

Not in Git (on purpose): `backend/.env`, database dumps, CVs/private uploads, `node_modules`, `dist`.
The live SQL dump and old zip are in `../_private_archive_DO_NOT_COMMIT/`.

---

## 2. Put the API on Hostinger (`api.yourdomain.com`)

1. **hPanel → Domains → Subdomains:** create `api.yourdomain.com`.
2. **hPanel → Advanced → PHP Configuration:** set PHP **8.3** for that subdomain.
3. **hPanel → Databases → MySQL Databases:** create a database + user (note host/name/user/password).
   Open **phpMyAdmin**, select the database, **Import** →
   `_private_archive_DO_NOT_COMMIT/alternate_green_live.sql`.
4. **File Manager** (or SFTP), inside `domains/api.yourdomain.com/`:

   | Upload from this repo                    | To on Hostinger                                   |
   |------------------------------------------|---------------------------------------------------|
   | `backend/` (whole folder)                | `domains/api.yourdomain.com/backend/`             |
   | `deployment/api/index.php`               | `domains/api.yourdomain.com/public_html/api/index.php` |
   | `deployment/api-subdomain/.htaccess`     | `domains/api.yourdomain.com/public_html/.htaccess` |

   Make `backend/storage/` and its sub-folders writable (755/775).
5. Create `domains/api.yourdomain.com/backend/.env` from `backend/.env.example` and set:

   ```ini
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://yourdomain.com
   CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
   DB_HOST=localhost            # what hPanel shows
   DB_DATABASE=...  DB_USERNAME=...  DB_PASSWORD=...
   TRUST_PROXY_HEADERS=true     # REQUIRED behind Vercel: rate limits use the real visitor IP
   RATE_LIMIT_MAX_REQUESTS=300  # pages make 5–17 API calls each; 60/min is too tight
   MAIL_ENABLED=true            # + SMTP_* values if you want email notifications
   ```

   Without `TRUST_PROXY_HEADERS=true`, every visitor reaches the API from Vercel's IPs and they
   all share one rate-limit bucket (and one login-throttle bucket).
6. Upload the private project documents: copy your local `backend/storage/private_uploads/projects/`
   to the same place on Hostinger (they're git-ignored, so they're not in GitHub).
7. Create your real admin account (hPanel → Advanced → **SSH Access**, then):

   ```bash
   cd domains/api.yourdomain.com/backend
   php bin/create-admin.php --name="Your Name" --email="you@yourdomain.com" --password="<strong password>" --role="super_admin"
   ```

   The dump contains old dev admin accounts. Change their passwords or deactivate them in
   **Admin → Users** after you log in.
8. Check: https://api.yourdomain.com/api/v1/health should return JSON with `"success": true`.

---

## 3. Point Vercel at the API

In `vercel.json`, replace every `REPLACE-WITH-YOUR-BACKEND-DOMAIN` with `api.yourdomain.com`, then:

```bash
git commit -am "Point Vercel proxy at production API"
git push
```

---

## 4. Deploy on Vercel

1. https://vercel.com/new → **Import** the GitHub repo (authorise the Vercel GitHub app if asked).
2. Settings on the import screen:
   - **Root Directory:** leave as the repo root (`./`)
   - **Framework Preset:** Vite (auto-detected)
   - Build/Output/Install commands: leave as default, `vercel.json` sets them
     (`npm run build:all` → `dist`)
   - **Environment variables:** none needed
3. Click **Deploy**. You'll get `https://<project>.vercel.app`. Check it works:
   - `/` and other public pages load
   - `/admin` shows the login page, and you can sign in with the account from step 2.7
   - Contact form submits (shows up in **Admin → Inquiries**)
4. **Custom domain:** Project → **Settings → Domains** → add `yourdomain.com` and `www.yourdomain.com`.
   Vercel shows the DNS records. At your DNS provider (Hostinger hPanel → Domains → DNS Zone),
   typically:
   - `A`     `@`    → `76.76.21.21`
   - `CNAME` `www`  → `cname.vercel-dns.com`
   - leave the `api` record pointing at Hostinger.

   HTTPS certificates are issued automatically once DNS propagates (minutes to a few hours).

Every `git push` to `main` now redeploys automatically; pull requests get preview URLs.

---

## Local development

```bash
docker compose up -d --build   # PHP API on :8000 + MariaDB (put a .sql dump in docker/initdb/ first)
npm run dev                    # public site  http://localhost:5173
npm run dev:admin              # admin        http://localhost:5174/admin/
npm run build:all && npm run serve   # production-like preview on :4173 with Vercel-style routing
```
