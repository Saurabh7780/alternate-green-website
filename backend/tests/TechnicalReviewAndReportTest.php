<?php

declare(strict_types=1);

namespace App\Tests;

use App\Config\Database;
use App\Controllers\Admin\AdminTechnicalReviewController;
use App\Controllers\Admin\AdminVerificationReportController;
use App\Exceptions\ValidationException;
use App\Http\Request;
use PDO;

class TechnicalReviewAndReportTest
{
    public static function run(): void
    {
        Database::disconnect();
        $pdo = Database::getConnection();

        // Super Admin session
        $_SESSION['user'] = [
            'id'    => 1,
            'name'  => 'Dev Admin',
            'email' => 'admin@alternategreen.test',
            'role'  => 'super_admin',
        ];

        $reviewController = new AdminTechnicalReviewController();
        $reportController = new AdminVerificationReportController();

        // 1. Technical Reviews: List
        $reqList = new Request('GET', '/api/v1/admin/technical-reviews');
        $resList = $reviewController->index($reqList);
        $listData = $resList->getData()['data'] ?? [];
        if (!isset($listData['items'])) {
            throw new \RuntimeException("Technical reviews list response missing 'items' key.");
        }

        // 2. Segregation of Duties Check:
        // Project 1 has lead_auditor_id = 1. Attempting to assign Reviewer ID 1 should throw ValidationException.
        $segregationEnforced = false;
        try {
            $reqInvalidAssign = new Request('POST', '/api/v1/admin/technical-reviews', [], [
                'project_id'  => 1,
                'reviewer_id' => 1, // Same as Lead Auditor!
            ]);
            $reviewController->store($reqInvalidAssign);
        } catch (ValidationException $e) {
            $segregationEnforced = true;
        }

        if (!$segregationEnforced) {
            throw new \RuntimeException("Security check failed: System allowed Lead Auditor to perform their own Independent Technical Review.");
        }

        // 3. Assign Independent Reviewer (Elena Rostova, ID 4)
        $reqValidAssign = new Request('POST', '/api/v1/admin/technical-reviews', [], [
            'project_id'  => 1,
            'reviewer_id' => 4, // Elena Rostova, certified independent reviewer
            'status'      => 'assigned',
        ]);
        $resValidAssign = $reviewController->store($reqValidAssign);
        $reviewData = $resValidAssign->getData()['data']['review'] ?? [];
        if (empty($reviewData['id'])) {
            throw new \RuntimeException("Failed to assign technical review round.");
        }
        $reviewId = (int)$reviewData['id'];

        // 4. Conflict of Interest Gate:
        // Attempting to approve without clearing conflict declaration should fail
        $conflictEnforced = false;
        try {
            $reqInvalidSign = new Request('POST', "/api/v1/admin/technical-reviews/{$reviewId}/sign-off", [], [
                'decision'                     => 'approved',
                'conflict_of_interest_cleared' => false,
            ]);
            $reqInvalidSign->setParams(['id' => (string)$reviewId]);
            $reviewController->signOff($reqInvalidSign);
        } catch (ValidationException $e) {
            $conflictEnforced = true;
        }

        if (!$conflictEnforced) {
            throw new \RuntimeException("Compliance check failed: System permitted sign-off without clearing Conflict of Interest.");
        }

        // 5. Valid Sign-off with Conflict Clearance & Checklist Data
        $reqValidSign = new Request('POST', "/api/v1/admin/technical-reviews/{$reviewId}/sign-off", [], [
            'decision'                     => 'approved',
            'conflict_of_interest_cleared' => true,
            'conflict_notes'               => 'No commercial or financial relationship with project sponsors Verdant Highlands Ltd.',
            'review_summary'               => 'Methodology VM0007 applicability parameters and stratification verified; sampling error under 10% bounds.',
        ]);
        $reqValidSign->setParams(['id' => (string)$reviewId]);
        $resValidSign = $reviewController->signOff($reqValidSign);
        $signedReview = $resValidSign->getData()['data']['review'] ?? [];
        if (($signedReview['status'] ?? '') !== 'approved') {
            throw new \RuntimeException("Technical review failed to reach 'approved' status.");
        }

        // 6. Verification Reports: List
        $reqReportList = new Request('GET', '/api/v1/admin/reports');
        $resReportList = $reportController->index($reqReportList);
        $reportListData = $resReportList->getData()['data'] ?? [];
        if (!isset($reportListData['items'])) {
            throw new \RuntimeException("Reports list response missing 'items' key.");
        }

        // 7. Verification Reports: Create Draft
        $reqReportDraft = new Request('POST', '/api/v1/admin/reports', [], [
            'project_id'                    => 1,
            'report_type'                   => 'verification',
            'decision_statement'            => 'positive_opinion',
            'decision_rationale'            => 'Quantification of net GHG removals from afforestation activities over monitoring period 2024-2025.',
            'verified_ghg_reductions_tco2e' => 45000.00,
            'signatory_id'                  => 5, // Arthur Pendelton, Authorized Signatory
        ]);
        $resReportDraft = $reportController->store($reqReportDraft);
        $draftReport = $resReportDraft->getData()['data']['report'] ?? [];
        if (empty($draftReport['id']) || empty($draftReport['report_number'])) {
            throw new \RuntimeException("Failed to create verification report draft.");
        }
        $reportId = (int)$draftReport['id'];

        // 8. NON-BYPASSABLE VVB DECISION GATE CHECK:
        // Project 1 has seeded CAR-01 open ('major').
        // Attempting to issue positive_opinion MUST throw ValidationException!
        $gatekeeperBlocked = false;
        try {
            $reqIssue = new Request('POST', "/api/v1/admin/reports/{$reportId}/issue", [], [
                'decision_statement' => 'positive_opinion',
            ]);
            $reqIssue->setParams(['id' => (string)$reportId]);
            $reportController->issue($reqIssue);
        } catch (ValidationException $e) {
            $gatekeeperBlocked = true;
        }

        if (!$gatekeeperBlocked) {
            throw new \RuntimeException("CRITICAL VVB INTEGRITY FAILURE: Positive verification statement was issued despite open Major CARs on project!");
        }

        // 9. Clean up test records
        $reqDelReview = new Request('DELETE', "/api/v1/admin/technical-reviews/{$reviewId}");
        $reqDelReview->setParams(['id' => (string)$reviewId]);
        $reviewController->destroy($reqDelReview);

        $reqDelReport = new Request('DELETE', "/api/v1/admin/reports/{$reportId}");
        $reqDelReport->setParams(['id' => (string)$reportId]);
        $reportController->destroy($reqDelReport);

        echo "  [PASS] TechnicalReviewAndReportTest: Segregation of duties, conflict clearance, and non-bypassable decision gate verified.\n";
    }
}
