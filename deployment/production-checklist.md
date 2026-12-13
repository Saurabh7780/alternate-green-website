# Alternate Green — Production Deployment Checklist

This document provides a comprehensive pre-flight, launch, and post-deployment verification checklist for the Alternate Green web application on Hostinger Premium Shared Hosting.

---

## Phase 1: Pre-Flight Build & Packaging

- [ ] **Public Frontend Build Verified:**
  - `npm run build` executed cleanly in project root.
  - Output generated in `dist/` containing `index.html` and hashed `assets/*.js`, `assets/*.css`.
  - Zero development environment variables leaking into build bundles.
- [ ] **Admin Application Build Verified:**
  - `cd admin && npm run build` executed cleanly.
  - Output generated in `admin/dist/` with base path `/admin/`.
  - Admin assets verified to reside under `admin/dist/assets/`.
- [ ] **PHP Production Dependencies Packaged:**
  - `composer install --no-dev --optimize-autoloader --no-interaction` executed in `backend/`.
  - `backend/vendor/autoload.php` and `backend/vendor/phpmailer/` verified present.
  - Development tools and testing libraries excluded from production bundle.
- [ ] **Deployment SQL Scripts Reviewed:**
  - `deployment/database-schema.sql` syntax validated.
  - `deployment/content-migration.sql` reviewed for idempotent `INSERT ... ON DUPLICATE KEY UPDATE` operations.
  - `deployment/content-rollback.sql` confirmed ready in case of migration abort.

---

## Phase 2: Hostinger hPanel Environment & Infrastructure

- [ ] **PHP Runtime Configured:**
  - PHP version set to **8.3** (or latest stable 8.3.x).
  - Required extensions confirmed active: `pdo_mysql`, `mbstring`, `fileinfo`, `openssl`, `curl`, `gd`, `zip`.
  - `memory_limit` set to at least `256M`.
  - `upload_max_filesize` set to `16M` (sufficient for 5MB candidate CVs).
  - `post_max_size` set to `20M`.
  - `max_execution_time` set to `60s`.
- [ ] **HTTPS & SSL Active:**
  - Let's Encrypt SSL certificate active for `alternategreen.com` and `www.alternategreen.com`.
  - **Force HTTPS** toggle enabled in hPanel.
  - Automated certificate renewal verified active.
- [ ] **Database & User Provisioned:**
  - MariaDB 10.11+ database created (`u123456789_alternategreen`).
  - Dedicated database user created (`u123456789_dbuser`) with a strong 24+ char password.
  - Least privilege: User restricted only to this specific database.
- [ ] **Transactional Email (SMTP) Verified:**
  - Hostinger Webmail or Titan Mail account created (`notifications@alternategreen.com`).
  - SPF and DKIM DNS records configured and verified in Hostinger DNS Zone.
  - SMTP port `465` (SSL) or `587` (TLS) accessible.

---

## Phase 3: Filesystem, Directory Isolation & Permissions

- [ ] **Strict Document Root Boundary:**
  - `backend/` directory placed **strictly outside** `public_html/`:
    `/home/u123456789/domains/alternategreen.com/backend/`.
  - `public_html/` contains only static frontend files (`index.html`, `assets/`, `images/`), the `admin/` folder, the `api/index.php` bridge, and `.htaccess`.
- [ ] **Environment File Protection:**
  - `.env` created at `/home/u123456789/domains/alternategreen.com/backend/.env`.
  - Permissions set to `chmod 600` (readable only by the hosting user).
  - Web browser test: Navigating to `https://alternategreen.com/.env` or `https://alternategreen.com/backend/.env` returns **403 Forbidden** or **404 Not Found**.
- [ ] **Storage Directory Permissions:**
  - `backend/storage/.htaccess` confirmed present with `Require all denied`.
  - Runtime folders created with `chmod 775`:
    - `backend/storage/logs/`
    - `backend/storage/rate_limit/`
    - `backend/storage/private_uploads/resumes/`
    - `backend/storage/public/media/`
- [ ] **Static File Permissions:**
  - Directories set to `chmod 755`.
  - Files set to `chmod 644`.

---

## Phase 4: Production Configuration & Security Flags

- [ ] **`APP_ENV` and Debug Mode:**
  - `APP_ENV=production` set in `.env`.
  - `APP_DEBUG=false` set in `.env`.
  - PHP `display_errors` confirmed disabled (`ini_set('display_errors', '0')`).
