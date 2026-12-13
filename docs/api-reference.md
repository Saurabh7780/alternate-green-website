# Alternate Green — REST API Reference & Specification
**API Version:** v1  
**Base Path:** `/api/v1`  
**Runtime:** PHP 8.3+ / Apache / MySQL (MariaDB 10.11+)  
**Security Model:** Session Cookies (`AGYSESSID`), SameSite=Lax, HttpOnly, Secure, CSRF Protection (`X-CSRF-Token`), RBAC Permissions

---

## 1. Overview & Architectural Standards

### 1.1 Envelope Structure
All Alternate Green REST endpoints return a consistent JSON response envelope:

#### Success Envelope (`200 OK`, `201 Created`):
```json
{
  "status": "success",
  "data": { ... },
  "meta": {
    "page": 1,
    "per_page": 20,
    "total": 42,
    "total_pages": 3
  }
}
```
*(The `meta` key is included on paginated list endpoints.)*

#### Error Envelope (`400`, `401`, `403`, `404`, `409`, `422`, `429`, `500`):
```json
{
  "status": "error",
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The provided payload failed validation checks.",
    "fields": {
      "title": "Title is required and cannot be empty.",
      "slug": "Slug already exists in the system."
    }
  }
}
```

### 1.2 Authentication & Session Flow
- **Public endpoints** require no authentication headers or session cookies.
- **Admin endpoints** require an active session established via `POST /api/v1/auth/login`. Session cookies are transmitted automatically by the browser with `HttpOnly`, `SameSite=Lax`, and `Secure` (over HTTPS).
- **CSRF Token:** All state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`) by authenticated clients must supply the CSRF token in the `X-CSRF-Token` header or `_csrf_token` body field. Tokens are obtained upon login or via `GET /api/v1/auth/me`.

### 1.3 Role-Based Access Control (RBAC)
User accounts are assigned one of three standard roles:
- `super_admin`: Full system access across all content, settings, users, and audit logs.
- `editor`: Can manage articles, pages, projects, services, categories, team members, media, and navigation.
- `careers_manager`: Can manage job openings and review/update candidate applications.

| Permission | Description | Assigned Roles |
| :--- | :--- | :--- |
| `articles.read` | View article lists and details | `super_admin`, `editor` |
| `articles.write` | Create and update article records | `super_admin`, `editor` |
| `articles.publish`| Publish/unpublish articles | `super_admin`, `editor` |
| `articles.delete` | Delete articles | `super_admin` |
| `pages.read` | View page definitions | `super_admin`, `editor` |
| `pages.write` | Create and edit pages/blocks | `super_admin`, `editor` |
| `pages.publish` | Publish/unpublish pages | `super_admin`, `editor` |
| `pages.delete` | Delete pages | `super_admin` |
| `projects.read` | View projects | `super_admin`, `editor` |
| `projects.write` | Create and update projects | `super_admin`, `editor` |
| `projects.publish`| Publish/unpublish projects | `super_admin`, `editor` |
| `projects.delete` | Delete projects | `super_admin` |
| `services.read` | View services | `super_admin`, `editor` |
| `services.write` | Create and update services | `super_admin`, `editor` |
| `services.publish`| Publish/unpublish services | `super_admin`, `editor` |
| `services.delete` | Delete services | `super_admin` |
| `team.manage` | Manage team members | `super_admin`, `editor` |
| `categories.manage`| Manage article/content categories | `super_admin`, `editor` |
| `careers.manage` | Manage job postings & job applications | `super_admin`, `careers_manager` |
| `inquiries.manage`| Review and update contact inquiries | `super_admin` |
| `media.read` | Browse media assets | `super_admin`, `editor` |
| `media.write` | Upload and modify media | `super_admin`, `editor` |
| `media.delete` | Delete media assets from disk/DB | `super_admin` |
| `navigation.manage`| Manage header/footer menus | `super_admin`, `editor` |
| `settings.manage` | Modify global site settings | `super_admin` |
| `users.manage` | Manage administrator accounts | `super_admin` |
| `logs.view` | Review audit logs | `super_admin` |

### 1.4 Content Security & Sanitization Rules
1. **Public Isolation:** Public endpoints query strictly against `status = 'published'` (or `status = 'open'` for jobs) and `is_active = 1`. Unauthenticated requests for drafts or unpublished slugs return `404 Not Found`.
2. **Slug Normalization:** Slugs are validated and normalized using lowercase alphanumeric characters and hyphens (`[a-z0-9-]+`). Duplicate slugs within the same entity type are blocked (`409 Conflict`).
3. **Rich Text Sanitization:** Rich text fields (`content`, `body`, `description`) are sanitized server-side using `HtmlSanitizer`. All `<script>`, `<iframe>`, `<object>`, `<embed>`, inline event handlers (`onload`, `onerror`), and `javascript:` URIs are stripped while preserving safe HTML structure.

---

## 2. Authentication & Health Endpoints

### `GET /api/v1/health`
Checks backend and database connectivity without exposing sensitive internal metrics.
- **Permission:** Public
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": {
    "service": "Alternate Green API",
    "status": "healthy",
    "timestamp": "2026-10-25T12:00:00+00:00",
    "database": "connected"
  }
}
```

