<?php

declare(strict_types=1);

namespace Database\Seeders;

use PDO;

class ServiceSeeder
{
    public static function run(PDO $pdo): void
    {
        $services = [
            [
                'slug'            => 'climate-change-carbon',
                'title'           => 'Climate Change & Carbon Validation and Verification',
                'badge'           => 'UNFCCC DOE',
                'summary'         => 'Independent assessment under UNFCCC CDM, Verra VCS, Gold Standard, and GCC to ensure credits meet additionality, permanence, and registry criteria.',
                'icon_name'       => 'Wind',
                'steps'           => [
                    ['num' => '01', 'title' => 'Preliminary Review & Scoping', 'desc' => 'Eligibility assessment against registry requirements, methodology baseline analysis, and conflict of interest review.'],
                    ['num' => '02', 'title' => 'Desk Review & Documentation', 'desc' => 'Thorough evaluation of the Project Design Document (PDD), baseline data calculations, additionality proofs, and monitoring plans.'],
                    ['num' => '03', 'title' => 'On-Site Physical Audit', 'desc' => 'Field visit by qualified sectoral experts, equipment calibration checks, local stakeholder interviews, and environmental compliance review.'],
                    ['num' => '04', 'title' => 'Corrective Action & Clarifications', 'desc' => 'Issuance of Corrective Action Requests (CAR) and Clarification Requests (CL) with transparent developer resolution.'],
                    ['num' => '05', 'title' => 'Independent Technical Review', 'desc' => 'Secondary scrutiny by Alternate Green’s independent Internal Technical Review Committee, separate from the audit team.'],
                    ['num' => '06', 'title' => 'Final Report & Registry Issuance', 'desc' => 'Submission of formal positive Validation/Verification Statement to the carbon registry for credit issuance.'],
                ],
                'standards'       => [
                    'UNFCCC Clean Development Mechanism (CDM)',
                    'Verra Verified Carbon Standard (VCS)',
                    'Gold Standard for the Global Goals (GS4GG)',
                    'Global Carbon Council (GCC)',
                    'Social Carbon Standard',
                    'Plan Vivo Foundation',
                    'Article 6.2 & 6.4 Mitigation Frameworks',
                ],
                'faqs'            => [
                    ['q' => 'What is the exact difference between Validation and Verification?', 'a' => 'Validation is an ex-ante evaluation conducted before or during project setup to confirm that the project design conforms to standard methodology, additionality, and baseline requirements. Verification is an ex-post periodic audit confirming that the project actually monitored and achieved the declared GHG reductions or removals during a specific monitoring period.'],
                    ['q' => 'How long does a carbon validation or verification audit typically take?', 'a' => 'Timelines vary by project scale and sectoral complexity. Generally, desk reviews take 2–3 weeks, followed by on-site audits, clarification rounds, and independent technical reviews. A standard cycle averages 8 to 14 weeks from full documentation submission to final statement.'],
                ],
                'seo_title'       => 'Carbon Validation and Verification Services | Alternate Green',
                'seo_description' => 'Independent UNFCCC accredited DOE validation and verification under Verra, Gold Standard, and GCC frameworks.',
                'sort_order'      => 1,
            ],
            [
                'slug'            => 'esg-sustainability',
                'title'           => 'ESG & Sustainability Advisory',
                'badge'           => 'Assurance Standards',
                'summary'         => 'Corporate materiality analysis, ESG reporting disclosure (GRI, BRSR, SASB, TCFD, ISSB), and independent assurance statements.',
                'icon_name'       => 'TrendingUp',
                'steps'           => null,
                'standards'       => ['GRI Standards', 'BRSR Core', 'TCFD Framework', 'ISSB Standards', 'ISAE 3000'],
                'faqs'            => null,
                'seo_title'       => 'ESG & Corporate Sustainability Advisory | Alternate Green',
                'seo_description' => 'Corporate sustainability reporting, double materiality assessments, and independent assurance statements.',
                'sort_order'      => 2,
            ],
            [
                'slug'            => 'net-zero-decarbonization',
                'title'           => 'Net Zero & Decarbonization Pathways',
                'badge'           => 'Science-Aligned',
                'summary'         => 'Comprehensive GHG accounting (Scope 1, 2, and 3), science-based emissions reduction roadmaps, and decarbonization milestone tracking.',
                'icon_name'       => 'ShieldCheck',
                'steps'           => null,
                'standards'       => ['GHG Protocol Corporate Standard', 'SBTi Criteria', 'ISO 14064-1'],
                'faqs'            => null,
                'seo_title'       => 'Net Zero & Decarbonization Roadmaps | Alternate Green',
                'seo_description' => 'Science-aligned Scope 1, 2, and 3 GHG accounting and decarbonization pathway advisory.',
                'sort_order'      => 3,
            ],
            [
                'slug'            => 'agriculture-fpo',
                'title'           => 'Agriculture & FPO Advisory',
                'badge'           => 'Regenerative Agriculture',
                'summary'         => 'Capacity building and climate-smart agronomy advisory for Farmer Producer Organizations, improving soil organic carbon and market access.',
                'icon_name'       => 'Sprout',
                'steps'           => null,
                'standards'       => ['Verra VM0042', 'Gold Standard Soil Organic Carbon'],
                'faqs'            => null,
                'seo_title'       => 'Agriculture & FPO Climate Advisory | Alternate Green',
                'seo_description' => 'Climate-smart agronomy and soil carbon market access for farmer producer organizations.',
                'sort_order'      => 4,
            ],
            [
                'slug'            => 'environmental-due-diligence',
                'title'           => 'Environmental Due Diligence',
                'badge'           => 'Risk Mitigation',
                'summary'         => 'Phase I and Phase II environmental site assessments, regulatory compliance audits, and liability mitigation for commercial transactions.',
                'icon_name'       => 'FileSearch',
                'steps'           => null,
                'standards'       => ['ASTM E1527-21', 'ISO 14015'],
                'faqs'            => null,
                'seo_title'       => 'Environmental Due Diligence & Audits | Alternate Green',
                'seo_description' => 'Phase I/II site assessments, regulatory compliance verification, and environmental liability audits.',
                'sort_order'      => 5,
            ],
            [
                'slug'            => 'energy-audits',
                'title'           => 'Energy & Environmental Audits',
                'badge'           => 'Efficiency Auditing',
                'summary'         => 'Detailed energy balance reviews, industrial heat recovery analysis, and resource optimization reducing operational expenditure and emissions.',
                'icon_name'       => 'Zap',
                'steps'           => null,
                'standards'       => ['ISO 50001', 'BEE Certified Auditing Protocols'],
                'faqs'            => null,
                'seo_title'       => 'Industrial Energy & Resource Audits | Alternate Green',
                'seo_description' => 'Thermal and electrical energy audits, industrial heat recovery, and resource conservation reviews.',
                'sort_order'      => 6,
            ],
            [
                'slug'            => 'carbon-credits',
                'title'           => 'Carbon Credit Advisory',
                'badge'           => 'Market Integrity',
                'summary'         => 'End-to-end guidance through credit baseline setting, registry documentation, Article 6 alignment, and voluntary market onboarding.',
                'icon_name'       => 'Coins',
                'steps'           => null,
                'standards'       => ['VCS', 'Gold Standard', 'GCC', 'Article 6.2'],
                'faqs'            => null,
                'seo_title'       => 'Carbon Credit Generation & Advisory | Alternate Green',
                'seo_description' => 'End-to-end guidance through credit baseline setting, registry onboarding, and voluntary market integrity.',
                'sort_order'      => 7,
            ],
        ];

        $stmt = $pdo->prepare("INSERT INTO services (
            slug, title, badge, summary, icon_name, steps, standards, faqs,
            seo_title, seo_description, sort_order, status
        ) VALUES (
            :slug, :title, :badge, :summary, :icon_name, :steps, :standards, :faqs,
            :seo_title, :seo_description, :sort_order, 'published'
        ) ON DUPLICATE KEY UPDATE
            title = VALUES(title),
            summary = VALUES(summary),
            sort_order = VALUES(sort_order)");

        foreach ($services as $s) {
            $stmt->execute([
                'slug'            => $s['slug'],
                'title'           => $s['title'],
                'badge'           => $s['badge'],
                'summary'         => $s['summary'],
                'icon_name'       => $s['icon_name'],
                'steps'           => $s['steps'] ? json_encode($s['steps']) : null,
                'standards'       => $s['standards'] ? json_encode($s['standards']) : null,
                'faqs'            => $s['faqs'] ? json_encode($s['faqs']) : null,
                'seo_title'       => $s['seo_title'],
                'seo_description' => $s['seo_description'],
                'sort_order'      => $s['sort_order'],
            ]);
        }
    }
}
