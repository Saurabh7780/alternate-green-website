-- ==============================================================================
-- Alternate Green — Content Migration Targeted Rollback Script
-- Purpose: Safely removes only records imported during client content migration,
--          preserving all live customer contact inquiries, job applications,
--          uploaded media assets, and newly created custom CMS pages.
-- Target Hosting: Hostinger MariaDB 10.11+ / MySQL 8.0+
-- ==============================================================================

SET FOREIGN_KEY_CHECKS = 0;
START TRANSACTION;

-- 1. Remove Migrated Articles (by exact client slugs)
DELETE FROM `article_categories`
WHERE `article_id` IN (
    SELECT `id` FROM `articles` WHERE `slug` IN (
        'nature-based-solutions-healthier-planet',
        'nature-based-solutions-net-zero',
        'complete-guide-carbon-credits-2024',
        '5-ways-businesses-accelerate-climate-action',
        'soil-carbon-regenerative-agriculture',
        'article-6-paris-agreement-audit-readiness',
        'alternate-green-accreditation-expansion'
    )
);

DELETE FROM `articles`
WHERE `slug` IN (
    'nature-based-solutions-healthier-planet',
    'nature-based-solutions-net-zero',
    'complete-guide-carbon-credits-2024',
    '5-ways-businesses-accelerate-climate-action',
    'soil-carbon-regenerative-agriculture',
    'article-6-paris-agreement-audit-readiness',
    'alternate-green-accreditation-expansion'
);

-- 2. Remove Migrated Categories (only if no custom articles remain)
DELETE FROM `categories`
WHERE `slug` IN (
    'sustainability',
    'clean-energy',
    'climate-action',
    'agriculture',
    'carbon-credits',
    'company-news'
) AND `id` NOT IN (SELECT DISTINCT `category_id` FROM `article_categories`);

-- 3. Remove Migrated Projects
DELETE FROM `projects`
WHERE `slug` IN (
    '250-mw-grid-connected-solar-pv-park',
    'coastal-mangrove-restoration-blue-carbon',
    'agricultural-biomass-cogeneration-facility',
    'regenerative-agriculture-soil-carbon-protocol',
    '150-mw-offshore-wind-power-verification',
    'industrial-cement-kiln-waste-heat-recovery'
);

-- 4. Remove Migrated Services
DELETE FROM `services`
WHERE `slug` IN (
    'climate-change-carbon',
    'esg-sustainability',
    'net-zero-decarbonization',
    'agriculture-fpo',
    'environmental-due-diligence',
    'energy-audits',
    'carbon-credits'
);

-- 5. Remove Migrated Team Members
DELETE FROM `team_members`
WHERE `name` IN (
    'Kaviraj Singh',
    'Dr. Ashok Kumar',
    'Priyanka Sharma',
    'Marcus Vance',
    'Er. Rajesh Mathur',
    'Dr. Aruna Sen',
    'Tariq Al-Mansoor'
);

-- 6. Remove Migrated Career Openings (only if no applications submitted)
DELETE FROM `job_openings`
WHERE `slug` IN (
    'senior-lead-greenhouse-gas-auditor',
    'afolu-forestry-carbon-specialist',
    'esg-brsr-assurance-consultant',
    'carbon-market-technical-analyst'
) AND `id` NOT IN (SELECT DISTINCT `job_opening_id` FROM `job_applications`);

-- 7. Remove Migrated Navigation Items
DELETE FROM `navigation_items`
WHERE `menu_location` IN ('header', 'footer_services', 'footer_company');

-- 8. Reset Standard Site Settings to Default
DELETE FROM `site_settings`
WHERE `setting_key` IN (
    'site_name',
    'site_tagline',
    'contact_email',
    'support_phone',
    'headquarters_address',
    'middle_east_address',
    'europe_address',
    'accreditation_summary',
    'meta_default_title',
    'meta_default_description',
    'social_linkedin',
    'social_twitter'
);

COMMIT;
SET FOREIGN_KEY_CHECKS = 1;
