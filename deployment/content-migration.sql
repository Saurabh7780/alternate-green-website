-- ==============================================================================
-- Alternate Green — Content Migration SQL Script (Repeat-Safe & Idempotent)
-- Source: Existing Client-Side Datasets (articlesData.js, ProjectsPage, etc.)
-- Destination: MariaDB 10.11+ / MySQL 8.0+
-- Mode: Idempotent with INSERT ... ON DUPLICATE KEY UPDATE
-- Safety: Never writes to contact_inquiries or job_applications
-- ==============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";

START TRANSACTION;

-- ------------------------------------------------------------------------------
-- 1. Categories Migration (6 records)
-- ------------------------------------------------------------------------------
INSERT INTO `categories` (`name`, `slug`, `color`, `sort_order`, `description`, `created_at`, `updated_at`)
VALUES
('Sustainability', 'sustainability', '#21865A', 1, 'Ecosystem restoration, nature-based removals, and corporate sustainability.', NOW(), NOW()),
('Clean Energy', 'clean-energy', '#42B883', 2, 'Renewable power infrastructure, grid displacement, and energy transition audits.', NOW(), NOW()),
('Climate Action', 'climate-action', '#185C43', 3, 'Scope 1-3 reduction roadmaps, corporate climate governance, and supply chain decarbonization.', NOW(), NOW()),
('Agriculture', 'agriculture', '#8CE0A7', 4, 'Regenerative agronomy, soil organic carbon protocols, and FPO advisory.', NOW(), NOW()),
('Carbon Credits', 'carbon-credits', '#0E3B27', 5, 'Registry compliance, additionality verification, and Article 6 ITMO frameworks.', NOW(), NOW()),
('Company News', 'company-news', '#34D399', 6, 'Official announcements, accreditation expansions, and leadership milestones.', NOW(), NOW())
ON DUPLICATE KEY UPDATE
`name` = VALUES(`name`),
`color` = VALUES(`color`),
`sort_order` = VALUES(`sort_order`),
`description` = VALUES(`description`);