---

### `POST /api/v1/auth/login`
Authenticates an administrator and initializes an encrypted session. Throttled to 5 failed attempts per 15-minute window per IP.
- **Permission:** Public
- **Request Body:**
```json
{
  "email": "editor@alternategreen.com",
  "password": "CorrectHorseBatteryStaple123!"
}
```
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": 2,
      "name": "Jane Editor",
      "email": "editor@alternategreen.com",
      "role": "editor"
    },
    "csrf_token": "a1b2c3d4e5f6...",
    "expires_at": "2026-10-25T14:00:00+00:00"
  }
}
```
- **Errors:**
  - `401 Unauthorized` (`INVALID_CREDENTIALS`): Generic message preventing user enumeration.
  - `429 Too Many Requests` (`RATE_LIMIT_EXCEEDED`): Max login attempts exceeded.

---

### `POST /api/v1/auth/logout`
Destroys the current administrator session and clears session cookies.
- **Permission:** Public / Authenticated
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": { "message": "Successfully logged out." }
}
```

---

### `GET /api/v1/auth/me`
Returns the currently authenticated user's profile and fresh CSRF token.
- **Permission:** Authenticated
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": 1,
      "name": "Platform Administrator",
      "email": "admin@alternategreen.com",
      "role": "super_admin"
    },
    "csrf_token": "b2c3d4e5f6a1...",
    "permissions": ["*"]
  }
}
```

---

### `POST /api/v1/auth/change-password`
Updates the password for the currently authenticated session.
- **Permission:** Authenticated (Requires CSRF)
- **Request Body:**
```json
{
  "current_password": "OldPassword123!",
  "new_password": "NewSecurePassword456!",
  "new_password_confirmation": "NewSecurePassword456!"
}
```
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": { "message": "Password changed successfully." }
}
```

---

## 3. Public Content Endpoints

### `GET /api/v1/pages/{slug}`
Retrieves a published page with its associated active page blocks ordered by `sort_order`.
- **Permission:** Public
- **Parameters:** `slug` (string, required)
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "title": "About Alternate Green",
    "slug": "about",
    "meta_title": "About Us | Alternate Green",
    "meta_description": "Global leaders in climate strategy and carbon offset solutions.",
    "status": "published",
    "blocks": [
      {
        "id": 1,
        "block_key": "hero",
        "block_type": "hero_section",
        "content": {
          "heading": "Empowering Sustainable Futures",
          "subheading": "Certified carbon consultancy"
        },
        "sort_order": 1
      }
    ]
  }
}
```
- **Errors:** `404 Not Found` if page does not exist or `status != 'published'`.

---

### `GET /api/v1/articles`
Lists published articles with category relationships. Supports pagination, category filtering, and keyword search.
- **Permission:** Public
- **Query Parameters:**
  - `page` (int, default: 1)
  - `per_page` (int, default: 10, max: 50)
  - `category` (string, optional slug filter)
  - `search` (string, optional search term in title/excerpt)
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 10,
      "title": "Decarbonizing Heavy Industry in 2026",
      "slug": "decarbonizing-heavy-industry-2026",
      "excerpt": "A deep dive into industrial carbon mitigation pathways.",
      "featured_image": "/uploads/media/2026/industry.webp",
      "author_name": "Dr. Sarah Chen",
      "published_at": "2026-09-15 09:30:00",
      "categories": [
        { "id": 2, "name": "Climate Policy", "slug": "climate-policy" }
      ]
    }
  ],
  "meta": { "page": 1, "per_page": 10, "total": 1, "total_pages": 1 }
}
```

---

