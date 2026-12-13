# Backend Architecture & Hostinger Deployment Plan
**Project:** Alternate Green — Public Web Platform  
**Target Architecture:** PHP 8.3+ REST API • PDO • MariaDB / MySQL • Hostinger Shared Hosting  
**Architectural Lead:** Senior Software Architect  
**Date:** October 2026  

---

## 1. Architecture Overview & Design Goals

The objective is to establish a secure, lightning-fast, and maintenance-free backend for the Alternate Green web application on **Hostinger Premium Shared Hosting**, satisfying the following design criteria:
1. **Zero Frontend Disruption:** The React 19 + Vite 8 SPA continues to serve all routes seamlessly.
2. **Stateless PHP 8.3+ FPM Execution:** Optimal for shared hosting where long-running processes (like Node.js daemons) can be killed by resource limits.
3. **Defense-in-Depth Security:** Database credentials and sensitive application logic are stored strictly **outside** the web root (`public_html`).
4. **Resilient Fallback:** The frontend gracefully falls back to bundled JavaScript data if the API or database experiences temporary downtime.

---

## 2. Hostinger Shared Hosting Environment Profile

| Attribute | Specification / Hostinger Shared Limit | Architectural Mitigation |
| :--- | :--- | :--- |
| **Web Server** | Apache 2.4+ with `mod_rewrite`, `mod_headers`, `mod_ssl` | Unified `.htaccess` handling both SPA fallback and `/api/` routing |
| **PHP Runtime** | PHP 8.3.x (with OPcache, PDO, `pdo_mysql`, `curl`, `json`) | Native PHP 8.3 typed properties, match expressions, and PDO |
| **Database** | MariaDB 10.11+ / MySQL 8.0+ | UTF8mb4 charset, strict mode, indexed foreign keys |
| **Execution Time** | Max 30–60 seconds | All API endpoints designed to execute in < 25ms |
| **Memory Limit** | 256 MB – 512 MB per process | Lean scripts, zero bloat, native JSON encoding |
| **Outgoing Mail** | `mail()` is frequently throttled or marked as spam by shared IPs | Use **authenticated SMTP** (e.g. Hostinger Webmail, Google Workspace, or Brevo/SendGrid) via `PHPMailer` |
| **Process Model** | Ephemeral CGI/FastCGI (no persistent background listeners) | Pure REST request-response architecture |

---

## 3. Recommended Filesystem Structure

On Hostinger, the user's home directory is typically `/home/u123456789/`. The public document root is `/home/u123456789/public_html/`.

```
/home/u123456789/
│
├── backend_src/                    <-- PROTECTED OUTSIDE public_html (Never accessible via URL)
│   ├── config/
│   │   ├── database.php            <-- PDO connection factory (reads environment)
│   │   └── mail.php                <-- SMTP configuration
│   ├── src/
│   │   ├── Controllers/
│   │   │   ├── ArticlesController.php
│   │   │   ├── ProjectsController.php
│   │   │   ├── TeamController.php
│   │   │   ├── CareersController.php
│   │   │   ├── ContactController.php
│   │   │   └── NewsletterController.php
│   │   ├── Middleware/
│   │   │   ├── CorsMiddleware.php
│   │   │   ├── RateLimitMiddleware.php
│   │   │   └── SecurityHeaders.php
│   │   └── Services/
│   │       ├── DatabaseService.php
│   │       └── MailerService.php
│   ├── .env                        <-- DB credentials, SMTP passwords (chmod 600)
│   └── vendor/                     <-- Composer autoload (optional for PHPMailer)
│
└── public_html/                    <-- PUBLIC ROOT (Vite output + API gateway)
    ├── index.html                  <-- Vite SPA entry point
    ├── assets/                     <-- Vite hashed CSS & JS bundles
    ├── images/ & showcase/         <-- Static textures and media assets
    ├── favicon.svg & icons.svg
    │
    ├── api/                        <-- API Gateway entry point
    │   ├── .htaccess               <-- Enforces JSON headers, CORS, and redirects to index.php
    │   ├── index.php               <-- Micro-router dispatching to backend_src
    │   └── articles.php            <-- Direct entrypoint compatibility shim for existing fetch hooks
    │
    └── .htaccess                   <-- Root Apache configuration (SPA Routing + API Passthrough)
```

---

## 4. Apache `.htaccess` Configuration

### 4.1 Root `.htaccess` (`public_html/.htaccess`)
This ensures the Vite React SPA serves all 18+ routes on direct browser refresh, while allowing `/api/` requests to reach PHP directly:

