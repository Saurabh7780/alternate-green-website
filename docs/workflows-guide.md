# Alternate Green — Production Contact, Careers & Media Workflows

This document details the production workflows implemented for **Contact Inquiries**, **Careers & Job Applications**, and **Media Asset Management** in the Alternate Green backend.

---

## 1. Contact Form Workflow

### 1.1 Field Whitelisting & Schema Enforcement
The contact endpoint (`POST /api/v1/contact`) accepts strictly the fields present in the public website's contact form:
- `name` (string, required, 2–100 characters)
- `email` (string, required, valid email syntax, max 255 characters)
- `phone` (string, optional, max 50 characters)
- `organization` (string, optional, max 150 characters)
- `service_interest` (string, optional, max 100 characters)
- `message` (string, required, 10–3000 characters)
- `website_url` (hidden spam honeypot field, must remain empty)

Any request containing unapproved or extra fields (e.g. `promo_code`, `tracking_id`, `is_admin`) is rejected with `422 Unprocessable Entity` (`VALIDATION_ERROR`).

### 1.2 Anti-Spam Protections
1. **Hidden Honeypot Field (`website_url`):** Invisible to standard visitors via CSS. Automated bots that blindly populate all inputs are rejected immediately with `422 Unprocessable Entity`.
2. **Sliding-Window Rate Limiting:** Enforced via `RateLimitMiddleware(5, 600, 'contact')`. Limits submissions to 5 per 10-minute window per IP address, returning `429 Too Many Requests` when exceeded.
3. **HTML Sanitization:** All text inputs are filtered using `htmlspecialchars(..., ENT_QUOTES, 'UTF-8')` before storage.

### 1.3 Database Transactional Integrity
Submissions are written inside an explicit PDO transaction:
```php
$this->pdo->beginTransaction();
try {
    $stmt = $this->pdo->prepare("INSERT INTO contact_inquiries (...) VALUES (...)");
    $stmt->execute([...]);
    $inquiryId = (int)$this->pdo->lastInsertId();
    $this->pdo->commit();
} catch (\Throwable $e) {
    if ($this->pdo->inTransaction()) {
        $this->pdo->rollBack();
    }
    throw new \RuntimeException("Unable to record contact inquiry.");
}
```
The HTTP response (`201 Created`) is only dispatched after the database transaction has committed.

### 1.4 Recoverable SMTP Email Notifications
After database commit, an alert email is dispatched to `ADMIN_NOTIFICATION_EMAIL` using `MailService` with PHPMailer.
- **Credential Masking:** SMTP credentials and email server connection strings are never exposed to the client.
- **Failure Recovery:** Email delivery is isolated inside an independent `try/catch` block. If the mail server is temporarily unreachable, the error is recorded to `storage/logs/mail.log`, but the inquiry remains stored in `contact_inquiries`. Administrators can view all inquiries in the admin dashboard regardless of email delivery status.

---

## 2. Careers & Job Application Workflow

### 2.1 Public Vacancies Discovery
- `GET /api/v1/jobs` returns only published job vacancies where `status = 'open'` and `application_deadline >= CURRENT_DATE`.
- `GET /api/v1/jobs/{slug}` retrieves individual job descriptions and requirements. Draft, archived, or closed postings return `404 Not Found`.

### 2.2 Application Submission (`POST /api/v1/jobs/{id}/apply` or `POST /api/v1/jobs/apply`)
Accepts `multipart/form-data` applications from candidates:
- Candidate fields: `first_name`, `last_name`, `email`, `phone`, `linkedin_url`, `cover_letter`.
- Hidden spam honeypot: `website_url`.
- Resume attachment: `resume` or `cv` file.

### 2.3 Strict CV File Validation & Security
1. **File Extension Whitelist:** Only `.pdf`, `.doc`, and `.docx` are permitted.
2. **File Size Limit:** Maximum 5MB (`5 * 1024 * 1024` bytes).
3. **Magic Byte Signature Inspection:** Client-supplied MIME types in `$_FILES['type']` are ignored. File contents are verified against authentic binary signatures:
   - PDF: Starts with `%PDF-` (`0x25 0x50 0x44 0x46 0x2D`)
   - DOC: Compound File Binary Format (`\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1`)
   - DOCX: Zip Archive (`PK\x03\x04` / `0x50 0x4B 0x03 0x04`)