### `GET /api/v1/articles/{slug}`
Retrieves full details of a published article, including sanitized HTML body.
- **Permission:** Public
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": {
    "id": 10,
    "title": "Decarbonizing Heavy Industry in 2026",
    "slug": "decarbonizing-heavy-industry-2026",
    "content": "<p>Decarbonization is no longer optional...</p>",
    "excerpt": "A deep dive into industrial carbon mitigation pathways.",
    "featured_image": "/uploads/media/2026/industry.webp",
    "author_name": "Dr. Sarah Chen",
    "published_at": "2026-09-15 09:30:00",
    "meta_title": "Decarbonizing Heavy Industry | Alternate Green",
    "meta_description": "Industrial decarbonization insights.",
    "categories": [
      { "id": 2, "name": "Climate Policy", "slug": "climate-policy" }
    ]
  }
}
```
- **Errors:** `404 Not Found` if article is draft, archived, or not found.

---

### `GET /api/v1/categories`
Lists public content categories along with published article counts.
- **Permission:** Public
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "name": "Carbon Markets",
      "slug": "carbon-markets",
      "description": "Voluntary and compliance carbon trading.",
      "article_count": 8
    }
  ]
}
```

---

### `GET /api/v1/projects`
Lists published climate and energy projects.
- **Permission:** Public
- **Query Parameters:**
  - `page` (int, default: 1)
  - `per_page` (int, default: 12, max: 48)
  - `category` (string, optional category slug)
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 4,
      "title": "Sundarbans Mangrove Restoration",
      "slug": "sundarbans-mangrove-restoration",
      "summary": "10,000 hectares of blue carbon ecosystem revival.",
      "client_name": "Global Blue Carbon Initiative",
      "location": "India / Bangladesh",
      "featured_image": "/uploads/projects/sundarbans.webp",
      "category": "Blue Carbon"
    }
  ],
  "meta": { "page": 1, "per_page": 12, "total": 1, "total_pages": 1 }
}
```

---

### `GET /api/v1/projects/{slug}`
Retrieves full case study details for a published project.
- **Permission:** Public
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": {
    "id": 4,
    "title": "Sundarbans Mangrove Restoration",
    "slug": "sundarbans-mangrove-restoration",
    "summary": "10,000 hectares of blue carbon ecosystem revival.",
    "content": "<p>Extensive field monitoring and carbon verification...</p>",
    "client_name": "Global Blue Carbon Initiative",
    "location": "India / Bangladesh",
    "featured_image": "/uploads/projects/sundarbans.webp",
    "gallery": ["/uploads/projects/sundarbans-1.webp", "/uploads/projects/sundarbans-2.webp"],
    "metrics": { "hectares": 10000, "co2_sequestered_tons": 250000 },
    "category": "Blue Carbon"
  }
}
```

---

### `GET /api/v1/services`
Lists active published services offered by Alternate Green.
- **Permission:** Public
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "title": "Carbon Credit Auditing",
      "slug": "carbon-credit-auditing",
      "tagline": "Rigorous VCS and Gold Standard verification",
      "icon_name": "ShieldCheck",
      "sort_order": 1
    }
  ]
}
```

---

### `GET /api/v1/services/{slug}`
Retrieves complete service specifications including methodology steps, standards, and FAQs.
- **Permission:** Public
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "title": "Carbon Credit Auditing",
    "slug": "carbon-credit-auditing",
    "tagline": "Rigorous VCS and Gold Standard verification",
    "description": "<p>Comprehensive lifecycle greenhouse gas validation...</p>",
    "steps": [
      { "step": 1, "title": "Baseline Assessment", "desc": "Quantifying emissions." }
    ],
    "standards": ["Verra VCS", "Gold Standard", "CDM"],
    "faqs": [
      { "question": "What is the auditing timeline?", "answer": "Typically 6 to 12 weeks." }
    ]
  }
}
```

---

### `GET /api/v1/team`
Retrieves active team members, categorized by organization type.
- **Permission:** Public
- **Query Parameters:**
  - `type` (string, optional: `leadership`, `committee_head`, `auditor`, `advisor`)
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "name": "Ananya Roy",
      "role": "Chief Sustainability Officer",
      "type": "leadership",
      "bio": "18+ years leading carbon asset portfolios.",
      "photo_url": "/uploads/team/ananya.webp",
      "linkedin_url": "https://linkedin.com/in/ananya-roy"
    }
  ]
}
```

---

### `GET /api/v1/jobs`
Lists open career vacancies. Filters out closed positions and passed deadlines.
- **Permission:** Public
- **Query Parameters:**
  - `department` (string, optional)
  - `type` (string, optional: `full_time`, `part_time`, `contract`, `remote`)
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 3,
      "title": "Senior Carbon Project Validator",
      "slug": "senior-carbon-project-validator",
      "department": "Auditing & Validation",
      "location": "New Delhi / Remote",
      "type": "full_time",
      "deadline": "2026-12-31"
    }
  ]
}
```

---

