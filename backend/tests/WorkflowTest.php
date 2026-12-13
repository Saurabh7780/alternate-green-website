<?php

declare(strict_types=1);

namespace App\Tests;

use App\Auth\Csrf;
use App\Auth\Role;
use App\Auth\SessionManager;
use App\Config\AppConfig;
use App\Config\Database;
use App\Http\Request;
use App\Http\Router;
use App\Middleware\RateLimitMiddleware;
use App\Validators\FileValidator;
use PDO;

/**
 * Production Workflows Test Suite
 * Validates Contact Inquiries, Career Applications & Private Document Controls,
 * and Media Signature Verification with In-Use Safeguards.
 */
class WorkflowTest
{
    private static PDO $pdo;
    private static Router $router;

    public static function run(): void
    {
        self::setUp();

        self::testContactValidationAndHoneypot();
        self::testContactUnapprovedFieldsRejection();
        self::testContactTransactionalCommit();
        self::testContactRateLimiting();

        self::testCareersOpenJobsListing();
        self::testCareerApplicationSubmissionWithCV();
        self::testCareerApplicationClosedJobRejection();
        self::testCareerApplicationMaliciousCVRejection();
        self::testAuthorizedResumeDownload();

        self::testMediaSignatureVerification();
        self::testMediaExecutableRejection();
        self::testMediaMaliciousSvgRejection();
        self::testMediaDeletionInUseWarningAndForceOverride();

        echo "  [PASS] WorkflowTest: All Contact, Careers, and Media workflows verified.\n";
    }