4. **Executable Blocking:** Any file containing `.php`, `.phtml`, `.exe`, `.sh`, `.bat`, or embedded PHP tags (`<?php`, `<?=`) is rejected immediately.
5. **Collision-Resistant Naming:** Files are renamed using `bin2hex(random_bytes(16)) . '.' . $extension` to prevent directory traversal or file overwrites.

### 2.4 Private Document Storage Architecture
CV documents are stored in:
```
backend/storage/private_uploads/resumes/
```
This directory is protected by an Apache `.htaccess` rule:
```apache
Deny from all
Options -Indexes
```
Direct web browser requests to resume files (e.g. `https://domain.com/storage/private_uploads/resumes/...`) receive `403 Forbidden` from Apache.

### 2.5 Authorized Resume Download (`GET /api/v1/admin/applications/{id}/resume`)
Resume downloads are strictly gated behind administrator authentication and RBAC permissions:
1. Validates active session cookie (`AuthenticateMiddleware`).
2. Checks user permission (`applications.view` or `careers.manage`).
3. Streams the file with safe headers:
   - `Content-Type: application/pdf` (or `application/octet-stream`)
   - `Content-Disposition: attachment; filename="Candidate_Name_Resume.pdf"`
   - `X-Content-Type-Options: nosniff`
   - `Cache-Control: private, no-store, must-revalidate`
4. Records an audit entry in `activity_logs` documenting who downloaded the candidate's CV and from which IP.

---

## 3. Media Asset Management Workflow

### 3.1 Upload Security (`POST /api/v1/admin/media/upload`)
- Maximum upload size: 10MB.
- Approved extensions: `jpg`, `jpeg`, `png`, `webp`, `gif`, `svg`, `pdf`.
- **Magic Byte Verification:**
  - JPEG: `\xFF\xD8\xFF`
  - PNG: `\x89PNG\r\n\x1a\n`
  - GIF: `GIF87a` or `GIF89a`
  - WebP: `RIFF....WEBP`
- **SVG Sanitization:** SVG files are parsed and sanitized using regular expressions to strip `<script>`, inline event handlers (`onload`, `onerror`, `onclick`), `javascript:` URIs, and external XML entities (`<!ENTITY`).
- **Thumbnail Generation:** If the PHP GD extension is available, images are automatically resized to proportional thumbnails (max 300x300 pixels) and saved to `/thumbs/`.
- **Database Tracking:** Uploaded assets are recorded in the `media` table with UUID, dimensions, MIME type, file size, and alt text.

### 3.2 In-Use Deletion Protection (`DELETE /api/v1/admin/media/{id}`)
Before deleting any media asset, the system scans all public content tables:
- `articles.featured_image` or embedded media URL in `articles.content`
- `projects.featured_image` or embedded media URL in `projects.content`
- `team_members.photo_url`
- `page_blocks.content`

If the asset is referenced in published content:
1. Deletion is blocked with **`409 Conflict`** and error code **`MEDIA_IN_USE`**.
2. An itemized list of referencing entities is returned in the response.
3. **Override:** Administrators can pass `?force=true` (query parameter) or `{"force": true}` (JSON body) to confirm intentional deletion, unlinking both the primary file and thumbnail from disk.

---

## 4. SMTP Configuration Examples

Configuration is managed via environment variables in `backend/.env`.

### 4.1 Development Mode (No Real Emails Sent)
```ini
MAIL_ENABLED=false
ADMIN_NOTIFICATION_EMAIL=inquiries@alternategreen.com
CAREERS_NOTIFICATION_EMAIL=careers@alternategreen.com
```
*In this mode, all outbound notifications are safely written to `backend/storage/logs/mail.log` with timestamp, recipient, subject, and message preview.*

### 4.2 Hostinger Shared Hosting (Production)
```ini
MAIL_ENABLED=true
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_ENCRYPTION=ssl
SMTP_USERNAME=notifications@alternategreen.com
SMTP_PASSWORD=YourStrongHostingerPassword123!
SMTP_FROM_EMAIL=notifications@alternategreen.com
SMTP_FROM_NAME="Alternate Green Notifications"
ADMIN_NOTIFICATION_EMAIL=inquiries@alternategreen.com
CAREERS_NOTIFICATION_EMAIL=careers@alternategreen.com
```