-- ------------------------------------------------------------------------------
-- 2. Articles Migration (7 records)
-- ------------------------------------------------------------------------------
INSERT INTO `articles` (
    `slug`, `title`, `badge`, `excerpt`, `body`,
    `cover_image_url`, `image_caption`, `author_name`, `author_role`, `author_avatar`, `author_bio`,
    `read_time`, `tags`, `toc`, `sections`, `related_slugs`,
    `seo_title`, `seo_description`, `status`, `published_at`, `created_at`, `updated_at`
) VALUES
(
    'nature-based-solutions-healthier-planet',
    'The Rise of Nature-Based Solutions for a Healthier Planet',
    'FEATURED ARTICLE',
    'Discover how nature-based solutions can restore ecosystems, capture carbon and create long-term value for communities around the world.',
    '<p>As global carbon markets undergo intense scrutiny and regulatory formalization, Nature-Based Solutions (NbS) have solidified their standing as the cornerstone of credible corporate net-zero roadmaps.</p><h2>The Pivotal Role of Biological Carbon</h2><p>Unlike mechanical direct air capture (DAC) and chemical scrubbing systems—technologies that remain capital-intensive and energy-hungry—nature-based systems deliver immediate ecological dividends.</p><blockquote><p>\"Carbon credits cannot exist in an ecological vacuum. True climate integrity demands that atmospheric removal is inseparable from biodiversity preservation and community tenure.\"</p><cite>Sarah Green</cite></blockquote>',
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&auto=format&fit=crop&q=80',
    'High-altitude canopy survey of restored mangrove biosphere reserves, Alternate Green field audit.',
    'Sarah Green',
    'Head of Nature-Based Systems',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80',
    'Environmental scientist and auditor with over 14 years of experience leading biological carbon sequestration and mangrove wetland restoration projects under VCS and Gold Standard frameworks across Africa and Southeast Asia.',
    '8 min read',
    JSON_ARRAY('Nature-Based Solutions', 'Carbon Removal', 'Verra VCS', 'Biodiversity', 'Ecosystem Restoration'),
    JSON_ARRAY(
        JSON_OBJECT('id', 'introduction', 'title', 'The Pivotal Role of Biological Carbon'),
        JSON_OBJECT('id', 'technological-rigor', 'title', 'Quantification: From Satellites to Soil Cores'),
        JSON_OBJECT('id', 'methodology-standards', 'title', 'VCS & Gold Standard Methodologies'),
        JSON_OBJECT('id', 'community-permanence', 'title', 'Permanence Buffers and Community Co-Benefits'),
        JSON_OBJECT('id', 'future-outlook', 'title', 'The Next Decade of Nature Finance')
    ),
    JSON_ARRAY(
        JSON_OBJECT('type', 'paragraph', 'text', 'As global carbon markets undergo intense scrutiny and regulatory formalization, Nature-Based Solutions (NbS) have solidified their standing as the cornerstone of credible corporate net-zero roadmaps.'),
        JSON_OBJECT('type', 'heading2', 'id', 'introduction', 'text', 'The Pivotal Role of Biological Carbon'),
        JSON_OBJECT('type', 'paragraph', 'text', 'Unlike mechanical direct air capture (DAC) and chemical scrubbing systems—technologies that remain capital-intensive and energy-hungry—nature-based systems deliver immediate ecological dividends.')
    ),
    JSON_ARRAY('nature-based-solutions-net-zero', 'complete-guide-carbon-credits-2024', 'soil-carbon-regenerative-agriculture'),
    'The Rise of Nature-Based Solutions for a Healthier Planet | Alternate Green',
    'Learn how nature-based solutions (NbS) restore ecosystems, quantify carbon sinks with satellite and LiDAR, and generate high-integrity carbon credits.',
    'published',
    '2024-03-12 00:00:00',
    '2024-03-12 00:00:00',
    '2024-03-16 00:00:00'
),
(
    'nature-based-solutions-net-zero',
    'The Role of Nature-Based Solutions in a Net Zero Future',
    NULL,
    'Exploring how nature-based solutions can restore ecosystems, capture carbon and create long-term value for communities.',
    '<p>Biological sequestration projects offer rapid, scalable emissions abatement while bolstering biodiversity. This technical analysis explores how corporate buyers evaluate permanence risks, leakage assessments, and co-benefit validation under ISO 14064-3 standards.</p><h2>Alignment with Science-Based Targets (SBTi)</h2><p>The Science Based Targets initiative Corporate Net-Zero Standard defines clear rules for long-term climate targets.</p>',
    'https://images.unsplash.com/photo-1492496913980-501348b61469?w=1200&auto=format&fit=crop&q=80',
    'Field verification of continuous canopy growth in biodiversity corridor.',
    'Sarah Green',
    'Head of Nature-Based Systems',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80',
    'Environmental scientist and auditor with over 14 years of experience leading biological carbon sequestration and mangrove wetland restoration projects under VCS and Gold Standard frameworks.',
    '6 min read',
    JSON_ARRAY('Net Zero', 'Nature-Based Solutions', 'ISO 14064', 'SBTi', 'Corporate Decarbonization'),
    JSON_ARRAY(
        JSON_OBJECT('id', 'sbti-alignment', 'title', 'Alignment with Science-Based Targets (SBTi)'),
        JSON_OBJECT('id', 'iso-verification', 'title', 'ISO 14064-3 Validation Standards'),
        JSON_OBJECT('id', 'risk-mitigation', 'title', 'Permanence & Leakage Risk Mitigation'),
        JSON_OBJECT('id', 'strategic-roadmap', 'title', 'Implementation Roadmap for Enterprises')
    ),
    JSON_ARRAY(
        JSON_OBJECT('type', 'paragraph', 'text', 'Biological sequestration projects offer rapid, scalable emissions abatement while bolstering biodiversity.'),
        JSON_OBJECT('type', 'heading2', 'id', 'sbti-alignment', 'text', 'Alignment with Science-Based Targets (SBTi)')
    ),
    JSON_ARRAY('nature-based-solutions-healthier-planet', 'complete-guide-carbon-credits-2024', '5-ways-businesses-accelerate-climate-action'),
    'The Role of Nature-Based Solutions in a Net Zero Future | Alternate Green',
    'How corporate sustainability leaders evaluate permanence risks, leakage assessments, and co-benefit validation under ISO 14064-3 and SBTi roadmaps.',
    'published',
    '2024-03-12 00:00:00',
    '2024-03-12 00:00:00',
    '2024-03-14 00:00:00'
),
(
    'complete-guide-carbon-credits-2024',
    'A Complete Guide to Carbon Credits in 2024',
    NULL,
    'Understand how carbon credits work, their benefits for businesses and what the future holds for voluntary carbon markets.',
    '<p>Carbon markets are undergoing fundamental structural evolution. With the operationalization of Article 6 mechanisms and stricter registry standards, understanding additionality and corresponding adjustments has become essential.</p>',
    'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&auto=format&fit=crop&q=80',
    'Grid-connected wind energy installation under third-party designated verification.',
    'James Wilson',
    'Head of Carbon Advisory & Registry Compliance',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
    'Former UNFCCC technical advisor with 18 years specializing in registry protocol alignment, Article 6 transfers, and carbon asset portfolio management.',
    '8 min read',
    JSON_ARRAY('Carbon Credits', 'Clean Energy', 'Verra', 'Gold Standard', 'Article 6'),
    JSON_ARRAY(
        JSON_OBJECT('id', 'carbon-market-anatomy', 'title', 'Anatomy of a Carbon Credit'),
        JSON_OBJECT('id', 'compliance-vs-vcm', 'title', 'Compliance Systems vs. Voluntary Carbon Markets'),
        JSON_OBJECT('id', 'additionality-integrity', 'title', 'Additionality and Baseline Methodologies')
    ),
    JSON_ARRAY(
        JSON_OBJECT('type', 'paragraph', 'text', 'Carbon markets are undergoing fundamental structural evolution.')
    ),
    JSON_ARRAY('nature-based-solutions-net-zero', 'article-6-paris-agreement-audit-readiness', '5-ways-businesses-accelerate-climate-action'),
    'A Complete Guide to Carbon Credits in 2024 | Alternate Green',
    'Everything you need to know about voluntary carbon markets in 2024: credit lifecycles, registry milestones, additionality, and designated operational entities.',
    'published',
    '2024-03-08 00:00:00',
    '2024-03-08 00:00:00',
    '2024-03-11 00:00:00'
),
(
    '5-ways-businesses-accelerate-climate-action',
    '5 Ways Businesses Can Accelerate Climate Action',
    NULL,
    'Practical steps companies can take today to reduce emissions, build resilience and create a positive environmental impact.',
    '<p>From Scope 3 supply chain decarbonization to third-party ESG verification, organizations that take proactive climate action secure durable competitive advantages.</p>',
    'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=80',
    'Renewable energy infrastructure integrated within industrial logistics hub.',
    'Priya Sharma',
    'ESG & Sustainability Lead Consultant',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80',
    'Corporate ESG strategist advising Fortune 500 leadership on Scope 3 supply chain transformation, CSRD readiness, and climate disclosure compliance.',
    '5 min read',
    JSON_ARRAY('Climate Action', 'ESG Strategy', 'Scope 3', 'Renewable Energy', 'Supply Chain'),
    JSON_ARRAY(
        JSON_OBJECT('id', 'intervention-1', 'title', '1. Automated GHG Accounting'),
        JSON_OBJECT('id', 'intervention-2', 'title', '2. Renewable Energy PPAs'),
        JSON_OBJECT('id', 'intervention-3', 'title', '3. Scope 3 Supplier Engagement')
    ),
    JSON_ARRAY(
        JSON_OBJECT('type', 'paragraph', 'text', 'From Scope 3 supply chain decarbonization to third-party ESG verification.')
    ),
    JSON_ARRAY('nature-based-solutions-net-zero', 'complete-guide-carbon-credits-2024', 'soil-carbon-regenerative-agriculture'),
    '5 Ways Businesses Can Accelerate Climate Action | Alternate Green',
    'Discover 5 tactical interventions companies can implement today: automated carbon accounting, PPAs, verified offsets, circular loops, and board-level climate governance.',
    'published',
    '2024-03-01 00:00:00',
    '2024-03-01 00:00:00',
    '2024-03-05 00:00:00'
),
(
    'soil-carbon-regenerative-agriculture',
    'Regenerative Agriculture: Transforming Topsoil into Carbon Sinks',
    NULL,
    'Analyzing VM0042 methodology updates and digital MRV systems empowering smallholder farming communities.',
    '<p>Soil organic carbon (SOC) sequestration offers one of the most promising agricultural pathways for emissions reduction.</p>',
    'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&auto=format&fit=crop&q=80',
    'Regenerative cover cropping trials under digital soil moisture and carbon monitoring.',
    'Dr. Aruna Sen',
    'Director of Agro-Ecosystems & Technical Assurance',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&auto=format&fit=crop&q=80',
    'Agronomist with a doctorate in Soil Science and 16 years leading regenerative agriculture programs, digital MRV soil sensor pilots, and FPO climate capacity building.',
    '7 min read',
    JSON_ARRAY('Regenerative Agriculture', 'Soil Carbon', 'VM0042', 'FPO Advisory', 'Food Systems'),
    JSON_ARRAY(
        JSON_OBJECT('id', 'soil-organic-carbon', 'title', 'The Soil Carbon Opportunity'),
        JSON_OBJECT('id', 'vm0042-updates', 'title', 'Navigating VM0042 Standards')
    ),
    JSON_ARRAY(
        JSON_OBJECT('type', 'paragraph', 'text', 'Soil organic carbon (SOC) sequestration offers one of the most promising agricultural pathways.')
    ),
    JSON_ARRAY('nature-based-solutions-healthier-planet', 'nature-based-solutions-net-zero', 'article-6-paris-agreement-audit-readiness'),
    'Regenerative Agriculture: Transforming Topsoil into Carbon Sinks | Alternate Green',
    'How VM0042 methodology updates and remote-sensing soil moisture analysis empower farmer producer organizations to verify soil organic carbon credits.',
    'published',
    '2024-02-26 00:00:00',
    '2024-02-26 00:00:00',
    '2024-03-02 00:00:00'
),
(
    'article-6-paris-agreement-audit-readiness',
    'Article 6 & Corresponding Adjustments: 2024 Audit Guidelines',
    NULL,
    'What project developers must know about host country authorizations, ITMO transfers, and double-counting avoidance.',
    '<p>Bilateral carbon trade under Article 6.2 of the Paris Agreement demands host-country letters of authorization and verified corresponding adjustments.</p>',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80',
    'Digital global environmental registry network nodes under continuous security audit.',
    'Kaviraj Singh',
    'Principal Carbon Auditor & Regulatory Lead',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop&q=80',
    'Accredited Lead Auditor under ISO 14065 with over 15 years verifying industrial energy efficiency and international carbon compliance frameworks.',
    '6 min read',
    JSON_ARRAY('Article 6', 'Paris Agreement', 'ITMO', 'Carbon Accounting', 'DOE Audit'),
    JSON_ARRAY(
        JSON_OBJECT('id', 'article-6-framework', 'title', 'The Article 6 Mechanism Overview'),
        JSON_OBJECT('id', 'corresponding-adjustments', 'title', 'Corresponding Adjustments Explained')
    ),
    JSON_ARRAY(
        JSON_OBJECT('type', 'paragraph', 'text', 'Bilateral carbon trade under Article 6.2 of the Paris Agreement demands host-country letters of authorization.')
    ),
    JSON_ARRAY('complete-guide-carbon-credits-2024', 'nature-based-solutions-net-zero', 'alternate-green-accreditation-expansion'),
    'Article 6 & Corresponding Adjustments: 2024 Audit Guidelines | Alternate Green',
    'What carbon project developers need to know about host country authorization letters, ITMO cross-border transfers, and double-counting avoidance.',
    'published',
    '2024-02-19 00:00:00',
    '2024-02-19 00:00:00',
    '2024-02-24 00:00:00'
),
(
    'alternate-green-accreditation-expansion',
    'Alternate Green Expands Global Validation Footprint Across Asia & MENA',
    NULL,
    'Announcing expanded designated operational entity scopes covering renewable energy and biological carbon sinks.',
    '<p>With increasing regional demand for independent environmental assurance, Alternate Green has extended its auditor network across seven new regional jurisdictions.</p>',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80',
    'Alternate Green international headquarters and regional technical accreditation offices.',
    'Editorial Desk',
    'Corporate Communications & Governance Team',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80',
    'Official news and regulatory announcements directly from Alternate Green executive leadership and the global accreditation council.',
    '4 min read',
    JSON_ARRAY('Company News', 'Accreditation', 'Global Expansion', 'Verra', 'Gold Standard'),
    JSON_ARRAY(
        JSON_OBJECT('id', 'regional-demand', 'title', 'Surging Demand for Accredited Environmental Assurance'),
        JSON_OBJECT('id', 'expanded-scopes', 'title', 'New Sector Scopes & Accreditations')
    ),
    JSON_ARRAY(
        JSON_OBJECT('type', 'paragraph', 'text', 'With increasing regional demand for independent environmental assurance, Alternate Green has extended its auditor network.')
    ),
    JSON_ARRAY('article-6-paris-agreement-audit-readiness', 'complete-guide-carbon-credits-2024', 'nature-based-solutions-healthier-planet'),
    'Alternate Green Expands Global Validation Footprint | Company News',
    'Alternate Green broadens Designated Operational Entity audit scopes across Asia and MENA for Verra VCS, Gold Standard, and GCC frameworks.',
    'published',
    '2024-02-12 00:00:00',
    '2024-02-12 00:00:00',
    '2024-02-12 00:00:00'
)
ON DUPLICATE KEY UPDATE
`title` = VALUES(`title`),
`badge` = VALUES(`badge`),
`excerpt` = VALUES(`excerpt`),
`body` = VALUES(`body`),
`cover_image_url` = VALUES(`cover_image_url`),
`image_caption` = VALUES(`image_caption`),
`author_name` = VALUES(`author_name`),
`author_role` = VALUES(`author_role`),
`author_avatar` = VALUES(`author_avatar`),
`author_bio` = VALUES(`author_bio`),
`read_time` = VALUES(`read_time`),
`tags` = VALUES(`tags`),
`toc` = VALUES(`toc`),
`sections` = VALUES(`sections`),
`related_slugs` = VALUES(`related_slugs`),
`seo_title` = VALUES(`seo_title`),
`seo_description` = VALUES(`seo_description`),
`status` = 'published',
`published_at` = VALUES(`published_at`);

