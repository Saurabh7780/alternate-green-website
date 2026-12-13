<?php

declare(strict_types=1);

use App\Auth\Permission;
use App\Config\Env;
use App\Controllers\Admin\AdminApplicationController;
use App\Controllers\Admin\AdminArticleController;
use App\Controllers\Admin\AdminCategoryController;
use App\Controllers\Admin\AdminInquiryController;
use App\Controllers\Admin\AdminJobController;
use App\Controllers\Admin\AdminLogController;
use App\Controllers\Admin\AdminMediaController;
use App\Controllers\Admin\AdminNavigationController;
use App\Controllers\Admin\AdminNotificationController;
use App\Controllers\Admin\AdminCarbonDocumentController;
use App\Controllers\Admin\AdminCarbonProjectController;
use App\Controllers\Admin\AdminAuditScheduleController;
use App\Controllers\Admin\AdminFindingController;
use App\Controllers\Admin\AdminTechnicalReviewController;
use App\Controllers\Admin\AdminVerificationReportController;
use App\Controllers\Admin\AdminStandardController;
use App\Controllers\Admin\AdminAnalyticsController;
use App\Controllers\Admin\AdminOrganizationController;
use App\Controllers\Admin\AdminPageController;
use App\Controllers\Admin\AdminProjectController;
use App\Controllers\Admin\AdminServiceController;
use App\Controllers\Admin\AdminSettingController;
use App\Controllers\Admin\AdminTeamController;
use App\Controllers\Admin\AdminTestimonialController;
use App\Controllers\Admin\AdminNewsletterController;
use App\Controllers\Admin\AdminSectionController;
use App\Controllers\Admin\AdminSeoController;
use App\Controllers\Admin\AdminRoleController;
use App\Controllers\Admin\AdminBackupController;
use App\Controllers\Admin\AdminUserController;
use App\Controllers\ArticleController;
use App\Controllers\AuthController;
use App\Controllers\CareerController;
use App\Controllers\CategoryController;
use App\Controllers\ContactController;
use App\Controllers\HealthController;
use App\Controllers\NavigationController;
use App\Controllers\NewsletterController;
use App\Controllers\PageController;
use App\Controllers\PortalController;
use App\Controllers\ProjectController;
use App\Controllers\ServiceController;
use App\Controllers\SettingController;
use App\Controllers\TeamController;
use App\Controllers\TestimonialController;
use App\Http\Router;
use App\Middleware\AuthenticateMiddleware;
use App\Middleware\AuthorizeMiddleware;
use App\Middleware\ContentTypeMiddleware;
use App\Middleware\CorsMiddleware;
use App\Middleware\CsrfMiddleware;
use App\Middleware\RateLimitMiddleware;
use App\Middleware\SecurityHeadersMiddleware;

// 1. Initialize Autoloading (Vendor Composer or Standalone Native PSR-4)
if (file_exists(__DIR__ . '/vendor/autoload.php')) {
    require_once __DIR__ . '/vendor/autoload.php';
} else {
    require_once __DIR__ . '/autoload.php';
}

// 2. Load Environment Variables from .env
$envPath = __DIR__ . '/.env';
if (!file_exists($envPath) && file_exists(dirname(__DIR__) . '/.env')) {
    $envPath = dirname(__DIR__) . '/.env';
}
Env::load($envPath);

// 3. Security & Error Handling Defaults
error_reporting(E_ALL);
if (Env::isProduction()) {
    ini_set('display_errors', '0');
    ini_set('display_startup_errors', '0');
} else {
    ini_set('display_errors', '1');
}
date_default_timezone_set((string)Env::get('APP_TIMEZONE', 'UTC'));

// 4. Instantiate & Configure Router
$router = new Router();

// 5. Register Global Middlewares
$router->use(new SecurityHeadersMiddleware());
$router->use(new CorsMiddleware());
$router->use(new RateLimitMiddleware());
$router->use(new ContentTypeMiddleware());

// 6. Explicit Route Registry: Public Endpoints (Published Records Only)

// Health Liveness Check (Minimal, non-sensitive)
$router->get('/api/v1/health', [HealthController::class, 'check']);
$router->get('/api/health', [HealthController::class, 'check']);

// Public Dynamic Pages
$router->get('/api/v1/pages/{slug}', [PageController::class, 'show']);

