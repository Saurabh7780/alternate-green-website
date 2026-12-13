<?php

declare(strict_types=1);

namespace App\Tests;

use App\Auth\Csrf;
use App\Auth\LoginThrottler;
use App\Auth\Permission;
use App\Auth\Rbac;
use App\Auth\Role;
use App\Auth\SessionManager;
use App\Config\Database;
use App\Controllers\AdminController;
use App\Controllers\AuthController;
use App\Http\Request;
use App\Http\Router;
use App\Middleware\AuthenticateMiddleware;
use App\Middleware\AuthorizeMiddleware;
use App\Middleware\CsrfMiddleware;
use PDO;

class AuthTest
{
    private static PDO $pdo;

    public static function run(): void
    {
        self::setupDatabase();

        self::testInvalidPasswordAndGenericError();
        self::testLoginThrottling();
        self::testAccountStatusCheck();
        self::testSuccessfulLoginAndSessionRegeneration();
        self::testCurrentSessionMe();
        self::testSessionExpiry();
        self::testCsrfProtection();
        self::testPasswordChangeWorkflow();
        self::testUnauthenticatedAccessToProtectedEndpoints();
        self::testRoleBasedAccessControlAndInsufficientPermissions();
        self::testLogout();

        echo "  [PASS] AuthTest: All 11 authentication, authorization, and session security suites passed.\n";
    }

    private static function setupDatabase(): void
    {
        self::$pdo = new PDO('sqlite::memory:');
        self::$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        self::$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

        // Register custom function in SQLite if needed
        self::$pdo->sqliteCreateFunction('NOW', static fn() => date('Y-m-d H:i:s'));

        // Inject in-memory PDO into Database singleton
        Database::setConnection(self::$pdo);

        // Create schema tables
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

            CREATE TABLE articles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                badge TEXT NULL,
                excerpt TEXT NULL,
                author_name TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'draft',
                published_at TEXT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE job_openings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                department TEXT NOT NULL,
                location TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'open',
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE job_applications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                job_opening_id INTEGER NOT NULL,
                first_name TEXT NOT NULL,
                last_name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                linkedin_url TEXT NULL,
                private_resume_path TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'submitted',
                admin_notes TEXT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            );
        ");

        // Seed sample mock records
        $passwordHash = password_hash('SuperSecretPass123!', PASSWORD_BCRYPT, ['cost' => 12]);
        self::$pdo->exec("
            INSERT INTO admin_users (name, email, password_hash, role, status) VALUES 
            ('Primary Super Admin', 'superadmin@alternategreen.test', '{$passwordHash}', 'super_admin', 'active'),
            ('Content Editor', 'editor@alternategreen.test', '{$passwordHash}', 'editor', 'active'),
            ('Recruitment Lead', 'careers@alternategreen.test', '{$passwordHash}', 'careers_manager', 'active'),
            ('Suspended Staff', 'suspended@alternategreen.test', '{$passwordHash}', 'editor', 'suspended');

            INSERT INTO articles (slug, title, author_name, status) VALUES
            ('green-hydrogen-2025', 'Green Hydrogen Advancements', 'Alice Green', 'published'),
            ('secret-draft-tech', 'Unannounced Biofuel Project', 'Bob Architect', 'draft');

            INSERT INTO job_openings (id, slug, title, department, location) VALUES
            (1, 'carbon-consultant', 'Lead Carbon Consultant', 'Sustainability', 'London, UK');

            INSERT INTO job_applications (job_opening_id, first_name, last_name, email, phone, private_resume_path) VALUES
            (1, 'Applicant', 'One', 'applicant@test.com', '+44123456789', '/storage/private/resumes/test.pdf');
        ");
    }