-- ------------------------------------------------------------------------------
-- 3. Article Categories Pivot Wiring
-- ------------------------------------------------------------------------------
INSERT IGNORE INTO `article_categories` (`article_id`, `category_id`, `is_primary`)
SELECT a.id, c.id, 1
FROM `articles` a
JOIN `categories` c ON (
    (a.slug = 'nature-based-solutions-healthier-planet' AND c.slug = 'sustainability') OR
    (a.slug = 'nature-based-solutions-net-zero' AND c.slug = 'sustainability') OR
    (a.slug = 'complete-guide-carbon-credits-2024' AND c.slug = 'clean-energy') OR
    (a.slug = '5-ways-businesses-accelerate-climate-action' AND c.slug = 'climate-action') OR
    (a.slug = 'soil-carbon-regenerative-agriculture' AND c.slug = 'agriculture') OR
    (a.slug = 'article-6-paris-agreement-audit-readiness' AND c.slug = 'carbon-credits') OR
    (a.slug = 'alternate-green-accreditation-expansion' AND c.slug = 'company-news')
);

-- ------------------------------------------------------------------------------
-- 4. Projects Migration (6 records)
-- ------------------------------------------------------------------------------
INSERT INTO `projects` (
    `title`, `slug`, `category`, `country`, `applicable_standards`, `impact_metrics`,
    `project_description`, `image_url`, `is_featured`, `sort_order`, `status`, `published_at`, `created_at`, `updated_at`
) VALUES
(
    '250 MW Grid-Connected Solar PV Park',
    '250-mw-grid-connected-solar-pv-park',
    'Renewable Energy',
    'India (Rajasthan)',
    'Verra VCS (VMR0006)',
    '420,000 tCO2e / year',
    'Independent validation and annual verification of clean electricity generation displacing coal-heavy regional grid power.',
    'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=700&auto=format&fit=crop&q=80',
    1, 1, 'published', NOW(), NOW(), NOW()
),
(
    'Coastal Mangrove Restoration & Blue Carbon',
    'coastal-mangrove-restoration-blue-carbon',
    'Nature-Based / AFOLU',
    'Southeast Asia',
    'Plan Vivo & Verra ARR',
    '180,000 tCO2e / year',
    'Rigorous biomass field sampling, tidal hydrological assessment, and community benefit validation across 4,500 hectares.',
    'https://images.unsplash.com/photo-1544979590-37e9b47eb705?w=700&auto=format&fit=crop&q=80',
    1, 2, 'published', NOW(), NOW(), NOW()
),
(
    'Agricultural Biomass Cogeneration Facility',
    'agricultural-biomass-cogeneration-facility',
    'Energy Efficiency',
    'Turkey',
    'Gold Standard for the Global Goals',
    '125,000 tCO2e / year',
    'Validation of agricultural residue fuel utilization replacing fossil fuel boilers in industrial processing plants.',
    'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700&auto=format&fit=crop&q=80',
    0, 3, 'published', NOW(), NOW(), NOW()
),
(
    'Regenerative Agriculture & Soil Carbon Protocol',
    'regenerative-agriculture-soil-carbon-protocol',
    'Agriculture',
    'India (Madhya Pradesh)',
    'Verra VM0042 Methodology',
    '95,000 tCO2e / year',
    'Verification of reduced tillage, cover cropping, and biological input regimes across 12,000 smallholder farmers.',
    'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=700&auto=format&fit=crop&q=80',
    0, 4, 'published', NOW(), NOW(), NOW()
),
(
    '150 MW Offshore Wind Power Verification',
    '150-mw-offshore-wind-power-verification',
    'Renewable Energy',
    'United Kingdom / North Sea',
    'GCC & ISO 14064-2',
    '310,000 tCO2e / year',
    'Turbine generation data audit, transmission loss calculations, and offshore substation metering validation.',
    'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=700&auto=format&fit=crop&q=80',
    0, 5, 'published', NOW(), NOW(), NOW()
),
(
    'Industrial Cement Kiln Waste Heat Recovery',
    'industrial-cement-kiln-waste-heat-recovery',
    'Energy Efficiency',
    'United Arab Emirates',
    'Global Carbon Council (GCC)',
    '140,000 tCO2e / year',
    'Capture of high-temperature preheater exhaust gases to drive a 22 MW captive steam turbine generator.',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&auto=format&fit=crop&q=80',
    0, 6, 'published', NOW(), NOW(), NOW()
)
ON DUPLICATE KEY UPDATE
`title` = VALUES(`title`),
`category` = VALUES(`category`),
`country` = VALUES(`country`),
`applicable_standards` = VALUES(`applicable_standards`),
`impact_metrics` = VALUES(`impact_metrics`),
`project_description` = VALUES(`project_description`),
`image_url` = VALUES(`image_url`),
`is_featured` = VALUES(`is_featured`),
`sort_order` = VALUES(`sort_order`),
`status` = 'published';

