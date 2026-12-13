-- ==============================================================================
-- Alternate Green — Production Assurance & CMS Upgrade
-- Migration: 005_production_assurance_upgrade.sql
-- ==============================================================================

-- 1. Article Revision History for CMS Rollback
CREATE TABLE IF NOT EXISTS `article_revisions` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `article_id` INT UNSIGNED NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(200) NOT NULL,
    `excerpt` TEXT NOT NULL,
    `body` LONGTEXT NULL,
    `sections` LONGTEXT NULL,
    `revised_by` INT UNSIGNED NULL,
    `revision_notes` VARCHAR(255) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`article_id`) REFERENCES `articles`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`revised_by`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    INDEX `idx_art_rev` (`article_id`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Add scheduled_at and meta_canonical to articles
ALTER TABLE `articles`
    ADD COLUMN IF NOT EXISTS `scheduled_at` TIMESTAMP NULL AFTER `published_at`,
    ADD COLUMN IF NOT EXISTS `meta_canonical` VARCHAR(500) NULL AFTER `seo_description`;

-- 3. Seed Realistic System Notifications for Super Admin (user_id = 1)
INSERT INTO `user_notifications` (`user_id`, `title`, `message`, `link`, `type`, `is_read`, `created_at`)
VALUES
    (1, 'On-Site Audit Scheduled', 'CleanGrid Solar Phase 2 on-site audit scheduled for next week.', '/admin/audits', 'info', 0, NOW()),
    (1, 'Major CAR Overdue', 'CAR-01 on Cairngorms ARR is past its agreed remediation deadline.', '/admin/findings', 'urgent', 0, NOW()),
    (1, 'Independent Review Required', 'Technical review assigned for Rwanda Clean Cooking verification.', '/admin/technical-reviews', 'warning', 0, NOW()),
    (1, 'Project Evidence Approved', 'Project Baseline GIS Shapefiles approved by Lead Auditor Dr. Marcus Vance.', '/admin/documents', 'success', 1, DATE_SUB(NOW(), INTERVAL 2 HOUR)),
    (1, 'New Proponent Response', 'Verdant Highlands submitted corrective action response for CAR-02.', '/admin/findings', 'info', 0, DATE_SUB(NOW(), INTERVAL 4 HOUR))
ON DUPLICATE KEY UPDATE `created_at` = VALUES(`created_at`);
