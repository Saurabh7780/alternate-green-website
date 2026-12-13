<?php

declare(strict_types=1);

require __DIR__ . '/../bootstrap.php';

$pdo = \App\Config\Database::getConnection();

echo "Starting complete website pages seeding...\n";

$pagesToSeed = [
    [
        'title' => 'ESG & Sustainability Advisory',
        'slug' => 'esg-sustainability',
        'template' => 'service',
        'seo_title' => 'ESG & Corporate Sustainability Advisory | Alternate Green',
        'seo_description' => 'Comprehensive ESG advisory, BRSR reporting, GRI frameworks, materiality assessments, and sustainability disclosures.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'ESG Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'CORPORATE SUSTAINABILITY & ESG',
                    'heading' => 'Navigating ESG Complexity with Rigorous Frameworks',
                    'subheading' => 'Empowering organizations to build transparent, audit-ready ESG reporting aligned with BRSR, GRI, SASB, and TCFD standards.',
                    'cta_text' => 'Explore ESG Frameworks',
                    'cta_url' => '#frameworks'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'ESG Advisory Overview',
                'sort' => 2,
                'content' => [
                    'badge' => 'STRATEGIC MATERIALITY',
                    'heading' => 'Evidence-Based Reporting for Global Stakeholders',
                    'description' => 'We assist enterprises in identifying core material risks, evaluating supply chain carbon impacts, and achieving investor-grade compliance.'
                ]
            ],
            [
                'type' => 'cta',
                'title' => 'ESG Contact CTA',
                'sort' => 3,
                'content' => [
                    'eyebrow' => 'ADVANCE YOUR ESG COMMITMENTS',
                    'heading' => 'Strengthen Your Corporate Sustainability Strategy',
                    'description' => 'Consult with our accredited ESG verifiers to benchmark your disclosure readiness.',
                    'primary_btn_text' => 'Request ESG Assessment',
                    'primary_btn_url' => '/contact'
                ]
            ]
        ]
    ],
    [
        'title' => 'Net-Zero & Decarbonization Pathways',
        'slug' => 'net-zero-decarbonization',
        'template' => 'service',
        'seo_title' => 'Net-Zero & Science-Based Decarbonization | Alternate Green',
        'seo_description' => 'Scope 1, 2, and 3 emissions quantification, SBTi target setting, and practical industrial decarbonization roadmaps.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'Net-Zero Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'CLIMATE STRATEGY & DECARBONIZATION',
                    'heading' => 'Science-Based Pathways to Industrial Net-Zero',
                    'subheading' => 'Transforming corporate climate ambition into quantified, operational emissions reduction strategies across Scopes 1, 2, and 3.',
                    'cta_text' => 'View Decarbonization Roadmaps',
                    'cta_url' => '#roadmap'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'Net-Zero Methodologies',
                'sort' => 2,
                'content' => [
                    'badge' => 'MEASURABLE ABATEMENT',
                    'heading' => 'Quantified Carbon Accounting and Capital Efficiency',
                    'description' => 'Our technical engineers model marginal abatement cost curves to pinpoint the highest ROI emissions interventions.'
                ]
            ],
            [
                'type' => 'cta',
                'title' => 'Net-Zero CTA',
                'sort' => 3,
                'content' => [
                    'eyebrow' => 'ACCELERATE DECARBONIZATION',
                    'heading' => 'Ready to Commit to Science-Based Targets?',
                    'description' => 'Partner with our carbon accounting auditors to quantify your baseline and draft an SBTi-aligned roadmap.',
                    'primary_btn_text' => 'Schedule Net-Zero Consultation',
                    'primary_btn_url' => '/contact'
                ]
            ]
        ]
    ],
    [
        'title' => 'Agriculture & FPO Advisory',
        'slug' => 'agriculture-fpo',
        'template' => 'service',
        'seo_title' => 'Regenerative Agriculture & FPO Advisory | Alternate Green',
        'seo_description' => 'Empowering Farmer Producer Organizations and agribusinesses with climate-smart agronomy and soil organic carbon crediting.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'Agriculture Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'REGENERATIVE AGRONOMY',
                    'heading' => 'Empowering Rural Communities Through Climate-Smart Agriculture',
                    'subheading' => 'Connecting smallholder farmer producer organizations with premium carbon finance and regenerative soil practices.',
                    'cta_text' => 'Explore Agro Solutions',
                    'cta_url' => '#fpo-solutions'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'Agri Carbon Overview',
                'sort' => 2,
                'content' => [
                    'badge' => 'SOIL CARBON & BIODIVERSITY',
                    'heading' => 'Measurable Ecosystem Restoration with Smallholder Inclusivity',
                    'description' => 'Combining satellite digital MRV with on-ground soil sampling protocols compliant with Verra VM0042 and Gold Standard.'
                ]
            ],
            [
                'type' => 'cta',
                'title' => 'Agri CTA',
                'sort' => 3,
                'content' => [
                    'eyebrow' => 'PARTNER WITH US',
                    'heading' => 'Scale Regenerative Practices Across Your Farming Collective',
                    'description' => 'Learn how our FPO onboarding program unlocks verifiable carbon revenue for participating growers.',
                    'primary_btn_text' => 'Inquire About FPO Advisory',
                    'primary_btn_url' => '/contact'
                ]
            ]
        ]
    ],
    [
        'title' => 'Carbon Credits & Climate Projects',
        'slug' => 'carbon-credits',
        'template' => 'service',
        'seo_title' => 'Carbon Credit Advisory & Feasibility | Alternate Green',
        'seo_description' => 'End-to-end guidance through credit baseline setting, registry documentation, Article 6 alignment, and voluntary market onboarding.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'Carbon Credits Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'CARBON MARKET INTEGRITY',
                    'heading' => 'High-Integrity Carbon Asset Development & Verification',
                    'subheading' => 'Guiding developers from initial feasibility modeling to issuance under Verra, Gold Standard, GCC, and UNFCCC mechanisms.',
                    'cta_text' => 'Explore Project Standards',
                    'cta_url' => '#standards'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'Market Standards Overview',
                'sort' => 2,
                'content' => [
                    'badge' => 'ADDITIONALITY & PERMANENCE',
                    'heading' => 'Robust Technical Assessment for Market-Grade Credits',
                    'description' => 'Ensuring all underlying data, leakage calculations, and baseline models withstand rigorous international validation.'
                ]
            ],
            [
                'type' => 'cta',
                'title' => 'Credits CTA',
                'sort' => 3,
                'content' => [
                    'eyebrow' => 'MONETIZE ENVIRONMENTAL IMPACT',
                    'heading' => 'Verify Your Climate Project with Alternate Green',
                    'description' => 'Our registered lead auditors ensure smooth registry navigation and credible credit issuance.',
                    'primary_btn_text' => 'Discuss Your Project',
                    'primary_btn_url' => '/contact'
                ]
            ]
        ]
    ],
    [
        'title' => 'Environmental Due Diligence',
        'slug' => 'environmental-due-diligence',
        'template' => 'service',
        'seo_title' => 'Phase I & II Environmental Due Diligence | Alternate Green',
        'seo_description' => 'Phase I & II environmental site assessments, regulatory compliance audits, and liability mitigation for commercial transactions.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'Due Diligence Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'TRANSACTIONAL ASSURANCE',
                    'heading' => 'Comprehensive Environmental Due Diligence & Risk Mitigation',
                    'subheading' => 'Independent technical review of environmental compliance, contamination liabilities, and regulatory risks for M&A and investments.',
                    'cta_text' => 'Review Audit Scope',
                    'cta_url' => '#scope'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'Compliance Review',
                'sort' => 2,
                'content' => [
                    'badge' => 'RISK DE-RISKING',
                    'heading' => 'Empirical Site Assessment and Legal Boundary Mapping',
                    'description' => 'Protecting capital investments through rigorous baseline environmental reviews and statutory compliance audits.'
                ]
            ],
            [
                'type' => 'cta',
                'title' => 'Due Diligence CTA',
                'sort' => 3,
                'content' => [
                    'eyebrow' => 'PROTECT CAPITAL INVESTMENTS',
                    'heading' => 'Commission an Environmental Site Assessment',
                    'description' => 'Our certified auditors deliver confidential, exhaustive environmental due diligence reports within tight deal timelines.',
                    'primary_btn_text' => 'Request Due Diligence Scope',
                    'primary_btn_url' => '/contact'
                ]
            ]
        ]
    ],
    [
        'title' => 'Energy & Resource Audits',
        'slug' => 'energy-audits',
        'template' => 'service',
        'seo_title' => 'Industrial Energy & Resource Auditing | Alternate Green',
        'seo_description' => 'Detailed energy balance reviews, industrial heat recovery analysis, and resource optimization reducing operational expenditure.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'Energy Audits Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'RESOURCE EFFICIENCY',
                    'heading' => 'Industrial Energy Auditing & Optimization',
                    'subheading' => 'Pinpointing thermal, electrical, and water conservation measures to reduce operational expenditure and carbon intensity.',
                    'cta_text' => 'View Audit Methodology',
                    'cta_url' => '#methodology'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'Efficiency Analysis',
                'sort' => 2,
                'content' => [
                    'badge' => 'SYSTEM PERFORMANCE',
                    'heading' => 'Investment-Grade Energy Audits (ISO 50001 Aligned)',
                    'description' => 'On-site instrumentation metering, compressed air leak detection, waste heat recovery, and boiler efficiency analysis.'
                ]
            ],
            [
                'type' => 'cta',
                'title' => 'Energy CTA',
                'sort' => 3,
                'content' => [
                    'eyebrow' => 'CURB OPERATING EXPENSES',
                    'heading' => 'Schedule an Industrial Energy Audit',
                    'description' => 'Identify actionable energy reduction measures with certified BEE / CEM energy auditors.',
                    'primary_btn_text' => 'Book Energy Audit',
                    'primary_btn_url' => '/contact'
                ]
            ]
        ]
    ],
    [
        'title' => 'Our Leadership & Team',
        'slug' => 'team',
        'template' => 'about',
        'seo_title' => 'Leadership & Technical Specialists | Alternate Green',
        'seo_description' => 'Meet Alternate Green multidisciplinary team of accredited greenhouse gas verifiers, forestry modelers, and industrial energy auditors.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'Team Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'MULTIDISCIPLINARY EXPERTISE',
                    'heading' => 'The Technical Minds Behind Rigorous Climate Assurance',
                    'subheading' => 'Accredited greenhouse gas verifiers, carbon modelers, energy auditors, and environmental scientists committed to empirical truth.',
                    'cta_text' => 'Meet Our Specialists',
                    'cta_url' => '#team-grid'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'Team Philosophy',
                'sort' => 2,
                'content' => [
                    'badge' => 'OUR COMMITMENT',
                    'heading' => 'Uncompromising Technical Integrity and Scientific Precision',
                    'description' => 'With decades of combined experience across UNFCCC, Verra, Gold Standard, and industrial compliance audits.'
                ]
            ],
            [
                'type' => 'cta',
                'title' => 'Team Careers CTA',
                'sort' => 3,
                'content' => [
                    'eyebrow' => 'JOIN OUR MISSION',
                    'heading' => 'Looking to Make a Lasting Impact in Climate Integrity?',
                    'description' => 'Explore technical auditing, environmental consulting, and data modeling careers at Alternate Green.',
                    'primary_btn_text' => 'View Open Positions',
                    'primary_btn_url' => '/careers'
                ]
            ]
        ]
    ],
    [
        'title' => 'Insights & Climate Hub',
        'slug' => 'insights',
        'template' => 'blog',
        'seo_title' => 'Climate Insights, Analysis & Regulatory Briefings | Alternate Green',
        'seo_description' => 'Authoritative analysis on Article 6, voluntary carbon market integrity, BRSR disclosure changes, and greenhouse gas accounting.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'Insights Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'CLIMATE KNOWLEDGE & BRIEFINGS',
                    'heading' => 'Authoritative Insights on Global Carbon Markets & Assurance',
                    'subheading' => 'Thought leadership, regulatory breakdowns, methodology deep-dives, and market updates written by practicing auditors.',
                    'cta_text' => 'Browse Latest Articles',
                    'cta_url' => '#articles'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'Editorial Mission',
                'sort' => 2,
                'content' => [
                    'badge' => 'EDITORIAL RIGOR',
                    'heading' => 'Empirical Analysis Free from Greenwashing',
                    'description' => 'Demystifying complex carbon standards, additionality criteria, and national emissions trading schemes.'
                ]
            ],
            [
                'type' => 'cta',
                'title' => 'Newsletter CTA',
                'sort' => 3,
                'content' => [
                    'eyebrow' => 'STAY INFORMED',
                    'heading' => 'Subscribe to the Alternate Green Intelligence Dispatch',
                    'description' => 'Bi-weekly executive briefings on environmental compliance, carbon pricing, and assurance standards.',
                    'primary_btn_text' => 'Subscribe to Newsletter',
                    'primary_btn_url' => '#newsletter'
                ]
            ]
        ]
    ],
    [
        'title' => 'Careers & Opportunities',
        'slug' => 'careers',
        'template' => 'corporate',
        'seo_title' => 'Careers at Alternate Green | Join Our Climate Assurance Team',
        'seo_description' => 'Build a rewarding career in carbon validation, environmental audit, and sustainability engineering with Alternate Green.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'Careers Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'TALENT & IMPACT',
                    'heading' => 'Shape the Future of Environmental & Climate Assurance',
                    'subheading' => 'Join our team of passionate scientists, auditors, and engineers dedicated to maintaining trust and empirical rigor in global climate action.',
                    'cta_text' => 'Explore Open Roles',
                    'cta_url' => '#positions'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'Culture Intro',
                'sort' => 2,
                'content' => [
                    'badge' => 'WHY WORK WITH US',
                    'heading' => 'Scientific Rigor, Collaborative Culture, and Global Impact',
                    'description' => 'We offer opportunities for hands-on field auditing, international methodology development, and rapid technical career growth.'
                ]
            ],
            [
                'type' => 'cta',
                'title' => 'General Application CTA',
                'sort' => 3,
                'content' => [
                    'eyebrow' => 'DONT SEE A FIT?',
                    'heading' => 'Send Us an Open Application',
                    'description' => 'We are always looking for talented environmental engineers, forestry researchers, and GHG accounting professionals.',
                    'primary_btn_text' => 'Submit Your CV',
                    'primary_btn_url' => '/contact'
                ]
            ]
        ]
    ],
    [
        'title' => 'Earthlink Digital MRV Platform',
        'slug' => 'earthlink',
        'template' => 'product',
        'seo_title' => 'Earthlink Digital MRV Platform | Alternate Green',
        'seo_description' => 'Next-generation Digital Monitoring, Reporting, and Verification platform leveraging IoT telemetry and satellite modeling.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'Earthlink Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'NEXT-GEN DIGITAL MRV',
                    'heading' => 'Continuous Telemetry for Verifiable Climate Outcomes',
                    'subheading' => 'Replacing episodic documentation with real-time IoT sensors, satellite imagery, and immutable audit logs.',
                    'cta_text' => 'Request Platform Demo',
                    'cta_url' => '/contact'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'Platform Capabilities',
                'sort' => 2,
                'content' => [
                    'badge' => 'ARCHITECTURE & SPEED',
                    'heading' => 'Audit-Grade Data Pipeline from Sensor to Registry',
                    'description' => 'Automate emissions quantification, baseline tracking, and compliance filings with cryptographic verification.'
                ]
            ],
            [
                'type' => 'cta',
                'title' => 'Demo CTA',
                'sort' => 3,
                'content' => [
                    'eyebrow' => 'SCHEDULE AN ENTERPRISE DEMO',
                    'heading' => 'Experience the Future of Digital Carbon Accounting',
                    'description' => 'See how Earthlink reduces verification timelines by over 60% while elevating data fidelity.',
                    'primary_btn_text' => 'Request Demo Access',
                    'primary_btn_url' => '/contact'
                ]
            ]
        ]
    ],
    [
        'title' => 'Sections & Component Showcase',
        'slug' => 'sections',
        'template' => 'showcase',
        'seo_title' => 'UI Component & Section Showcase | Alternate Green',
        'seo_description' => 'Live catalog of modular design components, interactive showcase bento blocks, and assurance UI sections.',
        'blocks' => [
            [
                'type' => 'hero',
                'title' => 'Showcase Hero',
                'sort' => 1,
                'content' => [
                    'badge' => 'DESIGN SYSTEM & CATALOG',
                    'heading' => 'Modular UI Architecture & Interactive Section Library',
                    'subheading' => 'Browse and test all bespoke components, bento grids, and assurance frameworks built for the Alternate Green platform.',
                    'cta_text' => 'Explore UI Library',
                    'cta_url' => '#library'
                ]
            ],
            [
                'type' => 'intro',
                'title' => 'Design Guidelines',
                'sort' => 2,
                'content' => [
                    'badge' => 'BRAND FIDELITY',
                    'heading' => 'Architectural Elegance Meets Climate Rigor',
                    'description' => 'Carefully calibrated typography, botanical color palettes, and accessible contrast ratios.'
                ]
            ]
        ]
    ]
];

