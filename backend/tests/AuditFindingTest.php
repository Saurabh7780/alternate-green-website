<?php

declare(strict_types=1);

namespace App\Tests;

use App\Config\Database;
use App\Controllers\Admin\AdminAuditScheduleController;
use App\Controllers\Admin\AdminFindingController;
use App\Exceptions\ValidationException;
use App\Http\Request;
use PDO;

class AuditFindingTest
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

        $auditController = new AdminAuditScheduleController();
        $findingController = new AdminFindingController();

        // 1. Audit Schedule: List
        $reqAuditList = new Request('GET', '/api/v1/admin/audits');
        $resAuditList = $auditController->index($reqAuditList);
        $auditListData = $resAuditList->getData()['data'] ?? [];
        if (!isset($auditListData['items'])) {
            throw new \RuntimeException("Audit schedules list response missing 'items' key.");
        }

        // 2. Audit Schedule: Create
        $reqAuditCreate = new Request('POST', '/api/v1/admin/audits', [], [
            'project_id'       => 1,
            'audit_title'      => 'Automated Test On-Site Surveillance Audit',
            'audit_type'       => 'on_site',
            'lead_auditor_id'  => 1,
            'start_date'       => '2026-12-10',
            'end_date'         => '2026-12-14',
            'location'         => 'Highland Cairngorms Sector 4',
            'scope_objectives' => 'Verification of canopy density and soil carbon core sampling protocols.',
            'status'           => 'scheduled',
        ]);
        $resAuditCreate = $auditController->store($reqAuditCreate);
        $createdAudit = $resAuditCreate->getData()['data']['audit'] ?? [];
        if (empty($createdAudit['id'])) {
            throw new \RuntimeException("Failed to create audit schedule record.");
        }
        $auditId = (int)$createdAudit['id'];

        // 3. Audit Schedule: Update / Reschedule
        $reqAuditUpdate = new Request('PUT', "/api/v1/admin/audits/{$auditId}", [], [
            'status'            => 'rescheduled',
            'reschedule_reason' => 'Severe blizzard weather warning in Cairngorms region.',
            'start_date'        => '2026-12-18',
            'end_date'          => '2026-12-22',
        ]);
        $reqAuditUpdate->setParams(['id' => (string)$auditId]);
        $resAuditUpdate = $auditController->update($reqAuditUpdate);
        $updatedAudit = $resAuditUpdate->getData()['data']['audit'] ?? [];
        if (($updatedAudit['status'] ?? '') !== 'rescheduled') {
            throw new \RuntimeException("Failed to update audit schedule status to 'rescheduled'.");
        }

        // 4. Audit Schedule: Calendar query
        $reqCalendar = new Request('GET', '/api/v1/admin/audits/calendar?start_date=2026-12-01&end_date=2026-12-31');
        $resCalendar = $auditController->calendar($reqCalendar);
        $calendarEvents = $resCalendar->getData()['data']['events'] ?? null;
        if (!is_array($calendarEvents)) {
            throw new \RuntimeException("Calendar endpoint did not return an array of events.");
        }

        // 5. Findings: List
        $reqFindingList = new Request('GET', '/api/v1/admin/findings');
        $resFindingList = $findingController->index($reqFindingList);
        $findingListData = $resFindingList->getData()['data'] ?? [];
        if (!isset($findingListData['items'])) {
            throw new \RuntimeException("Findings list response missing 'items' key.");
        }

        // 6. Findings: Issue New CAR
        $reqFindingStore = new Request('POST', '/api/v1/admin/findings', [], [
            'project_id'         => 1,
            'category'           => 'CAR',
            'standard_reference' => 'VCS v4.4 Section 3.14.2 - Leakage Monitoring',
            'description'        => 'Fuelwood displacement monitoring survey was conducted with a sample size of 15 households instead of the required 30 minimum.',
            'severity'           => 'major',
            'due_date'           => '2026-11-20',
        ]);
        $resFindingStore = $findingController->store($reqFindingStore);
        $createdFinding = $resFindingStore->getData()['data']['finding'] ?? [];
        if (empty($createdFinding['id']) || empty($createdFinding['finding_code'])) {
            throw new \RuntimeException("Failed to issue finding.");
        }
        $findingId = (int)$createdFinding['id'];

        // 7. Findings: Client Corrective Action Response
        $reqResponse = new Request('POST', "/api/v1/admin/findings/{$findingId}/response", [], [
            'client_response' => 'Sample size expanded to 35 households across northern and southern village clusters. Survey sheets uploaded.',
        ]);
        $reqResponse->setParams(['id' => (string)$findingId]);
        $resResponse = $findingController->respond($reqResponse);
        $respondedFinding = $resResponse->getData()['data']['finding'] ?? [];
        if (($respondedFinding['status'] ?? '') !== 'client_responded') {
            throw new \RuntimeException("Finding status was not updated to 'client_responded'.");
        }

        // 8. Findings: Auditor Review & Closure (Non-bypassable closure rationale check)
        $closureFailedWithoutRationale = false;
        try {
            $reqInvalidReview = new Request('POST', "/api/v1/admin/findings/{$findingId}/review", [], [
                'decision' => 'close',
                'closure_rationale' => '', // empty rationale should fail validation
            ]);
            $reqInvalidReview->setParams(['id' => (string)$findingId]);
            $findingController->review($reqInvalidReview);
        } catch (ValidationException $e) {
            $closureFailedWithoutRationale = true;
        }
        if (!$closureFailedWithoutRationale) {
            throw new \RuntimeException("Security check failed: Auditor should not be able to close a finding without closure rationale.");
        }

        // 9. Findings: Auditor Review with Closure Rationale
        $reqValidReview = new Request('POST', "/api/v1/admin/findings/{$findingId}/review", [], [
            'decision'          => 'close',
            'closure_rationale' => 'Reviewed expanded survey dataset covering 35 households; variance bounds satisfy VCS precision requirements.',
            'reviewer_comments' => 'Objective evidence verified on 2026-10-25.',
        ]);
        $reqValidReview->setParams(['id' => (string)$findingId]);
        $resValidReview = $findingController->review($reqValidReview);
        $closedFinding = $resValidReview->getData()['data']['finding'] ?? [];
        if (($closedFinding['status'] ?? '') !== 'closed') {
            throw new \RuntimeException("Finding was not successfully closed by auditor.");
        }

        // 10. Summary by Project
        $reqSummary = new Request('GET', '/api/v1/admin/carbon-projects/1/findings/summary');
        $reqSummary->setParams(['id' => '1']);
        $resSummary = $findingController->summary($reqSummary);
        $summaryData = $resSummary->getData()['data']['summary'] ?? [];
        if (!isset($summaryData['total_findings']) || !isset($summaryData['closed_count'])) {
            throw new \RuntimeException("Project findings summary missing expected aggregate metrics.");
        }

        // Clean up test audit and finding
        $reqDelAudit = new Request('DELETE', "/api/v1/admin/audits/{$auditId}");
        $reqDelAudit->setParams(['id' => (string)$auditId]);
        $auditController->destroy($reqDelAudit);

        $reqDelFinding = new Request('DELETE', "/api/v1/admin/findings/{$findingId}");
        $reqDelFinding->setParams(['id' => (string)$findingId]);
        $findingController->destroy($reqDelFinding);

        echo "  [PASS] AuditFindingTest: Audit scheduling, calendar, CAR/CL lifecycle, mandatory closure rationale verified.\n";
    }
}
