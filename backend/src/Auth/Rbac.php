<?php

declare(strict_types=1);

namespace App\Auth;

class Rbac
{
    private static array $rolePermissions = [
        Role::SUPER_ADMIN => [
            // Super Admin has all permissions
            Permission::USERS_MANAGE,
            Permission::SETTINGS_MANAGE,
            Permission::LOGS_VIEW,
            Permission::ARTICLES_MANAGE,
            Permission::CATEGORIES_MANAGE,
            Permission::PAGES_MANAGE,
            Permission::SERVICES_MANAGE,
            Permission::PROJECTS_MANAGE,
            Permission::TEAM_MANAGE,
            Permission::MEDIA_MANAGE,
            Permission::CAREERS_MANAGE,
            Permission::APPLICATIONS_VIEW,
            Permission::INQUIRIES_MANAGE,
            Permission::NAVIGATION_MANAGE,
            Permission::CARBON_PROJECTS_MANAGE,
            Permission::CARBON_PROJECTS_VIEW,
            Permission::ORGANIZATIONS_MANAGE,
            Permission::ORGANIZATIONS_VIEW,
            Permission::AUDITS_MANAGE,
            Permission::AUDITS_VIEW,
            Permission::FINDINGS_MANAGE,
            Permission::FINDINGS_RESPOND,
            Permission::DOCUMENTS_MANAGE,
            Permission::DOCUMENTS_UPLOAD,
            Permission::DOCUMENTS_VIEW,
            Permission::TECHNICAL_REVIEWS_MANAGE,
            Permission::TECHNICAL_REVIEWS_SIGN,
            Permission::REPORTS_DECISION,
            Permission::REPORTS_ISSUE,
            Permission::REPORTS_VIEW,
            Permission::STANDARDS_MANAGE,
            Permission::ANALYTICS_VIEW,
        ],
        Role::OPERATIONS_MANAGER => [
            Permission::CARBON_PROJECTS_MANAGE,
            Permission::CARBON_PROJECTS_VIEW,
            Permission::ORGANIZATIONS_MANAGE,
            Permission::ORGANIZATIONS_VIEW,
            Permission::AUDITS_MANAGE,
            Permission::AUDITS_VIEW,
            Permission::FINDINGS_MANAGE,
            Permission::DOCUMENTS_MANAGE,
            Permission::DOCUMENTS_UPLOAD,
            Permission::DOCUMENTS_VIEW,
            Permission::STANDARDS_MANAGE,
            Permission::ANALYTICS_VIEW,
            Permission::REPORTS_VIEW,
            Permission::LOGS_VIEW,
        ],
        Role::LEAD_AUDITOR => [
            Permission::CARBON_PROJECTS_VIEW,
            Permission::AUDITS_MANAGE,
            Permission::AUDITS_VIEW,
            Permission::FINDINGS_MANAGE,
            Permission::DOCUMENTS_MANAGE,
            Permission::DOCUMENTS_UPLOAD,
            Permission::DOCUMENTS_VIEW,
            Permission::STANDARDS_MANAGE,
            Permission::REPORTS_VIEW,
        ],
        Role::TECHNICAL_REVIEWER => [
            Permission::CARBON_PROJECTS_VIEW,
            Permission::TECHNICAL_REVIEWS_MANAGE,
            Permission::TECHNICAL_REVIEWS_SIGN,
            Permission::DOCUMENTS_VIEW,
            Permission::FINDINGS_MANAGE,
            Permission::REPORTS_VIEW,
            Permission::STANDARDS_MANAGE,
        ],
        Role::DECISION_MAKER => [
            Permission::CARBON_PROJECTS_VIEW,
            Permission::REPORTS_DECISION,
            Permission::REPORTS_ISSUE,
            Permission::REPORTS_VIEW,
            Permission::TECHNICAL_REVIEWS_MANAGE,
            Permission::DOCUMENTS_VIEW,
            Permission::ANALYTICS_VIEW,
        ],
        Role::CLIENT_USER => [
            Permission::CARBON_PROJECTS_VIEW,
            Permission::DOCUMENTS_UPLOAD,
            Permission::DOCUMENTS_VIEW,
            Permission::FINDINGS_RESPOND,
            Permission::REPORTS_VIEW,
        ],
        Role::EDITOR => [
            Permission::ARTICLES_MANAGE,
            Permission::CATEGORIES_MANAGE,
            Permission::PAGES_MANAGE,
            Permission::SERVICES_MANAGE,
            Permission::PROJECTS_MANAGE,
            Permission::TEAM_MANAGE,
            Permission::MEDIA_MANAGE,
            Permission::NAVIGATION_MANAGE,
            Permission::INQUIRIES_MANAGE,
        ],
        Role::CAREERS_MANAGER => [
            Permission::CAREERS_MANAGE,
            Permission::APPLICATIONS_VIEW,
        ],
        Role::AUDITOR => [
            Permission::LOGS_VIEW,
            Permission::CARBON_PROJECTS_VIEW,
            Permission::DOCUMENTS_VIEW,
            Permission::AUDITS_VIEW,
        ],
    ];

    /**
     * Check if a given role has a specific permission.
     */
    public static function can(string $role, string $permission): bool
    {
        if ($role === Role::SUPER_ADMIN) {
            return true;
        }

        $perms = self::$rolePermissions[$role] ?? [];
        return in_array($permission, $perms, true);
    }

    /**
     * Return list of all granted permissions for a given role (alias for permissionsFor).
     */
    public static function getPermissions(string $role): array
    {
        return self::permissionsFor($role);
    }

    /**
     * Return list of all granted permissions for a given role.
     */
    public static function permissionsFor(string $role): array
    {
        if ($role === Role::SUPER_ADMIN) {
            return Permission::all();
        }

        return self::$rolePermissions[$role] ?? [];
    }
}
