<?php

declare(strict_types=1);

namespace Database\Seeders;

use PDO;

class TeamSeeder
{
    public static function run(PDO $pdo): void
    {
        $members = [
            [
                'name'            => 'Kaviraj Singh',
                'role'            => 'Managing Director & Founder',
                'credentials'     => 'Lead Greenhouse Gas Auditor • 20+ Years Expertise',
                'bio'             => 'Leading climate expert with extensive background in UNFCCC CDM, Verra, and international carbon governance.',
                'image_url'       => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
                'type'            => 'leadership',
                'committee_title' => null,
                'committee_scope' => null,
                'sort_order'      => 1,
            ],
            [
                'name'            => 'Dr. Ashok Kumar',
                'role'            => 'Technical Director & Lead Auditor',
                'credentials'     => 'Ph.D. Environmental Sciences • Sectoral Expert',
                'bio'             => 'Directs Alternate Green’s technical evaluation committee ensuring methodological precision across AFOLU and renewable projects.',
                'image_url'       => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
                'type'            => 'leadership',
                'committee_title' => null,
                'committee_scope' => null,
                'sort_order'      => 2,
            ],
            [
                'name'            => 'Priyanka Sharma',
                'role'            => 'Head of ESG & Corporate Sustainability',
                'credentials'     => 'GRI Certified • Sustainability Assurance Lead',
                'bio'             => 'Specializes in corporate ESG disclosure, BRSR compliance, and sustainability assurance for multinational corporations.',
                'image_url'       => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
                'type'            => 'leadership',
                'committee_title' => null,
                'committee_scope' => null,
                'sort_order'      => 3,
            ],
            [
                'name'            => 'Marcus Vance',
                'role'            => 'Head of International Operations (Europe & UK)',
                'credentials'     => 'Carbon Markets Strategist • Oxford Alum',
                'bio'             => 'Coordinates European and Article 6 verification engagements, international registry relations, and digital workflows.',
                'image_url'       => 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80',
                'type'            => 'leadership',
                'committee_title' => null,
                'committee_scope' => null,
                'sort_order'      => 4,
            ],
            [
                'name'            => 'Er. Rajesh Mathur',
                'role'            => 'Sectoral Lead: Energy & Industrial Processes',
                'credentials'     => 'Chartered Energy Auditor • ISO 14064 Assessor',
                'bio'             => 'Supervises technical evaluations for thermal power, renewables, cement, steel, and chemical production.',
                'image_url'       => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
                'type'            => 'committee_head',
                'committee_title' => 'Energy & Industrial Processes',
                'committee_scope' => 'Thermal power, renewables, cement, steel, chemical production.',
                'sort_order'      => 5,
            ],
            [
                'name'            => 'Dr. Aruna Sen',
                'role'            => 'Sectoral Lead: AFOLU & Nature-Based Solutions',
                'credentials'     => 'Ph.D. Soil Microbiology • Forestry Specialist',
                'bio'             => 'Leads technical committees on forestry, blue carbon, regenerative agronomy, and soil carbon sequestration.',
                'image_url'       => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=80',
                'type'            => 'committee_head',
                'committee_title' => 'AFOLU & Nature-Based Solutions',
                'committee_scope' => 'Forestry, blue carbon, regenerative agronomy, soil carbon.',
                'sort_order'      => 6,
            ],
            [
                'name'            => 'Tariq Al-Mansoor',
                'role'            => 'Sectoral Lead: Waste Handling & Methane Capture',
                'credentials'     => 'M.Tech Environmental Engineering',
                'bio'             => 'Specializes in municipal solid waste, landfill gas recovery, and anaerobic wastewater treatment audits.',
                'image_url'       => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
                'type'            => 'committee_head',
                'committee_title' => 'Waste Handling & Methane Capture',
                'committee_scope' => 'Municipal solid waste, landfill gas, anaerobic wastewater treatment.',
                'sort_order'      => 7,
            ],
            [
                'name'            => 'Priyanka Sharma',
                'role'            => 'Sectoral Lead: Corporate ESG Assurance',
                'credentials'     => 'GRI & BRSR Senior Lead Auditor',
                'bio'             => 'Directs audit committees evaluating BRSR reporting, GRI Standards, materiality determination, and ISAE 3000.',
                'image_url'       => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
                'type'            => 'committee_head',
                'committee_title' => 'Corporate ESG Assurance',
                'committee_scope' => 'BRSR, GRI Standards, materiality determination, ISAE 3000.',
                'sort_order'      => 8,
            ],
        ];

        $stmt = $pdo->prepare("INSERT INTO team_members (
            name, role, credentials, bio, type, committee_title,
            committee_scope, image_url, sort_order, is_active
        ) VALUES (
            :name, :role, :credentials, :bio, :type, :committee_title,
            :committee_scope, :image_url, :sort_order, 1
        ) ON DUPLICATE KEY UPDATE
            role = VALUES(role),
            bio = VALUES(bio),
            sort_order = VALUES(sort_order)");

        foreach ($members as $m) {
            $stmt->execute($m);
        }
    }
}