// Articles & Editorial Insights
$router->get('/api/v1/articles', [ArticleController::class, 'index']);
$router->get('/api/v1/articles/{slug}', [ArticleController::class, 'show']);
$router->get('/api/articles.php', [ArticleController::class, 'index']);

// Categories Taxonomy
$router->get('/api/v1/categories', [CategoryController::class, 'index']);

// Verified Project Portfolio
$router->get('/api/v1/projects', [ProjectController::class, 'index']);
$router->get('/api/v1/projects/{slug}', [ProjectController::class, 'show']);
$router->get('/api/projects.php', [ProjectController::class, 'index']);

// Services & Methodologies
$router->get('/api/v1/services', [ServiceController::class, 'index']);
$router->get('/api/v1/services/{slug}', [ServiceController::class, 'show']);

// Team Members & Committees
$router->get('/api/v1/team', [TeamController::class, 'index']);
$router->get('/api/team.php', [TeamController::class, 'index']);

// Client Testimonials
$router->get('/api/v1/testimonials', [TestimonialController::class, 'index']);

// Jobs & Career Openings
$router->get('/api/v1/jobs', [CareerController::class, 'index']);
$router->get('/api/v1/jobs/{slug}', [CareerController::class, 'show']);
$router->post('/api/v1/jobs/{id}/apply', [CareerController::class, 'apply'], [new RateLimitMiddleware(5, 600, 'careers')]);
$router->post('/api/v1/jobs/apply', [CareerController::class, 'apply'], [new RateLimitMiddleware(5, 600, 'careers')]);
$router->get('/api/v1/careers', [CareerController::class, 'index']);
$router->get('/api/careers.php', [CareerController::class, 'index']);

// Hierarchical Navigation Menus
$router->get('/api/v1/navigation', [NavigationController::class, 'index']);

// Public Site Settings
$router->get('/api/v1/settings/public', [SettingController::class, 'publicIndex']);

// Inbound Forms (Validated, Sanitized, Rate-Limited)
$router->post('/api/v1/contact', [ContactController::class, 'submit'], [new RateLimitMiddleware(5, 600, 'contact')]);
$router->post('/api/contact.php', [ContactController::class, 'submit'], [new RateLimitMiddleware(5, 600, 'contact')]);

$router->post('/api/v1/newsletter', [NewsletterController::class, 'subscribe']);
$router->post('/api/newsletter.php', [NewsletterController::class, 'subscribe']);

// 7. Administrative Authentication & Session Endpoints
$router->post('/api/v1/auth/login', [AuthController::class, 'login']);
$router->post('/api/v1/auth/logout', [AuthController::class, 'logout']);
$router->get('/api/v1/auth/me', [AuthController::class, 'me'], [new AuthenticateMiddleware()]);
$router->get('/api/v1/auth/csrf', [AuthController::class, 'csrf']);
$router->post('/api/v1/auth/change-password', [AuthController::class, 'changePassword'], [
    new AuthenticateMiddleware(),
    new CsrfMiddleware(),
]);

// 8. Protected Administrative Back-Office Endpoints (Server-Side RBAC Gated)
$auth = new AuthenticateMiddleware();
$csrf = new CsrfMiddleware();
$guard = static fn(string $permission, bool $withCsrf = false) => array_merge(
    [$auth, new AuthorizeMiddleware($permission)],
    $withCsrf ? [$csrf] : []
);

// Articles Management
$router->get('/api/v1/admin/articles', [AdminArticleController::class, 'index'], $guard(Permission::ARTICLES_MANAGE));
$router->get('/api/v1/admin/articles/{id}', [AdminArticleController::class, 'show'], $guard(Permission::ARTICLES_MANAGE));
$router->post('/api/v1/admin/articles', [AdminArticleController::class, 'store'], $guard(Permission::ARTICLES_MANAGE, true));
$router->put('/api/v1/admin/articles/{id}', [AdminArticleController::class, 'update'], $guard(Permission::ARTICLES_MANAGE, true));
$router->delete('/api/v1/admin/articles/{id}', [AdminArticleController::class, 'delete'], $guard(Permission::ARTICLES_MANAGE, true));
$router->post('/api/v1/admin/articles/{id}/publish', [AdminArticleController::class, 'publish'], $guard(Permission::ARTICLES_MANAGE, true));
$router->get('/api/v1/admin/articles/{id}/revisions', [AdminArticleController::class, 'revisions'], $guard(Permission::ARTICLES_MANAGE));
$router->post('/api/v1/admin/articles/{id}/revisions/{revId}/rollback', [AdminArticleController::class, 'rollback'], $guard(Permission::ARTICLES_MANAGE, true));
$router->post('/api/v1/admin/articles/{id}/check-links', [AdminArticleController::class, 'checkLinks'], $guard(Permission::ARTICLES_MANAGE));