```apache
# Alternate Green — Hostinger Production Apache Config
Options -Indexes
ServerSignature Off

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # 1. Bypass rewrite for physical files, directories, and symlinks
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d [OR]
  RewriteCond %{REQUEST_FILENAME} -l
  RewriteRule ^ - [L]

  # 2. Bypass API directory so PHP scripts execute directly
  RewriteRule ^api/ - [L]

  # 3. All other routes rewrite to React SPA index.html
  RewriteRule . /index.html [L]
</IfModule>

# Security Headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

# Cache static hashed assets permanently
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 month"
  ExpiresByType image/jpeg "access plus 1 month"
  ExpiresByType image/png "access plus 1 month"
  ExpiresByType image/svg+xml "access plus 1 month"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
</IfModule>
```

### 4.2 API `.htaccess` (`public_html/api/.htaccess`)
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /api/
  
  # Allow direct access to existing compatibility files like articles.php
  RewriteCond %{REQUEST_FILENAME} -f
  RewriteRule ^ - [L]

  # Route all other /api/* requests to index.php
  RewriteRule ^(.*)$ index.php [QSA,L]
</IfModule>
```

---

## 5. Security & Rate Limiting Strategy

1. **SQL Injection Prevention:** 100% prepared statements using PDO. Zero string concatenation or variable interpolation in SQL queries:
   ```php
   $stmt = $pdo->prepare("SELECT * FROM articles WHERE slug = :slug AND published = 1 LIMIT 1");
   $stmt->execute(['slug' => $cleanSlug]);
   ```
2. **CORS Configuration:** Restrict `Access-Control-Allow-Origin` to the production domain (e.g., `https://alternategreen.com` and `http://localhost:5173` for development).
3. **Form Anti-Spam (Honeypot + Rate Limiting):**
   - For `POST /api/contact` and `POST /api/newsletter`: Include an invisible honeypot field (`website_url`). If filled, silently drop the submission or return a simulated success.
   - Implement IP-based sliding window rate limiting (max 5 requests per 10 minutes per IP for form submissions) stored in MariaDB or lightweight temporary files in `backend_src/storage/rate_limit/`.
4. **Input Sanitization & Output Encoding:** Sanitize strings via `htmlspecialchars()` and validate RFC-compliant email formats using `filter_var($email, FILTER_VALIDATE_EMAIL)`.

---

## 6. Composer Packages Assessment

* **Recommendation: Ultra-Lightweight Footprint**
  1. **Core API:** Built using **Zero External Dependencies** (Native PHP 8.3 with standard PDO and JSON). This ensures maximum execution speed, zero security audit overhead, and immediate compatibility without running `composer install` on the server.
  2. **Email Dispatch:** If transactional contact notifications are required, utilize:
     - `phpmailer/phpmailer` (`^6.9`) via Composer for authenticated SMTP through Hostinger Webmail or external providers.
  3. **Environment Management:** Optional `vlucas/phpdotenv` (`^5.6`) or a single 15-line custom `.env` parser to load credentials from `backend_src/.env`.

---

## 7. REST API Endpoints Specification

| Method | Endpoint | Query Parameters | Description & Response |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/articles.php` or `/api/articles` | `?category=...&search=...` | Returns list of published articles matching `InsightsPage.jsx` state. |
| **GET** | `/api/articles.php?slug={slug}` | `slug` (string) | Returns full single article with `author`, `toc`, and `sections`. |
| **GET** | `/api/projects.php` or `/api/projects` | `?category=...` | Returns array of projects matching `ProjectsPage.jsx` cards. |
| **GET** | `/api/team.php` or `/api/team` | — | Returns `{ leadership: [...], technicalCommittees: [...] }`. |
| **GET** | `/api/careers.php` or `/api/careers` | — | Returns array of active job openings for `CareersPage.jsx`. |
| **POST** | `/api/newsletter.php` | Body: `{ "email": "user@domain.com" }` | Validates email, writes to `newsletter_subscribers`, returns `{ success: true, message: "..." }`. |
| **POST** | `/api/contact.php` | Body: `{ "name": "...", "email": "...", "message": "..." }` | Validates input, logs inquiry to DB, sends alert email via SMTP. |

---

## 8. Deployment Workflow to Hostinger

```
Step 1: Local Build
npm run build
├── Generates production bundle in dist/
└── Verifies 0 errors

Step 2: Database Setup in Hostinger hPanel
├── Create MariaDB Database & User
└── Execute SQL schema script (tables, initial seed data)

Step 3: Upload Protected Backend
├── Upload backend_src/ to /home/u123456789/backend_src/
└── Configure /home/u123456789/backend_src/.env with DB credentials

Step 4: Upload Public Frontend & API Gateway
├── Upload dist/* contents to /home/u123456789/public_html/
├── Upload api/ gateway files to /home/u123456789/public_html/api/
└── Ensure .htaccess is active in public_html/

Step 5: End-to-End Verification
├── Navigate to public URL across all 18 routes
├── Verify direct browser refresh on /insights/:slug/
└── Test newsletter & contact form submissions
```