### `GET /api/v1/jobs/{slug}`
Retrieves details, requirements, and responsibilities for an open job posting.
- **Permission:** Public
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": {
    "id": 3,
    "title": "Senior Carbon Project Validator",
    "slug": "senior-carbon-project-validator",
    "department": "Auditing & Validation",
    "location": "New Delhi / Remote",
    "type": "full_time",
    "description": "<p>Responsible for lead auditing under ISO 14064...</p>",
    "requirements": "<p>Master's degree in Environmental Science and 5+ years experience...</p>",
    "deadline": "2026-12-31"
  }
}
```
- **Errors:** `404 Not Found` if the job is closed or unlisted.

---

### `GET /api/v1/navigation`
Retrieves ordered navigation trees for site menus.
- **Permission:** Public
- **Query Parameters:**
  - `menu_location` (string, default: `header`, options: `header`, `footer_quick`, `footer_legal`)
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": [
    { "id": 1, "label": "Home", "url": "/", "sort_order": 1, "target": "_self" },
    { "id": 2, "label": "Services", "url": "/services", "sort_order": 2, "target": "_self" },
    { "id": 3, "label": "Projects", "url": "/projects", "sort_order": 3, "target": "_self" },
    { "id": 4, "label": "Insights", "url": "/insights", "sort_order": 4, "target": "_self" },
    { "id": 5, "label": "Contact", "url": "/contact", "sort_order": 5, "target": "_self" }
  ]
}
```

---

### `GET /api/v1/settings/public`
Returns a key-value dictionary of all settings flagged as `is_public = 1`.
- **Permission:** Public
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": {
    "site_name": "Alternate Green",
    "contact_email": "contact@alternategreen.com",
    "contact_phone": "+91 11 4000 5000",
    "office_address": "Aerocity, New Delhi, India",
    "social_linkedin": "https://linkedin.com/company/alternategreen",
    "social_twitter": "https://x.com/alternategreen"
  }
}
```

---

### `POST /api/v1/contact`
Submits an inbound general or consultation inquiry.
- **Permission:** Public
- **Rate Limit:** 5 requests per 10-minute window per IP (`429 Too Many Requests` when exceeded).
- **Security:** Honeypot check on `website_url` (must be left blank). Strict field whitelisting rejects unapproved parameters with `422 Unprocessable Entity`.
- **Database Transaction:** Persists record to `contact_inquiries` inside a transactional commit before returning response.
- **Notifications:** Dispatches non-blocking email notification via configurable SMTP. Email failures are logged safely without failing the client transaction or exposing server credentials.
- **Request Body (`application/json`):**
```json
{
  "name": "Dr. Aarav Mehta",
  "email": "aarav@renewable-holdings.in",
  "phone": "+91 98765 43210",
  "organization": "Mehta Renewable Holdings",
  "service_interest": "Carbon Validation",
  "message": "Inquiring about Gold Standard methodology baseline audits for 50MW solar in Gujarat.",
  "website_url": ""
}
```
- **Response `201 Created`:**
```json
{
  "status": "success",
  "data": {
    "inquiry_id": 42,
    "message": "Thank you! Your message has been received. Our team will review your inquiry shortly."
  }
}
```
- **Errors:**
  - `422 Unprocessable Entity` (`VALIDATION_ERROR`) for missing name/email/message, invalid email format, honeypot spam detection, or submission of unapproved fields.
  - `429 Too Many Requests` (`RATE_LIMIT_EXCEEDED`) when exceeding submission limits.

---

### `POST /api/v1/jobs/{id}/apply` / `POST /api/v1/jobs/apply`
Submits a job application for an open, active career position with CV document attachment.
- **Permission:** Public
- **Rate Limit:** 5 requests per 10-minute window per IP.
- **Content-Type:** `multipart/form-data`
- **File Security:**
  - Allowed extensions: `pdf`, `doc`, `docx`. Max file size: 5MB.
  - File signature (magic bytes) strictly verified against authentic byte signatures (`%PDF-`, `PK\x03\x04`, `\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1`).
  - Executable scripts disguised as documents (e.g. `.php.pdf`) are strictly rejected.
  - CVs are stored in `storage/private_uploads/resumes/` outside the web root, guarded by Apache `Deny from all`.
- **Form Fields:**
  - `job_opening_id` (int, required if not in URL path): ID of open career vacancy.
  - `first_name` (string, required, 2-50 chars)
  - `last_name` (string, required, 2-50 chars)
  - `email` (string, required, valid email format)
  - `phone` (string, optional, max 50 chars)
  - `linkedin_url` (string, optional, valid URL)
  - `cover_letter` (string, optional, max 5000 chars)
  - `resume` or `cv` (file, required, max 5MB, PDF/DOC/DOCX)
  - `website_url` (string, honeypot, must be empty)
- **Response `201 Created`:**
```json
{
  "status": "success",
  "data": {
    "application_id": 18,
    "job_title": "Senior Carbon Project Validator",
    "message": "Thank you! Your application and resume have been securely received. Our talent team will review your qualifications."
  }
}
```
- **Errors:**
  - `404 Not Found` if job opening does not exist, is in `draft`/`closed` state, or application deadline has passed.
  - `422 Unprocessable Entity` for missing fields, honeypot trigger, file size > 5MB, or invalid file signature.

---

## 4. Administrative Content Endpoints

All admin endpoints reside under `/api/v1/admin/`. They require an authenticated session cookie and a valid `X-CSRF-Token` header for state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`).