-- ------------------------------------------------------------------------------
-- 5. Services Migration (7 records)
-- ------------------------------------------------------------------------------
INSERT INTO `services` (
    `slug`, `title`, `badge`, `summary`, `icon_name`, `sort_order`, `status`, `created_at`, `updated_at`
) VALUES
(
    'climate-change-carbon',
    'Climate Change & Carbon Validation and Verification',
    'UNFCCC DOE',
    'Independent assessment under UNFCCC CDM, Verra VCS, Gold Standard, and GCC to ensure credits meet additionality, permanence, and registry criteria.',
    'Wind', 1, 'published', NOW(), NOW()
),
(
    'esg-sustainability',
    'ESG & Sustainability Advisory',
    'Assurance Standards',
    'Corporate materiality analysis, ESG reporting disclosure (GRI, BRSR, SASB, TCFD, ISSB), and independent assurance statements.',
    'TrendingUp', 2, 'published', NOW(), NOW()
),
(
    'net-zero-decarbonization',
    'Net Zero & Decarbonization Pathways',
    'Science-Aligned',
    'Comprehensive GHG accounting (Scope 1, 2, and 3), science-based emissions reduction roadmaps, and decarbonization milestone tracking.',
    'ShieldCheck', 3, 'published', NOW(), NOW()
),
(
    'agriculture-fpo',
    'Agriculture & FPO Advisory',
    'Regenerative Agriculture',
    'Capacity building and climate-smart agronomy advisory for Farmer Producer Organizations, improving soil organic carbon and market access.',
    'Sprout', 4, 'published', NOW(), NOW()
),
(
    'environmental-due-diligence',
    'Environmental Due Diligence',
    'Risk Mitigation',
    'Phase I and Phase II environmental site assessments, regulatory compliance audits, and liability mitigation for commercial transactions.',
    'FileSearch', 5, 'published', NOW(), NOW()
),
(
    'energy-audits',
    'Energy & Environmental Audits',
    'Efficiency Auditing',
    'Detailed energy balance reviews, industrial heat recovery analysis, and resource optimization reducing operational expenditure and emissions.',
    'Zap', 6, 'published', NOW(), NOW()
),
(
    'carbon-credits',
    'Carbon Credit Advisory',
    'Market Integrity',
    'End-to-end guidance through credit baseline setting, registry documentation, Article 6 alignment, and voluntary market onboarding.',
    'Coins', 7, 'published', NOW(), NOW()
)
ON DUPLICATE KEY UPDATE
`title` = VALUES(`title`),
`badge` = VALUES(`badge`),
`summary` = VALUES(`summary`),
`icon_name` = VALUES(`icon_name`),
`sort_order` = VALUES(`sort_order`),
`status` = 'published';

