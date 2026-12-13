<?php

declare(strict_types=1);

namespace App\Tests;

use App\Config\Database;
use App\Controllers\Admin\AdminCarbonDocumentController;
use App\Http\Request;
use PDO;

class CarbonDocumentTest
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

        $docController = new AdminCarbonDocumentController();

        // 1. List documents for Project 1
        $reqList = new Request('GET', '/api/v1/admin/carbon-projects/1/documents');
        $reqList->setParams(['id' => '1']);
        $resList = $docController->index($reqList);
        $listData = $resList->getData()['data'] ?? [];
        if (!isset($listData['documents'])) {
            throw new \RuntimeException("Documents list response missing 'documents' key.");
        }

        // 2. Store a document entry / request (PDD)
        $reqStore = new Request('POST', '/api/v1/admin/carbon-projects/1/documents', [], [
            'title'           => 'Project Design Document (PDD) - Cairngorms Native Reforestation',
            'category'        => 'pdd',
            'confidentiality' => 'client_restricted',
            'due_date'        => '2026-12-01',
        ]);
        $reqStore->setParams(['id' => '1']);
        $resStore = $docController->store($reqStore);
        $docData = $resStore->getData()['data']['document'] ?? [];
        if (empty($docData['id'])) {
            throw new \RuntimeException("Failed to create document record.");
        }
        $docId = (int)$docData['id'];

        // 3. Simulate file version upload
        $tempFile = tempnam(sys_get_temp_dir(), 'test_pdd_') . '.pdf';
        file_put_contents($tempFile, "%PDF-1.4\n% Sample PDD PDF content for Alternate Green assurance.\n%%EOF");
        $expectedHash = hash_file('sha256', $tempFile);

        $_FILES['file'] = [
            'name'     => 'Cairngorms_ARR_PDD_v1.0.pdf',
            'type'     => 'application/pdf',
            'tmp_name' => $tempFile,
            'error'    => UPLOAD_ERR_OK,
            'size'     => filesize($tempFile),
        ];

        $reqVer = new Request('POST', "/api/v1/admin/carbon-projects/1/documents/{$docId}/versions");
        $reqVer->setParams(['id' => '1', 'docId' => (string)$docId]);
        $resVer = $docController->uploadVersion($reqVer);
        $verData = $resVer->getData()['data'] ?? [];
        $latestVersion = $verData['versions'][0] ?? [];

        if (empty($latestVersion) || $latestVersion['version_number'] !== '1.0') {
            throw new \RuntimeException("Expected version_number 1.0, got " . ($latestVersion['version_number'] ?? 'none'));
        }

        if ($latestVersion['sha256_hash'] !== $expectedHash) {
            throw new \RuntimeException("SHA-256 hash mismatch! Computed: {$latestVersion['sha256_hash']}, Expected: {$expectedHash}");
        }

        $versionId = (int)$latestVersion['id'];

        // 4. Test Authorized Download Streaming
        $reqDownload = new Request('GET', "/api/v1/admin/carbon-projects/1/documents/{$docId}/versions/{$versionId}/download");
        $reqDownload->setParams(['id' => '1', 'docId' => (string)$docId, 'versionId' => (string)$versionId]);
        $resDownload = $docController->downloadVersion($reqDownload);

        if ($resDownload->getStatusCode() !== 200) {
            throw new \RuntimeException("Download returned status " . $resDownload->getStatusCode());
        }

        $headers = $resDownload->getHeaders();
        if ($headers['Content-Type'] !== 'application/pdf') {
            throw new \RuntimeException("Download header Content-Type mismatch: " . $headers['Content-Type']);
        }
        if (!str_contains($headers['Content-Disposition'] ?? '', 'attachment;')) {
            throw new \RuntimeException("Missing attachment Content-Disposition header.");
        }

        // 5. Test Technical Reviewer Document Review (Approval)
        $reqReview = new Request('PUT', "/api/v1/admin/carbon-projects/1/documents/{$docId}/versions/{$versionId}/review", [], [
            'status' => 'approved',
            'notes'  => 'PDD baseline methodology calculations validated against Verra VM0007 criteria.',
        ]);
        $reqReview->setParams(['id' => '1', 'docId' => (string)$docId, 'versionId' => (string)$versionId]);
        $resReview = $docController->review($reqReview);
        $reviewData = $resReview->getData()['data']['version'] ?? [];
        if ($reviewData['review_status'] !== 'approved') {
            throw new \RuntimeException("Document review status was not updated to approved.");
        }

        // Clean up mock upload file
        unset($_FILES['file']);
        if (file_exists($tempFile)) {
            @unlink($tempFile);
        }
        unset($_SESSION['user']);

        echo "  [PASS] CarbonDocumentTest: Evidence upload, SHA-256 integrity, private streaming & review verified.\n";
    }
}
