<?php

declare(strict_types=1);

namespace Database\Seeders;

use PDO;

class SettingSeeder
{
    public static function run(PDO $pdo): void
    {
        $settings = [
            [
                'key'         => 'site_name',
                'value'       => 'Alternate Green',
                'type'        => 'string',
                'group'       => 'general',
                'is_public'   => 1,
                'description' => 'Global public organization brand name',
            ],
            [
                'key'         => 'site_tagline',
                'value'       => 'Building a More Sustainable Future Through Verified Climate Action',
                'type'        => 'string',
                'group'       => 'general',
                'is_public'   => 1,
                'description' => 'Homepage primary mission tagline',
            ],
            [
                'key'         => 'site_description',
                'value'       => 'Independent carbon validation and verification, ESG advisory, net-zero decarbonization, and accredited environmental assurance services.',
                'type'        => 'text',
                'group'       => 'seo',
                'is_public'   => 1,
                'description' => 'Default meta description for search engines and social cards',
            ],
            [
                'key'         => 'contact_email',
                'value'       => 'inquiries@alternategreen.com',
                'type'        => 'string',
                'group'       => 'contact',
                'is_public'   => 1,
                'description' => 'Public inquiries email address',
            ],
            [
                'key'         => 'careers_email',
                'value'       => 'careers@alternategreen.com',
                'type'        => 'string',
                'group'       => 'contact',
                'is_public'   => 1,
                'description' => 'Careers submission email address',
            ],
            [
                'key'         => 'accreditation_badges',
                'value'       => json_encode([
                    'UNFCCC CDM Accredited DOE',
                    'Verra VCS Approved VVB',
                    'Gold Standard for the Global Goals (GS4GG)',
                    'Global Carbon Council (GCC)',
                ]),
                'type'        => 'json',
                'group'       => 'compliance',
                'is_public'   => 1,
                'description' => 'List of active international greenhouse gas auditor accreditations',
            ],
        ];

        $stmt = $pdo->prepare("INSERT INTO site_settings (
            setting_key, setting_value, setting_type, setting_group, is_public, description
        ) VALUES (
            :key, :value, :type, :group, :is_public, :description
        ) ON DUPLICATE KEY UPDATE
            setting_value = VALUES(setting_value),
            description = VALUES(description)");

        foreach ($settings as $s) {
            $stmt->execute($s);
        }
    }
}