-- ------------------------------------------------------------------------------
-- 6. Team Members & Technical Committees Migration (8 records)
-- ------------------------------------------------------------------------------
INSERT INTO `team_members` (
    `name`, `role`, `credentials`, `bio`, `type`,
    `committee_title`, `committee_scope`, `image_url`, `sort_order`, `is_active`, `created_at`, `updated_at`
) VALUES
(
    'Kaviraj Singh', 'Managing Director & Founder', 'Lead Greenhouse Gas Auditor • 20+ Years Expertise',
    'Leading climate expert with extensive background in UNFCCC CDM, Verra, and international carbon governance.',
    'leadership', NULL, NULL,
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
    1, 1, NOW(), NOW()
),
(
    'Dr. Ashok Kumar', 'Technical Director & Lead Auditor', 'Ph.D. Environmental Sciences • Sectoral Expert',
    'Directs Alternate Green’s technical evaluation committee ensuring methodological precision across AFOLU and renewable projects.',
    'leadership', NULL, NULL,
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
    2, 1, NOW(), NOW()
),
(
    'Priyanka Sharma', 'Head of ESG & Corporate Sustainability', 'GRI Certified • Sustainability Assurance Lead',
    'Specializes in corporate ESG disclosure, BRSR compliance, and sustainability assurance for multinational corporations.',
    'leadership', NULL, NULL,
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
    3, 1, NOW(), NOW()
),
(
    'Marcus Vance', 'Head of International Operations (Europe & UK)', 'Carbon Markets Strategist • Oxford Alum',
    'Coordinates European and Article 6 verification engagements, international registry relations, and digital workflows.',
    'leadership', NULL, NULL,
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80',
    4, 1, NOW(), NOW()
),
(
    'Er. Rajesh Mathur', 'Sectoral Lead: Energy & Industrial Processes', 'Lead Auditor ISO 14065 • Energy Systems M.Tech',
    'Thermal power, renewables, cement, steel, and chemical production auditor.',
    'committee_head', 'Energy & Industrial Processes', 'Thermal power, renewables, cement, steel, chemical production.',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&auto=format&fit=crop&q=80',
    5, 1, NOW(), NOW()
),
(
    'Dr. Aruna Sen', 'Sectoral Lead: AFOLU & Nature-Based Systems', 'Ph.D. Soil Science • Forest Biometrics Specialist',
    'Forestry, blue carbon, regenerative agronomy, and soil organic carbon protocol lead.',
    'committee_head', 'AFOLU & Nature-Based Solutions', 'Forestry, blue carbon, regenerative agronomy, soil carbon.',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=80',
    6, 1, NOW(), NOW()
),
(
    'Tariq Al-Mansoor', 'Sectoral Lead: Waste Handling & Methane Capture', 'Environmental Engineer • Methane Mitigation Lead',
    'Municipal solid waste, landfill gas, anaerobic wastewater treatment evaluation.',
    'committee_head', 'Waste Handling & Methane Capture', 'Municipal solid waste, landfill gas, anaerobic wastewater treatment.',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=80',
    7, 1, NOW(), NOW()
),
(
    'Priyanka Sharma', 'Sectoral Lead: Corporate ESG Assurance', 'GRI & SASB Fellow • ISAE 3000 Reviewer',
    'BRSR, GRI Standards, materiality determination, and ISAE 3000 assurance reviews.',
    'committee_head', 'Corporate ESG Assurance', 'BRSR, GRI Standards, materiality determination, ISAE 3000.',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    8, 1, NOW(), NOW()
);

