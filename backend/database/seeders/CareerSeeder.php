<?php

declare(strict_types=1);

namespace Database\Seeders;

use PDO;

class CareerSeeder
{
    public static function run(PDO $pdo): void
    {
        $openings = [
            [
                'slug'                 => 'senior-lead-greenhouse-gas-ghg-auditor',
                'title'                => 'Senior Lead Greenhouse Gas (GHG) Auditor',
                'sector'               => 'Renewables & Industrial Energy',
                'location'             => 'New Delhi / Gurugram, India (Hybrid)',
                'employment_type'      => 'Full-time',
                'description'          => 'Lead independent validation and verification audits under UNFCCC CDM, Verra VCS, and GCC. Minimum 6 years experience in sectoral scope auditing.',
                'application_deadline' => '2026-12-31',
                'status'               => 'open',
                'sort_order'           => 1,
            ],
            [
                'slug'                 => 'afolu-forestry-carbon-specialist',
                'title'                => 'AFOLU & Forestry Carbon Specialist',
                'sector'               => 'Nature-Based Solutions',
                'location'             => 'Dubai, UAE / Remote',
                'employment_type'      => 'Full-time',
                'description'          => 'Technical evaluations of ARR, IFM, and soil organic carbon projects under Verra and Gold Standard methodologies.',
                'application_deadline' => '2026-12-31',
                'status'               => 'open',
                'sort_order'           => 2,
            ],
            [
                'slug'                 => 'esg-brsr-assurance-consultant',
                'title'                => 'ESG & BRSR Assurance Consultant',
                'sector'               => 'Corporate Sustainability',
                'location'             => 'London, UK / Remote',
                'employment_type'      => 'Full-time',
                'description'          => 'Conducting corporate ESG disclosures, BRSR reasonable assurance reviews, and double materiality assessments for listed enterprises.',
                'application_deadline' => '2026-12-31',
                'status'               => 'open',
                'sort_order'           => 3,
            ],
            [
                'slug'                 => 'carbon-market-technical-analyst',
                'title'                => 'Carbon Market Technical Analyst',
                'sector'               => 'Article 6 & Registries',
                'location'             => 'Riyadh, Saudi Arabia',
                'employment_type'      => 'Full-time',
                'description'          => 'Assessing bilateral carbon project eligibility, methodology calculations, and registry onboarding workflows.',
                'application_deadline' => '2026-12-31',
                'status'               => 'open',
                'sort_order'           => 4,
            ],
        ];

        $stmt = $pdo->prepare("INSERT INTO job_openings (
            slug, title, sector, location, employment_type, description,
            application_deadline, status, sort_order
        ) VALUES (
            :slug, :title, :sector, :location, :employment_type, :description,
            :application_deadline, :status, :sort_order
        ) ON DUPLICATE KEY UPDATE
            title = VALUES(title),
            location = VALUES(location),
            status = VALUES(status)");

        foreach ($openings as $job) {
            $stmt->execute($job);
        }
    }
}