- [ ] **CORS Production Origin:**
  - `CORS_ALLOWED_ORIGINS` strictly limited to `https://alternategreen.com,https://www.alternategreen.com`.
  - Zero `localhost` or development origins in production `.env`.
- [ ] **Session & Cookie Security:**
  - Session cookies configured with `HttpOnly=true`.
  - Session cookies configured with `Secure=true` (HTTPS only).
  - Session cookies configured with `SameSite=Lax` or `Strict`.
- [ ] **Security Headers Configured in `.htaccess`:**
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `X-XSS-Protection: 1; mode=block`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: geolocation=(), microphone=(), camera=()`

---

## Phase 5: Database Schema & Content Migration

- [ ] **Schema Initialized:**
  - `deployment/database-schema.sql` imported cleanly into MariaDB.
  - All 18 application tables verified (`articles`, `pages`, `projects`, `services`, `team_members`, `categories`, `job_openings`, `job_applications`, `contact_inquiries`, `media`, `navigation_items`, `settings`, `admin_users`, `admin_roles`, `admin_permissions`, `role_permissions`, `activity_logs`, `migrations`).
- [ ] **Content Migrated & Reconciled:**
  - Content migration executed cleanly via phpMyAdmin or CLI (`php backend/bin/migrate-content.php --force`).
  - Total records verified:
    - 6 Categories
    - 7 Articles
    - 6 Projects
    - 7 Services
    - 8 Team Members
    - 4 Job Openings
    - 22 Navigation Items
    - 12 Public Settings
  - Zero test submissions present in `contact_inquiries` or `job_applications`.
- [ ] **Initial Administrator Account Provisioned:**
  - Administrator created via CLI: `php backend/bin/create-admin.php`.
  - Role set to `super_admin`.
  - Password hashed using Bcrypt (cost 12).

---

## Phase 6: Post-Deployment Smoke-Test & Verification

- [ ] **Health Endpoint Check:**
  - `GET https://alternategreen.com/api/v1/health` returns HTTP 200 with JSON payload `{"status":"healthy","database":"connected"}`.
- [ ] **Public Content Verification:**
  - `GET /api/v1/articles` returns 7 published articles.
  - `GET /api/v1/projects` returns 6 published projects.
  - `GET /api/v1/services` returns 7 published services.
  - `GET /api/v1/team` returns 8 published team members.
  - `GET /api/v1/jobs` returns 4 published career openings.
  - `GET /api/v1/navigation` returns 22 navigation items.
- [ ] **Public React Routing (SPA Fallback):**
  - Direct browser reload on `https://alternategreen.com/services` renders the Services page (not 404).
  - Direct browser reload on `https://alternategreen.com/projects/reforestation` renders Project detail (not 404).
  - Direct browser reload on `https://alternategreen.com/insights` renders Insights page (not 404).
- [ ] **Admin React Routing & Portal Access:**
  - Direct browser visit to `https://alternategreen.com/admin/login` loads the Admin login portal.
  - Successful authentication with admin credentials redirects to `/admin/dashboard`.
  - CSRF cookie and session cookie issued with `Secure` and `HttpOnly` flags.
- [ ] **Contact Form Submission & Email Delivery:**
  - Inbound contact submission on `https://alternategreen.com/contact` stores inquiry in `contact_inquiries`.
  - Inbound inquiry triggers notification email to `inquiries@alternategreen.com`.
  - Honeypot test: Submitting hidden `website_url` field is rejected with HTTP 422 and discarded without emailing.
- [ ] **Careers Application & Document Isolation:**
  - Candidate application submitted with PDF resume.
  - File stored in `backend/storage/private_uploads/resumes/` with an unguessable UUID filename.
  - Direct HTTP access to the resume file URL returns **403 Forbidden**.
  - Authorized download via Admin Portal `/api/v1/admin/applications/{id}/resume` streams the document properly.
- [ ] **Rate Limiting Verification:**
  - Rapid repeated requests (60+ per minute) trigger HTTP 429 Too Many Requests.

---

## Phase 7: Operational Readiness & Recovery

- [ ] **Hostinger Automated Daily Backups Confirmed:**
  - Verified active in hPanel under **Files > Backups**.
  - Database and file recovery snapshots verified visible.
- [ ] **Rollback Assets Ready:**
  - `deployment/content-rollback.sql` accessible for targeted data undo.
  - Previous frontend production zip/archive stored offline.
- [ ] **Audit Logging Active:**
  - `backend/storage/logs/` verified receiving application activity records.
  - Admin login events recorded in `activity_logs` table.