    private static function testInvalidPasswordAndGenericError(): void
    {
        $controller = new AuthController(self::$pdo);
        $ip = '198.51.100.1';
        $email = 'superadmin@alternategreen.test';
        LoginThrottler::clear($ip, $email);

        $req = new Request('POST', '/api/v1/auth/login', [], [
            'email'    => $email,
            'password' => 'CompletelyWrongPassword!',
        ], [], $ip);

        try {
            $controller->login($req);
            assert(false, 'Login should have failed for invalid password');
        } catch (\App\Exceptions\UnauthorizedException $e) {
            assert($e->getCode() === 401, 'Invalid password status code must be 401');
            assert($e->getMessage() === 'Invalid email address or password.', 'Generic error message must not disclose account existence');
        }

        // Test non-existent user also produces identical generic error
        $reqNonExistent = new Request('POST', '/api/v1/auth/login', [], [
            'email'    => 'unknown_random_user@alternategreen.test',
            'password' => 'SomePassword123!',
        ], [], $ip);

        try {
            $controller->login($reqNonExistent);
            assert(false, 'Login should have failed for non-existent user');
        } catch (\App\Exceptions\UnauthorizedException $e) {
            assert($e->getCode() === 401, 'Non-existent user must produce 401');
            assert($e->getMessage() === 'Invalid email address or password.', 'Generic error must be identical for non-existent user');
        }

        LoginThrottler::clear($ip, $email);
        LoginThrottler::clear($ip, 'unknown_random_user@alternategreen.test');
    }

    private static function testLoginThrottling(): void
    {
        $controller = new AuthController(self::$pdo);
        $ip = '198.51.100.50';
        $email = 'target_throttle@alternategreen.test';
        LoginThrottler::clear($ip, $email);

        $req = new Request('POST', '/api/v1/auth/login', [], [
            'email'    => $email,
            'password' => 'WrongPass!',
        ], [], $ip);

        // Fail 5 times
        for ($i = 1; $i <= 5; $i++) {
            try {
                $controller->login($req);
            } catch (\App\Exceptions\UnauthorizedException $e) {
                // Expected failed attempts
            }
        }

        // 6th attempt must be locked out by rate limiter
        try {
            $controller->login($req);
            assert(false, '6th attempt should have been throttled');
        } catch (\App\Exceptions\RateLimitException $e) {
            assert($e->getCode() === 429, 'Throttling must return HTTP 429 Too Many Requests');
            assert($e->getRetryAfter() > 0, 'Retry-after must be greater than 0');
        }

        LoginThrottler::clear($ip, $email);
    }

    private static function testAccountStatusCheck(): void
    {
        $controller = new AuthController(self::$pdo);
        $ip = '198.51.100.2';
        $email = 'suspended@alternategreen.test';
        LoginThrottler::clear($ip, $email);

        $req = new Request('POST', '/api/v1/auth/login', [], [
            'email'    => $email,
            'password' => 'SuperSecretPass123!',
        ], [], $ip);

        try {
            $controller->login($req);
            assert(false, 'Suspended user login must be rejected');
        } catch (\App\Exceptions\ApiException $e) {
            assert($e->getCode() === 403, 'Suspended user must return HTTP 403 Forbidden');
            assert($e->getErrorCode() === 'ACCOUNT_INACTIVE', 'Error code must be ACCOUNT_INACTIVE');
        }
    }

    private static function testSuccessfulLoginAndSessionRegeneration(): void
    {
        $controller = new AuthController(self::$pdo);
        $ip = '198.51.100.3';
        $email = 'superadmin@alternategreen.test';
        LoginThrottler::clear($ip, $email);

        $req = new Request('POST', '/api/v1/auth/login', [], [
            'email'    => $email,
            'password' => 'SuperSecretPass123!',
        ], [], $ip);

        $res = $controller->login($req);
        assert($res->getStatusCode() === 200, 'Successful login must return HTTP 200');

        $data = $res->getData()['data'];
        assert($data['user']['email'] === $email, 'Returned user email must match');
        assert($data['user']['role'] === 'super_admin', 'Returned user role must match');
        assert(!isset($data['user']['password_hash']), 'Password hash must NEVER be returned in response');
        assert(!empty($data['csrf_token']), 'CSRF token must be generated upon login');
        assert(is_array($data['permissions']), 'Permissions array must be returned');

        // Verify active session state
        $sessionUser = SessionManager::user();
        assert($sessionUser !== null, 'SessionManager must contain active user');
        assert($sessionUser['email'] === $email, 'Session user email must match');

        // Verify DB last_login update
        $stmt = self::$pdo->prepare("SELECT last_login_ip FROM admin_users WHERE email = :email");
        $stmt->execute(['email' => $email]);
        assert($stmt->fetchColumn() === $ip, 'Last login IP must be recorded in database');
    }

