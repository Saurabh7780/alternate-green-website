# Alternate Green — Backend Security Model & Authentication Architecture

**Document Version:** 1.0.0  
**Target Environment:** Hostinger Shared Hosting (Cloud / Business Hosting), Apache 2.4+, PHP 8.3+, MySQL 8.0+ / MariaDB 10.11+  
**Application Scope:** Alternate Green Public React SPA & Administrative REST API  

---

## 1. Executive Summary

This document specifies the security architecture and implementation details for administrative authentication, session management, role-based authorization (RBAC), and data protection across the Alternate Green PHP REST API.

The architecture provides enterprise-grade administrative security without requiring permanently running Node.js or Python daemons, maintaining native compatibility with standard Hostinger Apache shared hosting.

```
                              [ Browser / Admin SPA ]
                                         │
                   HTTPS Same-Origin API │ Requests
                   (Cookie: AGY_ADMIN_SESS, X-CSRF-Token)
                                         ▼
                               [ Apache .htaccess ]
                   (Blocks /storage, /backend/bin, hidden files)
                                         │
                                         ▼
                            [ Front Controller: index.php ]
                                         │
                                         ▼
                       [ Router & Global Security Pipeline ]
                          ├── SecurityHeadersMiddleware
                          ├── CorsMiddleware (Origin-Constrained)
                          ├── RateLimitMiddleware (Global Leaky Bucket)
                          └── ContentTypeMiddleware
                                         │
                                         ▼
                       [ Route-Level Guard Pipeline ]
                          ├── AuthenticateMiddleware (Session & Expiry)
                          ├── CsrfMiddleware (X-CSRF-Token / hash_equals)
                          └── AuthorizeMiddleware (RBAC Permissions)
                                         │
                                         ▼
                            [ Controller Execution ]
                          (AuthController / AdminController)
                                         │
                                         ▼
                       [ Audited Activity Logging & PDO ]
                         (activity_logs with Secret Stripping)
```

---

## 2. Administrative Authentication & Session Design

### 2.1 PHP Session Architecture
Administrative sessions use PHP's native, battle-tested session subsystem hardened to OWASP Session Management standards:

- **Session Name:** Customized to `AGY_ADMIN_SESS` to avoid identifying default PHP technology stacks.
- **Session ID Storage:** Cookies only (`session.use_only_cookies = 1`, `session.use_trans_sid = 0`).
- **Strict Mode:** Enabled (`session.use_strict_mode = 1`) to reject uninitialized session IDs provided by attackers.

### 2.2 Cookie Security Attributes
All session cookies emitted by `SessionManager` are configured with the following flags:

| Attribute | Configuration | Security Purpose |
| :--- | :--- | :--- |
| **`HttpOnly`** | `true` | Prevents JavaScript (`document.cookie`) access, neutralizing Cross-Site Scripting (XSS) session theft. |
| **`Secure`** | `true` (HTTPS / Production) | Restricts cookie transmission exclusively to encrypted TLS/HTTPS channels. |
| **`SameSite`** | `Strict` | Blocks cookie transmission on cross-site requests, providing defense-in-depth against Cross-Site Request Forgery (CSRF). |
| **`Path`** | `/` | Scoped to the domain root for administrative API routing. |
| **`Lifetime`** | `0` (Browser Session) | Session cookies are kept in memory and destroyed when the user closes their browser. |

### 2.3 Session Fixation Countermeasures
Whenever an administrator successfully logs in (`AuthController::login`), the session subsystem executes `session_regenerate_id(true)`. This destroys the pre-authentication session file, generates a cryptographically random session identifier, and binds the user identity to the newly issued ID.

### 2.4 Session Expiration Policy
Sessions enforce dual-tier server-side expiration:
1. **Idle Inactivity Timeout:** 2 hours (`7,200 seconds`). Every authenticated request touches `$_SESSION['auth_last_activity']`. If the delta exceeds 7,200 seconds, the session is invalidated, all data cleared, and the client receives HTTP 401 with `{"expired": true}`.
2. **Absolute Session Ceiling:** 8 hours (`28,800 seconds`). Regardless of user activity, a session created more than 8 hours prior (`$_SESSION['auth_created_at']`) is mandatorily expired, forcing re-authentication.

---

## 3. Password Standards & Storage

### 3.1 Hashing Algorithm
All administrator passwords are stored as cryptographic one-way hashes generated using PHP's native `password_hash()`:
- **Algorithm:** `PASSWORD_BCRYPT`
- **Cost Factor:** `12` (4,096 hashing rounds, providing optimal resistance to GPU brute-forcing on modern hardware).
- **Salt:** Automatically generated by PHP using OS-level cryptographically secure pseudo-random bytes (`/dev/urandom` or Windows CryptGenRandom).