    private static function setUp(): void
    {
        RateLimitMiddleware::clearCache();

        // In-memory SQLite for tests
        self::$pdo = new PDO('sqlite::memory:', null, null, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);

        Database::setConnection(self::$pdo);

        // Schema
        self::$pdo->exec("
            CREATE TABLE IF NOT EXISTS contact_inquiries (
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
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS job_openings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                sector TEXT NULL,
                location TEXT NULL,
                employment_type TEXT NOT NULL DEFAULT 'full_time',
                description TEXT NOT NULL,
                requirements TEXT NULL,
                benefits TEXT NULL,
                application_deadline DATE NULL,
                sort_order INTEGER DEFAULT 1,
                status TEXT NOT NULL DEFAULT 'open',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS job_applications (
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
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS media (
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
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS articles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                slug TEXT NOT NULL UNIQUE,
                excerpt TEXT NULL,
                content TEXT NOT NULL,
                featured_image TEXT NULL,
                author_name TEXT NULL,
                status TEXT NOT NULL DEFAULT 'draft',
                published_at TIMESTAMP NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS projects (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                slug TEXT NOT NULL UNIQUE,
                summary TEXT NULL,
                content TEXT NULL,
                client_name TEXT NULL,
                location TEXT NULL,
                category TEXT NULL,
                featured_image TEXT NULL,
                status TEXT NOT NULL DEFAULT 'draft',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS team_members (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                role TEXT NOT NULL,
                type TEXT NOT NULL DEFAULT 'leadership',
                bio TEXT NULL,
                photo_url TEXT NULL,
                linkedin_url TEXT NULL,
                is_active INTEGER NOT NULL DEFAULT 1,
                sort_order INTEGER DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS page_blocks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                page_id INTEGER NOT NULL,
                block_key TEXT NOT NULL,
                block_type TEXT NOT NULL,
                content TEXT NOT NULL,
                sort_order INTEGER DEFAULT 1,
                is_active INTEGER NOT NULL DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS activity_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                admin_user_id INTEGER NULL,
                action TEXT NOT NULL,
                entity_type TEXT NOT NULL,
                entity_id INTEGER NULL,
                details TEXT NULL,
                ip_address TEXT NULL,
                user_agent TEXT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        ");

        // Seed sample open and closed jobs
        self::$pdo->exec("
            INSERT INTO job_openings (id, slug, title, sector, location, employment_type, description, status, application_deadline)
            VALUES 
            (1, 'senior-carbon-validator', 'Senior Carbon Validator', 'Validation', 'New Delhi / Remote', 'full_time', '<p>Auditing VCS</p>', 'open', '2028-12-31'),
            (2, 'closed-intern-role', 'Summer Intern', 'Research', 'Remote', 'part_time', '<p>Intern</p>', 'closed', '2028-12-31'),
            (3, 'expired-analyst', 'Expired Analyst', 'Policy', 'Remote', 'contract', '<p>Expired</p>', 'open', '2020-01-01');
        ");

        // Bootstrap router
        self::$router = require dirname(__DIR__) . '/bootstrap.php';
    }

    private static function testContactValidationAndHoneypot(): void
    {
        // 1. Missing required fields
        $reqInvalid = new Request('POST', '/api/v1/contact', [], [
            'name' => '',
            'email' => 'invalid-email',
            'message' => 'short',
        ]);
        $resInvalid = self::$router->dispatch($reqInvalid);
        assert($resInvalid->getStatusCode() === 422, 'Invalid contact submission must return 422');
        assert(isset($resInvalid->getData()['error']['details']['fields']['email']), 'Email validation error must be reported');

        // 2. Honeypot filled by spam bot
        $reqSpam = new Request('POST', '/api/v1/contact', [], [
            'name' => 'Spam Bot',
            'email' => 'bot@spammer.com',
            'message' => 'Buy cheap links now and enhance SEO rank',
            'website_url' => 'http://spam-link.ru',
        ]);
        $resSpam = self::$router->dispatch($reqSpam);
        assert($resSpam->getStatusCode() === 422, 'Honeypot submission must be rejected with 422');
    }

    private static function testContactUnapprovedFieldsRejection(): void
    {
        // Attempt to pass arbitrary unapproved parameter
        $reqUnapproved = new Request('POST', '/api/v1/contact', [], [
            'name' => 'Valid User',
            'email' => 'user@clean.com',
            'message' => 'We need carbon auditing consultation for 1000 tons.',
            'unapproved_promo_code' => 'FREE100',
        ]);
        $resUnapproved = self::$router->dispatch($reqUnapproved);
        assert($resUnapproved->getStatusCode() === 422, 'Unapproved fields must be rejected with 422');
        assert(str_contains($resUnapproved->getData()['error']['message'], 'Unapproved field'), 'Unapproved field error expected');
    }

    private static function testContactTransactionalCommit(): void
    {
        $req = new Request('POST', '/api/v1/contact', [], [
            'name'             => 'Aarav Mehta',
            'email'            => 'aarav@greenenergy.in',
            'phone'            => '+91 98765 43210',
            'organization'     => 'Mehta Renewable Holdings',
            'service_interest' => 'Carbon Validation',
            'message'          => 'Requesting proposal for ISO 14064 greenhouse gas audit in Gujarat.',
        ]);

        $res = self::$router->dispatch($req);
        assert($res->getStatusCode() === 201, 'Valid contact inquiry must return 201 Created');
        $data = $res->getData()['data'];
        assert(isset($data['inquiry_id']), 'Inquiry ID must be returned');

        // Verify record in database
        $stmt = self::$pdo->prepare("SELECT * FROM contact_inquiries WHERE id = :id");
        $stmt->execute(['id' => $data['inquiry_id']]);
        $inquiry = $stmt->fetch();
        assert($inquiry !== false, 'Inquiry record must be committed to database');
        assert($inquiry['email'] === 'aarav@greenenergy.in', 'Email must match');
    }

    private static function testContactRateLimiting(): void
    {
        $ip = '198.51.100.42';
        for ($i = 0; $i < 5; $i++) {
            $req = new Request('POST', '/api/v1/contact', [], [
                'name' => 'Rate Tester',
                'email' => 'tester@corp.com',
                'message' => 'Consultation message number ' . $i . ' testing rate limiter',
            ], [], $ip);
            self::$router->dispatch($req);
        }

        // 6th request from same IP must hit rate limit
        $reqBlocked = new Request('POST', '/api/v1/contact', [], [
            'name' => 'Rate Tester',
            'email' => 'tester@corp.com',
            'message' => 'Consultation message number 6 exceeding quota limit',
        ], [], $ip);
        $resBlocked = self::$router->dispatch($reqBlocked);
        assert($resBlocked->getStatusCode() === 429, 'Excessive submissions must be rate-limited with 429');
    }

    private static function testCareersOpenJobsListing(): void
    {
        $req = new Request('GET', '/api/v1/jobs');
        $res = self::$router->dispatch($req);
        assert($res->getStatusCode() === 200, 'Jobs listing must return 200');

        $jobs = $res->getData()['data'];
        assert(count($jobs) === 1, 'Only active, non-expired open jobs should be returned');
        assert($jobs[0]['slug'] === 'senior-carbon-validator', 'Expected open job vacancy missing');
    }

    private static function testCareerApplicationSubmissionWithCV(): void
    {
        // Create mock PDF file with authentic signature
        $tmpPdf = tempnam(sys_get_temp_dir(), 'test_cv_');
        file_put_contents($tmpPdf, "%PDF-1.5\n%Mock Valid PDF Header\nCandidate Curriculum Vitae Content");

        $_FILES['resume'] = [
            'name'     => 'Sarah_Sharma_CV.pdf',
            'type'     => 'application/pdf',
            'tmp_name' => $tmpPdf,
            'error'    => UPLOAD_ERR_OK,
            'size'     => filesize($tmpPdf),
        ];

        $req = new Request('POST', '/api/v1/jobs/1/apply', [], [
            'first_name'   => 'Sarah',
            'last_name'    => 'Sharma',
            'email'        => 'sarah.sharma@climate.org',
            'phone'        => '+91 99999 88888',
            'linkedin_url' => 'https://linkedin.com/in/sarah-sharma',
            'cover_letter' => 'Over 8 years experience leading Verra VCS baseline assessments.',
        ]);

        $res = self::$router->dispatch($req);
        assert($res->getStatusCode() === 201, 'Valid job application with CV must return 201 Created');
        $appId = $res->getData()['data']['application_id'];

        // Verify database persistence
        $stmt = self::$pdo->prepare("SELECT * FROM job_applications WHERE id = :id");
        $stmt->execute(['id' => $appId]);
        $app = $stmt->fetch();
        assert($app !== false, 'Job application must be persisted in database');
        assert(file_exists($app['private_resume_path']), 'Private resume document must exist on disk');

        unset($_FILES['resume']);
    }

    private static function testCareerApplicationClosedJobRejection(): void
    {
        $tmpPdf = tempnam(sys_get_temp_dir(), 'test_cv2_');
        file_put_contents($tmpPdf, "%PDF-1.4\nTest PDF");

        $_FILES['resume'] = [
            'name'     => 'cv.pdf',
            'type'     => 'application/pdf',
            'tmp_name' => $tmpPdf,
            'error'    => UPLOAD_ERR_OK,
            'size'     => filesize($tmpPdf),
        ];

        // Attempting to apply to closed job #2
        $req = new Request('POST', '/api/v1/jobs/2/apply', [], [
            'first_name' => 'John',
            'last_name'  => 'Doe',
            'email'      => 'john@doe.com',
        ]);

        $res = self::$router->dispatch($req);
        assert($res->getStatusCode() === 404, 'Applying to closed job must return 404 Not Found');

        unset($_FILES['resume']);
        @unlink($tmpPdf);
    }

    private static function testCareerApplicationMaliciousCVRejection(): void
    {
        // Malicious file: executable script named fake.pdf
        $tmpFake = tempnam(sys_get_temp_dir(), 'test_fake_');
        file_put_contents($tmpFake, "<?php echo 'malicious payload'; ?>");

        $_FILES['resume'] = [
            'name'     => 'malicious_cv.pdf',
            'type'     => 'application/pdf',
            'tmp_name' => $tmpFake,
            'error'    => UPLOAD_ERR_OK,
            'size'     => filesize($tmpFake),
        ];

        $req = new Request('POST', '/api/v1/jobs/1/apply', [], [
            'first_name' => 'Evil',
            'last_name'  => 'Hacker',
            'email'      => 'evil@attacker.com',
        ]);

        $res = self::$router->dispatch($req);
        assert($res->getStatusCode() === 422, 'Malicious CV with mismatched signature must be rejected with 422');

        unset($_FILES['resume']);
        @unlink($tmpFake);
    }

    private static function testAuthorizedResumeDownload(): void
    {
        // 1. Unauthenticated request to resume download must be rejected
        SessionManager::logout();
        $reqUnauth = new Request('GET', '/api/v1/admin/applications/1/resume');
        $resUnauth = self::$router->dispatch($reqUnauth);
        assert($resUnauth->getStatusCode() === 401, 'Unauthenticated resume download must return 401');

        // 2. Editor without careers permission must be rejected
        SessionManager::login(['id' => 2, 'email' => 'editor@domain.com', 'role' => Role::EDITOR]);
        $reqForbidden = new Request('GET', '/api/v1/admin/applications/1/resume');
        $resForbidden = self::$router->dispatch($reqForbidden);
        assert($resForbidden->getStatusCode() === 403, 'Unauthorized role without careers permission must return 403');

        // 3. Authorized Super Admin receives binary stream with attachment headers
        SessionManager::login(['id' => 1, 'email' => 'admin@domain.com', 'role' => Role::SUPER_ADMIN]);
        $reqAuth = new Request('GET', '/api/v1/admin/applications/1/resume');
        $resAuth = self::$router->dispatch($reqAuth);
        assert($resAuth->getStatusCode() === 200, 'Authorized download must return 200');
        assert(str_contains($resAuth->getHeader('Content-Disposition') ?? '', 'attachment'), 'Attachment header required');
        assert(str_starts_with((string)$resAuth->getData(), '%PDF-'), 'Original PDF binary contents must be streamed');
    }

    private static function testMediaSignatureVerification(): void
    {
        SessionManager::login(['id' => 1, 'email' => 'admin@domain.com', 'role' => Role::SUPER_ADMIN]);
        $token = Csrf::getToken();

        // Valid JPEG file with true magic bytes
        $tmpJpg = tempnam(sys_get_temp_dir(), 'test_img_');
        file_put_contents($tmpJpg, "\xFF\xD8\xFF\xE0\x00\x10JFIF\x00\x01\x01\x00\x00\x01\x00\x01\x00\x00\xFF\xDB\x00C\x00Test Image Data");

        $_FILES['file'] = [
            'name'     => 'solar-park.jpg',
            'type'     => 'image/jpeg',
            'tmp_name' => $tmpJpg,
            'error'    => UPLOAD_ERR_OK,
            'size'     => filesize($tmpJpg),
        ];

        $req = new Request('POST', '/api/v1/admin/media/upload', [], [
            'alt_text' => 'Solar Panel Array in Rajasthan',
        ], ['x-csrf-token' => $token]);

        $res = self::$router->dispatch($req);
        assert($res->getStatusCode() === 201, 'Valid image upload must return 201 Created');
        $mediaData = $res->getData()['data'];
        assert(isset($mediaData['id']), 'Media ID must be returned');

        unset($_FILES['file']);
        @unlink($tmpJpg);
    }

    private static function testMediaExecutableRejection(): void
    {
        SessionManager::login(['id' => 1, 'email' => 'admin@domain.com', 'role' => Role::SUPER_ADMIN]);
        $token = Csrf::getToken();

        // Executable script disguised as image
        $tmpPhp = tempnam(sys_get_temp_dir(), 'test_exploit_');
        file_put_contents($tmpPhp, "<?php system(\$_GET['cmd']); ?>");

        $_FILES['file'] = [
            'name'     => 'exploit.php.jpg',
            'type'     => 'image/jpeg',
            'tmp_name' => $tmpPhp,
            'error'    => UPLOAD_ERR_OK,
            'size'     => filesize($tmpPhp),
        ];

        $req = new Request('POST', '/api/v1/admin/media/upload', [], [], ['x-csrf-token' => $token]);
        $res = self::$router->dispatch($req);
        assert($res->getStatusCode() === 422, 'Executable script upload must be rejected with 422');

        unset($_FILES['file']);
        @unlink($tmpPhp);
    }

    private static function testMediaMaliciousSvgRejection(): void
    {
        SessionManager::login(['id' => 1, 'email' => 'admin@domain.com', 'role' => Role::SUPER_ADMIN]);
        $token = Csrf::getToken();

        // SVG with embedded script
        $tmpSvg = tempnam(sys_get_temp_dir(), 'test_xss_');
        file_put_contents($tmpSvg, '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');

        $_FILES['file'] = [
            'name'     => 'xss.svg',
            'type'     => 'image/svg+xml',
            'tmp_name' => $tmpSvg,
            'error'    => UPLOAD_ERR_OK,
            'size'     => filesize($tmpSvg),
        ];

        $req = new Request('POST', '/api/v1/admin/media/upload', [], [], ['x-csrf-token' => $token]);
        $res = self::$router->dispatch($req);
        assert($res->getStatusCode() === 422, 'Malicious SVG with embedded script must be rejected with 422');

        unset($_FILES['file']);
        @unlink($tmpSvg);
    }

    private static function testMediaDeletionInUseWarningAndForceOverride(): void
    {
        SessionManager::login(['id' => 1, 'email' => 'admin@domain.com', 'role' => Role::SUPER_ADMIN]);
        $token = Csrf::getToken();

        // 1. Seed media and link it to an active article
        self::$pdo->exec("
            INSERT INTO media (id, uuid, path, filename, mime_type, file_size)
            VALUES (100, 'uuid-media-100', '/storage/public/media/used-hero.webp', 'used-hero.webp', 'image/webp', 12345);

            INSERT INTO articles (id, title, slug, content, featured_image, status)
            VALUES (50, 'Referenced Article', 'ref-art', '<p>Body</p>', '/storage/public/media/used-hero.webp', 'published');
        ");

        // 2. Normal delete without force must return 409 Conflict with warning
        $reqDel = new Request('DELETE', '/api/v1/admin/media/100', [], [], ['x-csrf-token' => $token]);
        $resDel = self::$router->dispatch($reqDel);
        assert($resDel->getStatusCode() === 409, 'Deleting in-use media must return 409 Conflict');
        $err = $resDel->getData()['error'];
        assert($err['code'] === 'MEDIA_IN_USE', 'Error code MEDIA_IN_USE expected');
        assert(!empty($err['details']['references']), 'Referencing article must be listed');

        // 3. Delete with ?force=true must override and succeed
        $reqForce = new Request('DELETE', '/api/v1/admin/media/100?force=true', ['force' => 'true'], [], ['x-csrf-token' => $token]);
        $resForce = self::$router->dispatch($reqForce);
        assert($resForce->getStatusCode() === 200, 'Force deleting media must succeed with 200');

        $check = self::$pdo->query("SELECT COUNT(*) FROM media WHERE id = 100")->fetchColumn();
        assert((int)$check === 0, 'Media must be deleted after force override');
    }
}
