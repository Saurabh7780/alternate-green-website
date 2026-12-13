-- ==============================================================================
-- Alternate Green — Enterprise Carbon Assurance & VVB Domain Schema
-- Migration: 002_carbon_assurance_schema.sql
-- Architecture: InnoDB | Charset: utf8mb4 | Collation: utf8mb4_unicode_ci
-- Preserves all existing tables: zero drops, non-destructive additive migration
-- ==============================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------------------------------
-- 1. Extend Admin Users Role Enum to Include Enterprise Assurance Roles
-- ------------------------------------------------------------------------------
ALTER TABLE `admin_users` 
MODIFY COLUMN `role` ENUM(
    'super_admin',
    'operations_manager',
    'lead_auditor',
    'technical_reviewer',
    'decision_maker',
    'client_user',
    'editor',
    'careers_manager',
    'auditor'
) NOT NULL DEFAULT 'editor';

-- ------------------------------------------------------------------------------
-- 2. Client Organizations (Project Sponsors & Assured Entities)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `client_organizations` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `legal_name` VARCHAR(255) NOT NULL,
    `trade_name` VARCHAR(255) NULL,
    `registration_number` VARCHAR(100) NULL,
    `country` VARCHAR(100) NOT NULL,
    `city` VARCHAR(100) NULL,
    `address` TEXT NULL,
    `website` VARCHAR(255) NULL,
    `primary_contact_name` VARCHAR(150) NULL,
    `primary_contact_email` VARCHAR(255) NULL,
    `primary_contact_phone` VARCHAR(50) NULL,
    `status` ENUM('active', 'onboarding', 'inactive', 'suspended') NOT NULL DEFAULT 'active',
    `internal_notes` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_org_name` (`legal_name`),
    INDEX `idx_org_country` (`country`),
    INDEX `idx_org_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 3. Client Organization Users (Multi-Tenant Client Portal Access)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `client_users` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `organization_id` INT UNSIGNED NOT NULL,
    `admin_user_id` INT UNSIGNED NOT NULL UNIQUE,
    `position` VARCHAR(150) NULL,
    `is_primary_contact` BOOLEAN NOT NULL DEFAULT FALSE,
    `can_sign_documents` BOOLEAN NOT NULL DEFAULT FALSE,
    `can_submit_evidence` BOOLEAN NOT NULL DEFAULT TRUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`organization_id`) REFERENCES `client_organizations`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`admin_user_id`) REFERENCES `admin_users`(`id`) ON DELETE CASCADE,
    INDEX `idx_cu_org` (`organization_id`),
    INDEX `idx_cu_user` (`admin_user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 4. Standards & Methodologies Reference Library
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `standards_methodologies` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `program` VARCHAR(100) NOT NULL, -- e.g. 'Verra VCS', 'Gold Standard', 'CDM', 'GCC', 'Article 6', 'ISO 14064-2'
    `code` VARCHAR(50) NOT NULL,    -- e.g. 'VM0007', 'ACM0002', 'GS-TPDDEC'
    `title` VARCHAR(255) NOT NULL,
    `version` VARCHAR(50) NOT NULL DEFAULT '1.0',
    `sector` VARCHAR(100) NOT NULL, -- e.g. 'Energy', 'Forestry & Land Use', 'Waste', 'Agriculture'
    `official_url` VARCHAR(500) NULL,
    `applicability_notes` TEXT NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT TRUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY `uk_program_code_version` (`program`, `code`, `version`),
    INDEX `idx_sm_program` (`program`),
    INDEX `idx_sm_sector` (`sector`),
    INDEX `idx_sm_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 5. Enterprise Carbon Validation & Verification Projects
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `carbon_projects` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `project_code` VARCHAR(50) NOT NULL UNIQUE, -- e.g. 'AG-VER-2026-001'
    `title` VARCHAR(255) NOT NULL,
    `client_organization_id` INT UNSIGNED NOT NULL,
    `country` VARCHAR(100) NOT NULL,
    `location` VARCHAR(200) NULL,
    `sector` VARCHAR(100) NOT NULL,
    `project_type` VARCHAR(100) NOT NULL DEFAULT 'Afforestation / Reforestation',
    `standard_id` INT UNSIGNED NULL,
    `applicable_program` VARCHAR(100) NOT NULL DEFAULT 'Verra VCS',
    `methodology_code` VARCHAR(100) NOT NULL,
    `methodology_version` VARCHAR(50) NOT NULL DEFAULT '1.0',
    `registry_reference` VARCHAR(100) NULL,
    `service_type` ENUM('validation', 'verification', 'combined') NOT NULL DEFAULT 'verification',
    `monitoring_start` DATE NULL,
    `monitoring_end` DATE NULL,
    `project_manager_id` INT UNSIGNED NULL,
    `lead_auditor_id` INT UNSIGNED NULL,
    `technical_reviewer_id` INT UNSIGNED NULL,
    `decision_maker_id` INT UNSIGNED NULL,
    `current_stage` ENUM(
        'intake',
        'eligibility_review',
        'contract_setup',
        'document_collection',
        'desk_review',
        'site_audit',
        'findings_corrective',
        'technical_review',
        'final_decision',
        'report_issuance',
        'monitoring_closed'
    ) NOT NULL DEFAULT 'intake',
    `stage_status` ENUM('in_progress', 'pending_client', 'under_review', 'approved', 'revisions_requested', 'on_hold') NOT NULL DEFAULT 'in_progress',
    `description` TEXT NULL,
    `target_ghg_reductions_tco2e` DECIMAL(15,2) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`client_organization_id`) REFERENCES `client_organizations`(`id`) ON DELETE RESTRICT,
    FOREIGN KEY (`standard_id`) REFERENCES `standards_methodologies`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`project_manager_id`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`lead_auditor_id`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`technical_reviewer_id`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`decision_maker_id`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    INDEX `idx_cp_code` (`project_code`),
    INDEX `idx_cp_client` (`client_organization_id`),
    INDEX `idx_cp_stage` (`current_stage`),
    INDEX `idx_cp_service` (`service_type`),
    INDEX `idx_cp_lead` (`lead_auditor_id`),
    INDEX `idx_cp_tech` (`technical_reviewer_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 6. Carbon Project Workflow History & Stage Transitions
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `carbon_project_workflow_history` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `project_id` INT UNSIGNED NOT NULL,
    `from_stage` VARCHAR(50) NOT NULL,
    `to_stage` VARCHAR(50) NOT NULL,
    `from_status` VARCHAR(50) NULL,
    `to_status` VARCHAR(50) NULL,
    `transitioned_by` INT UNSIGNED NULL,
    `reason` TEXT NOT NULL,
    `metadata` JSON NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`project_id`) REFERENCES `carbon_projects`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`transitioned_by`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    INDEX `idx_cpwh_project` (`project_id`),
    INDEX `idx_cpwh_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 7. Carbon Project Evidence & Document Registry
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `carbon_project_documents` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `project_id` INT UNSIGNED NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `category` ENUM(
        'pdd',
        'monitoring_report',
        'ghg_calculations',
        'methodology_reference',
        'site_visit_evidence',
        'audit_checklist',
        'finding_response',
        'corrective_action_evidence',
        'technical_review_record',
        'draft_report',
        'final_report',
        'contract_engagement'
    ) NOT NULL,
    `confidentiality` ENUM('public', 'client_restricted', 'internal_only') NOT NULL DEFAULT 'client_restricted',
    `current_version` VARCHAR(20) NOT NULL DEFAULT '1.0',
    `status` ENUM('requested', 'uploaded', 'under_review', 'accepted', 'rejected', 'superseded') NOT NULL DEFAULT 'uploaded',
    `due_date` DATE NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`project_id`) REFERENCES `carbon_projects`(`id`) ON DELETE CASCADE,
    INDEX `idx_cpd_project` (`project_id`),
    INDEX `idx_cpd_category` (`category`),
    INDEX `idx_cpd_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 8. Document Version History & SHA-256 Hashes
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `carbon_document_versions` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `document_id` INT UNSIGNED NOT NULL,
    `version_number` VARCHAR(20) NOT NULL, -- e.g. '1.0', '1.1'
    `file_path` VARCHAR(500) NOT NULL,
    `filename` VARCHAR(255) NOT NULL,
    `mime_type` VARCHAR(100) NOT NULL,
    `file_size` INT UNSIGNED NOT NULL,
    `sha256_hash` CHAR(64) NOT NULL,
    `uploaded_by` INT UNSIGNED NULL,
    `review_status` ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
    `reviewer_notes` TEXT NULL,
    `reviewed_by` INT UNSIGNED NULL,
    `reviewed_at` TIMESTAMP NULL DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`document_id`) REFERENCES `carbon_project_documents`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`uploaded_by`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`reviewed_by`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    INDEX `idx_cdv_doc` (`document_id`),
    INDEX `idx_cdv_hash` (`sha256_hash`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 9. Audit Planning & Schedules (Site Visits & Remote Audits)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `audit_schedules` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `project_id` INT UNSIGNED NOT NULL,
    `audit_title` VARCHAR(255) NOT NULL,
    `audit_type` ENUM('on_site', 'remote', 'hybrid') NOT NULL DEFAULT 'on_site',
    `lead_auditor_id` INT UNSIGNED NOT NULL,
    `start_date` DATE NOT NULL,
    `end_date` DATE NOT NULL,
    `location` VARCHAR(255) NULL,
    `scope_objectives` TEXT NOT NULL,
    `status` ENUM('scheduled', 'in_progress', 'completed', 'rescheduled', 'cancelled') NOT NULL DEFAULT 'scheduled',
    `meeting_notes` LONGTEXT NULL,
    `reschedule_reason` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`project_id`) REFERENCES `carbon_projects`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`lead_auditor_id`) REFERENCES `admin_users`(`id`) ON DELETE RESTRICT,
    INDEX `idx_as_project` (`project_id`),
    INDEX `idx_as_lead` (`lead_auditor_id`),
    INDEX `idx_as_dates` (`start_date`, `end_date`),
    INDEX `idx_as_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 10. Findings & Corrective Action Requests (CAR / CL / FAR / NIR)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `carbon_project_findings` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `project_id` INT UNSIGNED NOT NULL,
    `finding_code` VARCHAR(50) NOT NULL, -- e.g. 'CAR-01', 'CL-02', 'FAR-01'
    `category` ENUM('CAR', 'CL', 'FAR', 'NIR') NOT NULL DEFAULT 'CAR',
    `standard_reference` VARCHAR(200) NOT NULL,
    `description` TEXT NOT NULL,
    `evidence_reference` VARCHAR(255) NULL,
    `severity` ENUM('critical', 'major', 'minor', 'observation') NOT NULL DEFAULT 'major',
    `status` ENUM('draft', 'issued', 'client_responded', 'clarification_needed', 'accepted', 'closed') NOT NULL DEFAULT 'issued',
    `due_date` DATE NOT NULL,
    `client_response` TEXT NULL,
    `response_submitted_at` TIMESTAMP NULL DEFAULT NULL,
    `response_submitted_by` INT UNSIGNED NULL,
    `reviewer_comments` TEXT NULL,
    `closure_rationale` TEXT NULL,
    `closed_by` INT UNSIGNED NULL,
    `closed_at` TIMESTAMP NULL DEFAULT NULL,
    `created_by` INT UNSIGNED NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`project_id`) REFERENCES `carbon_projects`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`created_by`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`closed_by`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    INDEX `idx_cpf_project` (`project_id`),
    INDEX `idx_cpf_cat` (`category`),
    INDEX `idx_cpf_status` (`status`),
    INDEX `idx_cpf_due` (`due_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 11. Independent Technical Reviews
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `technical_reviews` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `project_id` INT UNSIGNED NOT NULL,
    `reviewer_id` INT UNSIGNED NOT NULL,
    `review_round` INT UNSIGNED NOT NULL DEFAULT 1,
    `status` ENUM('assigned', 'in_progress', 'revisions_requested', 'approved', 'rejected') NOT NULL DEFAULT 'assigned',
    `conflict_of_interest_cleared` BOOLEAN NOT NULL DEFAULT FALSE,
    `conflict_notes` TEXT NULL,
    `checklist_data` JSON NULL,
    `review_summary` TEXT NULL,
    `rejection_reason` TEXT NULL,
    `signed_off_at` TIMESTAMP NULL DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`project_id`) REFERENCES `carbon_projects`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`reviewer_id`) REFERENCES `admin_users`(`id`) ON DELETE RESTRICT,
    INDEX `idx_tr_project` (`project_id`),
    INDEX `idx_tr_reviewer` (`reviewer_id`),
    INDEX `idx_tr_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 12. Verification & Validation Reports (Authorized Decision Issuance)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `verification_reports` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `project_id` INT UNSIGNED NOT NULL,
    `report_type` ENUM('validation', 'verification', 'combined') NOT NULL DEFAULT 'verification',
    `report_number` VARCHAR(100) NOT NULL UNIQUE, -- e.g. 'AG-VR-2026-004'
    `version` VARCHAR(20) NOT NULL DEFAULT '1.0',
    `status` ENUM('draft', 'under_review', 'approved', 'issued', 'superseded') NOT NULL DEFAULT 'draft',
    `decision_statement` ENUM('positive_opinion', 'negative_opinion', 'disclaimer') NOT NULL DEFAULT 'positive_opinion',
    `decision_rationale` TEXT NOT NULL,
    `verified_ghg_reductions_tco2e` DECIMAL(15,2) NULL,
    `issued_at` TIMESTAMP NULL DEFAULT NULL,
    `signatory_id` INT UNSIGNED NULL,
    `file_path` VARCHAR(500) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`project_id`) REFERENCES `carbon_projects`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`signatory_id`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL,
    INDEX `idx_vr_project` (`project_id`),
    INDEX `idx_vr_number` (`report_number`),
    INDEX `idx_vr_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 13. In-App User Notifications Center
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `user_notifications` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT UNSIGNED NOT NULL,
    `title` VARCHAR(200) NOT NULL,
    `message` TEXT NOT NULL,
    `link` VARCHAR(255) NULL,
    `type` ENUM('info', 'warning', 'urgent', 'success') NOT NULL DEFAULT 'info',
    `is_read` BOOLEAN NOT NULL DEFAULT FALSE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `admin_users`(`id`) ON DELETE CASCADE,
    INDEX `idx_un_user_read` (`user_id`, `is_read`),
    INDEX `idx_un_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 14. Record Migration Execution
-- ------------------------------------------------------------------------------
INSERT INTO `migrations` (`migration`, `batch`) 
VALUES ('002_carbon_assurance_schema.sql', 2)
ON DUPLICATE KEY UPDATE `batch` = VALUES(`batch`);

SET FOREIGN_KEY_CHECKS = 1;