// Pages & Page Blocks
$router->get('/api/v1/admin/pages', [AdminPageController::class, 'index'], $guard(Permission::PAGES_MANAGE));
$router->get('/api/v1/admin/pages/{id}', [AdminPageController::class, 'show'], $guard(Permission::PAGES_MANAGE));
$router->post('/api/v1/admin/pages', [AdminPageController::class, 'store'], $guard(Permission::PAGES_MANAGE, true));
$router->put('/api/v1/admin/pages/{id}', [AdminPageController::class, 'update'], $guard(Permission::PAGES_MANAGE, true));
$router->delete('/api/v1/admin/pages/{id}', [AdminPageController::class, 'delete'], $guard(Permission::PAGES_MANAGE, true));
$router->post('/api/v1/admin/pages/{id}/publish', [AdminPageController::class, 'publish'], $guard(Permission::PAGES_MANAGE, true));
$router->post('/api/v1/admin/pages/{id}/blocks', [AdminPageController::class, 'addBlock'], $guard(Permission::PAGES_MANAGE, true));
$router->put('/api/v1/admin/pages/{id}/blocks/{blockId}', [AdminPageController::class, 'updateBlock'], $guard(Permission::PAGES_MANAGE, true));
$router->delete('/api/v1/admin/pages/{id}/blocks/{blockId}', [AdminPageController::class, 'deleteBlock'], $guard(Permission::PAGES_MANAGE, true));

// Sections & Block Manager
$router->get('/api/v1/admin/sections', [AdminSectionController::class, 'index'], $guard(Permission::PAGES_MANAGE));
$router->put('/api/v1/admin/sections/{id}', [AdminSectionController::class, 'update'], $guard(Permission::PAGES_MANAGE, true));
$router->post('/api/v1/admin/sections/reorder', [AdminSectionController::class, 'reorder'], $guard(Permission::PAGES_MANAGE, true));
$router->post('/api/v1/admin/sections/{id}/duplicate', [AdminSectionController::class, 'duplicate'], $guard(Permission::PAGES_MANAGE, true));
$router->post('/api/v1/admin/sections/{id}/toggle-status', [AdminSectionController::class, 'toggleStatus'], $guard(Permission::PAGES_MANAGE, true));

// Projects Portfolio
$router->get('/api/v1/admin/projects', [AdminProjectController::class, 'index'], $guard(Permission::PROJECTS_MANAGE));
$router->get('/api/v1/admin/projects/{id}', [AdminProjectController::class, 'show'], $guard(Permission::PROJECTS_MANAGE));
$router->post('/api/v1/admin/projects', [AdminProjectController::class, 'store'], $guard(Permission::PROJECTS_MANAGE, true));
$router->put('/api/v1/admin/projects/{id}', [AdminProjectController::class, 'update'], $guard(Permission::PROJECTS_MANAGE, true));
$router->delete('/api/v1/admin/projects/{id}', [AdminProjectController::class, 'delete'], $guard(Permission::PROJECTS_MANAGE, true));
$router->post('/api/v1/admin/projects/{id}/publish', [AdminProjectController::class, 'publish'], $guard(Permission::PROJECTS_MANAGE, true));

// Services & Scopes
$router->get('/api/v1/admin/services', [AdminServiceController::class, 'index'], $guard(Permission::SERVICES_MANAGE));
$router->get('/api/v1/admin/services/{id}', [AdminServiceController::class, 'show'], $guard(Permission::SERVICES_MANAGE));
$router->post('/api/v1/admin/services', [AdminServiceController::class, 'store'], $guard(Permission::SERVICES_MANAGE, true));
$router->put('/api/v1/admin/services/{id}', [AdminServiceController::class, 'update'], $guard(Permission::SERVICES_MANAGE, true));
$router->delete('/api/v1/admin/services/{id}', [AdminServiceController::class, 'delete'], $guard(Permission::SERVICES_MANAGE, true));
$router->post('/api/v1/admin/services/{id}/publish', [AdminServiceController::class, 'publish'], $guard(Permission::SERVICES_MANAGE, true));