### 4.3 Microsoft 365 / Exchange Online
```ini
MAIL_ENABLED=true
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_ENCRYPTION=tls
SMTP_USERNAME=notifications@alternategreen.com
SMTP_PASSWORD=YourAppPasswordHere
SMTP_FROM_EMAIL=notifications@alternategreen.com
SMTP_FROM_NAME="Alternate Green"
ADMIN_NOTIFICATION_EMAIL=inquiries@alternategreen.com
CAREERS_NOTIFICATION_EMAIL=careers@alternategreen.com
```

### 4.4 Mailgun / SendGrid (Transactional Relay)
```ini
MAIL_ENABLED=true
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_ENCRYPTION=tls
SMTP_USERNAME=postmaster@mg.alternategreen.com
SMTP_PASSWORD=your_mailgun_smtp_key
SMTP_FROM_EMAIL=notifications@mg.alternategreen.com
SMTP_FROM_NAME="Alternate Green System"
ADMIN_NOTIFICATION_EMAIL=inquiries@alternategreen.com
CAREERS_NOTIFICATION_EMAIL=careers@alternategreen.com
```

---

## 5. Verification & Test Execution

The automated test suite covers all workflows using PHP's native test runner without third-party test framework dependencies.

### Running the Test Suite
```bash
# Execute master test runner
& "C:\xampp\php\php.exe" "backend\tests\run_tests.php"
```

### Test Coverage Breakdown
| Test Suite | File | Scenarios Verified |
| :--- | :--- | :--- |
| `EnvTest` | `backend/tests/EnvTest.php` | Type-casting, default fallback, `.env` file parser |
| `RouterTest` | `backend/tests/RouterTest.php` | Regex routing, named parameters, global middleware, 404 handler |
| `ValidationTest` | `backend/tests/ValidationTest.php` | Field validation, honeypot detection, magic byte signature check |
| `HealthTest` | `backend/tests/HealthTest.php` | Non-sensitive status probe, database liveness detection |
| `AuthTest` | `backend/tests/AuthTest.php` | Session management, password hashing, brute-force throttle, RBAC |
| `ContentApiTest` | `backend/tests/ContentApiTest.php` | CMS CRUD, public isolation, rich text XSS sanitization |
| `WorkflowTest` | `backend/tests/WorkflowTest.php` | Contact honeypot, field whitelisting, transactional commit, CV security, private resume streaming, media signatures, in-use safeguards |

---

## 6. Directory Structure & File Permissions

```
backend/
├── src/
│   ├── Controllers/
│   │   ├── ContactController.php          # Contact inquiry ingestion & rate limit
│   │   ├── CareerController.php           # Public job listings & application submission
│   │   └── Admin/
│   │       ├── AdminApplicationController.php # Applications review & authorized CV download
│   │       └── AdminMediaController.php       # Media upload, signature check, in-use guard
│   ├── Services/
│   │   ├── ContactService.php             # Contact transactional commit & mail dispatch
│   │   ├── CareerService.php              # Application processing & private CV storage
│   │   └── MailService.php                # PHPMailer SMTP client & dev log fallback
│   ├── Validators/
│   │   ├── ContactValidator.php           # Strict field whitelist & honeypot validator
│   │   ├── JobApplicationValidator.php    # Application validator & CV file inspector
│   │   └── FileValidator.php              # Magic byte signatures & SVG sanitization
│   └── Middleware/
│       └── RateLimitMiddleware.php        # Sliding window file-based rate limiter
├── storage/
│   ├── logs/
│   │   ├── app.log                        # Operational error & security logs
│   │   └── mail.log                       # Dev mode email log
│   ├── private_uploads/
│   │   └── resumes/                       # Protected CV files (.htaccess Deny from all)
│   ├── public/
│   │   └── media/                         # Public images & documents
│   │       └── thumbs/                    # Generated preview thumbnails
│   └── rate_limit/                        # Sliding window IP JSON tokens
└── tests/
    ├── WorkflowTest.php                   # Production workflows test suite
    └── run_tests.php                      # Master automated test runner
```
