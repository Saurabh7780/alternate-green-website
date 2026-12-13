<?php

declare(strict_types=1);

require dirname(__DIR__, 2) . '/backend/bootstrap.php';

use App\Config\Database;

$pdo = Database::getConnection();

echo "Seeding Phase 6 Technical Reviews and Verification Reports...\n";

// 1. Technical Review for Cairngorms Native ARR (Project 1) - Reviewer: Elena Rostova (ID 4)
$pdo->exec("INSERT INTO `technical_reviews` (
    `id`, `project_id`, `reviewer_id`, `review_round`, `status`,
    `conflict_of_interest_cleared`, `conflict_notes`, `review_summary`
) VALUES (
    1, 1, 4, 1, 'in_progress',
    1, 'Certified independent reviewer with no commercial affiliation to Verdant Highlands Agroforestry Ltd.',
    'Desk evaluation of baseline stratification in progress. Biomass plots density under review following revised survey dataset.'
) ON DUPLICATE KEY UPDATE `status` = VALUES(`status`), `conflict_of_interest_cleared` = VALUES(`conflict_of_interest_cleared`)");

// 2. Technical Review for CleanGrid Solar (Project 2) - Reviewer: Elena Rostova (ID 4) - Approved
$pdo->exec("INSERT INTO `technical_reviews` (
    `id`, `project_id`, `reviewer_id`, `review_round`, `status`,
    `conflict_of_interest_cleared`, `conflict_notes`, `review_summary`, `signed_off_at`
) VALUES (
    2, 2, 4, 1, 'approved',
    1, 'Independent VVB technical peer review completed. Conflict of interest cleared.',
    'Scada telemetry review and grid export coefficients satisfy ACM0002. Auxiliary power consumption verified against local substation meters.',
    NOW()
) ON DUPLICATE KEY UPDATE `status` = VALUES(`status`), `signed_off_at` = VALUES(`signed_off_at`)");

// 3. Verification Report Draft for Cairngorms Native ARR (Project 1)
$pdo->exec("INSERT INTO `verification_reports` (
    `id`, `project_id`, `report_type`, `report_number`, `version`,
    `status`, `decision_statement`, `decision_rationale`, `verified_ghg_reductions_tco2e`, `signatory_id`
) VALUES (
    1, 1, 'verification', 'AG-VR-2026-001', '1.0',
    'draft', 'positive_opinion',
    'Alternate Green independent assurance of net GHG removals from afforestation activities over monitoring period 2024-2025. Verification pending final closure of remaining clarification items.',
    45000.00, 5
) ON DUPLICATE KEY UPDATE `report_number` = VALUES(`report_number`), `decision_statement` = VALUES(`decision_statement`)");

// 4. Verification Report Issued for Rwanda Clean Cooking (Project 3)
$pdo->exec("INSERT INTO `verification_reports` (
    `id`, `project_id`, `report_type`, `report_number`, `version`,
    `status`, `decision_statement`, `decision_rationale`, `verified_ghg_reductions_tco2e`, `signatory_id`, `issued_at`
) VALUES (
    2, 3, 'verification', 'AG-VR-2026-002', '1.0',
    'issued', 'positive_opinion',
    'Alternate Green has conducted the verification of the greenhouse gas assertion of the Rwanda Clean Cooking & Thermal Energy Distribution Project in accordance with Gold Standard rules. Sampling confirmed with 95% statistical confidence that reported emissions reductions are materially correct and free from material misstatement.',
    62000.00, 5, '2026-10-24 14:30:00'
) ON DUPLICATE KEY UPDATE `status` = VALUES(`status`), `issued_at` = VALUES(`issued_at`)");

echo "[✓] Phase 6 seed data applied successfully.\n";
