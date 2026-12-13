# Database Architecture & Schema Design Guide
**Project:** Alternate Green — Public Web Platform  
**Target Engine:** MariaDB 10.11+ / MySQL 8.0+ (Hostinger Shared Hosting)  
**ORM / Driver:** PHP 8.3+ PDO with Prepared Statements  
**Character Set:** `utf8mb4` | **Collation:** `utf8mb4_unicode_ci` | **Storage Engine:** `InnoDB`  
**Timezone Policy:** All timestamps stored strictly in **UTC (`+00:00`)**. Format/localize at the presentation layer.  
**Date:** October 2026  

---

## 1. Executive Summary & Design Principles

The database architecture for Alternate Green provides a secure, normalized, high-performance relational foundation powering all public content, administrative operations, job applicant pipelines, and inquiry workflows.

### Core Architecture Rules Applied:
1. **Zero Data Tampering:** Existing verified content from `articlesData.js`, `ProjectsPage.jsx`, `MeetTeamHomeSection.jsx`, and `ServicesPage.jsx` has been preserved without inventing fake claims, metrics, or certifications.
2. **Strict Storage Separation:** Uploaded job applicant resumes (CVs) and internal documents are flagged as `is_private = TRUE` and stored outside public web roots (`storage/uploads/resumes/`) rather than exposed via public asset URLs.
3. **No Hardcoded Administrative Secrets:** Administrator accounts use standard PHP `password_hash()` (Bcrypt, cost 12). No default passwords exist in versioned code or production seed scripts.
4. **Explicit State Machines:** Content and inquiries use strongly typed ENUM status states (`draft`, `published`, `archived`, `open`, `closed`, `under_review`, `resolved`).
5. **Atomic Multi-Table Transactions:** Seeding and multi-table writes execute inside PDO transactions with rollback on failure.

---

## 2. Entity-Relationship Overview

```
[admin_users] ──< created_by ───────── [pages] ──────< [page_blocks]
     │                                      
     ├──< uploaded_by ── [media] ──────────< [articles] ──< [article_categories] >── [categories]
     │                     │                    │
     │                     ├── cover_media ─────┼── [projects]
     │                     ├── cover_media ─────┼── [services]
     │                     ├── media_id ────────┼── [team_members]
     │                     └── resume_media ────┼── [job_applications] >── [job_openings]
     │
     └──< admin_user_id ─ [activity_logs]

[contact_inquiries]       [site_settings]       [navigation_items] (Self-referencing tree)
[newsletter_subscribers]
```

---

## 3. Data Dictionary (All 17 Entities)

