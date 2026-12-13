<?php

declare(strict_types=1);

namespace App\Tests;

use App\Auth\Permission;
use App\Auth\Rbac;
use App\Auth\Role;

class AssuranceRbacTest
{
    public static function run(): void
    {
        // 1. Validate Enterprise Roles
        $expectedRoles = [
            Role::SUPER_ADMIN,
            Role::OPERATIONS_MANAGER,
            Role::LEAD_AUDITOR,
            Role::TECHNICAL_REVIEWER,
            Role::DECISION_MAKER,
            Role::CLIENT_USER,
            Role::EDITOR,
            Role::CAREERS_MANAGER,
            Role::AUDITOR,
        ];

        foreach ($expectedRoles as $role) {
            if (!Role::isValid($role)) {
                throw new \RuntimeException("Role {$role} is not marked valid in Role::isValid().");
            }
        }

        // 2. Validate Super Admin All-Access
        foreach (Permission::all() as $perm) {
            if (!Rbac::can(Role::SUPER_ADMIN, $perm)) {
                throw new \RuntimeException("Super Admin should have permission {$perm}.");
            }
        }

        // 3. Validate Segregation of Duties
        // Lead Auditor MUST NOT have Technical Review Sign-off or Final Decision authority
        if (Rbac::can(Role::LEAD_AUDITOR, Permission::TECHNICAL_REVIEWS_SIGN)) {
            throw new \RuntimeException("Segregation violation: Lead Auditor should NOT have TECHNICAL_REVIEWS_SIGN.");
        }
        if (Rbac::can(Role::LEAD_AUDITOR, Permission::REPORTS_DECISION)) {
            throw new \RuntimeException("Segregation violation: Lead Auditor should NOT have REPORTS_DECISION.");
        }
        if (Rbac::can(Role::LEAD_AUDITOR, Permission::REPORTS_ISSUE)) {
            throw new \RuntimeException("Segregation violation: Lead Auditor should NOT have REPORTS_ISSUE.");
        }

        // Technical Reviewer MUST have sign-off but NOT final issuance decision
        if (!Rbac::can(Role::TECHNICAL_REVIEWER, Permission::TECHNICAL_REVIEWS_SIGN)) {
            throw new \RuntimeException("Technical Reviewer must have TECHNICAL_REVIEWS_SIGN.");
        }
        if (Rbac::can(Role::TECHNICAL_REVIEWER, Permission::REPORTS_DECISION)) {
            throw new \RuntimeException("Segregation violation: Technical Reviewer should NOT have REPORTS_DECISION.");
        }

        // Decision Maker MUST have decision authority but NOT manage findings
        if (!Rbac::can(Role::DECISION_MAKER, Permission::REPORTS_DECISION)) {
            throw new \RuntimeException("Decision Maker must have REPORTS_DECISION.");
        }
        if (!Rbac::can(Role::DECISION_MAKER, Permission::REPORTS_ISSUE)) {
            throw new \RuntimeException("Decision Maker must have REPORTS_ISSUE.");
        }
        if (Rbac::can(Role::DECISION_MAKER, Permission::FINDINGS_MANAGE)) {
            throw new \RuntimeException("Decision Maker should not directly manage findings.");
        }

        // Client User MUST have respond/upload but NOT manage projects, audits, or issue reports
        if (!Rbac::can(Role::CLIENT_USER, Permission::FINDINGS_RESPOND)) {
            throw new \RuntimeException("Client User must have FINDINGS_RESPOND.");
        }
        if (!Rbac::can(Role::CLIENT_USER, Permission::DOCUMENTS_UPLOAD)) {
            throw new \RuntimeException("Client User must have DOCUMENTS_UPLOAD.");
        }
        if (Rbac::can(Role::CLIENT_USER, Permission::CARBON_PROJECTS_MANAGE)) {
            throw new \RuntimeException("Client User must NOT have CARBON_PROJECTS_MANAGE.");
        }
        if (Rbac::can(Role::CLIENT_USER, Permission::AUDITS_MANAGE)) {
            throw new \RuntimeException("Client User must NOT have AUDITS_MANAGE.");
        }
        if (Rbac::can(Role::CLIENT_USER, Permission::REPORTS_ISSUE)) {
            throw new \RuntimeException("Client User must NOT have REPORTS_ISSUE.");
        }

        // 4. Validate getPermissions consistency
        $clientPerms = Rbac::getPermissions(Role::CLIENT_USER);
        if (!in_array(Permission::FINDINGS_RESPOND, $clientPerms, true)) {
            throw new \RuntimeException("Rbac::getPermissions(client_user) missing FINDINGS_RESPOND.");
        }

        echo "  [PASS] AssuranceRbacTest: Enterprise roles, permissions & Segregation of Duties validated.\n";
    }
}
