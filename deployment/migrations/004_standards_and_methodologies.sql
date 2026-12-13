-- ============================================================================
-- Migration: 004_standards_and_methodologies.sql
-- Carbon Assurance Standards, Methodologies & Sectoral Scopes Reference Matrix
-- Benchmark: Earthood, Verra, Gold Standard, UNFCCC CDM, ISO 14065
-- ============================================================================

CREATE TABLE IF NOT EXISTS `assurance_standards` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `code` VARCHAR(50) NOT NULL UNIQUE,
    `name` VARCHAR(150) NOT NULL,
    `governing_body` VARCHAR(150) NOT NULL,
    `accreditation_status` ENUM('active', 'provisional', 'in_application', 'inactive') NOT NULL DEFAULT 'active',
    `official_url` VARCHAR(255) NULL,
    `documentation_version` VARCHAR(50) NULL,
    `description` TEXT NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `assurance_methodologies` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `standard_id` INT NOT NULL,
    `code` VARCHAR(50) NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `sectoral_scope` VARCHAR(100) NOT NULL,
    `version` VARCHAR(50) NOT NULL DEFAULT '1.0',
    `applicability_summary` TEXT NULL,
    `monitoring_frequency` VARCHAR(100) NOT NULL DEFAULT 'Annual',
    `additionality_tool` VARCHAR(150) NULL,
    `baseline_approach` VARCHAR(150) NULL,
    `status` ENUM('active', 'superseded', 'under_development', 'withdrawn') NOT NULL DEFAULT 'active',
    `reference_url` VARCHAR(255) NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_meth_standard` (`standard_id`),
    INDEX `idx_meth_code` (`code`),
    INDEX `idx_meth_scope` (`sectoral_scope`),
    CONSTRAINT `fk_meth_standard` FOREIGN KEY (`standard_id`) REFERENCES `assurance_standards` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- Seed Standards
-- ============================================================================
INSERT INTO `assurance_standards` (`code`, `name`, `governing_body`, `accreditation_status`, `official_url`, `documentation_version`, `description`)
VALUES
('VCS', 'Verified Carbon Standard (VCS)', 'Verra', 'active', 'https://verra.org/programs/verified-carbon-standard/', 'v4.5', 'The world’s most widely used greenhouse gas crediting program, certifying emissions reductions and removals across energy, forestry, agriculture, and industrial systems.'),
('GS4GG', 'Gold Standard for the Global Goals', 'Gold Standard Foundation', 'active', 'https://www.goldstandard.org/', 'v2.2', 'Rigorous certification standard maximizing verified impact toward climate action and the UN Sustainable Development Goals (SDGs).'),
('CDM', 'Clean Development Mechanism (UNFCCC / Article 6.4)', 'UNFCCC Executive Board', 'active', 'https://cdm.unfccc.int/', 'CP2 / A6.4', 'Kyoto Protocol and Paris Agreement Article 6 mechanism establishing standardized baseline methodologies for developing nations.'),
('GCC', 'Global Carbon Council', 'Global Carbon Council (MENA / Global)', 'active', 'https://www.globalcarboncouncil.com/', 'v3.1', 'First international voluntary carbon offset program in the Global South originating in the MENA region with rigorous sustainability criteria.'),
('ISO_14064', 'ISO 14064-2 / 14064-3 GHG Protocol', 'International Organization for Standardization (ISO)', 'active', 'https://www.iso.org/standard/66453.html', '2019 Edition', 'Global consensus specifications for the quantification, monitoring, validation and verification of project and organizational GHG assertions.'),
('ISO_14065', 'ISO 14065 VVB Accreditation Standard', 'International Accreditation Forum (IAF) / ISO', 'active', 'https://www.iso.org/standard/74257.html', '2020 Edition', 'General principles and requirements for bodies validating and verifying environmental information, ensuring independence, competence and integrity.')
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- ============================================================================
-- Seed Methodologies
-- ============================================================================
INSERT INTO `assurance_methodologies` (`standard_id`, `code`, `title`, `sectoral_scope`, `version`, `applicability_summary`, `monitoring_frequency`, `additionality_tool`, `baseline_approach`, `status`, `reference_url`)
SELECT id, 'VM0007', 'REDD+ Methodology Framework (RMF)', 'Scope 14: AFOLU', 'v1.6', 'Applicable to reducing emissions from planned and unplanned deforestation and degradation across tropical and temperate biomes with strict leakage and non-permanence buffer deductions.', 'Biennial / Continuous Remote Sensing', 'VT0001 Tool for Demonstration of Additionality', 'Historical Deforestation Reference Level (FREL)', 'active', 'https://verra.org/methodologies/vm0007-redd-methodology-framework-v1-6/'
FROM `assurance_standards` WHERE `code` = 'VCS'
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

INSERT INTO `assurance_methodologies` (`standard_id`, `code`, `title`, `sectoral_scope`, `version`, `applicability_summary`, `monitoring_frequency`, `additionality_tool`, `baseline_approach`, `status`, `reference_url`)
SELECT id, 'VM0042', 'Improved Agricultural Land Management (ALM)', 'Scope 14: AFOLU', 'v2.0', 'Quantifies greenhouse gas emission reductions and soil carbon removals from enhanced agricultural management practices including reduced tillage and cover cropping.', 'Annual soil sampling & biogeochemical modeling', 'VCS Additionality of Agricultural Practices', 'Dynamic Control-Plot & Process Model Baseline', 'active', 'https://verra.org/methodologies/vm0042-methodology-for-improved-agricultural-land-management-v2-0/'
FROM `assurance_standards` WHERE `code` = 'VCS'
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

INSERT INTO `assurance_methodologies` (`standard_id`, `code`, `title`, `sectoral_scope`, `version`, `applicability_summary`, `monitoring_frequency`, `additionality_tool`, `baseline_approach`, `status`, `reference_url`)
SELECT id, 'VM0033', 'Methodology for Tidal Wetland and Seagrass Restoration', 'Scope 14: AFOLU (Blue Carbon)', 'v2.1', 'Applicable to mangrove, tidal marsh, and seagrass restoration projects sequestering soil organic carbon and reducing methane emissions.', 'Every 3-5 years for soil carbon; Annual for biomass', 'VCS Blue Carbon Additionality Matrix', 'Tidal Wetland Baseline Inundation Level', 'active', 'https://verra.org/methodologies/vm0033-methodology-for-tidal-wetland-and-seagrass-restoration-v2-1/'
FROM `assurance_standards` WHERE `code` = 'VCS'
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

INSERT INTO `assurance_methodologies` (`standard_id`, `code`, `title`, `sectoral_scope`, `version`, `applicability_summary`, `monitoring_frequency`, `additionality_tool`, `baseline_approach`, `status`, `reference_url`)
SELECT id, 'ACM0002', 'Grid-Connected Electricity Generation from Renewable Sources', 'Scope 1: Energy (Renewable)', 'v21.0', 'Large-scale hydro, wind, solar PV, geothermal and wave power plants feeding directly into national and regional transmission networks.', 'Continuous revenue meter integration (Annual audit)', 'Tool 01 / Tool 02 (Investment Analysis & Barrier Analysis)', 'Combined Margin (Operating Margin + Build Margin)', 'active', 'https://cdm.unfccc.int/methodologies/DB/ACM0002'
FROM `assurance_standards` WHERE `code` = 'CDM'
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

INSERT INTO `assurance_methodologies` (`standard_id`, `code`, `title`, `sectoral_scope`, `version`, `applicability_summary`, `monitoring_frequency`, `additionality_tool`, `baseline_approach`, `status`, `reference_url`)
SELECT id, 'AMS-III.D', 'Methane Recovery in Animal Waste Management Systems', 'Scope 13: Waste & Agriculture', 'v19.0', 'Applicable to anaerobic digesters capturing and flaring or utilizing biogas from livestock manure management.', 'Continuous gas flow & flare temperature telemetry', 'Small-scale Additionality Tool 21', 'Anaerobic Lagoon Methane Potential (MCF)', 'active', 'https://cdm.unfccc.int/methodologies/DB/AMS-III.D'
FROM `assurance_standards` WHERE `code` = 'CDM'
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

INSERT INTO `assurance_methodologies` (`standard_id`, `code`, `title`, `sectoral_scope`, `version`, `applicability_summary`, `monitoring_frequency`, `additionality_tool`, `baseline_approach`, `status`, `reference_url`)
SELECT id, 'GS-TPDDCEC', 'Technologies and Practices to Displace Decentralized Thermal Energy', 'Scope 3: Energy Demand', 'v4.0', 'Clean cookstove distribution, safe water filtering devices, and biodigesters replacing non-renewable biomass in rural communities.', 'Annual kitchen survey & device usage monitoring', 'Gold Standard SDG Additionality Framework', 'Woodfuel consumption per capita (KPT baseline)', 'active', 'https://www.goldstandard.org/our-work/methodologies'
FROM `assurance_standards` WHERE `code` = 'GS4GG'
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

INSERT INTO `assurance_methodologies` (`standard_id`, `code`, `title`, `sectoral_scope`, `version`, `applicability_summary`, `monitoring_frequency`, `additionality_tool`, `baseline_approach`, `status`, `reference_url`)
SELECT id, 'GCCM001', 'Renewable Energy Generation Connected to the Grid', 'Scope 1: Energy (Renewable)', 'v3.0', 'Applies to greenfield utility solar, wind, and run-of-river hydro projects connecting to interconnected electricity grids in MENA and Asia.', 'Annual automated settlement telemetry', 'GCC Positive List / Financial Additionality', 'Standardized Regional Grid Emission Factor', 'active', 'https://www.globalcarboncouncil.com/methodologies/'
FROM `assurance_standards` WHERE `code` = 'GCC'
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);