### 3.1 `admin_users`
Stores administrative staff accounts and roles.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `name` (VARCHAR(150), NOT NULL)
* `email` (VARCHAR(255), UNIQUE, NOT NULL)
* `password_hash` (VARCHAR(255), NOT NULL) — Bcrypt hashed string.
* `role` (ENUM('super_admin', 'editor', 'auditor'), NOT NULL, DEFAULT 'editor')
* `status` (ENUM('active', 'inactive', 'suspended'), NOT NULL, DEFAULT 'active')
* `last_login_at` (TIMESTAMP, NULL)
* `last_login_ip` (VARCHAR(45), NULL)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.2 `media`
Central media asset registry tracking public textures and private documents.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `uuid` (CHAR(36), UNIQUE, NOT NULL)
* `disk` (VARCHAR(50), NOT NULL, DEFAULT 'public') — `'public'` or `'private'`.
* `path` (VARCHAR(500), NOT NULL) — Relative filesystem path.
* `filename` (VARCHAR(255), NOT NULL) — Original uploaded filename.
* `mime_type` (VARCHAR(100), NOT NULL) — E.g., `image/webp`, `application/pdf`.
* `file_size` (INT UNSIGNED, NOT NULL) — Size in bytes.
* `dimensions` (VARCHAR(50), NULL) — E.g., `"1920x1080"`.
* `alt_text` (VARCHAR(255), NULL)
* `caption` (VARCHAR(500), NULL)
* `is_private` (BOOLEAN, NOT NULL, DEFAULT FALSE) — If true, blocked from direct public web access.
* `uploaded_by` (INT UNSIGNED, FK -> `admin_users.id`, ON DELETE SET NULL)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.3 `categories`
Taxonomy categories for insights, articles, and methodology themes.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `name` (VARCHAR(100), NOT NULL)
* `slug` (VARCHAR(120), UNIQUE, NOT NULL)
* `description` (TEXT, NULL)
* `color` (VARCHAR(30), DEFAULT '#21865A')
* `sort_order` (INT, NOT NULL, DEFAULT 0)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.4 `pages`
Top-level dynamic landing pages.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `title` (VARCHAR(255), NOT NULL)
* `slug` (VARCHAR(200), UNIQUE, NOT NULL)
* `template` (VARCHAR(100), NOT NULL, DEFAULT 'default')
* `seo_title` (VARCHAR(255), NULL)
* `seo_description` (TEXT, NULL)
* `status` (ENUM('draft', 'published', 'archived'), NOT NULL, DEFAULT 'draft')
* `published_at` (TIMESTAMP, NULL)
* `metadata` (JSON, NULL)
* `created_by` (INT UNSIGNED, FK -> `admin_users.id`, ON DELETE SET NULL)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.5 `page_blocks`
Ordered layout components belonging to a page.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `page_id` (INT UNSIGNED, FK -> `pages.id`, ON DELETE CASCADE)
* `block_type` (VARCHAR(100), NOT NULL) — E.g. `hero`, `features_bento`, `stats_grid`, `faq`.
* `block_title` (VARCHAR(255), NULL)
* `content` (JSON, NOT NULL) — Component props and content data.
* `sort_order` (INT, NOT NULL, DEFAULT 0)
* `is_active` (BOOLEAN, NOT NULL, DEFAULT TRUE)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.6 `articles`
Long-form verified editorial articles and market insights.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `slug` (VARCHAR(200), UNIQUE, NOT NULL)
* `title` (VARCHAR(255), NOT NULL)
* `badge` (VARCHAR(50), NULL)
* `excerpt` (TEXT, NOT NULL)
* `body` (LONGTEXT, NULL)
* `cover_media_id` (INT UNSIGNED, FK -> `media.id`, ON DELETE SET NULL)
* `cover_image_url` (VARCHAR(500), NULL)
* `image_caption` (VARCHAR(255), NULL)
* `author_name` (VARCHAR(150), NOT NULL)
* `author_role` (VARCHAR(150), NULL)
* `author_avatar` (VARCHAR(500), NULL)
* `author_bio` (TEXT, NULL)
* `read_time` (VARCHAR(50), DEFAULT '6 min read')
* `tags` (JSON, NULL)
* `toc` (JSON, NULL) — Table of Contents heading array.
* `sections` (JSON, NULL) — Structured section blocks.
* `related_slugs` (JSON, NULL)
* `seo_title`, `seo_description` (VARCHAR(255) / TEXT)
* `status` (ENUM('draft', 'published', 'archived'), NOT NULL, DEFAULT 'draft')
* `published_at` (TIMESTAMP, NULL)
* `created_by` (INT UNSIGNED, FK -> `admin_users.id`, ON DELETE SET NULL)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.7 `article_categories`
Normalized Many-to-Many pivot table.
* `article_id` (INT UNSIGNED, FK -> `articles.id`, ON DELETE CASCADE)
* `category_id` (INT UNSIGNED, FK -> `categories.id`, ON DELETE CASCADE)
* `is_primary` (BOOLEAN, NOT NULL, DEFAULT FALSE)
* `created_at` (TIMESTAMP)
* PRIMARY KEY (`article_id`, `category_id`)

### 3.8 `services`
Verified environmental and carbon advisory service scopes.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `slug` (VARCHAR(150), UNIQUE, NOT NULL)
* `title` (VARCHAR(255), NOT NULL)
* `badge` (VARCHAR(100), NULL)
* `summary` (TEXT, NOT NULL)
* `icon_name` (VARCHAR(100), NULL)
* `cover_media_id` (INT UNSIGNED, FK -> `media.id`, ON DELETE SET NULL)
* `steps` (JSON, NULL) — Step-by-step audit timelines.
* `standards` (JSON, NULL) — Applicable registry standards.
* `faqs` (JSON, NULL) — Question/Answer pairs.
* `seo_title`, `seo_description` (VARCHAR/TEXT)
* `sort_order` (INT, NOT NULL, DEFAULT 0)
* `status` (ENUM('draft', 'published', 'archived'), NOT NULL, DEFAULT 'published')
* `created_at`, `updated_at` (TIMESTAMP)

