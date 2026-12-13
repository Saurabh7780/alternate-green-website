# Backend Setup, Configuration & Deployment Guide
**Project:** Alternate Green — REST API Backend  
**Architecture:** PHP 8.3+ • PDO • MariaDB / MySQL • Composer PSR-4 • Hostinger Shared Hosting  
**Status:** Implemented & Verified (47 Files, 0 Syntax Errors, 4/4 Tests Passing)  

---

## 1. Overview & Directory Structure

The backend is built in an isolated `backend/` directory adhering to the strict **Zero Frontend Regression** rule. It provides a REST API with consistent JSON response envelopes, PDO prepared statements, environment configuration, sliding window rate limiting, and database migration tooling.

```
backend/
├── .env.example                     <-- Environment variables template
├── .gitignore                       <-- Excludes .env, vendor/, logs, uploads
├── composer.json                    <-- PSR-4 autoloading & dependency definitions
├── autoload.php                     <-- Standalone native PSR-4 autoloader (works without Composer)
├── bootstrap.php                    <-- Router, middlewares & route definitions
│
├── public/                          <-- Public web entrypoint (on Hostinger: uploaded to public_html/api)
│   ├── .htaccess                    <-- Enforces mod_rewrite to index.php
│   └── index.php                    <-- Front Controller
│
├── storage/                         <-- Private storage (protected from HTTP access)
│   ├── .htaccess                    <-- "Require all denied" (OWASP security)
│   ├── logs/                        <-- app.log and mail.log
│   ├── rate_limit/                  <-- Sliding window IP request cache
│   └── uploads/                     <-- Private document storage
│
├── database/                        <-- Database migration & seed infrastructure
│   ├── schema.sql                   <-- Consolidated MariaDB/MySQL table definitions
│   ├── seed.sql                     <-- Production seed data matching frontend articles & projects
│   ├── migrate.php                  <-- CLI migration & rollback runner
│   └── migrations/                  <-- Versioned forward & rollback SQL files
│       ├── 001_create_authors_table.sql & 001_create_authors_table_down.sql
│       ├── 002_create_categories_table.sql & 002_create_categories_table_down.sql
│       ├── 003_create_articles_table.sql & 003_create_articles_table_down.sql
│       ├── 004_create_projects_table.sql & 004_create_projects_table_down.sql
│       ├── 005_create_team_tables.sql & 005_create_team_tables_down.sql
│       ├── 006_create_careers_table.sql & 006_create_careers_table_down.sql
│       ├── 007_create_inquiries_table.sql & 007_create_inquiries_table_down.sql
│       └── 008_create_newsletter_table.sql & 008_create_newsletter_table_down.sql
│
├── src/                             <-- Core PSR-4 Application Logic (Namespace: App\)
│   ├── Config/                      <-- Env loader, Database PDO manager, AppConfig
│   ├── Controllers/                 <-- Health, Article, Project, Team, Career, Contact, Newsletter
│   ├── Exceptions/                  <-- ApiException, NotFound, Validation, RateLimit, Unauthorized
│   ├── Http/                        <-- Request, Response, Router
│   ├── Middleware/                  <-- SecurityHeaders, Cors, RateLimit, ContentType
│   ├── Repositories/                <-- PDO Prepared Statement database access layers
│   ├── Services/                    <-- Business logic, MailService, ContactService, NewsletterService
│   ├── Utils/                       <-- Logger (credential-masking), Paginator
│   └── Validators/                  <-- Centralized Validator, ContactValidator, NewsletterValidator
│
└── tests/                           <-- Automated CLI test suite
    ├── run_tests.php                <-- Test suite runner
    ├── EnvTest.php                  <-- Environment & type-casting tests
    ├── HealthTest.php               <-- Health check endpoint tests
    ├── RouterTest.php               <-- Routing & parameter matching tests
    └── ValidationTest.php           <-- Input validation & honeypot tests
```

---

## 2. Composer Dependencies