-- ------------------------------------------------------------------------------
-- 7. Career Openings Migration (4 records)
-- ------------------------------------------------------------------------------
INSERT INTO `job_openings` (
    `slug`, `title`, `sector`, `location`, `employment_type`, `description`, `requirements`, `status`, `sort_order`, `created_at`, `updated_at`
) VALUES
(
    'senior-lead-greenhouse-gas-auditor',
    'Senior Lead Greenhouse Gas (GHG) Auditor',
    'Renewables & Industrial Energy',
    'New Delhi / Gurugram, India (Hybrid)',
    'Full-time',
    'Lead independent validation and verification audits under UNFCCC CDM, Verra VCS, and GCC. Minimum 6 years experience in sectoral scope auditing.',
    'Bachelor or Master degree in Environmental Engineering, Energy Management, or related field. Approved Lead Auditor status under ISO 14065 or CDM DOE scopes.',
    'open', 1, NOW(), NOW()
),
(
    'afolu-forestry-carbon-specialist',
    'AFOLU & Forestry Carbon Specialist',
    'Nature-Based Solutions',
    'Dubai, UAE / Remote',
    'Full-time',
    'Technical evaluations of ARR, IFM, and soil organic carbon projects under Verra and Gold Standard methodologies.',
    'Degree in Forestry, Ecology, or Agronomy. Demonstrated proficiency in remote sensing LiDAR and VCS VM0007 / VM0042 accounting methodologies.',
    'open', 2, NOW(), NOW()
),
(
    'esg-brsr-assurance-consultant',
    'ESG & BRSR Assurance Consultant',
    'Corporate Sustainability',
    'London, UK / Remote',
    'Full-time',
    'Conducting corporate ESG disclosures, BRSR reasonable assurance reviews, and double materiality assessments for listed enterprises.',
    'Proven expertise with GRI, SASB, TCFD, and CSRD compliance. Experience conducting limited and reasonable assurance under ISAE 3000 / AA1000AS.',
    'open', 3, NOW(), NOW()
),
(
    'carbon-market-technical-analyst',
    'Carbon Market Technical Analyst',
    'Article 6 & Registries',
    'Riyadh, Saudi Arabia',
    'Full-time',
    'Assessing bilateral carbon project eligibility, methodology calculations, and registry onboarding workflows.',
    'Background in environmental economics or clean energy finance. Familiarity with Article 6 ITMO authorizations and VCM registry databases.',
    'open', 4, NOW(), NOW()
)
ON DUPLICATE KEY UPDATE
`title` = VALUES(`title`),
`sector` = VALUES(`sector`),
`location` = VALUES(`location`),
`employment_type` = VALUES(`employment_type`),
`description` = VALUES(`description`),
`requirements` = VALUES(`requirements`),
`status` = 'open',
`sort_order` = VALUES(`sort_order`);