---

### 4.1 Articles (`/api/v1/admin/articles`)

#### `GET /api/v1/admin/articles`
- **Permission:** `articles.read`
- **Query Parameters:** `page`, `per_page`, `status` (`draft`, `published`, `archived`), `search`
- **Response `200 OK`:** Paginated list of articles including drafts.

#### `GET /api/v1/admin/articles/{id}`
- **Permission:** `articles.read`
- **Response `200 OK`:** Complete article record with category IDs.

#### `POST /api/v1/admin/articles`
- **Permission:** `articles.write`
- **Request Body:**
```json
{
  "title": "Next-Gen Carbon Offsets",
  "slug": "next-gen-carbon-offsets",
  "excerpt": "Brief summary",
  "content": "<p>Sanitized rich text content...</p>",
  "featured_image": "/uploads/media/article-1.webp",
  "author_name": "Jane Editor",
  "category_ids": [1, 2],
  "status": "draft"
}
```
- **Response `201 Created`:** Created article entity.

#### `PUT /api/v1/admin/articles/{id}`
- **Permission:** `articles.write`
- **Request Body:** Same schema as `POST`.
- **Response `200 OK`:** Updated article entity.

#### `PATCH /api/v1/admin/articles/{id}/publish`
- **Permission:** `articles.publish`
- **Request Body:**
```json
{ "status": "published" }
```
- **Response `200 OK`:** Returns updated article with new status.

#### `DELETE /api/v1/admin/articles/{id}`
- **Permission:** `articles.delete`
- **Response `200 OK`:** `{ "status": "success", "data": { "message": "Article deleted successfully." } }`

---

### 4.2 Pages & Page Blocks (`/api/v1/admin/pages`)

#### `GET /api/v1/admin/pages`
- **Permission:** `pages.read`
- **Response `200 OK`:** List of all CMS pages.

#### `GET /api/v1/admin/pages/{id}`
- **Permission:** `pages.read`
- **Response `200 OK`:** Page record along with all associated `page_blocks`.

#### `POST /api/v1/admin/pages`
- **Permission:** `pages.write`
- **Request Body:**
```json
{
  "title": "Corporate Governance",
  "slug": "governance",
  "meta_title": "Governance | Alternate Green",
  "meta_description": "Our compliance commitments.",
  "status": "draft"
}
```
- **Response `201 Created`**

#### `PUT /api/v1/admin/pages/{id}`
- **Permission:** `pages.write`
- **Request Body:** Same schema as `POST`.

#### `PATCH /api/v1/admin/pages/{id}/publish`
- **Permission:** `pages.publish`
- **Request Body:** `{ "status": "published" }`

#### `DELETE /api/v1/admin/pages/{id}`
- **Permission:** `pages.delete`

#### `POST /api/v1/admin/pages/{id}/blocks`
Creates or appends a content block to the target page.
- **Permission:** `pages.write`
- **Request Body:**
```json
{
  "block_key": "core_pillars",
  "block_type": "grid_cards",
  "content": { "cards": [{ "title": "Pillar 1", "desc": "Integrity" }] },
  "sort_order": 2,
  "is_active": 1
}
```
- **Response `201 Created`**

#### `PUT /api/v1/admin/pages/{id}/blocks/{blockId}`
Updates block type, JSON content dictionary, sort order, or active status.
- **Permission:** `pages.write`

#### `DELETE /api/v1/admin/pages/{id}/blocks/{blockId}`
Deletes the specific block from the page.
- **Permission:** `pages.write`

---

### 4.3 Categories (`/api/v1/admin/categories`)

- `GET /api/v1/admin/categories` (`categories.manage`)
- `GET /api/v1/admin/categories/{id}` (`categories.manage`)
- `POST /api/v1/admin/categories` (`categories.manage`)
  - **Request Body:** `{ "name": "Biochar", "slug": "biochar", "description": "Carbon removal tech." }`
