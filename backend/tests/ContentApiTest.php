<?php

declare(strict_types=1);

namespace App\Tests;

use App\Auth\Csrf;
use App\Auth\Permission;
use App\Auth\Role;
use App\Auth\SessionManager;
use App\Config\Database;
use App\Http\Request;
use App\Http\Router;
use App\Middleware\RateLimitMiddleware;
use App\Utils\HtmlSanitizer;
use PDO;

class ContentApiTest
{
    private static PDO $pdo;
    private static Router $router;

    public static function run(): void
    {
        RateLimitMiddleware::clearCache();
        self::setupDatabase();
        self::$router = require dirname(__DIR__) . '/bootstrap.php';

        self::testPublicContentIsolation();
        self::testPublicNavigationAndSettings();
        self::testSlugNormalizationAndDuplicatePrevention();
        self::testHtmlSanitizationInCMS();
        self::testAdminArticleLifecycleAndTransactions();
        self::testAdminPageAndBlockManagement();
        self::testAdminInquiriesAndApplicationsStatus();
        self::testAdminSettingsManagement();
        self::testAdminUserSafeguards();
        self::testUnauthenticatedAccess();
        self::testUnauthorizedRoleAccess();

        echo "  [PASS] ContentApiTest: All content management, public isolation, and RBAC tests passed.\n";
    }