    private static function testCurrentSessionMe(): void
    {
        $controller = new AuthController(self::$pdo);
        $req = new Request('GET', '/api/v1/auth/me');

        $res = $controller->me($req);
        assert($res->getStatusCode() === 200, 'Session verification must return HTTP 200');

        $data = $res->getData()['data'];
        assert($data['user']['role'] === 'super_admin', 'Current session must reflect super_admin role');
        assert(!empty($data['csrf_token']), 'CSRF token must be available in session verification');
        assert(in_array('users.manage', $data['permissions'], true), 'Super admin must have users.manage permission');
    }

    private static function testSessionExpiry(): void
    {
        // 1. Manually simulate idle timeout expiration (> 2 hours ago)
        $_SESSION['auth_last_activity'] = time() - (SessionManager::IDLE_TIMEOUT_SECONDS + 100);

        assert(SessionManager::isExpired() === true, 'SessionManager must report expired session');

        // 2. AuthenticateMiddleware should catch expiry and throw UnauthorizedException
        $authMiddleware = new AuthenticateMiddleware();
        $dummyNext = static fn(Request $r) => \App\Http\Response::jsonSuccess(['ok' => true]);

        try {
            $authMiddleware->handle(new Request('GET', '/api/v1/admin/articles'), $dummyNext);
            assert(false, 'AuthenticateMiddleware must reject expired session');
        } catch (\App\Exceptions\UnauthorizedException $e) {
            assert($e->getCode() === 401, 'Expired session must return 401');
            assert(($e->getDetails()['expired'] ?? false) === true, 'Expired details flag must be true');
        }

        // Verify session was destroyed
        assert(SessionManager::user() === null, 'Expired session must be logged out automatically');
    }

    private static function testCsrfProtection(): void
    {
        // Re-authenticate user into session
        $admin = [
            'id'    => 1,
            'name'  => 'Primary Super Admin',
            'email' => 'superadmin@alternategreen.test',
            'role'  => 'super_admin',
        ];
        SessionManager::login($admin);
        $validToken = Csrf::getToken();

        $csrfMiddleware = new CsrfMiddleware();
        $dummyNext = static fn(Request $r) => \App\Http\Response::jsonSuccess(['csrf_passed' => true]);

        // 1. Missing CSRF token on mutating request (POST)
        $reqMissing = new Request('POST', '/api/v1/auth/change-password', [], [
            'current_password' => 'SuperSecretPass123!',
        ]);

        try {
            $csrfMiddleware->handle($reqMissing, $dummyNext);
            assert(false, 'State changing request without CSRF token must be rejected');
        } catch (\App\Exceptions\ApiException $e) {
            assert($e->getCode() === 403, 'Missing CSRF token must return HTTP 403');
            assert($e->getErrorCode() === 'CSRF_TOKEN_INVALID', 'Error code must be CSRF_TOKEN_INVALID');
        }

        // 2. Invalid / forged CSRF token
        $reqForged = new Request('POST', '/api/v1/auth/change-password', [], [], [
            'x-csrf-token' => 'forged_fake_token_hex_string_1234567890',
        ]);

        try {
            $csrfMiddleware->handle($reqForged, $dummyNext);
            assert(false, 'Forged CSRF token must be rejected');
        } catch (\App\Exceptions\ApiException $e) {
            assert($e->getCode() === 403, 'Forged CSRF token must return HTTP 403');
            assert($e->getErrorCode() === 'CSRF_TOKEN_INVALID', 'Error code must be CSRF_TOKEN_INVALID');
        }

        // 3. Valid CSRF token via header
        $reqValidHeader = new Request('POST', '/api/v1/auth/change-password', [], [], [
            'x-csrf-token' => $validToken,
        ]);
        $resValid = $csrfMiddleware->handle($reqValidHeader, $dummyNext);
        assert($resValid->getStatusCode() === 200, 'Valid CSRF header must pass middleware');

        // 4. Valid CSRF token via request body
        $reqValidBody = new Request('POST', '/api/v1/auth/change-password', [], [
            '_csrf_token' => $validToken,
        ]);
        $resValid2 = $csrfMiddleware->handle($reqValidBody, $dummyNext);
        assert($resValid2->getStatusCode() === 200, 'Valid CSRF body token must pass middleware');
    }

