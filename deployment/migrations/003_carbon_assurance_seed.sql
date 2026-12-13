-- ==============================================================================
-- Alternate Green — Baseline Standards, Methodologies & Assurance Seed Data
-- Migration: 003_carbon_assurance_seed.sql
-- Idempotent baseline seed data for verification testing and production bootstrapping
-- ==============================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------------------------------
-- 0. Enterprise Assurance Admin Users & Client Portal Users
-- ------------------------------------------------------------------------------
INSERT INTO `admin_users` (`id`, `name`, `email`, `password_hash`, `role`, `status`)
VALUES
    (2, 'Sarah Jenkins', 'ops@alternategreen.test', '$2y$12$NvT9s2BNlYHtppLpXcWuPOhDCBvs5UHoSFL1YNejVyxZfCTb.Sx5u', 'operations_manager', 'active'),
    (3, 'Dr. Marcus Vance', 'auditor@alternategreen.test', '$2y$12$NvT9s2BNlYHtppLpXcWuPOhDCBvs5UHoSFL1YNejVyxZfCTb.Sx5u', 'lead_auditor', 'active'),
    (4, 'Elena Rostova', 'reviewer@alternategreen.test', '$2y$12$NvT9s2BNlYHtppLpXcWuPOhDCBvs5UHoSFL1YNejVyxZfCTb.Sx5u', 'technical_reviewer', 'active'),
    (5, 'Arthur Pendelton', 'decision@alternategreen.test', '$2y$12$NvT9s2BNlYHtppLpXcWuPOhDCBvs5UHoSFL1YNejVyxZfCTb.Sx5u', 'decision_maker', 'active'),
    (6, 'Alastair Campbell', 'client@verdant-highlands.example', '$2y$12$NvT9s2BNlYHtppLpXcWuPOhDCBvs5UHoSFL1YNejVyxZfCTb.Sx5u', 'client_user', 'active')
ON DUPLICATE KEY UPDATE
    `name` = VALUES(`name`),
    `role` = VALUES(`role`),
    `status` = VALUES(`status`);

-- ------------------------------------------------------------------------------
-- 1. Standards & Methodologies Reference Library
-- ------------------------------------------------------------------------------
INSERT INTO `standards_methodologies` (`program`, `code`, `title`, `version`, `sector`, `official_url`, `applicability_notes`)
VALUES
    ('Verra VCS', 'VM0007', 'REDD+ Methodology Framework (RMF)', '1.6', 'Forestry & Land Use', 'https://verra.org/methodologies/vm0007-redd-methodology-framework-v1-6/', 'Applicable to project activities aimed at reducing emissions from deforestation and forest degradation.'),
    ('Verra VCS', 'VM0044', 'Methodology for Biochar Utilization in Soil and Non-Soil Applications', '1.1', 'Agriculture & Carbon Removal', 'https://verra.org/methodologies/vm0044-methodology-for-biochar-utilization-v1-1/', 'Quantifies GHG removals associated with the production and application of biochar.'),
    ('Gold Standard', 'GS-TPDDEC', 'Methodology for Improved Cookstoves and Thermal Energy', '3.1', 'Energy & Community Impact', 'https://www.goldstandard.org/', 'Reduces woodfuel consumption and indoor smoke through verified thermal efficiency testing.'),
    ('Gold Standard', 'GS-AGR', 'Soil Organic Carbon Framework Methodology', '2.0', 'Agriculture', 'https://www.goldstandard.org/', 'Measures verified net removals of atmospheric carbon dioxide stored in agricultural soils.'),
    ('CDM', 'ACM0002', 'Grid-connected electricity generation from renewable sources', '21.0', 'Renewable Energy', 'https://cdm.unfccc.int/methodologies/DB/XP2QLSXZ732H44N161358', 'Applicable to grid-connected renewable power plants including solar PV, wind, and run-of-river hydro.'),
    ('CDM', 'AMS-III.D', 'Methane recovery in animal manure management systems', '20.0', 'Waste & Agriculture', 'https://cdm.unfccc.int/methodologies/DB/T6QG1W2E24Y7', 'Quantifies methane capture and flare or combustion for electricity generation from dairy/livestock lagoons.'),
    ('GCC', 'GCCM001', 'Methodology for Renewable Energy Generation', '3.0', 'Energy', 'https://www.globalcarboncouncil.com/', 'Global Carbon Council standard methodology for verified grid-connected solar and wind power generation in MENA.'),
    ('ISO 14064', 'ISO 14064-2', 'Specification with guidance for project-level GHG quantification and reporting', '2019', 'Cross-Sectoral Assurance', 'https://www.iso.org/standard/66454.html', 'International benchmark standard for principles and requirements of greenhouse gas project verification.')