// Team Members & Committees
$router->get('/api/v1/admin/team', [AdminTeamController::class, 'index'], $guard(Permission::TEAM_MANAGE));
$router->get('/api/v1/admin/team/{id}', [AdminTeamController::class, 'show'], $guard(Permission::TEAM_MANAGE));
$router->post('/api/v1/admin/team', [AdminTeamController::class, 'store'], $guard(Permission::TEAM_MANAGE, true));
$router->put('/api/v1/admin/team/{id}', [AdminTeamController::class, 'update'], $guard(Permission::TEAM_MANAGE, true));
$router->delete('/api/v1/admin/team/{id}', [AdminTeamController::class, 'delete'], $guard(Permission::TEAM_MANAGE, true));

// Testimonials
$router->get('/api/v1/admin/testimonials', [AdminTestimonialController::class, 'index'], $guard(Permission::TEAM_MANAGE));
$router->get('/api/v1/admin/testimonials/{id}', [AdminTestimonialController::class, 'show'], $guard(Permission::TEAM_MANAGE));
$router->post('/api/v1/admin/testimonials', [AdminTestimonialController::class, 'store'], $guard(Permission::TEAM_MANAGE, true));
$router->put('/api/v1/admin/testimonials/{id}', [AdminTestimonialController::class, 'update'], $guard(Permission::TEAM_MANAGE, true));
$router->delete('/api/v1/admin/testimonials/{id}', [AdminTestimonialController::class, 'delete'], $guard(Permission::TEAM_MANAGE, true));

// Categories
$router->get('/api/v1/admin/categories', [AdminCategoryController::class, 'index'], $guard(Permission::CATEGORIES_MANAGE));
$router->get('/api/v1/admin/categories/{id}', [AdminCategoryController::class, 'show'], $guard(Permission::CATEGORIES_MANAGE));
$router->post('/api/v1/admin/categories', [AdminCategoryController::class, 'store'], $guard(Permission::CATEGORIES_MANAGE, true));
$router->put('/api/v1/admin/categories/{id}', [AdminCategoryController::class, 'update'], $guard(Permission::CATEGORIES_MANAGE, true));
$router->delete('/api/v1/admin/categories/{id}', [AdminCategoryController::class, 'delete'], $guard(Permission::CATEGORIES_MANAGE, true));

// Jobs / Careers
$router->get('/api/v1/admin/jobs', [AdminJobController::class, 'index'], $guard(Permission::CAREERS_MANAGE));
$router->get('/api/v1/admin/jobs/{id}', [AdminJobController::class, 'show'], $guard(Permission::CAREERS_MANAGE));
$router->post('/api/v1/admin/jobs', [AdminJobController::class, 'store'], $guard(Permission::CAREERS_MANAGE, true));
$router->put('/api/v1/admin/jobs/{id}', [AdminJobController::class, 'update'], $guard(Permission::CAREERS_MANAGE, true));
$router->delete('/api/v1/admin/jobs/{id}', [AdminJobController::class, 'delete'], $guard(Permission::CAREERS_MANAGE, true));
$router->post('/api/v1/admin/jobs/{id}/publish', [AdminJobController::class, 'publish'], $guard(Permission::CAREERS_MANAGE, true));

// Navigation Items
$router->get('/api/v1/admin/navigation', [AdminNavigationController::class, 'index'], $guard(Permission::NAVIGATION_MANAGE));
$router->get('/api/v1/admin/navigation/{id}', [AdminNavigationController::class, 'show'], $guard(Permission::NAVIGATION_MANAGE));
$router->post('/api/v1/admin/navigation', [AdminNavigationController::class, 'store'], $guard(Permission::NAVIGATION_MANAGE, true));
$router->put('/api/v1/admin/navigation/{id}', [AdminNavigationController::class, 'update'], $guard(Permission::NAVIGATION_MANAGE, true));
$router->delete('/api/v1/admin/navigation/{id}', [AdminNavigationController::class, 'delete'], $guard(Permission::NAVIGATION_MANAGE, true));

