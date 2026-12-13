# Alternate Green — Hostinger Premium Shared Hosting Deployment Guide

> **Target Environment:** Hostinger Premium Shared Hosting  
> **Server Runtime:** Apache 2.4+ / LiteSpeed Enterprise, PHP 8.3+, MariaDB 10.11+ / MySQL 8.0+  
> **Frontend Architecture:** React 19 / Vite 8 Public Website (`/`) & React 19 / Vite 8 Admin Portal (`/admin/`)  
> **Backend Architecture:** Native PHP 8.3+ REST API (`/api/v1`) with server-side RBAC and session security  
> **Storage Security:** Sensitive secrets, database credentials, system logs, and private candidate CVs reside strictly **outside the public document root**.

---

## 1. Hosting Architecture & Directory Layout

Hostinger shared hosting separates user account directories from the public web root. We leverage this boundary to guarantee that source code, `.env` secrets, and candidate CV files are impossible to access directly via HTTP.

### Directory Mapping Diagram

```
/home/u123456789/
│
├── domains/alternategreen.com/
│   │
│   ├── backend/                              <-- OUTSIDE public_html (Protected)
│   │   ├── .env                              <-- Database, SMTP & CORS production secrets (chmod 600)
│   │   ├── autoload.php
│   │   ├── bootstrap.php
│   │   ├── bin/
│   │   │   ├── create-admin.php              <-- Initial admin provisioning tool
│   │   │   ├── migrate-content.php           <-- Repeat-safe content migration tool
│   │   │   └── smoke-test.php                <-- Headless verification test
│   │   ├── public/
│   │   │   └── index.php                     <-- Internal API front controller
│   │   ├── src/                              <-- Controller, Service, Middleware & Auth classes
│   │   ├── storage/                          <-- Runtime storage (chmod 755 / 775)
│   │   │   ├── .htaccess                     <-- "Require all denied" protection
│   │   │   ├── logs/                         <-- Application & activity audit logs
│   │   │   ├── rate_limit/                   <-- Sliding window IP rate limit cache
│   │   │   ├── private_uploads/resumes/      <-- Candidate CV documents (gated by RBAC)
│   │   │   └── public/media/                 <-- CMS uploaded public images
│   │   └── vendor/                           <-- Production Composer dependencies (PHPMailer, etc.)
│   │
│   └── public_html/                          <-- IN WEB ROOT (Publicly accessible via HTTPS)
│       ├── .htaccess                         <-- Root Apache routing, SSL force & security headers
│       ├── index.html                        <-- Public React SPA bundle entry point
│       ├── assets/                           <-- Public React JS/CSS compiled assets (immutable hashes)
│       ├── images/                           <-- Static public website imagery
│       │
│       ├── admin/                            <-- Administrative React SPA
│       │   ├── index.html                    <-- Admin portal SPA bundle entry point
│       │   └── assets/                       <-- Admin React JS/CSS compiled assets
│       │
│       └── api/                              <-- Public API Entrypoint Bridge
│           └── index.php                     <-- 20-line bridge delegating to ../backend/public/index.php
```

---

## 2. Pre-Deployment Build Procedures (Local Environment)

Before uploading to Hostinger, compile production-ready assets and packages locally.

### Step 2.1 — Build the Public Frontend Website

From the project root directory, execute the production build:

```bash
# Clean previous build artifacts
rm -rf dist

# Build public website bundle
npm run build
```

*Verification:* Confirm `dist/` contains `index.html` and `assets/*.js`, `assets/*.css`.

### Step 2.2 — Build the Administrative Dashboard Application

Navigate to `admin/` and execute the production build:

```bash
# Navigate to admin directory
cd admin

# Clean previous build artifacts
rm -rf dist

# Build admin dashboard bundle (configured with base: '/admin/')
npm run build

# Return to project root
cd ..
```

*Verification:* Confirm `admin/dist/` contains `index.html` and `assets/*.js`, `assets/*.css`.

### Step 2.3 — Prepare PHP Backend Dependencies

Install optimized production dependencies without development packages:

```bash
cd backend

# Install production dependencies only with optimized PSR-4 autoloader
composer install --no-dev --optimize-autoloader --no-interaction

cd ..
```

*Verification:* Confirm `backend/vendor/autoload.php` and `backend/vendor/phpmailer/phpmailer` exist.

---

## 3. Hostinger hPanel Configuration