### 3.9 `projects`
Verified carbon, renewable energy, and nature-based project portfolio.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `title` (VARCHAR(255), NOT NULL)
* `slug` (VARCHAR(200), UNIQUE, NOT NULL)
* `category` (VARCHAR(100), NOT NULL)
* `country` (VARCHAR(150), NOT NULL)
* `project_description` (TEXT, NOT NULL)
* `methodology` (VARCHAR(200), NULL)
* `applicable_standards` (VARCHAR(200), NOT NULL)
* `impact_metrics` (VARCHAR(150), NOT NULL) — E.g. `'420,000 tCO2e / year'`.
* `cover_media_id` (INT UNSIGNED, FK -> `media.id`, ON DELETE SET NULL)
* `image_url` (VARCHAR(500), NOT NULL)
* `is_featured` (BOOLEAN, NOT NULL, DEFAULT FALSE)
* `sort_order` (INT, NOT NULL, DEFAULT 0)
* `status` (ENUM('draft', 'published', 'archived'), NOT NULL, DEFAULT 'published')
* `published_at` (TIMESTAMP, NULL)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.10 `team_members`
Technical audit directors, sectoral committee heads, and executive leadership.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `name` (VARCHAR(150), NOT NULL)
* `role` (VARCHAR(150), NOT NULL)
* `credentials` (VARCHAR(255), NOT NULL)
* `bio` (TEXT, NOT NULL)
* `type` (ENUM('leadership', 'committee_head', 'auditor', 'advisor'), DEFAULT 'leadership')
* `committee_title` (VARCHAR(200), NULL)
* `committee_scope` (TEXT, NULL)
* `media_id` (INT UNSIGNED, FK -> `media.id`, ON DELETE SET NULL)
* `image_url` (VARCHAR(500), NOT NULL)
* `sort_order` (INT, NOT NULL, DEFAULT 0)
* `is_active` (BOOLEAN, NOT NULL, DEFAULT TRUE)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.11 `job_openings`
Professional positions across international audit hubs.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `slug` (VARCHAR(200), UNIQUE, NOT NULL)
* `title` (VARCHAR(200), NOT NULL)
* `sector` (VARCHAR(150), NOT NULL)
* `location` (VARCHAR(200), NOT NULL)
* `employment_type` (ENUM('Full-time', 'Part-time', 'Contract', 'Hybrid', 'Remote'), DEFAULT 'Full-time')
* `description` (TEXT, NOT NULL)
* `requirements` (TEXT, NULL)
* `benefits` (TEXT, NULL)
* `application_deadline` (DATE, NULL)
* `status` (ENUM('draft', 'open', 'closed', 'archived'), DEFAULT 'open')
* `sort_order` (INT, NOT NULL, DEFAULT 0)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.12 `job_applications`
Applicant submissions containing confidential resumes and data.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `job_opening_id` (INT UNSIGNED, FK -> `job_openings.id`, ON DELETE RESTRICT)
* `first_name`, `last_name` (VARCHAR(100), NOT NULL)
* `email` (VARCHAR(255), NOT NULL)
* `phone` (VARCHAR(50), NULL)
* `linkedin_url` (VARCHAR(255), NULL)
* `cover_letter` (TEXT, NULL)
* `resume_media_id` (INT UNSIGNED, FK -> `media.id`, ON DELETE SET NULL)
* `private_resume_path` (VARCHAR(500), NOT NULL) — E.g. `storage/uploads/resumes/2026/10/cv_abc123.pdf`.
* `status` (ENUM('submitted', 'under_review', 'interview_scheduled', 'rejected', 'hired'), DEFAULT 'submitted')
* `admin_notes` (TEXT, NULL)
* `ip_address` (VARCHAR(45), NULL)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.13 `contact_inquiries`
Client and enterprise climate consultation requests.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `name` (VARCHAR(150), NOT NULL)
* `email` (VARCHAR(255), NOT NULL)
* `phone` (VARCHAR(50), NULL)
* `organization` (VARCHAR(200), NULL)
* `service_interest` (VARCHAR(150), NULL)
* `message` (TEXT, NOT NULL)
* `status` (ENUM('unread', 'read', 'in_progress', 'resolved', 'archived'), DEFAULT 'unread')
* `admin_notes` (TEXT, NULL)
* `ip_address` (VARCHAR(45), NULL)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.14 `site_settings`
Key-value configuration store for site branding and global parameters.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `setting_key` (VARCHAR(100), UNIQUE, NOT NULL)
* `setting_value` (LONGTEXT, NULL)
* `setting_type` (ENUM('string', 'boolean', 'integer', 'json', 'text'), DEFAULT 'string')
* `setting_group` (VARCHAR(50), NOT NULL, DEFAULT 'general')
* `is_public` (BOOLEAN, NOT NULL, DEFAULT TRUE)
* `description` (VARCHAR(255), NULL)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.15 `navigation_items`
Hierarchical navigation items matching header pills, dropdowns, and footer columns.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `parent_id` (INT UNSIGNED, NULL, FK -> `navigation_items.id`, ON DELETE CASCADE)
* `menu_location` (ENUM('header', 'footer_services', 'footer_company', 'mobile'), DEFAULT 'header')
* `label` (VARCHAR(100), NOT NULL)
* `url` (VARCHAR(255), NOT NULL)
* `target` (ENUM('_self', '_blank'), DEFAULT '_self')
* `sort_order` (INT, NOT NULL, DEFAULT 0)
* `is_active` (BOOLEAN, NOT NULL, DEFAULT TRUE)
* `created_at`, `updated_at` (TIMESTAMP)

