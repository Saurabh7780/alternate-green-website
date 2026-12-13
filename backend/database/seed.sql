-- ==============================================================================
-- Alternate Green — Initial Production Seed Data
-- ==============================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- 1. Authors
INSERT INTO authors (id, name, role, avatar, bio) VALUES
(1, 'Sarah Green', 'Head of Nature-Based Systems', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80', 'Environmental scientist and auditor with over 14 years of experience leading biological carbon sequestration and mangrove wetland restoration projects under VCS and Gold Standard frameworks across Africa and Southeast Asia.'),
(2, 'James Wilson', 'Senior Carbon Markets Lead', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80', 'Senior emissions auditor specializing in Article 6 mechanisms, bilateral ITMO frameworks, and renewable energy verification across 30+ countries.'),
(3, 'Dr. Aruna Sen', 'AFOLU & Agronomy Lead', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&auto=format&fit=crop&q=80', 'Soil microbiologist and agricultural auditor leading regenerative farming and biochar carbon sequestration protocols under Verra VM0042.');

-- 2. Categories
INSERT INTO categories (id, name, slug, color) VALUES
(1, 'Sustainability', 'sustainability', '#21865A'),
(2, 'Carbon Credits', 'carbon-credits', '#185C43'),
(3, 'Agriculture', 'agriculture', '#2E7D32'),
(4, 'Clean Energy', 'clean-energy', '#00897B'),
(5, 'Climate Action', 'climate-action', '#1565C0'),
(6, 'Company News', 'company-news', '#4E6E5D');

-- 3. Articles
INSERT INTO articles (id, slug, title, category_id, author_id, badge, published, excerpt, date_display, read_time, image, image_caption, tags, seo_title, seo_description, toc, sections, related_slugs) VALUES
(1, 'nature-based-solutions-healthier-planet', 'The Rise of Nature-Based Solutions for a Healthier Planet', 1, 1, 'FEATURED ARTICLE', 1, 
 'Discover how nature-based solutions can restore ecosystems, capture carbon and create long-term value for communities around the world.',
 'Mar 12, 2024', '8 min read', 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&auto=format&fit=crop&q=80',
 'High-altitude canopy survey of restored mangrove biosphere reserves, Alternate Green field audit.',
 '["Nature-Based Solutions", "Carbon Removal", "Verra VCS", "Biodiversity", "Ecosystem Restoration"]',
 'The Rise of Nature-Based Solutions for a Healthier Planet | Alternate Green',
 'Learn how nature-based solutions (NbS) restore ecosystems, quantify carbon sinks with satellite and LiDAR, and generate high-integrity carbon credits.',
 '[{"id":"introduction","title":"The Pivotal Role of Biological Carbon"},{"id":"technological-rigor","title":"Quantification: From Satellites to Soil Cores"},{"id":"methodology-standards","title":"VCS & Gold Standard Methodologies"}]',
 '[{"type":"paragraph","text":"As global carbon markets undergo intense scrutiny and regulatory formalization, Nature-Based Solutions (NbS) have solidified their standing as the cornerstone of credible corporate net-zero roadmaps. From tropical mangrove restorations across the Coral Triangle to agroforestry systems woven through Sub-Saharan smallholder networks, safeguarding and re-establishing organic carbon sinks constitutes more than 30% of the cost-effective emissions mitigation necessary by 2030 to uphold the Paris Agreement target."},{"type":"heading2","id":"introduction","text":"The Pivotal Role of Biological Carbon"},{"type":"paragraph","text":"Unlike mechanical direct air capture (DAC) and chemical scrubbing systems—technologies that remain capital-intensive and energy-hungry—nature-based systems deliver immediate ecological dividends."},{"type":"blockquote","quote":"Carbon credits cannot exist in an ecological vacuum. True climate integrity demands that atmospheric removal is inseparable from biodiversity preservation and community tenure.","author":"Sarah Green","role":"Head of Nature-Based Systems, Alternate Green"}]',
 '["article-6-paris-agreement-audit-readiness", "complete-guide-carbon-credits-2024"]'),

(2, 'complete-guide-carbon-credits-2024', 'A Complete Guide to Carbon Credits in 2024', 4, 2, NULL, 1,
 'Understand how carbon credits work, their benefits for businesses and what the future holds for voluntary carbon markets.',
 'Mar 8, 2024', '8 min read', 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&auto=format&fit=crop&q=80',
 'Turbine installation at offshore verification wind site.',
 '["Carbon Markets", "VCS", "Gold Standard", "Net Zero", "Article 6"]',
 'A Complete Guide to Carbon Credits in 2024 | Alternate Green',
 'Explore credit generation lifecycles, additionality rules, and Designated Operational Entity (DOE) audit verification milestones.',
 '[{"id":"what-are-credits","title":"What Are Carbon Credits?"},{"id":"methodology","title":"Validation vs Verification"}]',
 '[{"type":"paragraph","text":"Carbon markets are undergoing fundamental structural evolution. With the operationalization of Article 6 mechanisms and stricter registry standards, understanding additionality and corresponding adjustments has become essential."}]',
 '["nature-based-solutions-healthier-planet"]');

-- 4. Project Categories
INSERT INTO project_categories (id, name) VALUES
(1, 'Renewable Energy'),
(2, 'Nature-Based / AFOLU'),
(3, 'Energy Efficiency'),
(4, 'Agriculture');

-- 5. Projects
INSERT INTO projects (title, category_id, country, standard, reduction, description, image, sort_order) VALUES
('250 MW Grid-Connected Solar PV Park', 1, 'India (Rajasthan)', 'Verra VCS (VMR0006)', '420,000 tCO2e / year', 'Independent validation and annual verification of clean electricity generation displacing coal-heavy regional grid power.', 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=700&auto=format&fit=crop&q=80', 1),
('Coastal Mangrove Restoration & Blue Carbon', 2, 'Southeast Asia', 'Plan Vivo & Verra ARR', '180,000 tCO2e / year', 'Rigorous biomass field sampling, tidal hydrological assessment, and community benefit validation across 4,500 hectares.', 'https://images.unsplash.com/photo-1544979590-37e9b47eb705?w=700&auto=format&fit=crop&q=80', 2),
('Agricultural Biomass Cogeneration Facility', 3, 'Turkey', 'Gold Standard for the Global Goals', '125,000 tCO2e / year', 'Validation of agricultural residue fuel utilization replacing fossil fuel boilers in industrial processing plants.', 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700&auto=format&fit=crop&q=80', 3),
('Regenerative Agriculture & Soil Carbon Protocol', 4, 'India (Madhya Pradesh)', 'Verra VM0042 Methodology', '95,000 tCO2e / year', 'Verification of reduced tillage, cover cropping, and biological input regimes across 12,000 smallholder farmers.', 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=700&auto=format&fit=crop&q=80', 4),
('150 MW Offshore Wind Power Verification', 1, 'United Kingdom / North Sea', 'GCC & ISO 14064-2', '310,000 tCO2e / year', 'Turbine generation data audit, transmission loss calculations, and offshore substation metering validation.', 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=700&auto=format&fit=crop&q=80', 5),
('Industrial Cement Kiln Waste Heat Recovery', 3, 'United Arab Emirates', 'Global Carbon Council (GCC)', '140,000 tCO2e / year', 'Capture of high-temperature preheater exhaust gases to drive a 22 MW captive steam turbine generator.', 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&auto=format&fit=crop&q=80', 6);

-- 6. Team Members
INSERT INTO team_members (name, role, credentials, bio, image, type, sort_order) VALUES
('Kaviraj Singh', 'Managing Director & Founder', 'Lead Greenhouse Gas Auditor • 20+ Years Expertise', 'Leading climate expert with extensive background in UNFCCC CDM, Verra, and international carbon governance.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80', 'leadership', 1),
('Dr. Ashok Kumar', 'Technical Director & Lead Auditor', 'Ph.D. Environmental Sciences • Sectoral Expert', 'Directs Alternate Green’s technical evaluation committee ensuring methodological precision across AFOLU and renewable projects.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80', 'leadership', 2),
('Priyanka Sharma', 'Head of ESG & Corporate Sustainability', 'GRI Certified • Sustainability Assurance Lead', 'Specializes in corporate ESG disclosure, BRSR compliance, and sustainability assurance for multinational corporations.', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80', 'leadership', 3),
('Marcus Vance', 'Head of International Operations (Europe & UK)', 'Carbon Markets Strategist • Oxford Alum', 'Coordinates European and Article 6 verification engagements, international registry relations, and digital workflows.', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80', 'leadership', 4);

-- 7. Technical Committees
INSERT INTO technical_committees (title, head, scope, sort_order) VALUES
('Energy & Industrial Processes', 'Sectoral Lead: Er. Rajesh Mathur', 'Thermal power, renewables, cement, steel, chemical production.', 1),
('AFOLU & Nature-Based Solutions', 'Sectoral Lead: Dr. Aruna Sen', 'Forestry, blue carbon, regenerative agronomy, soil carbon.', 2),
('Waste Handling & Methane Capture', 'Sectoral Lead: Tariq Al-Mansoor', 'Municipal solid waste, landfill gas, anaerobic wastewater treatment.', 3),
('Corporate ESG Assurance', 'Sectoral Lead: Priyanka Sharma', 'BRSR, GRI Standards, materiality determination, ISAE 3000.', 4);

-- 8. Job Openings
INSERT INTO job_openings (title, sector, location, type, description) VALUES
('Senior Lead Greenhouse Gas (GHG) Auditor', 'Renewables & Industrial Energy', 'New Delhi / Gurugram, India (Hybrid)', 'Full-time', 'Lead independent validation and verification audits under UNFCCC CDM, Verra VCS, and GCC. Minimum 6 years experience in sectoral scope auditing.'),
('AFOLU & Forestry Carbon Specialist', 'Nature-Based Solutions', 'Dubai, UAE / Remote', 'Full-time', 'Technical evaluations of ARR, IFM, and soil organic carbon projects under Verra and Gold Standard methodologies.'),
('ESG & BRSR Assurance Consultant', 'Corporate Sustainability', 'London, UK / Remote', 'Full-time', 'Conducting corporate ESG disclosures, BRSR reasonable assurance reviews, and double materiality assessments for listed enterprises.'),
('Carbon Market Technical Analyst', 'Article 6 & Registries', 'Riyadh, Saudi Arabia', 'Full-time', 'Assessing bilateral carbon project eligibility, methodology calculations, and registry onboarding workflows.');

SET FOREIGN_KEY_CHECKS = 1;