// Media Registry
$router->get('/api/v1/admin/media', [AdminMediaController::class, 'index'], $guard(Permission::MEDIA_MANAGE));
$router->get('/api/v1/admin/media/{id}', [AdminMediaController::class, 'show'], $guard(Permission::MEDIA_MANAGE));
$router->post('/api/v1/admin/media/upload', [AdminMediaController::class, 'upload'], $guard(Permission::MEDIA_MANAGE, true));
$router->put('/api/v1/admin/media/{id}', [AdminMediaController::class, 'update'], $guard(Permission::MEDIA_MANAGE, true));
$router->delete('/api/v1/admin/media/{id}', [AdminMediaController::class, 'delete'], $guard(Permission::MEDIA_MANAGE, true));

// Contact Inquiries & Status Updates
$router->get('/api/v1/admin/inquiries', [AdminInquiryController::class, 'index'], $guard(Permission::INQUIRIES_MANAGE));
$router->get('/api/v1/admin/inquiries/{id}', [AdminInquiryController::class, 'show'], $guard(Permission::INQUIRIES_MANAGE));
$router->put('/api/v1/admin/inquiries/{id}/status', [AdminInquiryController::class, 'updateStatus'], $guard(Permission::INQUIRIES_MANAGE, true));
$router->delete('/api/v1/admin/inquiries/{id}', [AdminInquiryController::class, 'delete'], $guard(Permission::INQUIRIES_MANAGE, true));

// Newsletter Subscribers Administration
$router->get('/api/v1/admin/newsletter', [AdminNewsletterController::class, 'index'], $guard(Permission::INQUIRIES_MANAGE));
$router->get('/api/v1/admin/newsletter/export', [AdminNewsletterController::class, 'export'], $guard(Permission::INQUIRIES_MANAGE));
$router->delete('/api/v1/admin/newsletter/{id}', [AdminNewsletterController::class, 'delete'], $guard(Permission::INQUIRIES_MANAGE, true));

// Job Applications & Status Updates
$router->get('/api/v1/admin/applications', [AdminApplicationController::class, 'index'], $guard(Permission::APPLICATIONS_VIEW));
$router->get('/api/v1/admin/applications/{id}', [AdminApplicationController::class, 'show'], $guard(Permission::APPLICATIONS_VIEW));
$router->put('/api/v1/admin/applications/{id}/status', [AdminApplicationController::class, 'updateStatus'], $guard(Permission::APPLICATIONS_VIEW, true));
$router->delete('/api/v1/admin/applications/{id}', [AdminApplicationController::class, 'delete'], $guard(Permission::APPLICATIONS_VIEW, true));
$router->get('/api/v1/admin/applications/{id}/resume', [AdminApplicationController::class, 'downloadResume'], $guard(Permission::APPLICATIONS_VIEW));

// Site Settings
$router->get('/api/v1/admin/settings', [AdminSettingController::class, 'index'], $guard(Permission::SETTINGS_MANAGE));
$router->post('/api/v1/admin/settings', [AdminSettingController::class, 'store'], $guard(Permission::SETTINGS_MANAGE, true));
$router->put('/api/v1/admin/settings', [AdminSettingController::class, 'update'], $guard(Permission::SETTINGS_MANAGE, true));
$router->delete('/api/v1/admin/settings/{key}', [AdminSettingController::class, 'delete'], $guard(Permission::SETTINGS_MANAGE, true));

// SEO Manager
$router->get('/api/v1/admin/seo', [AdminSeoController::class, 'index'], $guard(Permission::SETTINGS_MANAGE));
$router->put('/api/v1/admin/seo', [AdminSeoController::class, 'update'], $guard(Permission::SETTINGS_MANAGE, true));
$router->get('/api/v1/admin/seo/sitemap-preview', [AdminSeoController::class, 'sitemapPreview'], $guard(Permission::SETTINGS_MANAGE));