    private static function testPasswordChangeWorkflow(): void
    {
        $controller = new AuthController(self::$pdo);
        $user = SessionManager::user();
        assert($user !== null, 'Active user session required for password change test');

        // 1. Wrong current password
        $reqWrongCurrent = new Request('POST', '/api/v1/auth/change-password', [], [
            'current_password'          => 'IncorrectCurrentPass1!',
            'new_password'              => 'BrandNewStrongPass123!',
            'new_password_confirmation' => 'BrandNewStrongPass123!',
        ]);

        try {
            $controller->changePassword($reqWrongCurrent);
            assert(false, 'Password change with wrong current password must fail');
        } catch (\App\Exceptions\ApiException $e) {
            assert($e->getCode() === 400, 'Wrong current password must return HTTP 400');
            assert($e->getErrorCode() === 'INVALID_CURRENT_PASSWORD', 'Error code must be INVALID_CURRENT_PASSWORD');
        }

        // 2. New password too short (< 12 chars)
        $reqTooShort = new Request('POST', '/api/v1/auth/change-password', [], [
            'current_password'          => 'SuperSecretPass123!',
            'new_password'              => 'Short123!',
            'new_password_confirmation' => 'Short123!',
        ]);

        try {
            $controller->changePassword($reqTooShort);
            assert(false, 'Short new password must be rejected');
        } catch (\App\Exceptions\ValidationException $e) {
            assert($e->getCode() === 422, 'Validation error must return HTTP 422');
        }

        // 3. Mismatched confirmation
        $reqMismatch = new Request('POST', '/api/v1/auth/change-password', [], [
            'current_password'          => 'SuperSecretPass123!',
            'new_password'              => 'BrandNewStrongPass123!',
            'new_password_confirmation' => 'DifferentConfirmation123!',
        ]);

        try {
            $controller->changePassword($reqMismatch);
            assert(false, 'Password confirmation mismatch must fail');
        } catch (\App\Exceptions\ValidationException $e) {
            assert($e->getCode() === 422, 'Mismatch must return HTTP 422');
        }

        // 4. Successful password change
        $reqSuccess = new Request('POST', '/api/v1/auth/change-password', [], [
            'current_password'          => 'SuperSecretPass123!',
            'new_password'              => 'BrandNewStrongPass123!',
            'new_password_confirmation' => 'BrandNewStrongPass123!',
        ]);

        $res = $controller->changePassword($reqSuccess);
        assert($res->getStatusCode() === 200, 'Successful password change must return HTTP 200');

        // Verify updated hash in database verifies with new password
        $stmt = self::$pdo->prepare("SELECT password_hash FROM admin_users WHERE id = :id");
        $stmt->execute(['id' => $user['id']]);
        $newHash = (string)$stmt->fetchColumn();

        assert(password_verify('BrandNewStrongPass123!', $newHash), 'New password must verify against updated DB hash');
        assert(!password_verify('SuperSecretPass123!', $newHash), 'Old password must no longer verify');
    }

    private static function testUnauthenticatedAccessToProtectedEndpoints(): void
    {
        // Log out any active session
        SessionManager::logout();

        $router = new Router();
        $authMiddleware = new AuthenticateMiddleware();

        $router->get('/api/v1/admin/articles', [AdminController::class, 'listArticles'], [$authMiddleware]);
        $router->get('/api/v1/admin/applications', [AdminController::class, 'listApplications'], [$authMiddleware]);
        $router->get('/api/v1/admin/users', [AdminController::class, 'listUsers'], [$authMiddleware]);

        // 1. Articles protected route
        $res1 = $router->dispatch(new Request('GET', '/api/v1/admin/articles'));
        assert($res1->getStatusCode() === 401, 'Unauthenticated articles access must return HTTP 401');

        // 2. Applications protected route
        $res2 = $router->dispatch(new Request('GET', '/api/v1/admin/applications'));
        assert($res2->getStatusCode() === 401, 'Unauthenticated applications access must return HTTP 401');

        // 3. Users protected route
        $res3 = $router->dispatch(new Request('GET', '/api/v1/admin/users'));
        assert($res3->getStatusCode() === 401, 'Unauthenticated users access must return HTTP 401');
    }