    private static function setupDatabase(): void
    {
        self::$pdo = new PDO('sqlite::memory:');
        self::$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        self::$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

        self::$pdo->sqliteCreateFunction('NOW', static fn() => date('Y-m-d H:i:s'));

        Database::setConnection(self::$pdo);

        // Build consolidated in-memory test schema
        self::$pdo->exec("
            CREATE TABLE admin_users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'editor',
                status TEXT NOT NULL DEFAULT 'active',
                last_login_at TEXT NULL,
                last_login_ip TEXT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE media (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                uuid TEXT NOT NULL UNIQUE,
                disk TEXT NOT NULL DEFAULT 'public',
                path TEXT NOT NULL,
                filename TEXT NOT NULL,
                mime_type TEXT NOT NULL,
                file_size INTEGER NOT NULL,
                dimensions TEXT NULL,
                alt_text TEXT NULL,
                caption TEXT NULL,
                is_private INTEGER NOT NULL DEFAULT 0,
                uploaded_by INTEGER NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE categories (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                slug TEXT NOT NULL UNIQUE,
                description TEXT NULL,
                color TEXT DEFAULT '#21865A',
                sort_order INTEGER NOT NULL DEFAULT 0,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE pages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                slug TEXT NOT NULL UNIQUE,
                template TEXT NOT NULL DEFAULT 'default',
                seo_title TEXT NULL,
                seo_description TEXT NULL,
                meta_canonical TEXT NULL,
                scheduled_at TEXT NULL,
                status TEXT NOT NULL DEFAULT 'draft',
                published_at TEXT NULL,
                metadata TEXT NULL,
                created_by INTEGER NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE page_blocks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                page_id INTEGER NOT NULL,
                block_type TEXT NOT NULL,
                block_title TEXT NULL,
                content TEXT NOT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0,
                is_active INTEGER NOT NULL DEFAULT 1,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE articles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                badge TEXT NULL,
                excerpt TEXT NOT NULL,
                body TEXT NULL,
                cover_media_id INTEGER NULL,
                cover_image_url TEXT NULL,
                image_caption TEXT NULL,
                author_name TEXT NOT NULL,
                author_role TEXT NULL,
                author_avatar TEXT NULL,
                author_bio TEXT NULL,
                read_time TEXT DEFAULT '6 min read',
                tags TEXT NULL,
                toc TEXT NULL,
                sections TEXT NULL,
                related_slugs TEXT NULL,
                seo_title TEXT NULL,
                seo_description TEXT NULL,
                meta_canonical TEXT NULL,
                scheduled_at TEXT NULL,
                status TEXT NOT NULL DEFAULT 'draft',
                published_at TEXT NULL,
                created_by INTEGER NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE article_categories (
                article_id INTEGER NOT NULL,
                category_id INTEGER NOT NULL,
                is_primary INTEGER NOT NULL DEFAULT 0,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (article_id, category_id)
            );

            CREATE TABLE services (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                badge TEXT NULL,
                summary TEXT NOT NULL,
                icon_name TEXT NULL,
                cover_media_id INTEGER NULL,
                steps TEXT NULL,
                standards TEXT NULL,
                faqs TEXT NULL,
                seo_title TEXT NULL,
                seo_description TEXT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0,
                status TEXT NOT NULL DEFAULT 'published',
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE projects (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                slug TEXT NOT NULL UNIQUE,
                category TEXT NOT NULL,
                country TEXT NOT NULL,
                project_description TEXT NOT NULL,
                methodology TEXT NULL,
                applicable_standards TEXT NOT NULL,
                impact_metrics TEXT NOT NULL,
                cover_media_id INTEGER NULL,
                image_url TEXT NOT NULL,
                is_featured INTEGER NOT NULL DEFAULT 0,
                sort_order INTEGER NOT NULL DEFAULT 0,
                status TEXT NOT NULL DEFAULT 'published',
                published_at TEXT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE team_members (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                role TEXT NOT NULL,
                credentials TEXT NOT NULL,
                bio TEXT NOT NULL,
                type TEXT NOT NULL DEFAULT 'leadership',
                committee_title TEXT NULL,
                committee_scope TEXT NULL,
                media_id INTEGER NULL,
                image_url TEXT NOT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0,
                is_active INTEGER NOT NULL DEFAULT 1,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE job_openings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                sector TEXT NOT NULL,
                location TEXT NOT NULL,
                employment_type TEXT NOT NULL DEFAULT 'Full-time',
                description TEXT NOT NULL,
                requirements TEXT NULL,
                benefits TEXT NULL,
                application_deadline TEXT NULL,
                status TEXT NOT NULL DEFAULT 'open',
                sort_order INTEGER NOT NULL DEFAULT 0,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE job_applications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                job_opening_id INTEGER NOT NULL,
                first_name TEXT NOT NULL,
                last_name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NULL,
                linkedin_url TEXT NULL,
                cover_letter TEXT NULL,
                resume_media_id INTEGER NULL,
                private_resume_path TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'submitted',
                admin_notes TEXT NULL,
                ip_address TEXT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE contact_inquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NULL,
                organization TEXT NULL,
                service_interest TEXT NULL,
                message TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'unread',
                admin_notes TEXT NULL,
                ip_address TEXT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE site_settings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                setting_key TEXT NOT NULL UNIQUE,
                setting_value TEXT NULL,
                setting_type TEXT NOT NULL DEFAULT 'string',
                setting_group TEXT NOT NULL DEFAULT 'general',
                is_public INTEGER NOT NULL DEFAULT 1,
                description TEXT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE navigation_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                parent_id INTEGER NULL,
                menu_location TEXT NOT NULL DEFAULT 'header',
                label TEXT NOT NULL,
                url TEXT NOT NULL,
                target TEXT NOT NULL DEFAULT '_self',
                sort_order INTEGER NOT NULL DEFAULT 0,
                is_active INTEGER NOT NULL DEFAULT 1,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE activity_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                admin_user_id INTEGER NULL,
                action TEXT NOT NULL,
                entity_type TEXT NOT NULL,
                entity_id INTEGER NULL,
                ip_address TEXT NULL,
                user_agent TEXT NULL,
                details TEXT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            );
        ");

        // Seed seed data
        $hash = password_hash('Pass123456789!', PASSWORD_BCRYPT, ['cost' => 12]);
        self::$pdo->exec("
            INSERT INTO admin_users (id, name, email, password_hash, role, status) VALUES
            (1, 'Super Admin', 'super@domain.com', '{$hash}', 'super_admin', 'active'),
            (2, 'Site Editor', 'editor@domain.com', '{$hash}', 'editor', 'active'),
            (3, 'Careers Lead', 'careers@domain.com', '{$hash}', 'careers_manager', 'active');

            INSERT INTO categories (id, name, slug, color, sort_order) VALUES
            (1, 'Carbon Markets', 'carbon-markets', '#21865A', 1),
            (2, 'Nature Based', 'nature-based', '#2E7D32', 2);

            INSERT INTO articles (id, slug, title, excerpt, author_name, status, published_at) VALUES
            (1, 'published-climate-insights', 'Published Climate Insights', 'Excerpt 1', 'Author A', 'published', '2024-01-01 00:00:00'),
            (2, 'secret-draft-article', 'Secret Draft Article', 'Draft Excerpt', 'Author B', 'draft', NULL);

            INSERT INTO article_categories (article_id, category_id, is_primary) VALUES
            (1, 1, 1),
            (2, 2, 1);

            INSERT INTO pages (id, title, slug, template, status, published_at) VALUES
            (1, 'About Alternate Green', 'about', 'about', 'published', '2024-01-01 00:00:00'),
            (2, 'Secret Unreleased Page', 'secret-preview', 'landing', 'draft', NULL);

            INSERT INTO page_blocks (id, page_id, block_type, block_title, content, sort_order, is_active) VALUES
            (1, 1, 'hero', 'Empowering Carbon Integrity', '{\"subtitle\":\"Auditing the future\"}', 1, 1);

            INSERT INTO projects (id, title, slug, category, country, applicable_standards, impact_metrics, project_description, image_url, status) VALUES
            (1, 'Solar PV Park', 'solar-pv-park', 'Renewable Energy', 'India', 'VCS (VMR0006)', '420,000 tCO2e', 'Solar park validation', 'https://example.com/solar.jpg', 'published'),
            (2, 'Confidential Project', 'confidential-project', 'AFOLU', 'Brazil', 'Gold Standard', '50,000 tCO2e', 'Confidential project', 'https://example.com/draft.jpg', 'draft');

            INSERT INTO services (id, title, slug, badge, summary, status) VALUES
            (1, 'Validation & Verification', 'validation-verification', 'CORE AUDIT', 'Comprehensive carbon auditing', 'published'),
            (2, 'Internal Methodology', 'internal-methodology', 'PROPRIETARY', 'Draft internal scope', 'draft');

            INSERT INTO team_members (id, name, role, credentials, bio, type, image_url, is_active) VALUES
            (1, 'Dr. Aris Vance', 'Managing Director', 'PhD, Lead Auditor', 'Bio Vance', 'leadership', 'https://example.com/aris.jpg', 1);

            INSERT INTO job_openings (id, title, slug, sector, location, employment_type, description, status) VALUES
            (1, 'Senior Carbon Auditor', 'senior-carbon-auditor', 'Sustainability', 'London, UK', 'Full-time', 'Job description', 'open'),
            (2, 'Archived Position', 'archived-position', 'IT', 'Remote', 'Contract', 'Archived job', 'closed');

            INSERT INTO job_applications (id, job_opening_id, first_name, last_name, email, private_resume_path, status) VALUES
            (1, 1, 'Jane', 'Doe', 'jane.doe@example.com', '/storage/private/resumes/jane_cv.pdf', 'submitted');

            INSERT INTO contact_inquiries (id, name, email, message, status) VALUES
            (1, 'Enterprise Client', 'client@enterprise.com', 'We require portfolio verification.', 'unread');

            INSERT INTO site_settings (setting_key, setting_value, setting_type, setting_group, is_public) VALUES
            ('site_name', 'Alternate Green', 'string', 'general', 1),
            ('contact_email', 'info@alternategreen.com', 'string', 'contact', 1),
            ('mail_smtp_password', 'SuperSecretPasswordDontExpose!', 'string', 'mail', 0);

            INSERT INTO navigation_items (id, label, url, menu_location, is_active, sort_order) VALUES
            (1, 'Home', '/', 'header', 1, 1),
            (2, 'Services', '/services', 'header', 1, 2);
        ");
    }

    private static function testPublicContentIsolation(): void
    {
        SessionManager::logout();

        // 1. Articles public list only returns published articles
        $req1 = new Request('GET', '/api/v1/articles');
        $res1 = self::$router->dispatch($req1);
        assert($res1->getStatusCode() === 200, 'Articles public index must return 200');
        $articles = $res1->getData()['data'];
        assert(count($articles) === 1, 'Only published articles must be returned in public list');
        assert($articles[0]['slug'] === 'published-climate-insights', 'Expected published article missing');

        // 2. Draft article slug must return 404
        $req2 = new Request('GET', '/api/v1/articles/secret-draft-article');
        $res2 = self::$router->dispatch($req2);
        assert($res2->getStatusCode() === 404, 'Draft article slug must return 404 to public visitors');

        // 3. Published page slug returns 200 with blocks
        $req3 = new Request('GET', '/api/v1/pages/about');
        $res3 = self::$router->dispatch($req3);
        assert($res3->getStatusCode() === 200, 'Published page must return 200');
        $page = $res3->getData()['data'];
        assert($page['slug'] === 'about', 'Page slug must match');
        assert(count($page['blocks']) === 1, 'Page blocks must be loaded');

        // 4. Draft page slug returns 404
        $req4 = new Request('GET', '/api/v1/pages/secret-preview');
        $res4 = self::$router->dispatch($req4);
        assert($res4->getStatusCode() === 404, 'Draft page must return 404 to public visitors');

        // 5. Published project returns 200, draft returns 404
        $resProjPub = self::$router->dispatch(new Request('GET', '/api/v1/projects/solar-pv-park'));
        assert($resProjPub->getStatusCode() === 200, 'Published project must return 200');

        $resProjDraft = self::$router->dispatch(new Request('GET', '/api/v1/projects/confidential-project'));
        assert($resProjDraft->getStatusCode() === 404, 'Draft project must return 404');

        // 6. Published service returns 200, draft returns 404
        $resServPub = self::$router->dispatch(new Request('GET', '/api/v1/services/validation-verification'));
        assert($resServPub->getStatusCode() === 200, 'Published service must return 200');

        $resServDraft = self::$router->dispatch(new Request('GET', '/api/v1/services/internal-methodology'));
        assert($resServDraft->getStatusCode() === 404, 'Draft service must return 404');

        // 7. Open job vacancy returns 200, closed/archived returns 404
        $resJobPub = self::$router->dispatch(new Request('GET', '/api/v1/jobs/senior-carbon-auditor'));
        assert($resJobPub->getStatusCode() === 200, 'Open job opening must return 200');

        $resJobClosed = self::$router->dispatch(new Request('GET', '/api/v1/jobs/archived-position'));
        assert($resJobClosed->getStatusCode() === 404, 'Closed job opening must return 404');
    }

    private static function testPublicNavigationAndSettings(): void
    {
        SessionManager::logout();

        // 1. Navigation items
        $resNav = self::$router->dispatch(new Request('GET', '/api/v1/navigation'));
        assert($resNav->getStatusCode() === 200, 'Navigation menu must return 200');
        $items = $resNav->getData()['data'];
        assert(count($items) === 2, 'Two active navigation items expected');

        // 2. Public settings returns only is_public = 1
        $resSettings = self::$router->dispatch(new Request('GET', '/api/v1/settings/public'));
        assert($resSettings->getStatusCode() === 200, 'Public settings must return 200');
        $settings = $resSettings->getData()['data'];
        assert(isset($settings['site_name']), 'Public site_name must be present');
        assert(isset($settings['contact_email']), 'Public contact_email must be present');
        assert(!isset($settings['mail_smtp_password']), 'Secret non-public settings must NEVER be returned');
    }

    private static function testSlugNormalizationAndDuplicatePrevention(): void
    {
        // Authenticate as Super Admin
        SessionManager::login(['id' => 1, 'email' => 'super@domain.com', 'role' => Role::SUPER_ADMIN]);
        $token = Csrf::getToken();

        // Attempt to create article with existing duplicate slug
        $reqDup = new Request('POST', '/api/v1/admin/articles', [], [
            'title'       => 'Another Article with Same Slug',
            'slug'        => 'published-climate-insights', // already exists
            'excerpt'     => 'Duplicate slug test excerpt',
            'author_name' => 'Test Author',
        ], ['x-csrf-token' => $token]);

        $resDup = self::$router->dispatch($reqDup);
        assert($resDup->getStatusCode() === 409, 'Duplicate slug creation must return HTTP 409 Conflict');
        assert($resDup->getData()['error']['code'] === 'SLUG_EXISTS', 'Error code must be SLUG_EXISTS');
    }

    private static function testHtmlSanitizationInCMS(): void
    {
        $dirty = '<p>Safe intro</p><script>alert("hacked")</script><iframe src="evil.com"></iframe><a href="javascript:stealCookie()" onclick="harm()">Click</a>';
        $cleaned = HtmlSanitizer::clean($dirty);

        assert(!str_contains($cleaned, '<script>'), 'Sanitizer must remove script tag');
        assert(!str_contains($cleaned, '<iframe'), 'Sanitizer must remove iframe tag');
        assert(!str_contains($cleaned, 'javascript:'), 'Sanitizer must remove javascript protocol');
        assert(!str_contains($cleaned, 'onclick'), 'Sanitizer must remove inline event handlers');
        assert(str_contains($cleaned, '<p>Safe intro</p>'), 'Sanitizer must preserve safe semantic tags');
    }

    private static function testAdminArticleLifecycleAndTransactions(): void
    {
        SessionManager::login(['id' => 1, 'email' => 'super@domain.com', 'role' => Role::SUPER_ADMIN]);
        $token = Csrf::getToken();

        // 1. Create Article in transaction with primary category
        $reqCreate = new Request('POST', '/api/v1/admin/articles', [], [
            'title'           => 'Carbon Sequestration Breakthroughs 2025',
            'slug'            => 'carbon-sequestration-2025',
            'excerpt'         => 'New biological capture methods announced.',
            'body'            => '<p>Verified carbon removals are advancing rapidly.</p>',
            'author_name'     => 'Dr. Elena Rostova',
            'status'          => 'draft',
            'category_id'     => 1,
            'tags'            => ['Carbon', 'Innovation'],
        ], ['x-csrf-token' => $token]);

        $resCreate = self::$router->dispatch($reqCreate);
        assert($resCreate->getStatusCode() === 201, 'Article creation must return 201 Created');
        $createdId = (int)$resCreate->getData()['data']['id'];

        // Verify pivot was written
        $stmtPivot = self::$pdo->prepare("SELECT category_id FROM article_categories WHERE article_id = :aid");
        $stmtPivot->execute(['aid' => $createdId]);
        assert((int)$stmtPivot->fetchColumn() === 1, 'Article category pivot record must be created');

        // 2. Publish article
        $reqPub = new Request('POST', "/api/v1/admin/articles/{$createdId}/publish", [], [
            'status' => 'published',
        ], ['x-csrf-token' => $token]);

        $resPub = self::$router->dispatch($reqPub);
        assert($resPub->getStatusCode() === 200, 'Publishing article must return 200');

        // Verify it is now live on public API
        $resPublic = self::$router->dispatch(new Request('GET', '/api/v1/articles/carbon-sequestration-2025'));
        assert($resPublic->getStatusCode() === 200, 'Newly published article must be available on public API');

        // 3. Delete article
        $reqDel = new Request('DELETE', "/api/v1/admin/articles/{$createdId}", [], [], ['x-csrf-token' => $token]);
        $resDel = self::$router->dispatch($reqDel);
        assert($resDel->getStatusCode() === 200, 'Article deletion must return 200');
    }

    private static function testAdminPageAndBlockManagement(): void
    {
        SessionManager::login(['id' => 1, 'email' => 'super@domain.com', 'role' => Role::SUPER_ADMIN]);
        $token = Csrf::getToken();

        // 1. Create Page
        $reqCreate = new Request('POST', '/api/v1/admin/pages', [], [
            'title'     => 'Methodology Architecture',
            'slug'      => 'methodology-architecture',
            'template'  => 'services',
            'status'    => 'published',
        ], ['x-csrf-token' => $token]);

        $resCreate = self::$router->dispatch($reqCreate);
        assert($resCreate->getStatusCode() === 201, 'Page creation must return 201');
        $pageId = (int)$resCreate->getData()['data']['id'];

        // 2. Add Page Block
        $reqBlock = new Request('POST', "/api/v1/admin/pages/{$pageId}/blocks", [], [
            'block_type'  => 'features_grid',
            'block_title' => 'Our 4-Step Verification Matrix',
            'content'     => ['step1' => 'Scoping', 'step2' => 'Field Audit'],
            'sort_order'  => 1,
        ], ['x-csrf-token' => $token]);

        $resBlock = self::$router->dispatch($reqBlock);
        assert($resBlock->getStatusCode() === 201, 'Adding page block must return 201');
        $blockId = (int)$resBlock->getData()['data']['id'];

        // 3. Verify public page receives block
        $resPublic = self::$router->dispatch(new Request('GET', '/api/v1/pages/methodology-architecture'));
        assert($resPublic->getStatusCode() === 200, 'Public page endpoint must return 200');
        assert(count($resPublic->getData()['data']['blocks']) === 1, 'Public page must contain 1 block');

        // 4. Delete Block
        $resDelBlock = self::$router->dispatch(new Request('DELETE', "/api/v1/admin/pages/{$pageId}/blocks/{$blockId}", [], [], ['x-csrf-token' => $token]));
        assert($resDelBlock->getStatusCode() === 200, 'Deleting page block must return 200');

        // 5. Delete Page
        $resDelPage = self::$router->dispatch(new Request('DELETE', "/api/v1/admin/pages/{$pageId}", [], [], ['x-csrf-token' => $token]));
        assert($resDelPage->getStatusCode() === 200, 'Deleting page must return 200');
    }

    private static function testAdminInquiriesAndApplicationsStatus(): void
    {
        SessionManager::login(['id' => 1, 'email' => 'super@domain.com', 'role' => Role::SUPER_ADMIN]);
        $token = Csrf::getToken();

        // 1. Update contact inquiry status
        $reqInq = new Request('PUT', '/api/v1/admin/inquiries/1/status', [], [
            'status'      => 'in_progress',
            'admin_notes' => 'Assigned to Senior Auditor for technical review.',
        ], ['x-csrf-token' => $token]);

        $resInq = self::$router->dispatch($reqInq);
        assert($resInq->getStatusCode() === 200, 'Inquiry status update must return 200');
        assert($resInq->getData()['data']['status'] === 'in_progress', 'Status must be updated to in_progress');

        // 2. Update job application status
        $reqApp = new Request('PUT', '/api/v1/admin/applications/1/status', [], [
            'status'      => 'interview_scheduled',
            'admin_notes' => 'Candidate passed technical assessment.',
        ], ['x-csrf-token' => $token]);

        $resApp = self::$router->dispatch($reqApp);
        assert($resApp->getStatusCode() === 200, 'Application status update must return 200');
        assert($resApp->getData()['data']['status'] === 'interview_scheduled', 'Status must be updated');
    }

    private static function testAdminSettingsManagement(): void
    {
        SessionManager::login(['id' => 1, 'email' => 'super@domain.com', 'role' => Role::SUPER_ADMIN]);
        $token = Csrf::getToken();

        // Batch settings update
        $req = new Request('PUT', '/api/v1/admin/settings', [], [
            'settings' => [
                'site_name'     => 'Alternate Green Global',
                'contact_phone' => '+44 20 7946 0991',
            ],
        ], ['x-csrf-token' => $token]);

        $res = self::$router->dispatch($req);
        assert($res->getStatusCode() === 200, 'Batch settings update must return 200');

        // Verify updated setting via public API
        $resPublic = self::$router->dispatch(new Request('GET', '/api/v1/settings/public'));
        assert($resPublic->getData()['data']['site_name'] === 'Alternate Green Global', 'Updated site name must be reflected');
    }

    private static function testAdminUserSafeguards(): void
    {
        SessionManager::login(['id' => 1, 'email' => 'super@domain.com', 'role' => Role::SUPER_ADMIN]);
        $token = Csrf::getToken();

        // 1. Attempt to delete self
        $reqSelfDel = new Request('DELETE', '/api/v1/admin/users/1', [], [], ['x-csrf-token' => $token]);
        $resSelfDel = self::$router->dispatch($reqSelfDel);
        assert($resSelfDel->getStatusCode() === 400, 'Deleting own account must be blocked with HTTP 400');
        assert($resSelfDel->getData()['error']['code'] === 'SELF_DELETION_FORBIDDEN', 'Error code must match');

        // 2. Attempt to deactivate the only super_admin
        $reqDeactivate = new Request('PUT', '/api/v1/admin/users/1', [], [
            'status' => 'inactive',
        ], ['x-csrf-token' => $token]);
        $resDeactivate = self::$router->dispatch($reqDeactivate);
        assert($resDeactivate->getStatusCode() === 400, 'Deactivating own active super_admin must be blocked');
    }

    private static function testUnauthenticatedAccess(): void
    {
        SessionManager::logout();

        // Unauthenticated access to admin endpoints must return 401
        $res1 = self::$router->dispatch(new Request('GET', '/api/v1/admin/articles'));
        assert($res1->getStatusCode() === 401, 'Unauthenticated articles access must return 401');

        $res2 = self::$router->dispatch(new Request('GET', '/api/v1/admin/pages'));
        assert($res2->getStatusCode() === 401, 'Unauthenticated pages access must return 401');

        $res3 = self::$router->dispatch(new Request('GET', '/api/v1/admin/settings'));
        assert($res3->getStatusCode() === 401, 'Unauthenticated settings access must return 401');
    }

    private static function testUnauthorizedRoleAccess(): void
    {
        // 1. Content Editor attempting user management
        SessionManager::login(['id' => 2, 'email' => 'editor@domain.com', 'role' => Role::EDITOR]);
        $resEditorUsers = self::$router->dispatch(new Request('GET', '/api/v1/admin/users'));
        assert($resEditorUsers->getStatusCode() === 403, 'Editor must be denied users management (403)');

        // 2. Careers Manager attempting articles management
        SessionManager::login(['id' => 3, 'email' => 'careers@domain.com', 'role' => Role::CAREERS_MANAGER]);
        $resCareersArticles = self::$router->dispatch(new Request('GET', '/api/v1/admin/articles'));
        assert($resCareersArticles->getStatusCode() === 403, 'Careers Manager must be denied articles management (403)');

        // 3. Content Editor attempting candidate CV applications
        SessionManager::login(['id' => 2, 'email' => 'editor@domain.com', 'role' => Role::EDITOR]);
        $resEditorApps = self::$router->dispatch(new Request('GET', '/api/v1/admin/applications'));
        assert($resEditorApps->getStatusCode() === 403, 'Editor must be denied candidate applications (403)');
    }
}
