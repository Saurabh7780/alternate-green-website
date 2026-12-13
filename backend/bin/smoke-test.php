<?php
declare(strict_types=1);

/**
 * Headless Smoke Test Verification Script for Alternate Green API & Admin Endpoints
 */

$baseUrl = 'http://localhost:8000';
$cookieFile = __DIR__ . '/smoke-test-cookies.txt';
if (file_exists($cookieFile)) {
    unlink($cookieFile);
}

$tests = [
    ['GET', '/api/v1/health', 200, 'Health liveness check'],
    ['GET', '/api/v1/settings/public', 200, 'Public settings'],
    ['GET', '/api/v1/articles', 200, 'Published articles collection'],
    ['GET', '/api/v1/projects', 200, 'Published projects collection'],
    ['GET', '/api/v1/services', 200, 'Published services collection'],
    ['GET', '/api/v1/team', 200, 'Published team members'],
    ['GET', '/api/v1/jobs', 200, 'Published job openings'],
    ['GET', '/api/v1/navigation', 200, 'Navigation menu'],
    ['GET', '/api/v1/articles/non-existent-slug-12345', 404, 'Non-existent article 404 response'],
    ['GET', '/api/v1/admin/articles', 401, 'Protected admin route unauthenticated 401'],
];

echo "========================================================\n";
echo " Alternate Green — Pre-Deployment API Smoke Test\n";
echo "========================================================\n\n";

$allPassed = true;
$results = [];

foreach ($tests as [$method, $endpoint, $expectedStatus, $desc]) {
    $url = $baseUrl . $endpoint;
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
    curl_setopt($ch, CURLOPT_TIMEOUT, 5);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    curl_setopt($ch, CURLOPT_HEADER, true);

    $raw = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $headerSize = curl_getinfo($ch, CURLINFO_HEADER_SIZE);
    $body = substr((string)$raw, $headerSize);
    curl_close($ch);

    $passed = ($httpCode === $expectedStatus);
    if (!$passed) {
        $allPassed = false;
    }

    $data = json_decode($body, true);
    $itemCount = isset($data['data']) && is_array($data['data']) ? count($data['data']) : null;

    $results[] = [
        'endpoint'       => $endpoint,
        'method'         => $method,
        'expected'       => $expectedStatus,
        'actual'         => $httpCode,
        'passed'         => $passed,
        'description'    => $desc,
        'item_count'     => $itemCount,
    ];

    $badge = $passed ? "[PASS]" : "[FAIL]";
    $countStr = $itemCount !== null ? " (items: {$itemCount})" : "";
    echo sprintf("%-6s %-35s HTTP %d (expected %d)%s - %s\n", $badge, $endpoint, $httpCode, $expectedStatus, $countStr, $desc);
}

// 1. Test Inbound Contact Submission (Valid Payload)
echo "\nTesting Form Submissions...\n";
$ch = curl_init($baseUrl . '/api/v1/contact');
$contactPayload = json_encode([
    'name'             => 'Automated Smoke Tester',
    'email'            => 'test@alternategreen.test',
    'organization'     => 'Alternate Green QA',
    'service_interest' => 'Renewable Energy Consultation',
    'message'          => 'This is an automated pre-deployment verification inquiry test for Alternate Green.',
    'website_url'      => '', // honeypot empty
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $contactPayload);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
$contactRes = curl_exec($ch);
$contactCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$contactPassed = ($contactCode === 200 || $contactCode === 201);
if (!$contactPassed) $allPassed = false;
echo sprintf("%-6s %-35s HTTP %d - Contact Form Inbound Submission\n", $contactPassed ? "[PASS]" : "[FAIL]", '/api/v1/contact', $contactCode);

// 2. Test Inbound Contact Submission (Honeypot Triggered Bot Detection)
$ch = curl_init($baseUrl . '/api/v1/contact');
$spamPayload = json_encode([
    'name'             => 'Spam Bot',
    'email'            => 'bot@spam.com',
    'message'          => 'Buy cheap backlinks here now.',
    'website_url'      => 'https://spam-link.ru', // honeypot filled
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $spamPayload);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
$spamRes = curl_exec($ch);
$spamCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$spamBlocked = ($spamCode === 422);
if (!$spamBlocked) $allPassed = false;
echo sprintf("%-6s %-35s HTTP %d (expected 422) - Honeypot Spam Protection\n", $spamBlocked ? "[PASS]" : "[FAIL]", '/api/v1/contact (spam bot)', $spamCode);

// 3. Test Admin Authentication & Session Management
echo "\nTesting Admin Authentication & Session RBAC...\n";
$ch = curl_init($baseUrl . '/api/v1/auth/login');
$loginPayload = json_encode([
    'email'    => 'admin@alternategreen.test',
    'password' => 'Password123456!',
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $loginPayload);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_COOKIEJAR, $cookieFile);
$loginRes = curl_exec($ch);
$loginCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$loginPassed = ($loginCode === 200);
if (!$loginPassed) $allPassed = false;
echo sprintf("%-6s %-35s HTTP %d - Admin Login Authentication\n", $loginPassed ? "[PASS]" : "[FAIL]", '/api/v1/auth/login', $loginCode);

// 4. Test Authenticated Session Verification (/api/v1/auth/me)
$ch = curl_init($baseUrl . '/api/v1/auth/me');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_COOKIEFILE, $cookieFile);
$meRes = curl_exec($ch);
$meCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$mePassed = ($meCode === 200);
if (!$mePassed) $allPassed = false;
echo sprintf("%-6s %-35s HTTP %d - Authenticated Session /auth/me\n", $mePassed ? "[PASS]" : "[FAIL]", '/api/v1/auth/me', $meCode);

// 5. Test Authenticated Protected Admin Articles Access
$ch = curl_init($baseUrl . '/api/v1/admin/articles');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_COOKIEFILE, $cookieFile);
$adminArticlesRes = curl_exec($ch);
$adminArticlesCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$adminArticlesPassed = ($adminArticlesCode === 200);
if (!$adminArticlesPassed) $allPassed = false;
echo sprintf("%-6s %-35s HTTP %d - Authenticated Admin Articles Access\n", $adminArticlesPassed ? "[PASS]" : "[FAIL]", '/api/v1/admin/articles', $adminArticlesCode);

// 6. Test Authenticated Admin Inquiries Access
$ch = curl_init($baseUrl . '/api/v1/admin/inquiries');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_COOKIEFILE, $cookieFile);
$inquiriesRes = curl_exec($ch);
$inquiriesCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$inquiriesPassed = ($inquiriesCode === 200);
if (!$inquiriesPassed) $allPassed = false;
$inqData = json_decode((string)$inquiriesRes, true);
$inqCount = isset($inqData['data']) && is_array($inqData['data']) ? count($inqData['data']) : 0;
echo sprintf("%-6s %-35s HTTP %d (saved items: %d) - Authenticated Admin Inquiries Access\n", $inquiriesPassed ? "[PASS]" : "[FAIL]", '/api/v1/admin/inquiries', $inquiriesCode, $inqCount);

if (file_exists($cookieFile)) {
    unlink($cookieFile);
}

echo "\n========================================================\n";
echo " Smoke Test Status: " . ($allPassed ? "100% ALL CHECKS PASSED (PRODUCTION READY)\n" : "FAILED\n");
echo "========================================================\n";
