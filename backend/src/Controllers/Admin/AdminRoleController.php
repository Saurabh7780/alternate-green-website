<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Auth\Permission;
use App\Auth\Rbac;
use App\Auth\Role;
use App\Config\Database;
use App\Http\Request;
use App\Http\Response;
use PDO;

class AdminRoleController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all roles with attached user counts.
     */
    public function index(Request $request): Response
    {
        $roleCounts = $this->pdo->query("SELECT role, COUNT(*) as count FROM admin_users GROUP BY role")
            ->fetchAll(PDO::FETCH_KEY_PAIR);

        $rolesList = [
            [
                'id' => Role::SUPER_ADMIN,
                'name' => 'Super Administrator',
                'description' => 'Unrestricted root-level access to all CMS, VVB Assurance, user management, and system configurations.',
                'user_count' => (int)($roleCounts[Role::SUPER_ADMIN] ?? 0),
                'permissions' => Rbac::getPermissionsForRole(Role::SUPER_ADMIN),
            ],
            [
                'id' => Role::OPERATIONS_MANAGER,
                'name' => 'Assurance Operations Manager',
                'description' => 'Oversees validation projects, document centers, audit scheduling, and assignment of review teams.',
                'user_count' => (int)($roleCounts[Role::OPERATIONS_MANAGER] ?? 0),
                'permissions' => Rbac::getPermissionsForRole(Role::OPERATIONS_MANAGER),
            ],
            [
                'id' => Role::LEAD_AUDITOR,
                'name' => 'Lead Carbon Auditor / Validator',
                'description' => 'Executes desktop/on-site audits, registers corrective action requests (CAR/CL), and assesses technical evidence.',
                'user_count' => (int)($roleCounts[Role::LEAD_AUDITOR] ?? 0),
                'permissions' => Rbac::getPermissionsForRole(Role::LEAD_AUDITOR),
            ],
            [
                'id' => Role::TECHNICAL_REVIEWER,
                'name' => 'Independent Technical Reviewer',
                'description' => 'Independent quality check enforcing ISO 14065 segregation of duties prior to final decision.',
                'user_count' => (int)($roleCounts[Role::TECHNICAL_REVIEWER] ?? 0),
                'permissions' => Rbac::getPermissionsForRole(Role::TECHNICAL_REVIEWER),
            ],
            [
                'id' => Role::DECISION_MAKER,
                'name' => 'VVB Certification Decision Maker',
                'description' => 'Authorized signatory with the legal capability to issue formal verification and validation statements.',
                'user_count' => (int)($roleCounts[Role::DECISION_MAKER] ?? 0),
                'permissions' => Rbac::getPermissionsForRole(Role::DECISION_MAKER),
            ],
            [
                'id' => Role::EDITOR,
                'name' => 'Corporate CMS Editor',
                'description' => 'Manages public articles, pages, case studies, media assets, team profiles, and navigation links.',
                'user_count' => (int)($roleCounts[Role::EDITOR] ?? 0),
                'permissions' => Rbac::getPermissionsForRole(Role::EDITOR),
            ],
            [
                'id' => Role::CAREERS_MANAGER,
                'name' => 'Talent & HR Manager',
                'description' => 'Posts career opportunities and reviews inbound candidate resumes and applications.',
                'user_count' => (int)($roleCounts[Role::CAREERS_MANAGER] ?? 0),
                'permissions' => Rbac::getPermissionsForRole(Role::CAREERS_MANAGER),
            ],
            [
                'id' => Role::CLIENT_USER,
                'name' => 'Client Proponent Portal User',
                'description' => 'External project proponent uploading evidence documents and answering audit queries.',
                'user_count' => (int)($roleCounts[Role::CLIENT_USER] ?? 0),
                'permissions' => Rbac::getPermissionsForRole(Role::CLIENT_USER),
            ],
        ];

        return Response::jsonSuccess($rolesList);
    }

    /**
     * List all permissions.
     */
    public function permissions(Request $request): Response
    {
        return Response::jsonSuccess([
            'all' => Permission::all(),
            'categories' => [
                'CMS' => [
                    Permission::ARTICLES_MANAGE,
                    Permission::CATEGORIES_MANAGE,
                    Permission::PAGES_MANAGE,
                    Permission::SERVICES_MANAGE,
                    Permission::PROJECTS_MANAGE,
                    Permission::TEAM_MANAGE,
                    Permission::MEDIA_MANAGE,
                    Permission::NAVIGATION_MANAGE,
                    Permission::INQUIRIES_MANAGE,
                    Permission::CAREERS_MANAGE,
                    Permission::APPLICATIONS_VIEW,
                ],
                'VVB Assurance' => [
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
                'System Administration' => [
                    Permission::USERS_MANAGE,
                    Permission::SETTINGS_MANAGE,
                    Permission::LOGS_VIEW,
                ],
            ]
        ]);
    }
}

