<?php

declare(strict_types=1);

namespace App\Tests;

use App\Config\Database;
use App\Controllers\PortalController;
use App\Exceptions\ForbiddenException;
use App\Exceptions\NotFoundException;
use App\Http\Request;
use PDO;

class PortalTest
{
    public static function run(): void
    {
        Database::disconnect();
        $pdo = Database::getConnection();

        // 1. Authenticate as Client User (Alastair Campbell, ID 6, Org 1: Verdant Highlands Ltd.)
        $_SESSION['user'] = [
            'id'    => 6,
            'name'  => 'Alastair Campbell',
            'email' => 'client@verdant-highlands.example',
            'role'  => 'client_user',
        ];

        $portalController = new PortalController();

        // 2. Client Profile & Org Context
        $reqMe = new Request('GET', '/api/v1/portal/me');
        $resMe = $portalController->me($reqMe);
        $meData = $resMe->getData()['data'] ?? [];
        if (($meData['organization_id'] ?? 0) !== 1) {
            throw new \RuntimeException("Client user context was not resolved to organization ID 1.");
        }

        // 3. Client Projects (Multi-Tenant Isolation)
        $reqProjects = new Request('GET', '/api/v1/portal/projects');
        $resProjects = $portalController->projects($reqProjects);
        $projectItems = $resProjects->getData()['data']['projects'] ?? [];
        if (empty($projectItems)) {
            throw new \RuntimeException("Client organization has no projects returned.");
        }

        foreach ($projectItems as $p) {
            if ((int)$p['client_organization_id'] !== 1) {
                throw new \RuntimeException("MULTI-TENANT LEAK: Client received project belonging to another organization!");
            }
        }

        // 4. Strict Cross-Tenant Access Defense:
        // Project 2 belongs to CleanGrid (Org 2). Alastair Campbell (Org 1) MUST be blocked.
        $crossTenantBlocked = false;
        try {
            $reqCrossTenant = new Request('GET', '/api/v1/portal/projects/2');
            $reqCrossTenant->setParams(['id' => '2']);
            $portalController->projectShow($reqCrossTenant);
        } catch (NotFoundException|ForbiddenException $e) {
            $crossTenantBlocked = true;
        }

        if (!$crossTenantBlocked) {
            throw new \RuntimeException("CRITICAL MULTI-TENANT FAILURE: Client accessed unauthorized carbon project workspace!");
        }

        // 5. Client Document Retrieval
        $reqDocs = new Request('GET', '/api/v1/portal/projects/1/documents');
        $reqDocs->setParams(['id' => '1']);
        $resDocs = $portalController->projectDocuments($reqDocs);
        $docsData = $resDocs->getData()['data'] ?? [];
        if (!isset($docsData['documents'])) {
            throw new \RuntimeException("Client documents response missing 'documents' key.");
        }

        // 6. Client Evidence Upload
        $tempFile = tempnam(sys_get_temp_dir(), 'client_test_evd_') . '.pdf';
        file_put_contents($tempFile, "%PDF-1.4\n% Verdant Highlands revised soil core sampling calibration data.\n%%EOF");
        $_FILES['file'] = [
            'name'     => 'Revised_Soil_Calibration_Nov2026.pdf',
            'type'     => 'application/pdf',
            'tmp_name' => $tempFile,
            'error'    => UPLOAD_ERR_OK,
            'size'     => filesize($tempFile),
        ];
        $_POST = [
            'title'    => 'Revised Soil Calibration Nov 2026',
            'category' => 'finding_response',
        ];

        $reqUpload = new Request('POST', '/api/v1/portal/projects/1/documents');
        $reqUpload->setParams(['id' => '1']);
        $resUpload = $portalController->uploadEvidence($reqUpload);
        $uploadData = $resUpload->getData()['data'] ?? [];
        if (empty($uploadData['sha256']) || empty($uploadData['document_id'])) {
            throw new \RuntimeException("Client evidence upload failed to record SHA-256 seal.");
        }

        // 7. Client Reports
        $reqReports = new Request('GET', '/api/v1/portal/reports');
        $resReports = $portalController->reports($reqReports);
        $reportsList = $resReports->getData()['data']['reports'] ?? null;
        if (!is_array($reportsList)) {
            throw new \RuntimeException("Client reports did not return an array.");
        }

        echo "  [PASS] PortalTest: Multi-tenant organizational isolation, cross-tenant defense & evidence upload verified.\n";
    }
}
