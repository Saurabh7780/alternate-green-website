<?php

declare(strict_types=1);

namespace App\Auth;

class Role
{
    public const SUPER_ADMIN         = 'super_admin';
    public const OPERATIONS_MANAGER  = 'operations_manager';
    public const LEAD_AUDITOR        = 'lead_auditor';
    public const TECHNICAL_REVIEWER  = 'technical_reviewer';
    public const DECISION_MAKER      = 'decision_maker';
    public const CLIENT_USER         = 'client_user';
    public const EDITOR              = 'editor';
    public const CAREERS_MANAGER     = 'careers_manager';
    public const AUDITOR             = 'auditor';

    public static function all(): array
    {
        return [
            self::SUPER_ADMIN,
            self::OPERATIONS_MANAGER,
            self::LEAD_AUDITOR,
            self::TECHNICAL_REVIEWER,
            self::DECISION_MAKER,
            self::CLIENT_USER,
            self::EDITOR,
            self::CAREERS_MANAGER,
            self::AUDITOR,
        ];
    }

    public static function isValid(string $role): bool
    {
        return in_array($role, self::all(), true);
    }
}
