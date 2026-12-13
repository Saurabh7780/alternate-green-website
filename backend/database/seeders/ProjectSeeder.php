<?php

declare(strict_types=1);

namespace Database\Seeders;

use PDO;

class ProjectSeeder
{
    public static function run(PDO $pdo): void
    {
        $projects = [
            [
                'title'                => '250 MW Grid-Connected Solar PV Park',
                'slug'                 => '250-mw-grid-connected-solar-pv-park',
                'category'             => 'Renewable Energy',
                'country'              => 'India (Rajasthan)',
                'project_description'  => 'Independent validation and annual verification of clean electricity generation displacing coal-heavy regional grid power.',
                'methodology'          => 'ACM0002 / VMR0006',
                'applicable_standards' => 'Verra VCS (VMR0006)',
                'impact_metrics'       => '420,000 tCO2e / year',
                'image_url'            => 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=700&auto=format&fit=crop&q=80',
                'is_featured'          => 1,
                'sort_order'           => 1,
            ],
            [
                'title'                => 'Coastal Mangrove Restoration & Blue Carbon',
                'slug'                 => 'coastal-mangrove-restoration-blue-carbon',
                'category'             => 'Nature-Based / AFOLU',
                'country'              => 'Southeast Asia',
                'project_description'  => 'Rigorous biomass field sampling, tidal hydrological assessment, and community benefit validation across 4,500 hectares.',
                'methodology'          => 'VM0007 / VM0033',
                'applicable_standards' => 'Plan Vivo & Verra ARR',
                'impact_metrics'       => '180,000 tCO2e / year',
                'image_url'            => 'https://images.unsplash.com/photo-1544979590-37e9b47eb705?w=700&auto=format&fit=crop&q=80',
                'is_featured'          => 1,
                'sort_order'           => 2,
            ],
            [
                'title'                => 'Agricultural Biomass Cogeneration Facility',
                'slug'                 => 'agricultural-biomass-cogeneration-facility',
                'category'             => 'Energy Efficiency',
                'country'              => 'Turkey',
                'project_description'  => 'Validation of agricultural residue fuel utilization replacing fossil fuel boilers in industrial processing plants.',
                'methodology'          => 'ACM0006',
                'applicable_standards' => 'Gold Standard for the Global Goals',
                'impact_metrics'       => '125,000 tCO2e / year',
                'image_url'            => 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700&auto=format&fit=crop&q=80',
                'is_featured'          => 0,
                'sort_order'           => 3,
            ],
            [
                'title'                => 'Regenerative Agriculture & Soil Carbon Protocol',
                'slug'                 => 'regenerative-agriculture-soil-carbon-protocol',
                'category'             => 'Agriculture',
                'country'              => 'India (Madhya Pradesh)',
                'project_description'  => 'Verification of reduced tillage, cover cropping, and biological input regimes across 12,000 smallholder farmers.',
                'methodology'          => 'VM0042 Methodology',
                'applicable_standards' => 'Verra VM0042 Methodology',
                'impact_metrics'       => '95,000 tCO2e / year',
                'image_url'            => 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=700&auto=format&fit=crop&q=80',
                'is_featured'          => 1,
                'sort_order'           => 4,
            ],
            [
                'title'                => '150 MW Offshore Wind Power Verification',
                'slug'                 => '150-mw-offshore-wind-power-verification',
                'category'             => 'Renewable Energy',
                'country'              => 'United Kingdom / North Sea',
                'project_description'  => 'Turbine generation data audit, transmission loss calculations, and offshore substation metering validation.',
                'methodology'          => 'ACM0002 / ISO 14064-2',
                'applicable_standards' => 'GCC & ISO 14064-2',
                'impact_metrics'       => '310,000 tCO2e / year',
                'image_url'            => 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=700&auto=format&fit=crop&q=80',
                'is_featured'          => 0,
                'sort_order'           => 5,
            ],
            [
                'title'                => 'Industrial Cement Kiln Waste Heat Recovery',
                'slug'                 => 'industrial-cement-kiln-waste-heat-recovery',
                'category'             => 'Energy Efficiency',
                'country'              => 'United Arab Emirates',
                'project_description'  => 'Capture of high-temperature preheater exhaust gases to drive a 22 MW captive steam turbine generator.',
                'methodology'          => 'AM0024 / GCCM001',
                'applicable_standards' => 'Global Carbon Council (GCC)',
                'impact_metrics'       => '140,000 tCO2e / year',
                'image_url'            => 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&auto=format&fit=crop&q=80',
                'is_featured'          => 0,
                'sort_order'           => 6,
            ],
        ];

        $stmt = $pdo->prepare("INSERT INTO projects (
            title, slug, category, country, project_description, methodology,
            applicable_standards, impact_metrics, image_url, is_featured, sort_order, status, published_at
        ) VALUES (
            :title, :slug, :category, :country, :project_description, :methodology,
            :applicable_standards, :impact_metrics, :image_url, :is_featured, :sort_order, 'published', NOW()
        ) ON DUPLICATE KEY UPDATE
            title = VALUES(title),
            impact_metrics = VALUES(impact_metrics),
            sort_order = VALUES(sort_order)");

        foreach ($projects as $p) {
            $stmt->execute($p);
        }
    }
}