// Administrative User Accounts
$router->get('/api/v1/admin/users', [AdminUserController::class, 'index'], $guard(Permission::USERS_MANAGE));
$router->get('/api/v1/admin/users/{id}', [AdminUserController::class, 'show'], $guard(Permission::USERS_MANAGE));
$router->post('/api/v1/admin/users', [AdminUserController::class, 'store'], $guard(Permission::USERS_MANAGE, true));
$router->put('/api/v1/admin/users/{id}', [AdminUserController::class, 'update'], $guard(Permission::USERS_MANAGE, true));
$router->put('/api/v1/admin/users/{id}/password', [AdminUserController::class, 'resetPassword'], $guard(Permission::USERS_MANAGE, true));
$router->delete('/api/v1/admin/users/{id}', [AdminUserController::class, 'delete'], $guard(Permission::USERS_MANAGE, true));

// Roles & Permissions Matrix
$router->get('/api/v1/admin/roles', [AdminRoleController::class, 'index'], $guard(Permission::USERS_MANAGE));
$router->get('/api/v1/admin/permissions', [AdminRoleController::class, 'permissions'], $guard(Permission::USERS_MANAGE));

// Activity Audit Logs
$router->get('/api/v1/admin/logs', [AdminLogController::class, 'index'], $guard(Permission::LOGS_VIEW));

// Backup & Snapshot Management
$router->get('/api/v1/admin/backups', [AdminBackupController::class, 'index'], $guard(Permission::SETTINGS_MANAGE));
$router->post('/api/v1/admin/backups/create', [AdminBackupController::class, 'create'], $guard(Permission::SETTINGS_MANAGE, true));
$router->get('/api/v1/admin/backups/{id}/download', [AdminBackupController::class, 'download'], $guard(Permission::SETTINGS_MANAGE));

// Enterprise Carbon Assurance: Client Organizations
$router->get('/api/v1/admin/organizations', [AdminOrganizationController::class, 'index'], $guard(Permission::ORGANIZATIONS_VIEW));
$router->get('/api/v1/admin/organizations/{id}', [AdminOrganizationController::class, 'show'], $guard(Permission::ORGANIZATIONS_VIEW));
$router->post('/api/v1/admin/organizations', [AdminOrganizationController::class, 'store'], $guard(Permission::ORGANIZATIONS_MANAGE, true));
$router->put('/api/v1/admin/organizations/{id}', [AdminOrganizationController::class, 'update'], $guard(Permission::ORGANIZATIONS_MANAGE, true));
$router->delete('/api/v1/admin/organizations/{id}', [AdminOrganizationController::class, 'delete'], $guard(Permission::ORGANIZATIONS_MANAGE, true));
$router->post('/api/v1/admin/organizations/{id}/users', [AdminOrganizationController::class, 'provisionUser'], $guard(Permission::ORGANIZATIONS_MANAGE, true));