### 3.2 Verification
Incoming credentials are verified using `password_verify($password, $hash)` which operates in constant time, preventing timing-analysis side-channel attacks.

### 3.3 Complexity Constraints
Admin passwords must meet the following minimum requirements:
- Minimum length of 12 characters.
- Must not equal the administrator email or username.
- Validated server-side on both account provisioning and password change.

---

## 4. Cross-Site Request Forgery (CSRF) Defense

State-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`) authenticated via session cookies are protected against CSRF:

### 4.1 Token Generation & Verification
- **Generation:** 32 cryptographically secure random bytes converted to a 64-character hexadecimal string via `bin2hex(random_bytes(32))`.
- **Storage:** Persisted in `$_SESSION['auth_csrf_token']` upon login and session creation.
- **Delivery:** Returned in JSON envelopes on `/api/v1/auth/login`, `/api/v1/auth/me`, and `/api/v1/auth/csrf`.
- **Transmission:** Clients submit the token via the `X-CSRF-Token` HTTP header or the `_csrf_token` request body field.
- **Validation:** Executed by `CsrfMiddleware` using `hash_equals($_SESSION['auth_csrf_token'], $submittedToken)` to guarantee constant-time comparison. Missing or invalid tokens result in HTTP 403 `CSRF_TOKEN_INVALID`.

---

## 5. Brute-Force Throttling & Account Defense

### 5.1 Login Rate Limiting (`LoginThrottler`)
- **Threshold:** Maximum of 5 failed login attempts per composite key (`ip_address` + `target_email`).
- **Cooldown Window:** 15 minutes (`900 seconds`).
- **Penalty:** Upon reaching 5 failed attempts, the 6th and subsequent requests are blocked immediately with HTTP 429 `Too Many Requests` and a `Retry-After: <seconds>` header.
- **Clear on Success:** A successful login clears the failed attempt counter for that IP and email address.

### 5.2 Elimination of Account Enumeration
- Regardless of whether an email does not exist in the database or the provided password is wrong, the API uniformly returns:
  ```json
  {
    "success": false,
    "error": {
      "code": "UNAUTHORIZED",
      "message": "Invalid email address or password."
    }
  }
  ```
- No distinct error messages (e.g., "User not found") are ever returned to the client.

### 5.3 Account Status Enforcement
Administrator accounts maintain an explicit `status` (`active`, `inactive`, `suspended`). Even with valid credentials, non-active accounts are denied login with HTTP 403 `ACCOUNT_INACTIVE`.

---

## 6. Role-Based Access Control (RBAC)

The API enforces strict Role-Based Access Control on every administrative endpoint.

### 6.1 Defined Roles
1. **Super Admin (`super_admin`):** Full system authority including user provisioning, global settings, audit logs, and all editorial modules.
2. **Content Editor (`editor`):** Editorial and content operations (articles, static page blocks, services, portfolio projects, media gallery). Strictly blocked from applicant CVs and user management.
3. **Careers Manager (`careers_manager`):** Recruitment lifecycle operations (job vacancies and applicant CV access). Strictly blocked from site articles and user accounts.
4. **Auditor (`auditor`):** Read-only visibility over system activity logs and inbound inquiries.

### 6.2 Permission Matrix

| Permission Key | Super Admin | Content Editor | Careers Manager | Auditor |
| :--- | :---: | :---: | :---: | :---: |
| `users.manage` |  Yes | No | No | No |
| `settings.manage` |  Yes | No | No | No |
| `logs.view` |  Yes | No | No |  Yes |
| `articles.manage` |  Yes |  Yes | No | No |
| `pages.manage` |  Yes |  Yes | No | No |
| `services.manage` |  Yes |  Yes | No | No |
| `projects.manage` |  Yes |  Yes | No | No |
| `media.manage` |  Yes |  Yes | No | No |
| `careers.manage` |  Yes | No |  Yes | No |
| `applications.view` |  Yes | No |  Yes | No |
| `inquiries.manage` |  Yes | No | No |  Yes |

### 6.3 Server-Side Middleware Enforcement
Authorization is never delegated to the client. Every back-office route is registered with `AuthenticateMiddleware` and `AuthorizeMiddleware(Permission::NAME)`:
```php
$router->get('/api/v1/admin/applications', [AdminController::class, 'listApplications'], [
    new AuthenticateMiddleware(),
    new AuthorizeMiddleware(Permission::APPLICATIONS_VIEW),
]);
```
If an editor attempts to call `/api/v1/admin/applications`, the request is rejected with HTTP 403 `FORBIDDEN`.

---

## 7. Account Provisioning & Management

### 7.1 Prevention of Public Registration
Public self-registration routes are explicitly prohibited. No endpoint in the router allows unauthenticated creation of administrator accounts.

### 7.2 CLI-Only Provisioning Tool
Initial and subsequent administrators are provisioned exclusively through the CLI utility:
```bash
php backend/bin/create-admin.php --name="Alice Smith" --email="alice@alternategreen.com" --password="ComplexPassword123!" --role="super_admin"
```
Or interactively:
```bash
php backend/bin/create-admin.php
```
The script enforces `php_sapi_name() === 'cli'`. Any attempt to execute the script over HTTP returns HTTP 403 Forbidden.

---

## 8. Audit Activity Logging & Data Protection

### 8.1 Activity Audit Trail (`activity_logs`)
Critical administrative events are logged to the `activity_logs` table:
- Account authentication (`auth.login_success`, `auth.login_failed`, `auth.login_blocked`, `auth.logout`)
- Password changes (`auth.password_changed`)
- User provisioning (`user.provisioned_via_cli`)
- Editorial updates, publishing actions, and document downloads

### 8.2 Strict Credential & Secret Scrubbing
`ActivityLogger` implements recursive sanitization against a strict key blacklist:
- `password`, `password_hash`, `current_password`, `new_password`
- `token`, `csrf_token`, `secret`
- `cv_content`, `resume_file`, candidate raw files

Sensitive fields are completely stripped from log payloads before database persistence.

---

## 9. Secure Password Reset Design

For future out-of-band self-service password resets:
1. **Reset Request:** Administrator submits email address on `/api/v1/auth/forgot-password`.
2. **Generic Response:** API returns standard success message regardless of email existence to prevent user enumeration.
3. **One-Time Token Generation:** If active account exists:
   - Generate 32 bytes of secure random data (`bin2hex(random_bytes(32))`).
   - Compute SHA-256 hash of the token: `hash('sha256', $rawToken)`.
   - Store hashed token in `password_resets` table with 15-minute expiration timestamp and `consumed = 0`.
4. **Out-of-Band Delivery:** Send raw token in secure email link: `https://alternategreen.com/admin/reset-password?token=<rawToken>`.
5. **Token Verification & Consumption:**
   - Lookup record by `hash('sha256', $receivedToken)`.
   - Verify `created_at + 15 minutes > NOW()` and `consumed = 0`.
   - Update `password_hash` with `PASSWORD_BCRYPT` (cost 12).
   - Mark token as `consumed = 1`.
   - Invalidate all existing sessions for that user ID.