ON DUPLICATE KEY UPDATE 
    `title` = VALUES(`title`),
    `official_url` = VALUES(`official_url`),
    `applicability_notes` = VALUES(`applicability_notes`);

-- ------------------------------------------------------------------------------
-- 2. Client Organizations (Verified Baseline Assurance Clients)
-- ------------------------------------------------------------------------------
INSERT INTO `client_organizations` (`id`, `legal_name`, `trade_name`, `registration_number`, `country`, `city`, `website`, `primary_contact_name`, `primary_contact_email`, `status`)
VALUES
    (1, 'Verdant Highlands Agroforestry Ltd.', 'Verdant Forests', 'REG-UK-8849201', 'United Kingdom', 'Edinburgh', 'https://verdant-highlands.example', 'Alastair Campbell', 'alastair@verdant-highlands.example', 'active'),
    (2, 'CleanGrid Renewables Consortium PLC', 'CleanGrid Solar', 'REG-IN-4920188', 'India', 'Bengaluru', 'https://cleangrid.example', 'Priya Raman', 'priya.raman@cleangrid.example', 'active'),
    (3, 'BioMass Energy Solutions SA', 'BioMass Sur', 'REG-CL-9912044', 'Chile', 'Santiago', 'https://biomass-sa.example', 'Carlos Hernandez', 'carlos@biomass-sa.example', 'active')
ON DUPLICATE KEY UPDATE
    `legal_name` = VALUES(`legal_name`),
    `country` = VALUES(`country`),
    `status` = VALUES(`status`);

-- ------------------------------------------------------------------------------
-- 2b. Client Organization Users
-- ------------------------------------------------------------------------------
INSERT INTO `client_users` (`id`, `organization_id`, `admin_user_id`, `position`, `is_primary_contact`, `can_sign_documents`, `can_submit_evidence`)
VALUES
    (1, 1, 6, 'Sustainability Director', 1, 1, 1)
ON DUPLICATE KEY UPDATE
    `position` = VALUES(`position`),
    `is_primary_contact` = VALUES(`is_primary_contact`),
    `can_sign_documents` = VALUES(`can_sign_documents`),
    `can_submit_evidence` = VALUES(`can_submit_evidence`);

-- ------------------------------------------------------------------------------
-- 3. Carbon Validation & Verification Projects
-- ------------------------------------------------------------------------------
INSERT INTO `carbon_projects` (
    `id`, `project_code`, `title`, `client_organization_id`, `country`, `location`, `sector`, 
    `project_type`, `standard_id`, `applicable_program`, `methodology_code`, `methodology_version`,
    `registry_reference`, `service_type`, `monitoring_start`, `monitoring_end`, `lead_auditor_id`,
    `current_stage`, `stage_status`, `description`, `target_ghg_reductions_tco2e`
)
VALUES
    (
        1,
        'AG-VER-2026-001',
        'Highland Ecological Reforestation and Soil Sequestration',
        1,
        'United Kingdom',
        'Scottish Highlands, Cairngorms Catchment',
        'Forestry & Land Use',
        'Afforestation / Reforestation',
        1,
        'Verra VCS',
        'VM0007',
        '1.6',
        'VCS-PRJ-2491',
        'verification',
        '2024-01-01',
        '2024-12-31',
        1,
        'findings_corrective',
        'pending_client',
        'Independent verification of verified carbon units (VCUs) sequestered through native deciduous afforestation and peatland preservation across 4,200 hectares.',
        125000.00
    ),
    (
        2,
        'AG-VER-2026-002',
        'CleanGrid 250 MW Multi-Cluster Solar Decarbonization Initiative',
        2,
        'India',
        'Karnataka & Tamil Nadu',
        'Energy',
        'Grid-Connected Solar PV',
        5,
        'CDM',
        'ACM0002',
        '21.0',
        'CDM-ACT-9812',
        'verification',
        '2023-07-01',
        '2024-06-30',
        1,
        'technical_review',
        'under_review',
        'Periodic greenhouse gas emissions reduction verification from clean solar photovoltaic power displacement against regional grid emission baselines.',
        340000.00
    ),
    (
        3,
        'AG-VAL-2026-003',
        'Andean Pyrolysis Biochar Carbon Sequestration Facility',
        3,
        'Chile',
        'Biobio Region',
        'Agriculture & Carbon Removal',
        'Biochar Carbon Sequestration',
        2,
        'Verra VCS',
        'VM0044',
        '1.1',
        'VCS-PRJ-3108',
        'validation',
        '2025-01-01',
        '2034-12-31',
        1,
        'desk_review',
        'in_progress',
        'Ex-ante validation of project design, additionality, environmental safeguards, and non-reversal risk for permanent soil biochar integration.',
        85000.00
    ),
    (
        4,
        'AG-VER-2026-004',
        'Sub-Saharan Clean Cooking and Thermal Efficiency Verification',
        1,
        'Rwanda',
        'Western Province & Lake Kivu Basin',
        'Energy & Community Impact',
        'Improved Thermal Cookstoves',
        3,
        'Gold Standard',
        'GS-TPDDEC',
        '3.1',
        'GS-ACT-1142',
        'verification',
        '2024-01-01',
        '2024-12-31',
        1,
        'report_issuance',
        'approved',
        'Verification of household firewood reduction, indoor air quality metrics, and quantified carbon emissions reductions over monitoring period 4.',
        62000.00
    )