- `PUT /api/v1/admin/categories/{id}` (`categories.manage`)
- `DELETE /api/v1/admin/categories/{id}` (`categories.manage`)

---

### 4.4 Projects (`/api/v1/admin/projects`)

- `GET /api/v1/admin/projects` (`projects.read`)
- `GET /api/v1/admin/projects/{id}` (`projects.read`)
- `POST /api/v1/admin/projects` (`projects.write`)
  - **Request Body:**
    ```json
    {
      "title": "Solar Mini-Grid Rural Initiative",
      "slug": "solar-mini-grid-rural",
      "summary": "Renewable electrification project.",
      "content": "<p>Detailed description...</p>",
      "client_name": "Rural Energy Trust",
      "location": "Rajasthan",
      "featured_image": "/uploads/projects/solar.webp",
      "gallery": ["/uploads/projects/img1.webp"],
      "metrics": { "households": 5000, "kw_capacity": 1200 },
      "category": "Renewables",
      "status": "draft"
    }
    ```
- `PUT /api/v1/admin/projects/{id}` (`projects.write`)
- `PATCH /api/v1/admin/projects/{id}/publish` (`projects.publish`)
  - **Request Body:** `{ "status": "published" }`
- `DELETE /api/v1/admin/projects/{id}` (`projects.delete`)

---

### 4.5 Services (`/api/v1/admin/services`)

- `GET /api/v1/admin/services` (`services.read`)
- `GET /api/v1/admin/services/{id}` (`services.read`)
- `POST /api/v1/admin/services` (`services.write`)
  - **Request Body:**
    ```json
    {
      "title": "Carbon Credit Validation",
      "slug": "carbon-credit-validation",
      "tagline": "Verification to international standards",
      "description": "<p>Service overview...</p>",
      "steps": [{"step": 1, "title": "Audit"}],
      "standards": ["VCS", "Gold Standard"],
      "faqs": [{"question": "Q?", "answer": "A"}],
      "icon_name": "ShieldCheck",
      "status": "published",
      "sort_order": 1
    }
    ```
- `PUT /api/v1/admin/services/{id}` (`services.write`)
- `PATCH /api/v1/admin/services/{id}/publish` (`services.publish`)
- `DELETE /api/v1/admin/services/{id}` (`services.delete`)

---

### 4.6 Team Members (`/api/v1/admin/team`)

- `GET /api/v1/admin/team` (`team.manage`)
- `GET /api/v1/admin/team/{id}` (`team.manage`)
- `POST /api/v1/admin/team` (`team.manage`)
  - **Request Body:**
    ```json
    {
      "name": "David Miller",
      "role": "Principal Carbon Auditor",
      "type": "auditor",
      "bio": "Specialist in industrial greenhouse gas inventories.",
      "photo_url": "/uploads/team/david.webp",
      "linkedin_url": "https://linkedin.com/in/david-miller",
      "is_active": 1,
      "sort_order": 4
    }
    ```
- `PUT /api/v1/admin/team/{id}` (`team.manage`)
- `DELETE /api/v1/admin/team/{id}` (`team.manage`)

---

### 4.7 Job Openings (`/api/v1/admin/jobs`)

- `GET /api/v1/admin/jobs` (`careers.manage`)
- `GET /api/v1/admin/jobs/{id}` (`careers.manage`)
- `POST /api/v1/admin/jobs` (`careers.manage`)
  - **Request Body:**
    ```json
    {
      "title": "Junior Carbon Analyst",
      "slug": "junior-carbon-analyst",
      "department": "Research",
      "location": "Remote",
      "type": "full_time",
      "description": "<p>Role responsibilities...</p>",
      "requirements": "<p>Degree in environmental science...</p>",
      "deadline": "2026-11-30",
      "status": "open"
    }
    ```
- `PUT /api/v1/admin/jobs/{id}` (`careers.manage`)
- `PATCH /api/v1/admin/jobs/{id}/status` (`careers.manage`)
  - **Request Body:** `{ "status": "closed" }` (or `"open"`, `"draft"`)
- `DELETE /api/v1/admin/jobs/{id}` (`careers.manage`)

---

### 4.8 Job Applications Review (`/api/v1/admin/applications`)

- `GET /api/v1/admin/applications` (`careers.manage`)
  - Query parameters: `page`, `per_page`, `job_id`, `status` (`pending`, `reviewed`, `shortlisted`, `rejected`, `hired`)
- `GET /api/v1/admin/applications/{id}` (`careers.manage`)
  - Returns applicant contact details, resume file reference, cover note, and application notes.