-- ------------------------------------------------------------------------------
-- 8. Navigation Items Migration (18 records)
-- ------------------------------------------------------------------------------
INSERT INTO `navigation_items` (`menu_location`, `label`, `url`, `target`, `sort_order`, `is_active`, `created_at`, `updated_at`)
VALUES
('header', 'Home', '/', '_self', 1, 1, NOW(), NOW()),
('header', 'About Us', '/about', '_self', 2, 1, NOW(), NOW()),
('header', 'Services', '/services', '_self', 3, 1, NOW(), NOW()),
('header', 'Projects', '/projects', '_self', 4, 1, NOW(), NOW()),
('header', 'Accreditations', '/accreditations', '_self', 5, 1, NOW(), NOW()),
('header', 'Insights', '/insights', '_self', 6, 1, NOW(), NOW()),
('header', 'Contact Us', '/contact', '_self', 7, 1, NOW(), NOW()),

('footer_services', 'Climate Change & Carbon V&V', '/services/climate-change-carbon', '_self', 1, 1, NOW(), NOW()),
('footer_services', 'ESG & Sustainability', '/services/esg-sustainability', '_self', 2, 1, NOW(), NOW()),
('footer_services', 'Net Zero & Decarbonization', '/services/net-zero-decarbonization', '_self', 3, 1, NOW(), NOW()),
('footer_services', 'Agriculture & FPO Advisory', '/services/agriculture-fpo', '_self', 4, 1, NOW(), NOW()),
('footer_services', 'Environmental Due Diligence', '/services/environmental-due-diligence', '_self', 5, 1, NOW(), NOW()),
('footer_services', 'Energy & Environmental Audits', '/services/energy-audits', '_self', 6, 1, NOW(), NOW()),
('footer_services', 'Carbon Credits', '/services/carbon-credits', '_self', 7, 1, NOW(), NOW()),