$checkPageStmt = $pdo->prepare("SELECT id FROM pages WHERE slug = :slug LIMIT 1");
$insertPageStmt = $pdo->prepare("INSERT INTO pages (title, slug, template, seo_title, seo_description, status, published_at, created_at, updated_at)
    VALUES (:title, :slug, :template, :seo_title, :seo_description, 'published', NOW(), NOW(), NOW())");

$checkBlockStmt = $pdo->prepare("SELECT COUNT(*) FROM page_blocks WHERE page_id = :page_id");
$insertBlockStmt = $pdo->prepare("INSERT INTO page_blocks (page_id, block_type, block_title, content, sort_order, is_active, created_at, updated_at)
    VALUES (:page_id, :type, :title, :content, :sort, 1, NOW(), NOW())");

foreach ($pagesToSeed as $p) {
    $checkPageStmt->execute(['slug' => $p['slug']]);
    $pageRow = $checkPageStmt->fetch();

    if (!$pageRow) {
        $insertPageStmt->execute([
            'title' => $p['title'],
            'slug' => $p['slug'],
            'template' => $p['template'] ?? 'default',
            'seo_title' => $p['seo_title'],
            'seo_description' => $p['seo_description']
        ]);
        $pageId = (int)$pdo->lastInsertId();
        echo "[CREATED] Page '{$p['title']}' (ID: {$pageId}, Slug: {$p['slug']})\n";
    } else {
        $pageId = (int)$pageRow['id'];
        echo "[EXISTS]  Page '{$p['title']}' (ID: {$pageId}, Slug: {$p['slug']})\n";
    }

    // Seed blocks if page has no blocks
    $checkBlockStmt->execute(['page_id' => $pageId]);
    $blockCount = (int)$checkBlockStmt->fetchColumn();
    if ($blockCount === 0 && !empty($p['blocks'])) {
        foreach ($p['blocks'] as $b) {
            $insertBlockStmt->execute([
                'page_id' => $pageId,
                'type' => $b['type'],
                'title' => $b['title'],
                'content' => json_encode($b['content'], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
                'sort' => $b['sort']
            ]);
        }
        echo "  -> Added " . count($p['blocks']) . " blocks to page {$pageId}.\n";
    }
}

echo "All website pages seeded successfully.\n";