- `GET /api/v1/admin/applications/{id}/resume` (`careers.manage`)
  - **Authorized Resume Download:** Streams candidate's private resume document as an attachment.
  - **Security Controls:** Requires authenticated session and `applications.view` / `careers.manage` permission. Directly accessing the private storage folder is blocked at the web server level. Response includes `Content-Disposition: attachment; filename="..."`, `X-Content-Type-Options: nosniff`, and `Cache-Control: private, no-store`.
  - **Audit Logging:** Every download event is recorded in `activity_logs`.
- `PATCH /api/v1/admin/applications/{id}/status` (`careers.manage`)
  - **Request Body:**
    ```json
    {
      "status": "shortlisted",
      "notes": "Candidate scheduled for first round technical interview."
    }
    ```
- `DELETE /api/v1/admin/applications/{id}` (`careers.manage`)

---

### 4.9 Contact Inquiries Review (`/api/v1/admin/inquiries`)

- `GET /api/v1/admin/inquiries` (`inquiries.manage`)
  - Query parameters: `page`, `per_page`, `status` (`new`, `in_progress`, `responded`, `archived`)
- `GET /api/v1/admin/inquiries/{id}` (`inquiries.manage`)
- `PATCH /api/v1/admin/inquiries/{id}/status` (`inquiries.manage`)
  - **Request Body:**
    ```json
    {
      "status": "responded",
      "notes": "Introductory deck sent via email on 2026-10-25."
    }
    ```
- `DELETE /api/v1/admin/inquiries/{id}` (`inquiries.manage`)

---

### 4.10 Media Asset Management (`/api/v1/admin/media`)

- `GET /api/v1/admin/media` (`media.read`)
  - Query parameters: `page`, `per_page`, `search`, `mime_type`
- `GET /api/v1/admin/media/{id}` (`media.read`)
- `POST /api/v1/admin/media/upload` (`media.write`)
  - **Content-Type:** `multipart/form-data`
  - **Form Fields:**
    - `file`: Binary file upload (Allowed extensions: `jpg`, `jpeg`, `png`, `webp`, `gif`, `svg`, `pdf`. Max size: 10MB)
    - `alt_text`: Accessible alternative text description (optional)
  - **Security & Integrity Checks:**
    - Verifies authentic binary magic bytes rather than trusting client MIME headers.
    - Sanitizes SVG files to strip `<script>`, inline event handlers, and external entity injections.
    - Rejects double-extension executables (e.g. `exploit.php.jpg`).
    - Generates proportional preview thumbnails (max 300x300) via PHP GD into `/thumbs/`.
  - **Response `201 Created`:**
    ```json
    {
      "status": "success",
      "data": {
        "id": 14,
        "uuid": "4f9d2a6b-c7e1-4509-b3a1-104928e47f91",
        "path": "/storage/public/media/4f9d2a6bc7e14509b3a1104928e47f91.webp",
        "thumbnail": "/storage/public/media/thumbs/4f9d2a6bc7e14509b3a1104928e47f91.webp",
        "filename": "annual-report-2026.webp",
        "mime_type": "image/webp",
        "file_size": 204850,
        "alt_text": "Alternate Green 2026 Sustainability Report"
      }
    }
    ```
- `PUT /api/v1/admin/media/{id}` (`media.write`)
  - Updates metadata (`alt_text`, `caption`, `is_private`).
- `DELETE /api/v1/admin/media/{id}` (`media.delete`)
  - **In-Use Safeguard:** Automatically checks for references in published `articles`, `projects`, `team_members`, and `page_blocks`.
  - If the asset is currently referenced on the site, returns `409 Conflict` with error code `MEDIA_IN_USE` and an itemized breakdown of referencing records.
  - **Force Deletion Override:** Passing `?force=true` (query parameter) or `{"force": true}` (JSON body) overrides the block and permanently unlinks the media asset and its thumbnail.

---

### 4.11 Navigation Menus (`/api/v1/admin/navigation`)

- `GET /api/v1/admin/navigation` (`navigation.manage`)
  - Query parameter: `menu_location`
- `GET /api/v1/admin/navigation/{id}` (`navigation.manage`)
- `POST /api/v1/admin/navigation` (`navigation.manage`)
  - **Request Body:**
    ```json
    {
      "label": "Case Studies",
      "url": "/projects",
      "menu_location": "header",
      "sort_order": 3,
      "target": "_self",
      "is_active": 1
    }
    ```
- `PUT /api/v1/admin/navigation/{id}` (`navigation.manage`)
- `DELETE /api/v1/admin/navigation/{id}` (`navigation.manage`)

---

### 4.12 Site Settings (`/api/v1/admin/settings`)

- `GET /api/v1/admin/settings` (`settings.manage`)
  - Returns complete dictionary of all settings (both public and private internal configurations).