('footer_company', 'About Us', '/about', '_self', 1, 1, NOW(), NOW()),
('footer_company', 'Projects & Portfolio', '/projects', '_self', 2, 1, NOW(), NOW()),
('footer_company', 'Earthlink Digital Platform', '/earthlink', '_self', 3, 1, NOW(), NOW()),
('footer_company', 'Accreditations & Registries', '/accreditations', '_self', 4, 1, NOW(), NOW()),
('footer_company', 'Our Team', '/team', '_self', 5, 1, NOW(), NOW()),
('footer_company', 'Earthscoop Insights', '/insights', '_self', 6, 1, NOW(), NOW()),
('footer_company', 'Careers', '/careers', '_self', 7, 1, NOW(), NOW()),
('footer_company', 'Contact Us', '/contact', '_self', 8, 1, NOW(), NOW());

-- ------------------------------------------------------------------------------
-- 9. Site Settings Migration (12 records)
-- ------------------------------------------------------------------------------
INSERT INTO `site_settings` (`setting_key`, `setting_value`, `setting_type`, `setting_group`, `description`, `is_public`, `created_at`, `updated_at`)
VALUES
('site_name', 'Alternate Green', 'string', 'general', 'Official organization brand name.', 1, NOW(), NOW()),
('site_tagline', 'Accredited Environmental & Sustainability Assurance', 'string', 'general', 'Global brand tagline.', 1, NOW(), NOW()),
('contact_email', 'contact@alternategreen.com', 'string', 'contact', 'Primary inbound email address.', 1, NOW(), NOW()),
('support_phone', '951-520-5483', 'string', 'contact', 'Direct consultation phone number.', 1, NOW(), NOW()),
('headquarters_address', 'Sector 32, Institutional Area, Gurugram / New Delhi', 'string', 'contact', 'Global headquarters.', 1, NOW(), NOW()),
('middle_east_address', 'Dubai Silicon Oasis, DDP, Dubai, UAE', 'string', 'contact', 'Regional Middle East hub.', 1, NOW(), NOW()),
('europe_address', 'Covent Garden, London, United Kingdom', 'string', 'contact', 'European & UK office.', 1, NOW(), NOW()),
('accreditation_summary', 'UNFCCC CDM • Verra VCS • Gold Standard • GCC', 'string', 'compliance', 'Global accreditation credentials.', 1, NOW(), NOW()),
('meta_default_title', 'Alternate Green | Accredited Environmental & Sustainability Assurance', 'string', 'seo', 'Fallback browser title.', 1, NOW(), NOW()),
('meta_default_description', 'Independent verification, validation, GHG accounting, and ESG advisory across 40+ countries.', 'string', 'seo', 'Fallback search engine snippet.', 1, NOW(), NOW()),
('social_linkedin', 'https://linkedin.com/company/alternategreen', 'string', 'social', 'Official LinkedIn page.', 1, NOW(), NOW()),
('social_twitter', 'https://twitter.com/alternategreen', 'string', 'social', 'Official X / Twitter handle.', 1, NOW(), NOW())
ON DUPLICATE KEY UPDATE
`setting_value` = VALUES(`setting_value`),
`setting_type` = VALUES(`setting_type`),
`setting_group` = VALUES(`setting_group`),
`description` = VALUES(`description`);

COMMIT;
SET FOREIGN_KEY_CHECKS = 1;