// Enterprise Carbon Assurance: Carbon Projects (VVB Management)
$router->get('/api/v1/admin/carbon-projects', [AdminCarbonProjectController::class, 'index'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->get('/api/v1/admin/carbon-projects/{id}', [AdminCarbonProjectController::class, 'show'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->post('/api/v1/admin/carbon-projects', [AdminCarbonProjectController::class, 'store'], $guard(Permission::CARBON_PROJECTS_MANAGE, true));
$router->put('/api/v1/admin/carbon-projects/{id}', [AdminCarbonProjectController::class, 'update'], $guard(Permission::CARBON_PROJECTS_MANAGE, true));
$router->post('/api/v1/admin/carbon-projects/{id}/stage', [AdminCarbonProjectController::class, 'transitionStage'], $guard(Permission::CARBON_PROJECTS_MANAGE, true));
$router->post('/api/v1/admin/carbon-projects/{id}/assign-team', [AdminCarbonProjectController::class, 'assignTeam'], $guard(Permission::CARBON_PROJECTS_MANAGE, true));
$router->get('/api/v1/admin/carbon-projects/{id}/timeline', [AdminCarbonProjectController::class, 'timeline'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->delete('/api/v1/admin/carbon-projects/{id}', [AdminCarbonProjectController::class, 'delete'], $guard(Permission::CARBON_PROJECTS_MANAGE, true));

// Enterprise Carbon Assurance: Document Evidence Center & Versions
$router->get('/api/v1/admin/carbon-projects/{id}/documents', [AdminCarbonDocumentController::class, 'index'], $guard(Permission::DOCUMENTS_VIEW));
$router->get('/api/v1/admin/carbon-projects/{id}/documents/{docId}', [AdminCarbonDocumentController::class, 'show'], $guard(Permission::DOCUMENTS_VIEW));
$router->post('/api/v1/admin/carbon-projects/{id}/documents', [AdminCarbonDocumentController::class, 'store'], $guard(Permission::DOCUMENTS_UPLOAD, true));
$router->post('/api/v1/admin/carbon-projects/{id}/documents/{docId}/versions', [AdminCarbonDocumentController::class, 'uploadVersion'], $guard(Permission::DOCUMENTS_UPLOAD, true));
$router->get('/api/v1/admin/carbon-projects/{id}/documents/{docId}/versions/{versionId}/download', [AdminCarbonDocumentController::class, 'downloadVersion'], $guard(Permission::DOCUMENTS_VIEW));
$router->get('/api/v1/admin/carbon-projects/{id}/documents/{versionId}/verify-integrity', [AdminCarbonDocumentController::class, 'verifyIntegrity'], $guard(Permission::DOCUMENTS_VIEW));
$router->put('/api/v1/admin/carbon-projects/{id}/documents/{docId}/versions/{versionId}/review', [AdminCarbonDocumentController::class, 'review'], $guard(Permission::DOCUMENTS_MANAGE, true));
$router->delete('/api/v1/admin/carbon-projects/{id}/documents/{docId}', [AdminCarbonDocumentController::class, 'delete'], $guard(Permission::DOCUMENTS_MANAGE, true));

// Enterprise Carbon Assurance: Audit Planning & Schedules
$router->get('/api/v1/admin/audits/calendar', [AdminAuditScheduleController::class, 'calendar'], $guard(Permission::AUDITS_VIEW));
$router->get('/api/v1/admin/audits', [AdminAuditScheduleController::class, 'index'], $guard(Permission::AUDITS_VIEW));
$router->get('/api/v1/admin/audits/{id}', [AdminAuditScheduleController::class, 'show'], $guard(Permission::AUDITS_VIEW));
$router->post('/api/v1/admin/audits', [AdminAuditScheduleController::class, 'store'], $guard(Permission::AUDITS_MANAGE, true));
$router->put('/api/v1/admin/audits/{id}', [AdminAuditScheduleController::class, 'update'], $guard(Permission::AUDITS_MANAGE, true));
$router->delete('/api/v1/admin/audits/{id}', [AdminAuditScheduleController::class, 'destroy'], $guard(Permission::AUDITS_MANAGE, true));

// Enterprise Carbon Assurance: Findings (CAR / CL / FAR / NIR) & Corrective Action
$router->get('/api/v1/admin/carbon-projects/{id}/findings/summary', [AdminFindingController::class, 'summary'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->get('/api/v1/admin/findings', [AdminFindingController::class, 'index'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->get('/api/v1/admin/findings/{id}', [AdminFindingController::class, 'show'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->post('/api/v1/admin/findings', [AdminFindingController::class, 'store'], $guard(Permission::FINDINGS_MANAGE, true));
$router->put('/api/v1/admin/findings/{id}', [AdminFindingController::class, 'update'], $guard(Permission::FINDINGS_MANAGE, true));
$router->post('/api/v1/admin/findings/{id}/response', [AdminFindingController::class, 'respond'], $guard(Permission::FINDINGS_RESPOND, true));
$router->post('/api/v1/admin/findings/{id}/review', [AdminFindingController::class, 'review'], $guard(Permission::FINDINGS_MANAGE, true));
$router->delete('/api/v1/admin/findings/{id}', [AdminFindingController::class, 'destroy'], $guard(Permission::FINDINGS_MANAGE, true));

// Enterprise Carbon Assurance: Independent Technical Review (Segregation of Duties)
$router->get('/api/v1/admin/technical-reviews', [AdminTechnicalReviewController::class, 'index'], $guard(Permission::TECHNICAL_REVIEWS_MANAGE));
$router->get('/api/v1/admin/technical-reviews/{id}', [AdminTechnicalReviewController::class, 'show'], $guard(Permission::TECHNICAL_REVIEWS_MANAGE));
$router->post('/api/v1/admin/technical-reviews', [AdminTechnicalReviewController::class, 'store'], $guard(Permission::TECHNICAL_REVIEWS_MANAGE, true));
$router->put('/api/v1/admin/technical-reviews/{id}', [AdminTechnicalReviewController::class, 'update'], $guard(Permission::TECHNICAL_REVIEWS_MANAGE, true));
$router->post('/api/v1/admin/technical-reviews/{id}/sign-off', [AdminTechnicalReviewController::class, 'signOff'], $guard(Permission::TECHNICAL_REVIEWS_SIGN, true));
$router->delete('/api/v1/admin/technical-reviews/{id}', [AdminTechnicalReviewController::class, 'destroy'], $guard(Permission::TECHNICAL_REVIEWS_MANAGE, true));

// Enterprise Carbon Assurance: Verification & Validation Reports (Decision Issuance)
$router->get('/api/v1/admin/reports', [AdminVerificationReportController::class, 'index'], $guard(Permission::REPORTS_VIEW));
$router->get('/api/v1/admin/reports/{id}', [AdminVerificationReportController::class, 'show'], $guard(Permission::REPORTS_VIEW));
$router->post('/api/v1/admin/reports', [AdminVerificationReportController::class, 'store'], $guard(Permission::REPORTS_DECISION, true));
$router->put('/api/v1/admin/reports/{id}', [AdminVerificationReportController::class, 'update'], $guard(Permission::REPORTS_DECISION, true));
$router->post('/api/v1/admin/reports/{id}/issue', [AdminVerificationReportController::class, 'issue'], $guard(Permission::REPORTS_ISSUE, true));
$router->delete('/api/v1/admin/reports/{id}', [AdminVerificationReportController::class, 'destroy'], $guard(Permission::REPORTS_DECISION, true));

// Enterprise Carbon Assurance: Standards & Methodologies Reference Matrix
$router->get('/api/v1/admin/standards', [AdminStandardController::class, 'indexStandards'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->get('/api/v1/admin/standards/{id}', [AdminStandardController::class, 'showStandard'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->post('/api/v1/admin/standards', [AdminStandardController::class, 'storeStandard'], $guard(Permission::STANDARDS_MANAGE, true));
$router->get('/api/v1/admin/methodologies', [AdminStandardController::class, 'indexMethodologies'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->get('/api/v1/admin/methodologies/{id}', [AdminStandardController::class, 'showMethodology'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->post('/api/v1/admin/methodologies', [AdminStandardController::class, 'storeMethodology'], $guard(Permission::STANDARDS_MANAGE, true));

// Enterprise Carbon Assurance: VVB Intelligence & Assurance Analytics
$router->get('/api/v1/admin/analytics/overview', [AdminAnalyticsController::class, 'overview'], $guard(Permission::ANALYTICS_VIEW));
$router->get('/api/v1/admin/analytics/dashboard-summary', [AdminAnalyticsController::class, 'dashboardSummary'], $guard(Permission::ANALYTICS_VIEW));

// User Notifications Hub
$router->get('/api/v1/admin/notifications', [AdminNotificationController::class, 'index'], [$auth]);
$router->post('/api/v1/admin/notifications/mark-all-read', [AdminNotificationController::class, 'markAllRead'], [$auth]);
$router->post('/api/v1/admin/notifications/{id}/read', [AdminNotificationController::class, 'markRead'], [$auth]);

// Multi-Tenant Client Portal (Strict Organization Isolation)
$router->get('/api/v1/portal/me', [PortalController::class, 'me'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->get('/api/v1/portal/projects', [PortalController::class, 'projects'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->get('/api/v1/portal/projects/{id}', [PortalController::class, 'projectShow'], $guard(Permission::CARBON_PROJECTS_VIEW));
$router->get('/api/v1/portal/projects/{id}/documents', [PortalController::class, 'projectDocuments'], $guard(Permission::DOCUMENTS_VIEW));
$router->post('/api/v1/portal/projects/{id}/documents', [PortalController::class, 'uploadEvidence'], $guard(Permission::DOCUMENTS_UPLOAD, true));
$router->post('/api/v1/portal/findings/{id}/respond', [PortalController::class, 'respondFinding'], $guard(Permission::FINDINGS_RESPOND, true));
$router->get('/api/v1/portal/reports', [PortalController::class, 'reports'], $guard(Permission::REPORTS_VIEW));

return $router;