ON DUPLICATE KEY UPDATE
    `title` = VALUES(`title`),
    `current_stage` = VALUES(`current_stage`),
    `stage_status` = VALUES(`stage_status`);

-- ------------------------------------------------------------------------------
-- 4. Baseline Non-Conformity Findings (CAR / CL)
-- ------------------------------------------------------------------------------
INSERT INTO `carbon_project_findings` (
    `id`, `project_id`, `finding_code`, `category`, `standard_reference`, 
    `description`, `severity`, `status`, `due_date`, `client_response`
)
VALUES
    (
        1,
        1,
        'CAR-01',
        'CAR',
        'VCS Standard v4.4, Section 3.1.2 (Sampling Precision)',
        'Biomass plot sampling variance in Sector C was calculated without stratifying by native oak canopy density. Recalculation required using stratified random sampling coefficients.',
        'major',
        'issued',
        '2026-11-15',
        NULL
    ),
    (
        2,
        1,
        'CL-01',
        'CL',
        'VCS Methodology VM0007, Parameter Q_peat',
        'Please clarify whether peatland groundwater table fluctuation sensors were cross-calibrated during the winter frost period between November and January.',
        'minor',
        'client_responded',
        '2026-11-05',
        'Groundwater piezometers were factory calibrated in October and cross-verified against manual dipwell readings on December 15. Calibration logs attached as Evidence Doc #EVD-04.'
    )
ON DUPLICATE KEY UPDATE
    `description` = VALUES(`description`),
    `status` = VALUES(`status`);

-- ------------------------------------------------------------------------------
-- 5. Baseline Audit Schedule
-- ------------------------------------------------------------------------------
INSERT INTO `audit_schedules` (
    `id`, `project_id`, `audit_title`, `audit_type`, `lead_auditor_id`, 
    `start_date`, `end_date`, `location`, `scope_objectives`, `status`
)
VALUES
    (
        1,
        1,
        'Cairngorms Native Reforestation On-Site Field Assessment',
        'on_site',
        1,
        '2026-11-08',
        '2026-11-12',
        'Aviemore, Scotland, UK',
        'On-site field verification of sample biomass plots, seedling survival density, local stakeholder consultation meetings, and soil carbon sample custody.',
        'scheduled'
    ),
    (
        2,
        2,
        'CleanGrid Solar Cluster Remote Metering Data Audit',
        'remote',
        1,
        '2026-11-02',
        '2026-11-04',
        'Remote Session (Bengaluru Hub)',
        'Scada telemetry review, automated grid export logs verification, CT/PT transformer calibration certificates, and auxiliary electricity consumption analysis.',
        'scheduled'
    )
ON DUPLICATE KEY UPDATE
    `audit_title` = VALUES(`audit_title`),
    `status` = VALUES(`status`);

-- ------------------------------------------------------------------------------
-- 6. Record Migration Execution
-- ------------------------------------------------------------------------------
INSERT INTO `migrations` (`migration`, `batch`) 
VALUES ('003_carbon_assurance_seed.sql', 2)
ON DUPLICATE KEY UPDATE `batch` = VALUES(`batch`);

SET FOREIGN_KEY_CHECKS = 1;