Log in to **Hostinger hPanel** (`hpanel.hostinger.com`) and complete the following setup steps:

### Step 3.1 — Configure PHP Version & Extensions

1. Navigate to **Advanced > PHP Configuration**.
2. Select **PHP 8.3** (or latest 8.3.x stable).
3. Under the **PHP Extensions** tab, ensure the following extensions are enabled:
   - `pdo_mysql` (Database communication)
   - `mbstring` (Multibyte string processing)
   - `fileinfo` (MIME type verification & magic-byte detection)
   - `openssl` (HTTPS session encryption & password hashing)
   - `curl` (Outbound HTTP requests)
   - `gd` (Image resizing & thumbnail generation)
   - `zip` (Archive and export utilities)
4. Under **PHP Options**:
   - `memory_limit`: Set to `256M` (minimum 128M).
   - `upload_max_filesize`: Set to `16M` (to support up to 5MB candidate CV uploads).
   - `post_max_size`: Set to `20M`.
   - `max_execution_time`: Set to `60` seconds.

### Step 3.2 — Activate Free Let's Encrypt SSL

1. Navigate to **Security > SSL**.
2. Select your domain (`alternategreen.com`) and click **Install SSL**.
3. Toggle on **Force HTTPS** once the certificate status shows *Active*.

### Step 3.3 — Create MariaDB Database & User

1. Navigate to **Databases > Management**.
2. Under **Create a New MySQL Database and Database User**:
   - **Database Name:** `u123456789_alternategreen` (Hostinger auto-prefixes with your account username).
   - **Database Username:** `u123456789_dbuser`.
   - **Password:** Generate a strong 24+ character password (e.g. `K9#m$Xq8!zW2vL5@pT0^yR7&`).
3. Click **Create**.
4. Save the generated credentials securely; they will be placed in `backend/.env`.

---

## 4. Database Initialization & Content Migration

### Option A — Web Interface (phpMyAdmin)

1. In hPanel, under **Databases > Management**, click **Enter phpMyAdmin** next to your database.
2. Select your database `u123456789_alternategreen`.
3. Click the **Import** tab:
   - Choose file: `deployment/database-schema.sql`.
   - Character set: `utf-8`.
   - Click **Go** to create all 18 tables, indices, and foreign keys.
4. Click the **Import** tab again:
   - Choose file: `deployment/content-migration.sql`.
   - Click **Go** to import verified baseline data (categories, articles, projects, services, team, jobs, navigation, public settings).

### Option B — SSH Command Line

If you have SSH access enabled in hPanel (**Advanced > SSH Access**):

```bash
# Connect via SSH
ssh -p 65002 u123456789@your-server-ip

# Import initial database schema
mysql -u u123456789_dbuser -p u123456789_alternategreen < /home/u123456789/domains/alternategreen.com/backend/database/schema.sql

# Execute idempotent content migration
php /home/u123456789/domains/alternategreen.com/backend/bin/migrate-content.php --force
```

---

## 5. File Upload & Directory Organization

Upload files using **Hostinger File Manager** or **SFTP (FileZilla / WinSCP)**.

### Step 5.1 — Upload Backend Outside `public_html`

Create a directory named `backend` at:
`/home/u123456789/domains/alternategreen.com/backend/`

Upload the following folders and files from your local `backend/`:
- `autoload.php`
- `bootstrap.php`
- `composer.json`
- `bin/`
- `database/`
- `src/`
- `storage/`
- `vendor/`

### Step 5.2 — Upload Public Frontend to `public_html/`

Upload the contents of local `dist/` directly into:
`/home/u123456789/domains/alternategreen.com/public_html/`

Contents inside `public_html/`:
- `index.html` (from `dist/index.html`)
- `assets/` (from `dist/assets/`)
- `images/` (from `public/images/`)
- `favicon.ico`, `robots.txt`, etc.

### Step 5.3 — Upload Admin Application to `public_html/admin/`

1. Create a subfolder `admin` inside `public_html/`:
   `/home/u123456789/domains/alternategreen.com/public_html/admin/`
2. Upload the contents of local `admin/dist/` into this folder:
   - `public_html/admin/index.html`
   - `public_html/admin/assets/`

### Step 5.4 — Deploy Public API Bridge

1. Create a subfolder `api` inside `public_html/`:
   `/home/u123456789/domains/alternategreen.com/public_html/api/`