### 3.16 `activity_logs`
Security audit trail tracking all administrative actions.
* `id` (BIGINT UNSIGNED, PK, AUTO_INCREMENT)
* `admin_user_id` (INT UNSIGNED, FK -> `admin_users.id`, ON DELETE SET NULL)
* `action` (VARCHAR(100), NOT NULL)
* `entity_type` (VARCHAR(100), NOT NULL)
* `entity_id` (INT UNSIGNED, NULL)
* `ip_address` (VARCHAR(45), NULL)
* `user_agent` (VARCHAR(255), NULL)
* `details` (JSON, NULL)
* `created_at` (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)

### 3.17 `newsletter_subscribers`
Double-opt-in newsletter subscriptions.
* `id` (INT UNSIGNED, PK, AUTO_INCREMENT)
* `email` (VARCHAR(255), UNIQUE, NOT NULL)
* `source_page` (VARCHAR(100), DEFAULT 'insights')
* `ip_address` (VARCHAR(45), NULL)
* `status` (ENUM('active', 'unsubscribed'), DEFAULT 'active')
* `created_at`, `updated_at` (TIMESTAMP)

---

## 4. Migration & Rollback Commands

The application provides an automated migration manager in `backend/database/migrate.php`.

### 4.1 Running All Pending Migrations (Up)
```bash
php backend/database/migrate.php
```
* **Process:**
  1. Creates the `migrations` tracker table if absent.
  2. Identifies unapplied `.sql` files in `backend/database/migrations/` in numerical order (001 to 017).
  3. Executes the DDL in a structured sequence.
  4. Records the filename and batch index in `migrations`.

### 4.2 Running Rollbacks (Down)
```bash
php backend/database/migrate.php --rollback
```
* **Process:**
  1. Queries the highest batch number from `migrations`.
  2. Locates matching `_down.sql` files for that batch.
  3. Executes drops in reverse dependency order.
  4. Removes the records from `migrations`.

### 4.3 Applying Verified Seeders
```bash
php backend/database/migrate.php --seed
```
* **Process:**
  1. Boots `Database\Seeders\DatabaseSeeder`.
  2. Begins a PDO atomic transaction.
  3. Seeds categories, verified articles, verified portfolio projects, services, team members, job openings, site settings, and navigation.
  4. Commits the transaction or rolls back completely if any query encounters an error.

---

## 5. Deployment Schema for Hostinger

A single, consolidated schema is generated at [`deployment/database-schema.sql`](file:///d:/just%20webiste/deployment/database-schema.sql).

To deploy directly to Hostinger:
1. Log in to Hostinger hPanel -> **Databases** -> **phpMyAdmin**.
2. Select your target MariaDB database.
3. Click **Import** -> Select `deployment/database-schema.sql` -> Click **Go**.
4. Run `php backend/database/migrate.php --seed` to populate the initial verified data.