    private static function testRoleBasedAccessControlAndInsufficientPermissions(): void
    {
        $router = new Router();
        $authMiddleware = new AuthenticateMiddleware();

        $router->get('/api/v1/admin/articles', [AdminController::class, 'listArticles'], [
            $authMiddleware,
            new AuthorizeMiddleware(Permission::ARTICLES_MANAGE),
        ]);

        $router->get('/api/v1/admin/applications', [AdminController::class, 'listApplications'], [
            $authMiddleware,
            new AuthorizeMiddleware(Permission::APPLICATIONS_VIEW),
        ]);

        $router->get('/api/v1/admin/users', [AdminController::class, 'listUsers'], [
            $authMiddleware,
            new AuthorizeMiddleware(Permission::USERS_MANAGE),
        ]);

        // TEST CASE 1: Content Editor (Role: editor)
        // Permissions: articles.manage, pages.manage, services.manage, projects.manage, media.manage
        // Must NOT have: applications.view, users.manage
        SessionManager::login([
            'id'    => 2,
            'name'  => 'Content Editor',
            'email' => 'editor@alternategreen.test',
            'role'  => Role::EDITOR,
        ]);

        // Can access articles
        $resEditorArticles = $router->dispatch(new Request('GET', '/api/v1/admin/articles'));
        assert($resEditorArticles->getStatusCode() === 200, 'Editor must be granted access to /api/v1/admin/articles');

        // Cannot access applications
        $resEditorApps = $router->dispatch(new Request('GET', '/api/v1/admin/applications'));
        assert($resEditorApps->getStatusCode() === 403, 'Editor must be DENIED access to /api/v1/admin/applications');
        assert($resEditorApps->getData()['error']['code'] === 'FORBIDDEN', 'Error code must be FORBIDDEN');

        // Cannot access users
        $resEditorUsers = $router->dispatch(new Request('GET', '/api/v1/admin/users'));
        assert($resEditorUsers->getStatusCode() === 403, 'Editor must be DENIED access to /api/v1/admin/users');

        // TEST CASE 2: Careers Manager (Role: careers_manager)
        // Permissions: careers.manage, applications.view
        // Must NOT have: articles.manage, users.manage
        SessionManager::login([
            'id'    => 3,
            'name'  => 'Recruitment Lead',
            'email' => 'careers@alternategreen.test',
            'role'  => Role::CAREERS_MANAGER,
        ]);

        // Can access recruitment applications
        $resCareersApps = $router->dispatch(new Request('GET', '/api/v1/admin/applications'));
        assert($resCareersApps->getStatusCode() === 200, 'Careers Manager must be granted access to applications');

        // Cannot access articles
        $resCareersArticles = $router->dispatch(new Request('GET', '/api/v1/admin/articles'));
        assert($resCareersArticles->getStatusCode() === 403, 'Careers Manager must be DENIED access to articles');

        // Cannot access users
        $resCareersUsers = $router->dispatch(new Request('GET', '/api/v1/admin/users'));
        assert($resCareersUsers->getStatusCode() === 403, 'Careers Manager must be DENIED access to users');

        // TEST CASE 3: Super Admin (Role: super_admin)
        // Possesses all permissions
        SessionManager::login([
            'id'    => 1,
            'name'  => 'Primary Super Admin',
            'email' => 'superadmin@alternategreen.test',
            'role'  => Role::SUPER_ADMIN,
        ]);

        $resSuperArticles = $router->dispatch(new Request('GET', '/api/v1/admin/articles'));
        assert($resSuperArticles->getStatusCode() === 200, 'Super Admin must have access to articles');

        $resSuperApps = $router->dispatch(new Request('GET', '/api/v1/admin/applications'));
        assert($resSuperApps->getStatusCode() === 200, 'Super Admin must have access to applications');

        $resSuperUsers = $router->dispatch(new Request('GET', '/api/v1/admin/users'));
        assert($resSuperUsers->getStatusCode() === 200, 'Super Admin must have access to users');
    }

    private static function testLogout(): void
    {
        $controller = new AuthController(self::$pdo);
        $req = new Request('POST', '/api/v1/auth/logout');

        $res = $controller->logout($req);
        assert($res->getStatusCode() === 200, 'Logout must return HTTP 200');
        assert(SessionManager::user() === null, 'SessionManager user must be null after logout');
    }
}
