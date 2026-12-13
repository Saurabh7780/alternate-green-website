-- ==============================================================================
-- Alternate Green — Production MariaDB / MySQL Consolidated Schema
-- Architecture: InnoDB | Charset: utf8mb4 | Collation: utf8mb4_unicode_ci
-- Timezone Policy: All TIMESTAMP values stored in UTC. Localize at presentation.
-- Target Hosting: Hostinger Premium Shared Hosting (MariaDB 10.11+ / MySQL 8.0+)
-- ==============================================================================

SET FOREIGN_KEY_CHECKS = 0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";

-- ------------------------------------------------------------------------------
-- 1. Migration History Tracker
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `migrations` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `migration` VARCHAR(255) NOT NULL UNIQUE,
    `batch` INT UNSIGNED NOT NULL DEFAULT 1,
    `applied_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 2. Administrator & Staff Accounts
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `admin_users` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(150) NOT NULL,
    `email` VARCHAR(255) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL,
    `role` ENUM('super_admin', 'editor', 'careers_manager', 'auditor') NOT NULL DEFAULT 'editor',
    `status` ENUM('active', 'inactive', 'suspended') NOT NULL DEFAULT 'active',
    `last_login_at` TIMESTAMP NULL DEFAULT NULL,
    `last_login_ip` VARCHAR(45) NULL DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_admin_email` (`email`),
    INDEX `idx_admin_status` (`status`),
    INDEX `idx_admin_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 3. Centralized Media Assets Registry
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `media` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `uuid` CHAR(36) NOT NULL UNIQUE,
    `disk` VARCHAR(50) NOT NULL DEFAULT 'public',
    `path` VARCHAR(500) NOT NULL,
    `filename` VARCHAR(255) NOT NULL,
    `mime_type` VARCHAR(100) NOT NULL,
    `file_size` INT UNSIGNED NOT NULL,
    `dimensions` VARCHAR(50) NULL,
    `alt_text` VARCHAR(255) NULL,
    `caption` VARCHAR(500) NULL,
    `is_private` BOOLEAN NOT NULL DEFAULT FALSE,
    `uploaded_by` INT UNSIGNED NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`uploaded_by`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    INDEX `idx_media_uuid` (`uuid`),
    INDEX `idx_media_private` (`is_private`),
    INDEX `idx_media_mime` (`mime_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 4. Taxonomy & Categories
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `categories` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `slug` VARCHAR(120) NOT NULL UNIQUE,
    `description` TEXT NULL,
    `color` VARCHAR(30) DEFAULT '#21865A',
    `sort_order` INT NOT NULL DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_category_slug` (`slug`),
    INDEX `idx_category_sort` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 5. Dynamic Content Pages
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `pages` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(200) NOT NULL UNIQUE,
    `template` VARCHAR(100) NOT NULL DEFAULT 'default',
    `seo_title` VARCHAR(255) NULL,
    `seo_description` TEXT NULL,
    `status` ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'draft',
    `published_at` TIMESTAMP NULL DEFAULT NULL,
    `metadata` JSON NULL,
    `created_by` INT UNSIGNED NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`created_by`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    INDEX `idx_page_slug` (`slug`),
    INDEX `idx_page_status` (`status`),
    INDEX `idx_page_published` (`published_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 6. Structured Page Content Blocks
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `page_blocks` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `page_id` INT UNSIGNED NOT NULL,
    `block_type` VARCHAR(100) NOT NULL,
    `block_title` VARCHAR(255) NULL,
    `content` JSON NOT NULL,
    `sort_order` INT NOT NULL DEFAULT 0,
    `is_active` BOOLEAN NOT NULL DEFAULT TRUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`page_id`) REFERENCES `pages`(`id`) ON DELETE CASCADE,
    INDEX `idx_block_page` (`page_id`),
    INDEX `idx_block_sort` (`sort_order`),
    INDEX `idx_block_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 7. Articles & Editorial Insights
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `articles` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `slug` VARCHAR(200) NOT NULL UNIQUE,
    `title` VARCHAR(255) NOT NULL,
    `badge` VARCHAR(50) DEFAULT NULL,
    `excerpt` TEXT NOT NULL,
    `body` LONGTEXT NULL,
    `cover_media_id` INT UNSIGNED NULL,
    `cover_image_url` VARCHAR(500) NULL,
    `image_caption` VARCHAR(255) DEFAULT NULL,
    `author_name` VARCHAR(150) NOT NULL,
    `author_role` VARCHAR(150) NULL,
    `author_avatar` VARCHAR(500) NULL,
    `author_bio` TEXT NULL,
    `read_time` VARCHAR(50) DEFAULT '6 min read',
    `tags` JSON DEFAULT NULL,
    `toc` JSON DEFAULT NULL,
    `sections` JSON DEFAULT NULL,
    `related_slugs` JSON DEFAULT NULL,
    `seo_title` VARCHAR(255) DEFAULT NULL,
    `seo_description` TEXT NULL,
    `status` ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'draft',
    `published_at` TIMESTAMP NULL DEFAULT NULL,
    `created_by` INT UNSIGNED NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`cover_media_id`) REFERENCES `media`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`created_by`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    INDEX `idx_article_slug` (`slug`),
    INDEX `idx_article_status` (`status`),
    INDEX `idx_article_published` (`published_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 8. Article Categories Pivot
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `article_categories` (
    `article_id` INT UNSIGNED NOT NULL,
    `category_id` INT UNSIGNED NOT NULL,
    `is_primary` BOOLEAN NOT NULL DEFAULT FALSE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`article_id`, `category_id`),
    FOREIGN KEY (`article_id`) REFERENCES `articles`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE,
    INDEX `idx_ac_category` (`category_id`),
    INDEX `idx_ac_primary` (`is_primary`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 9. Services & Audit Methodology Scopes
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `services` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `slug` VARCHAR(150) NOT NULL UNIQUE,
    `title` VARCHAR(255) NOT NULL,
    `badge` VARCHAR(100) NULL,
    `summary` TEXT NOT NULL,
    `icon_name` VARCHAR(100) NULL,
    `cover_media_id` INT UNSIGNED NULL,
    `steps` JSON NULL,
    `standards` JSON NULL,
    `faqs` JSON NULL,
    `seo_title` VARCHAR(255) NULL,
    `seo_description` TEXT NULL,
    `sort_order` INT NOT NULL DEFAULT 0,
    `status` ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'published',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`cover_media_id`) REFERENCES `media`(`id`) ON DELETE SET NULL,
    INDEX `idx_service_slug` (`slug`),
    INDEX `idx_service_status` (`status`),
    INDEX `idx_service_sort` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 10. Verified Project Portfolio
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `projects` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(200) NOT NULL UNIQUE,
    `category` VARCHAR(100) NOT NULL,
    `country` VARCHAR(150) NOT NULL,
    `project_description` TEXT NOT NULL,
    `methodology` VARCHAR(200) NULL,
    `applicable_standards` VARCHAR(200) NOT NULL,
    `impact_metrics` VARCHAR(150) NOT NULL,
    `cover_media_id` INT UNSIGNED NULL,
    `image_url` VARCHAR(500) NOT NULL,
    `is_featured` BOOLEAN NOT NULL DEFAULT FALSE,
    `sort_order` INT NOT NULL DEFAULT 0,
    `status` ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'published',
    `published_at` TIMESTAMP NULL DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`cover_media_id`) REFERENCES `media`(`id`) ON DELETE SET NULL,
    INDEX `idx_project_slug` (`slug`),
    INDEX `idx_project_category` (`category`),
    INDEX `idx_project_status` (`status`),
    INDEX `idx_project_featured` (`is_featured`),
    INDEX `idx_project_sort` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 11. Team Members & Technical Committees
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `team_members` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(150) NOT NULL,
    `role` VARCHAR(150) NOT NULL,
    `credentials` VARCHAR(255) NOT NULL,
    `bio` TEXT NOT NULL,
    `type` ENUM('leadership', 'committee_head', 'auditor', 'advisor') NOT NULL DEFAULT 'leadership',
    `committee_title` VARCHAR(200) NULL,
    `committee_scope` TEXT NULL,
    `media_id` INT UNSIGNED NULL,
    `image_url` VARCHAR(500) NOT NULL,
    `sort_order` INT NOT NULL DEFAULT 0,
    `is_active` BOOLEAN NOT NULL DEFAULT TRUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`media_id`) REFERENCES `media`(`id`) ON DELETE SET NULL,
    INDEX `idx_team_type` (`type`),
    INDEX `idx_team_sort` (`sort_order`),
    INDEX `idx_team_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 12. Career Openings
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `job_openings` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `slug` VARCHAR(200) NOT NULL UNIQUE,
    `title` VARCHAR(200) NOT NULL,
    `sector` VARCHAR(150) NOT NULL,
    `location` VARCHAR(200) NOT NULL,
    `employment_type` ENUM('Full-time', 'Part-time', 'Contract', 'Hybrid', 'Remote') NOT NULL DEFAULT 'Full-time',
    `description` TEXT NOT NULL,
    `requirements` TEXT NULL,
    `benefits` TEXT NULL,
    `application_deadline` DATE NULL,
    `status` ENUM('draft', 'open', 'closed', 'archived') NOT NULL DEFAULT 'open',
    `sort_order` INT NOT NULL DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_job_slug` (`slug`),
    INDEX `idx_job_status` (`status`),
    INDEX `idx_job_sector` (`sector`),
    INDEX `idx_job_deadline` (`application_deadline`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 13. Job Applications & Uploaded CV References
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `job_applications` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `job_opening_id` INT UNSIGNED NOT NULL,
    `first_name` VARCHAR(100) NOT NULL,
    `last_name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(50) NULL,
    `linkedin_url` VARCHAR(255) NULL,
    `cover_letter` TEXT NULL,
    `resume_media_id` INT UNSIGNED NULL,
    `private_resume_path` VARCHAR(500) NOT NULL,
    `status` ENUM('submitted', 'under_review', 'interview_scheduled', 'rejected', 'hired') NOT NULL DEFAULT 'submitted',
    `admin_notes` TEXT NULL,
    `ip_address` VARCHAR(45) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`job_opening_id`) REFERENCES `job_openings`(`id`) ON DELETE RESTRICT,
    FOREIGN KEY (`resume_media_id`) REFERENCES `media`(`id`) ON DELETE SET NULL,
    INDEX `idx_ja_opening` (`job_opening_id`),
    INDEX `idx_ja_status` (`status`),
    INDEX `idx_ja_email` (`email`),
    INDEX `idx_ja_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 14. Contact Inquiries & Project Consultations
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `contact_inquiries` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(150) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(50) NULL,
    `organization` VARCHAR(200) NULL,
    `service_interest` VARCHAR(150) NULL,
    `message` TEXT NOT NULL,
    `status` ENUM('unread', 'read', 'in_progress', 'resolved', 'archived') NOT NULL DEFAULT 'unread',
    `admin_notes` TEXT NULL,
    `ip_address` VARCHAR(45) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_ci_status` (`status`),
    INDEX `idx_ci_email` (`email`),
    INDEX `idx_ci_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 15. Key-Value Site Settings Registry
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `site_settings` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `setting_key` VARCHAR(100) NOT NULL UNIQUE,
    `setting_value` LONGTEXT NULL,
    `setting_type` ENUM('string', 'boolean', 'integer', 'json', 'text') NOT NULL DEFAULT 'string',
    `setting_group` VARCHAR(50) NOT NULL DEFAULT 'general',
    `is_public` BOOLEAN NOT NULL DEFAULT TRUE,
    `description` VARCHAR(255) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_setting_key` (`setting_key`),
    INDEX `idx_setting_group` (`setting_group`),
    INDEX `idx_setting_public` (`is_public`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 16. Hierarchical Navigation Items
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `navigation_items` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `parent_id` INT UNSIGNED NULL,
    `menu_location` ENUM('header', 'footer_services', 'footer_company', 'mobile') NOT NULL DEFAULT 'header',
    `label` VARCHAR(100) NOT NULL,
    `url` VARCHAR(255) NOT NULL,
    `target` ENUM('_self', '_blank') NOT NULL DEFAULT '_self',
    `sort_order` INT NOT NULL DEFAULT 0,
    `is_active` BOOLEAN NOT NULL DEFAULT TRUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`parent_id`) REFERENCES `navigation_items`(`id`) ON DELETE CASCADE,
    INDEX `idx_nav_location` (`menu_location`),
    INDEX `idx_nav_parent` (`parent_id`),
    INDEX `idx_nav_sort` (`sort_order`),
    INDEX `idx_nav_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 17. Administrator Activity & Audit Logs
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `activity_logs` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `admin_user_id` INT UNSIGNED NULL,
    `action` VARCHAR(100) NOT NULL,
    `entity_type` VARCHAR(100) NOT NULL,
    `entity_id` INT UNSIGNED NULL,
    `ip_address` VARCHAR(45) NULL,
    `user_agent` VARCHAR(255) NULL,
    `details` JSON NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`admin_user_id`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    INDEX `idx_log_admin` (`admin_user_id`),
    INDEX `idx_log_entity` (`entity_type`, `entity_id`),
    INDEX `idx_log_action` (`action`),
    INDEX `idx_log_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 18. Newsletter Subscribers
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `email` VARCHAR(255) NOT NULL UNIQUE,
    `source_page` VARCHAR(100) DEFAULT 'insights',
    `ip_address` VARCHAR(45) NULL,
    `status` ENUM('active', 'unsubscribed') DEFAULT 'active',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_sub_email` (`email`),
    INDEX `idx_sub_status` (`status`),
    INDEX `idx_sub_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
