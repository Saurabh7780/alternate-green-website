<?php

declare(strict_types=1);

/**
 * Alternate Green Backend Test Suite Runner
 * Executes unit and integration tests against all backend components.
 */

require dirname(__DIR__) . '/bootstrap.php';

use App\Tests\AuthTest;
use App\Tests\ContentApiTest;
use App\Tests\EnvTest;
use App\Tests\AssuranceRbacTest;
use App\Tests\HealthTest;
use App\Tests\RouterTest;
use App\Tests\ValidationTest;
use App\Tests\WorkflowTest;

use App\Tests\AssuranceApiTest;
use App\Tests\CarbonDocumentTest;
use App\Tests\AuditFindingTest;
use App\Tests\TechnicalReviewAndReportTest;
use App\Tests\PortalTest;
use App\Tests\StandardTest;
use App\Tests\AnalyticsTest;

echo "========================================================\n";
echo " Alternate Green — Backend Automated Test Suite\n";
echo "========================================================\n\n";

$tests = [
    'Environment Configuration'             => [EnvTest::class, 'run'],
    'Router & Dispatch Pipeline'            => [RouterTest::class, 'run'],
    'Input Validation & Security'           => [ValidationTest::class, 'run'],
    'Health Check Endpoint'                 => [HealthTest::class, 'run'],
    'Admin Authentication & RBAC Security'  => [AuthTest::class, 'run'],
    'Enterprise Assurance & RBAC Segregation' => [AssuranceRbacTest::class, 'run'],
    'Enterprise Assurance Domain APIs (Phase 3)' => [AssuranceApiTest::class, 'run'],
    'Document Center, Versioning & Private Storage (Phase 4)' => [CarbonDocumentTest::class, 'run'],
    'Audit Planning & Findings Workflow (Phase 5)' => [AuditFindingTest::class, 'run'],
    'Technical Review & Report Decision Gate (Phase 6)' => [TechnicalReviewAndReportTest::class, 'run'],
    'Multi-Tenant Client Portal & Cross-Tenant Defense (Phase 7)' => [PortalTest::class, 'run'],
    'Standards & Methodologies Reference Matrix (Phase 8)' => [StandardTest::class, 'run'],
    'Assurance Analytics & VVB Intelligence (Phase 9)' => [AnalyticsTest::class, 'run'],
    'Content Management REST API & RBAC'    => [ContentApiTest::class, 'run'],
    'Production Workflows (Contact/Careers/Media)' => [WorkflowTest::class, 'run'],
];

$passed = 0;
$failed = 0;

foreach ($tests as $name => $callable) {
    echo "Running test suite: {$name}...\n";
    try {
        $callable();
        $passed++;
    } catch (\Throwable $e) {
        $failed++;
        echo "  [FAIL] {$name}: " . $e->getMessage() . " (" . $e->getFile() . ":" . $e->getLine() . ")\n";
    }
    echo "\n";
}

echo "========================================================\n";
echo " Results: {$passed} passed, {$failed} failed.\n";
echo "========================================================\n";

exit($failed > 0 ? 1 : 0);