---

## 10. Server-Side File Upload & Private Data Protection

### 10.1 File Validation (`FileValidator`)
Uploaded resumes and media files are validated with multi-layered checks:
- **Upload Integrity:** Checks `UPLOAD_ERR_OK` and file existence.
- **True Content-Type Inspection:** Uses PHP `finfo` (libmagic) to inspect binary header bytes, rejecting files whose actual MIME type does not match allowed types.
- **Extension Consistency:** Confirms file extension matches the validated MIME type.
- **Size Caps:** Enforces 5 MB limit.
- **Cryptographic Filename Renaming:** Files are renamed to `bin2hex(random_bytes(16)) . '.' . $ext` to eliminate directory traversal attacks (`../../`) and name collisions.

### 10.2 Private Asset Protection
- Candidate resumes are stored in `storage/private/resumes/` outside the Apache document root, or protected via `.htaccess` (`Require all denied`).
- Access to candidate CVs requires authenticated staff sessions with `applications.view` permission served via an authorized streaming proxy controller.

---

## 11. Draft Content Isolation

Unpublished and draft content is strictly isolated:
- Public queries in `ArticleRepository::getPublishedArticles` and `findBySlug` hardcode `a.published = 1`.
- Any attempt by unauthenticated visitors to query a draft slug returns HTTP 404.
- Draft items are exclusively queryable through `/api/v1/admin/articles`, guarded by `AuthenticateMiddleware` and `AuthorizeMiddleware(Permission::ARTICLES_MANAGE)`.

---

## 12. Same-Origin & Production Hosting Configuration

In production on Hostinger:
- The React application build (`dist/`) and the PHP backend (`backend/public/`) are served from the same domain (`https://alternategreen.com`).
- The API is accessed at `/api/v1/...` via Apache reverse rewrite rules.
- This configuration enables `SameSite=Strict` cookies, as all API requests originate from the same first-party domain, completely blocking cross-site request forgery attacks.