### Runtime Requirements (`composer.json`)
* **PHP:** `^8.2 || ^8.3`
* **Extensions:** `ext-pdo`, `ext-json`, `ext-mbstring`
* **Optional Production Package:** `phpmailer/phpmailer` (`^6.9`) for authenticated SMTP email dispatch.

### Standalone Autoloading (Zero External Dependency Support)
The backend includes a native PSR-4 autoloader (`backend/autoload.php`). If Composer is not installed on Hostinger, the application functions with zero configuration. When `vendor/autoload.php` is generated via Composer, `bootstrap.php` uses it automatically.

To generate the optimized Composer autoloader locally or in CI/CD:
```bash
cd backend
composer dump-autoload --optimize
```

---

## 3. Environment Configuration (`.env`)

Create `backend/.env` from `backend/.env.example`:
```bash
cp backend/.env.example backend/.env
```

| Key | Description | Example / Recommended Setting |
| :--- | :--- | :--- |
| `APP_ENV` | Application environment | `production` (disables public debug traces) |
| `APP_DEBUG` | Verbose debug mode | `false` |
| `APP_URL` | Canonical website URL | `https://alternategreen.com` |
| `API_PREFIX` | Versioned route prefix | `/api/v1` |
| `CORS_ALLOWED_ORIGINS` | Whitelisted cross-origin domains | `https://alternategreen.com,http://localhost:5173` |
| `DB_CONNECTION` | Driver | `mysql` |
| `DB_HOST` | Database host | `127.0.0.1` (or Hostinger internal host) |
| `DB_PORT` | Port | `3306` |
| `DB_DATABASE` | Database name | `u123456789_alternategreen` |
| `DB_USERNAME` | Database user | `u123456789_dbuser` |
| `DB_PASSWORD` | Database password | `YOUR_SECURE_PASSWORD` |
| `RATE_LIMIT_ENABLED` | Enable sliding window limits | `true` |
| `RATE_LIMIT_MAX_REQUESTS`| Max requests per decay window | `60` |
| `RATE_LIMIT_DECAY_SECONDS`| Window duration in seconds | `60` |
| `MAIL_ENABLED` | Enable authenticated SMTP | `false` (in dev) / `true` (in prod) |
| `SMTP_HOST` | Hostinger or external SMTP | `smtp.hostinger.com` |
| `SMTP_PORT` | Port | `465` (SSL) or `587` (TLS) |
| `SMTP_USERNAME` | Mailbox email | `notifications@alternategreen.com` |
| `SMTP_PASSWORD` | Mailbox password | `YOUR_SMTP_PASSWORD` |

---

## 4. Database Migration & Rollback Guide

### Method A: Automated CLI Runner (Recommended)
From the project or `backend` folder:

1. **Run all pending migrations forward:**
   ```bash
   php backend/database/migrate.php
   ```
2. **Apply production seed data (Articles, Projects, Team, Openings):**
   ```bash
   php backend/database/migrate.php --seed
   ```
3. **Rollback the most recent migration batch:**
   ```bash
   php backend/database/migrate.php --rollback
   ```

### Method B: Manual Import via Hostinger phpMyAdmin
If CLI access is restricted on Hostinger:
1. Open **phpMyAdmin** in Hostinger hPanel.
2. Select your database.
3. Click **Import** -> Choose file `backend/database/schema.sql` -> Click **Go**.
4. Click **Import** -> Choose file `backend/database/seed.sql` -> Click **Go**.

---

## 5. API Endpoints Reference

All endpoints return consistent JSON envelopes with UTC ISO 8601 timestamps and appropriate HTTP status codes.

### 5.1 Health Liveness Endpoint
* **Method & URI:** `GET /api/v1/health` (also accessible at `/api/health`)
* **Status Code:** `200 OK` (or `503 Service Unavailable` if database is down)
* **Response Envelope (Zero Sensitive Data Leaked):**
  ```json
  {
    "success": true,
    "status": 200,
    "timestamp": "2026-10-25T11:45:00Z",
    "data": {
      "status": "ok",
      "version": "1.0.0",
      "environment": "production",
      "services": {
        "api": "healthy",
        "database": "connected"
      }
    }
  }
  ```

