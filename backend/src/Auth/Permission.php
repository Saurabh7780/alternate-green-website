<?php

declare(strict_types=1);

namespace App\Auth;

class Permission
{
    // Corporate CMS Permissions (Preserved 100%)
    public const USERS_MANAGE       = 'users.manage';
    public const SETTINGS_MANAGE    = 'settings.manage';
    public const LOGS_VIEW          = 'logs.view';
    public const ARTICLES_MANAGE    = 'articles.manage';
    public const CATEGORIES_MANAGE  = 'categories.manage';
    public const PAGES_MANAGE       = 'pages.manage';
    public const SERVICES_MANAGE    = 'services.manage';
    public const PROJECTS_MANAGE    = 'projects.manage';
    public const TEAM_MANAGE        = 'team.manage';
    public const MEDIA_MANAGE       = 'media.manage';
    public const CAREERS_MANAGE     = 'careers.manage';
    public const APPLICATIONS_VIEW  = 'applications.view';
    public const INQUIRIES_MANAGE   = 'inquiries.manage';
    public const NAVIGATION_MANAGE  = 'navigation.manage';

    // Enterprise Carbon Assurance & VVB Permissions
    public const CARBON_PROJECTS_MANAGE   = 'carbon_projects.manage';
    public const CARBON_PROJECTS_VIEW     = 'carbon_projects.view';
    public const ORGANIZATIONS_MANAGE     = 'organizations.manage';
    public const ORGANIZATIONS_VIEW       = 'organizations.view';
    public const AUDITS_MANAGE            = 'audits.manage';
    public const AUDITS_VIEW              = 'audits.view';
    public const FINDINGS_MANAGE          = 'findings.manage';
    public const FINDINGS_RESPOND         = 'findings.respond';
    public const DOCUMENTS_MANAGE         = 'documents.manage';
    public const DOCUMENTS_UPLOAD         = 'documents.upload';
    public const DOCUMENTS_VIEW           = 'documents.view';
    public const TECHNICAL_REVIEWS_MANAGE = 'technical_reviews.manage';
    public const TECHNICAL_REVIEWS_SIGN   = 'technical_reviews.sign';
    public const REPORTS_DECISION         = 'reports.decision';
    public const REPORTS_ISSUE            = 'reports.issue';
    public const REPORTS_VIEW             = 'reports.view';
    public const STANDARDS_MANAGE         = 'standards.manage';
    public const ANALYTICS_VIEW           = 'analytics.view';

    public static function all(): array
    {
        return [
            self::USERS_MANAGE,
            self::SETTINGS_MANAGE,
            self::LOGS_VIEW,
            self::ARTICLES_MANAGE,
            self::CATEGORIES_MANAGE,
            self::PAGES_MANAGE,
            self::SERVICES_MANAGE,
            self::PROJECTS_MANAGE,
            self::TEAM_MANAGE,
            self::MEDIA_MANAGE,
            self::CAREERS_MANAGE,
            self::APPLICATIONS_VIEW,
            self::INQUIRIES_MANAGE,
            self::NAVIGATION_MANAGE,
            // Assurance permissions
            self::CARBON_PROJECTS_MANAGE,
            self::CARBON_PROJECTS_VIEW,
            self::ORGANIZATIONS_MANAGE,
            self::ORGANIZATIONS_VIEW,
            self::AUDITS_MANAGE,
            self::AUDITS_VIEW,
            self::FINDINGS_MANAGE,
            self::FINDINGS_RESPOND,
            self::DOCUMENTS_MANAGE,
            self::DOCUMENTS_UPLOAD,
            self::DOCUMENTS_VIEW,
            self::TECHNICAL_REVIEWS_MANAGE,
            self::TECHNICAL_REVIEWS_SIGN,
            self::REPORTS_DECISION,
            self::REPORTS_ISSUE,
            self::REPORTS_VIEW,
            self::STANDARDS_MANAGE,
            self::ANALYTICS_VIEW,
        ];
    }
}