- `PUT /api/v1/admin/settings` (`settings.manage`)
  - Batch updates multiple settings at once.
  - **Request Body:**
    ```json
    {
      "settings": {
        "site_name": "Alternate Green Global",
        "contact_email": "operations@alternategreen.com"
      }
    }
    ```
- `POST /api/v1/admin/settings` (`settings.manage`)
  - Registers a new custom setting key.
  - **Request Body:**
    ```json
    {
      "key": "banner_announcement_text",
      "value": "Meet our team at COP31 in Sydney!",
      "type": "string",
      "group_name": "general",
      "is_public": 1
    }
    ```
- `DELETE /api/v1/admin/settings/{key}` (`settings.manage`)
  - Deletes a custom setting key.

---

### 4.13 Admin User Management (`/api/v1/admin/users`)

Provides user management strictly protected by object-level authorization safeguards.
- **Permission:** `users.manage` (Restricted to `super_admin`)

#### Safeguards Enforced:
1. **Self-Deletion Prevention:** An administrator cannot delete their own active user account (`HTTP 400 SELF_DELETION_FORBIDDEN`).
2. **Last Super-Admin Protection:** The system prevents deleting or deactivating the last remaining active `super_admin` (`HTTP 400 LAST_SUPER_ADMIN_PROTECTED`).
3. **Password Security:** Password hashes are generated with PHP's native `password_hash()` using Bcrypt cost factor 12.

#### Endpoints:
- `GET /api/v1/admin/users`
  - Lists all admin accounts (passwords never exposed).
- `GET /api/v1/admin/users/{id}`
- `POST /api/v1/admin/users`
  - **Request Body:**
    ```json
    {
      "name": "Marcus Vance",
      "email": "marcus@alternategreen.com",
      "password": "SecurePassword987!",
      "role": "editor",
      "status": "active"
    }
    ```
  - **Response `201 Created`**
- `PUT /api/v1/admin/users/{id}`
  - Updates name, email, role, or status (`active` / `inactive`).
- `PATCH /api/v1/admin/users/{id}/password`
  - Administrative password reset.
  - **Request Body:**
    ```json
    { "password": "NewResetPassword123!" }
    ```
- `DELETE /api/v1/admin/users/{id}`
  - Deletes an administrator account (subject to self-deletion and last super_admin safeguards).

---

### 4.14 Activity & Audit Logs (`/api/v1/admin/logs`)

Provides review capabilities for all security and content management audit trails.
- **Permission:** `logs.view` (`super_admin`)
- **Query Parameters:**
  - `page` (int, default: 1)
  - `per_page` (int, default: 25, max: 100)
  - `action` (string, e.g. `login`, `article.create`, `user.delete`)
  - `entity_type` (string, e.g. `article`, `user`, `setting`)
  - `admin_id` (int, filter by actor)
- **Response `200 OK`:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 142,
      "admin_id": 1,
      "admin_name": "Platform Administrator",
      "action": "article.publish",
      "entity_type": "article",
      "entity_id": 10,
      "details": { "previous_status": "draft", "new_status": "published" },
      "ip_address": "127.0.0.1",
      "created_at": "2026-10-25 11:45:00"
    }
  ],
  "meta": { "page": 1, "per_page": 25, "total": 142, "total_pages": 6 }
}
```

---

## 5. Summary of Error Codes

| HTTP Status | Error Code | Description |
| :--- | :--- | :--- |
| `400 Bad Request` | `BAD_REQUEST` / `SELF_DELETION_FORBIDDEN` / `LAST_SUPER_ADMIN_PROTECTED` | Malformed request or violation of business safety rules. |
| `401 Unauthorized` | `UNAUTHENTICATED` / `INVALID_CREDENTIALS` | Missing or expired session cookie; invalid credentials. |
| `403 Forbidden` | `FORBIDDEN` / `CSRF_TOKEN_MISMATCH` | Missing permission for role, or CSRF token mismatch. |
| `404 Not Found` | `NOT_FOUND` | Record does not exist, or unpublished content requested publicly. |
| `409 Conflict` | `SLUG_EXISTS` / `EMAIL_EXISTS` / `MEDIA_IN_USE` | Unique constraint violation or media asset currently in use across published pages. |
| `422 Unprocessable`| `VALIDATION_ERROR` | Schema validation error; includes `fields` dictionary with field-specific guidance. |
| `429 Too Many Req`| `RATE_LIMIT_EXCEEDED` | Exceeded request quota (e.g. login brute force protection). |
| `500 Server Error` | `INTERNAL_SERVER_ERROR` | Unhandled runtime exception; sanitized message returned in production. |
