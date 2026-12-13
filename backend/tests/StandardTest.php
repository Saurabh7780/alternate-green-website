<?php

declare(strict_types=1);

namespace App\Tests;

use App\Controllers\Admin\AdminStandardController;
use App\Http\Request;
use App\Repositories\StandardRepository;
use App\Auth\SessionManager;

class StandardTest
{
    public static function run(): void
    {
        echo "Running test suite: Standards & Methodologies Reference Library (Phase 8)...\n";

        // Setup session as super_admin
        $_SESSION['user'] = [
            'id'    => 1,
            'name'  => 'System Super Admin',
            'email' => 'admin@alternategreen.com',
            'role'  => 'super_admin',
        ];

        $repo = new StandardRepository();
        $controller = new AdminStandardController($repo);

        // 1. List standards
        $reqStandards = new Request('GET', '/api/v1/admin/standards');
        $resStandards = $controller->indexStandards($reqStandards);
        $standardsData = $resStandards->getData();

        assert($standardsData['success'] === true, 'Failed to fetch standards list.');
        assert(count($standardsData['data']['items']) >= 6, 'Expected at least 6 accredited standards seeded.');
        echo "  [PASS] Successfully retrieved accredited standards with active project counts.\n";

        // 2. Fetch specific standard (VCS)
        $vcsId = 1;
        $reqVcs = new Request('GET', "/api/v1/admin/standards/{$vcsId}");
        $reqVcs->setParams(['id' => (string)$vcsId]);
        $resVcs = $controller->showStandard($reqVcs);
        $vcsData = $resVcs->getData();

        assert($vcsData['success'] === true, 'Failed to retrieve standard details.');
        assert($vcsData['data']['code'] === 'VCS', 'Expected code to be VCS.');
        assert(count($vcsData['data']['methodologies']) >= 3, 'Expected at least 3 VCS methodologies.');
        echo "  [PASS] Verified standard detail with attached methodology definitions.\n";

        // 3. List methodologies with filter
        $reqMeth = new Request('GET', '/api/v1/admin/methodologies', [], ['sectoral_scope' => 'Scope 14: AFOLU']);
        $resMeth = $controller->indexMethodologies($reqMeth);
        $methData = $resMeth->getData();

        assert($methData['success'] === true, 'Failed to fetch methodologies.');
        assert(count($methData['data']['items']) >= 2, 'Expected at least 2 AFOLU methodologies (VM0007, VM0042).');
        echo "  [PASS] Sectoral scope filtering and methodology catalog search validated.\n";

        echo "  [PASS] StandardTest: All standards and methodologies matrix validations verified.\n\n";
    }
}