2. Upload `deployment/api/index.php` into this folder:
   `/home/u123456789/domains/alternategreen.com/public_html/api/index.php`

### Step 5.5 — Deploy Master `.htaccess` Configuration

Upload `deployment/.htaccess` directly to:
`/home/u123456789/domains/alternategreen.com/public_html/.htaccess`

---

## 6. Production Environment Variables Configuration

Create the `.env` file at:
`/home/u123456789/domains/alternategreen.com/backend/.env`

Populate with actual production secrets:

```dotenv
# ==============================================================================
# Alternate Green — Production Environment Configuration
# Location: /home/u123456789/domains/alternategreen.com/backend/.env
# ==============================================================================

# Core Application Settings
APP_ENV=production
APP_DEBUG=false
APP_URL=https://alternategreen.com
API_PREFIX=/api/v1
APP_TIMEZONE=UTC

# Allowed CORS Origins (Exact production domains, comma-separated, no trailing slashes)
CORS_ALLOWED_ORIGINS=https://alternategreen.com,https://www.alternategreen.com

# Database Connection (Hostinger MariaDB)
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=u123456789_alternategreen
DB_USERNAME=u123456789_dbuser
DB_PASSWORD=YOUR_STRONG_DATABASE_PASSWORD_HERE
DB_CHARSET=utf8mb4

# API Rate Limiting (Sliding Window per IP address)
RATE_LIMIT_ENABLED=true
RATE_LIMIT_MAX_REQUESTS=60
RATE_LIMIT_DECAY_SECONDS=60

# Transactional Email Settings (Hostinger Webmail / Titan Mail SMTP)
MAIL_ENABLED=true
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_ENCRYPTION=ssl
SMTP_USERNAME=notifications@alternategreen.com
SMTP_PASSWORD=YOUR_HOSTINGER_EMAIL_PASSWORD_HERE
SMTP_FROM_EMAIL=notifications@alternategreen.com
SMTP_FROM_NAME="Alternate Green Inquiries"
ADMIN_NOTIFICATION_EMAIL=inquiries@alternategreen.com
CAREERS_NOTIFICATION_EMAIL=careers@alternategreen.com

# Storage & Upload Limits
STORAGE_PATH=storage
MAX_UPLOAD_SIZE_MB=5
```

---

## 7. File Permissions & Security Hardening

Apply the principle of least privilege using SSH or File Manager:

```bash
cd /home/u123456789/domains/alternategreen.com

# Set standard directory and file permissions
find . -type d -exec chmod 755 {} \;
find . -type f -exec chmod 644 {} \;

# Restrict sensitive environment configuration
chmod 600 backend/.env

# Grant write permissions to PHP process for runtime directories
chmod -R 775 backend/storage/logs
chmod -R 775 backend/storage/rate_limit
chmod -R 775 backend/storage/private_uploads
chmod -R 775 backend/storage/public
```

---

## 8. Initial Administrator Account Provisioning

Run the CLI provisioning tool via SSH or an authorized one-off task:

```bash
# Interactive mode
php /home/u123456789/domains/alternategreen.com/backend/bin/create-admin.php

# Or Scripted mode (Single command)
php /home/u123456789/domains/alternategreen.com/backend/bin/create-admin.php \
  --name="Lead Administrator" \
  --email="admin@alternategreen.com" \
  --password="YourInitialSecurePassword123!" \
  --role="super_admin"
```

*Security Requirement:* Change this initial password immediately after the first successful login through `/admin/login`.

---

## 9. Production Routing & SPA Fallback Verification

The root `.htaccess` handles three distinct traffic paths seamlessly:

1. **REST API Requests (`/api/*` and `/api/v1/*`):**  
   Rewritten to `public_html/api/index.php`, which delegates to `backend/public/index.php`.
2. **Admin Application Routes (`/admin/*`):**  
   Matches static assets under `public_html/admin/assets/`; all other `/admin/*` paths rewrite to `public_html/admin/index.html` (supporting React Router HTML5 pushState).
3. **Public Website Routes (`/*`):**  
   Matches public static assets; all other paths rewrite to `public_html/index.html` (supporting React Router HTML5 pushState).
4. **HTTPS Enforcement:**  
   Automatically redirects all plain `http://` traffic to `https://`.
5. **Authorization Header Forwarding:**  
   `RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]` ensures Bearer tokens and HTTP Authorization headers reach PHP FastCGI.