### 5.2 Articles & Insights
* **List Articles:** `GET /api/v1/articles?category=Sustainability&search=carbon&page=1&per_page=12`
  * Returns paginated articles matching `src/pages/InsightsPage.jsx` state.
* **Single Article Detail:** `GET /api/v1/articles/{slug}`
  * Returns full article with `author`, `toc`, `sections`, and `relatedSlugs`.
* **Legacy Shim:** `GET /api/articles.php?slug={slug}`
  * Preserved for instant compatibility with existing React `getArticleBySlug` fetch calls.

### 5.3 Projects Portfolio
* **List Projects:** `GET /api/v1/projects?category=Renewable%20Energy`

### 5.4 Team & Committees
* **Get Team:** `GET /api/v1/team`
  * Returns `{ leadership: [...], technicalCommittees: [...] }`.

### 5.5 Career Openings
* **List Openings:** `GET /api/v1/careers`

### 5.6 Inbound Consultation Inquiries
* **Submit Inquiry:** `POST /api/v1/contact`
  * **Payload:**
    ```json
    {
      "name": "Jane Smith",
      "email": "jane@enterprise.com",
      "organization": "CleanGrid Corp",
      "phone": "+1 555-0199",
      "service_interest": "Carbon Validation & Verification",
      "message": "We require ISO 14064-2 verification for a 150MW renewable project."
    }
    ```
  * **Status Code:** `201 Created`

### 5.7 Newsletter Subscriptions
* **Subscribe:** `POST /api/v1/newsletter`
  * **Payload:** `{"email": "auditor@domain.com", "source_page": "insights"}`
  * **Status Code:** `201 Created`

---

## 6. Hostinger Shared Hosting Deployment Workflow

```
[Hostinger Server Filesystem: /home/u123456789/]
├── backend/                       <-- Placed OUTSIDE public_html (Inaccessible from web)
│   ├── .env                       <-- Production DB credentials & SMTP password
│   ├── bootstrap.php
│   ├── src/
│   ├── database/
│   └── storage/                   <-- Logs, rate limits, uploads (.htaccess protected)
│
└── public_html/                   <-- Public Document Root
    ├── index.html                 <-- Vite React 19 Frontend
    ├── assets/                    <-- Hashed JS & CSS
    ├── images/ & showcase/        <-- Static textures
    ├── .htaccess                  <-- Vite SPA routing + API passthrough
    └── api/                       <-- Symlink or files from backend/public/
        ├── .htaccess              <-- Routes API calls to index.php
        └── index.php              <-- Requires /home/u123456789/backend/bootstrap.php
```

---

## 7. Automated Test Suite & Syntax Verification

### Syntax Check Verification
Executed against all 47 PHP files:
```powershell
Get-ChildItem -Path "backend" -Filter "*.php" -Recurse | ForEach-Object { php -l $_.FullName }
```
**Result:** `47 / 47 files passed with No syntax errors detected.`

### Test Suite Execution
Executed using standalone CLI runner:
```powershell
php backend/tests/run_tests.php
```

**Test Output:**
```
========================================================
 Alternate Green — Backend Automated Test Suite
========================================================

Running test suite: Environment Configuration...
  [PASS] EnvTest: Environment parsing & type-casting validated.

Running test suite: Router & Dispatch Pipeline...
  [PASS] RouterTest: Route matching, parameter extraction & 404 handling validated.

Running test suite: Input Validation & Security...
  [PASS] ValidationTest: Input validation, honeypot defense & error dictionaries validated.

Running test suite: Health Check Endpoint...
  [PASS] HealthTest: Minimal non-sensitive health response verified.

========================================================
 Results: 4 passed, 0 failed.
========================================================
```
