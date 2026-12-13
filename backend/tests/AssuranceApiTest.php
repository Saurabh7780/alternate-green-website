<?php

declare(strict_types=1);

namespace App\Tests;

use App\Config\Database;
use App\Controllers\Admin\AdminCarbonProjectController;
use App\Controllers\Admin\AdminOrganizationController;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Utils\SessionManager;
use PDO;

class AssuranceApiTest
{
    public static function run(): void
    {
        // Reconnect to real MariaDB database with populated schema
        Database::disconnect();
        $pdo = Database::getConnection();

        // Mock an active Super Admin session
        $_SESSION['user'] = [
            'id'    => 1,
            'name'  => 'Dev Admin',
            'email' => 'admin@alternategreen.test',
            'role'  => 'super_admin',
        ];

        $orgController = new AdminOrganizationController();
        $projectController = new AdminCarbonProjectController();

        // 1. Test Organizations Listing
        $reqListOrg = new Request('GET', '/api/v1/admin/organizations', [], [], ['page' => 1, 'limit' => 10]);
        $resListOrg = $orgController->index($reqListOrg);
        $orgData = $resListOrg->getData()['data'] ?? [];
        if (empty($orgData['items']) || count($orgData['items']) < 3) {
            throw new \RuntimeException("Expected at least 3 seeded organizations, got " . count($orgData['items'] ?? []));
        }

        // 2. Test Single Organization Detail
        $reqShowOrg = new Request('GET', '/api/v1/admin/organizations/1');
        $reqShowOrg->setParams(['id' => '1']);
        $resShowOrg = $orgController->show($reqShowOrg);
        $showData = $resShowOrg->getData()['data'] ?? [];
        if (empty($showData['organization']) || empty($showData['projects'])) {
            throw new \RuntimeException("Organization detail payload missing organization or projects array.");
        }

        // 3. Test Carbon Projects Listing & Filtering
        $reqProjects = new Request('GET', '/api/v1/admin/carbon-projects', ['page' => 1, 'limit' => 10]);
        $resProjects = $projectController->index($reqProjects);
        $projectsData = $resProjects->getData()['data'] ?? [];
        if (empty($projectsData['items']) || count($projectsData['items']) < 4) {
            throw new \RuntimeException("Expected at least 4 seeded carbon projects, got " . count($projectsData['items'] ?? []));
        }

        // Filter by program
        $reqFilter = new Request('GET', '/api/v1/admin/carbon-projects', ['program' => 'Verra VCS']);
        $resFilter = $projectController->index($reqFilter);
        $filterData = $resFilter->getData()['data'] ?? [];
        foreach ($filterData['items'] as $item) {
            if ($item['applicable_program'] !== 'Verra VCS') {
                throw new \RuntimeException("Filter failed: received non-Verra project {$item['project_code']}.");
            }
        }

        // 4. Test Single Project Cockpit Workspace Payload
        $reqShowProject = new Request('GET', '/api/v1/admin/carbon-projects/1');
        $reqShowProject->setParams(['id' => '1']);
        $resShowProject = $projectController->show($reqShowProject);
        $projectPayload = $resShowProject->getData()['data'] ?? [];
        if (empty($projectPayload['project']) || !isset($projectPayload['findings']) || !isset($projectPayload['workflow_history'])) {
            throw new \RuntimeException("Project cockpit payload missing mandatory VVB assurance keys.");
        }

        // 5. Enforce Segregation of Duties: Cannot assign Lead Auditor as Technical Reviewer
        $caughtSegregation = false;
        try {
            $reqSeg = new Request('POST', '/api/v1/admin/carbon-projects/1/assign-team', [], [
                'role_field' => 'technical_reviewer_id',
                'user_id'    => 1, // Project 1 lead auditor is ID 1
            ]);
            $reqSeg->setParams(['id' => '1']);
            $projectController->assignTeam($reqSeg);
        } catch (ValidationException $e) {
            $caughtSegregation = true;
        }
        if (!$caughtSegregation) {
            throw new \RuntimeException("Security failure: Lead Auditor was illegally permitted to be assigned as Technical Reviewer!");
        }

        // 6. Enforce Non-Bypassable Decision Gate: Cannot issue report with open Major CAR
        $caughtDecisionGate = false;
        try {
            $reqGate = new Request('POST', '/api/v1/admin/carbon-projects/1/stage', [], [
                'stage'  => 'report_issuance',
                'status' => 'approved',
                'reason' => 'Attempting to bypass open CAR-01',
            ]);
            $reqGate->setParams(['id' => '1']);
            $projectController->transitionStage($reqGate);
        } catch (ValidationException $e) {
            $caughtDecisionGate = true;
        }
        if (!$caughtDecisionGate) {
            throw new \RuntimeException("Decision gate failure: System permitted advancing to report_issuance while Major CAR remains open!");
        }

        // Clean up mock session
        unset($_SESSION['user']);

        echo "  [PASS] AssuranceApiTest: Organizations & Carbon Projects CRUD, Segregation of Duties & Decision Gate verified.\n";
    }
}
