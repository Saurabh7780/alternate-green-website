<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class OrganizationRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get paginated organizations list with project counts.
     */
    public function all(?string $search = null, ?string $status = null, int $limit = 50, int $offset = 0): array
    {
        $where = ['1=1'];
        $params = [];

        if (!empty($search)) {
            $where[] = '(o.legal_name LIKE :search OR o.trade_name LIKE :search OR o.registration_number LIKE :search OR o.country LIKE :search)';
            $params['search'] = '%' . $search . '%';
        }

        if (!empty($status) && $status !== 'all') {
            $where[] = 'o.status = :status';
            $params['status'] = $status;
        }

        $whereClause = implode(' AND ', $where);

        $sql = "SELECT o.*,
                       COUNT(DISTINCT cp.id) AS project_count,
                       COUNT(DISTINCT cu.id) AS portal_user_count
                FROM client_organizations o
                LEFT JOIN carbon_projects cp ON cp.client_organization_id = o.id
                LEFT JOIN client_users cu ON cu.organization_id = o.id
                WHERE {$whereClause}
                GROUP BY o.id
                ORDER BY o.legal_name ASC
                LIMIT :limit OFFSET :offset";

        $stmt = $this->pdo->prepare($sql);
        foreach ($params as $k => $v) {
            $stmt->bindValue($k, $v);
        }
        $stmt->bindValue('limit', $limit, PDO::PARAM_INT);
        $stmt->bindValue('offset', $offset, PDO::PARAM_INT);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Total count matching search / filter.
     */
    public function countAll(?string $search = null, ?string $status = null): int
    {
        $where = ['1=1'];
        $params = [];

        if (!empty($search)) {
            $where[] = '(legal_name LIKE :search OR trade_name LIKE :search OR registration_number LIKE :search OR country LIKE :search)';
            $params['search'] = '%' . $search . '%';
        }

        if (!empty($status) && $status !== 'all') {
            $where[] = 'status = :status';
            $params['status'] = $status;
        }

        $whereClause = implode(' AND ', $where);
        $stmt = $this->pdo->prepare("SELECT COUNT(*) FROM client_organizations WHERE {$whereClause}");
        $stmt->execute($params);

        return (int)$stmt->fetchColumn();
    }

    /**
     * Find single organization by ID.
     */
    public function find(int $id): ?array
    {
        $stmt = $this->pdo->prepare("SELECT * FROM client_organizations WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $org = $stmt->fetch(PDO::FETCH_ASSOC);

        return $org ?: null;
    }

    /**
     * Get carbon projects belonging to an organization.
     */
    public function getProjects(int $orgId): array
    {
        $sql = "SELECT cp.id, cp.project_code, cp.title, cp.country, cp.sector, cp.project_type,
                       cp.applicable_program, cp.methodology_code, cp.service_type,
                       cp.current_stage, cp.stage_status, cp.target_ghg_reductions_tco2e,
                       cp.created_at,
                       au.name AS lead_auditor_name
                FROM carbon_projects cp
                LEFT JOIN admin_users au ON au.id = cp.lead_auditor_id
                WHERE cp.client_organization_id = :org_id
                ORDER BY cp.created_at DESC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['org_id' => $orgId]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get portal users for an organization.
     */
    public function getClientUsers(int $orgId): array
    {
        $sql = "SELECT cu.id, cu.organization_id, cu.admin_user_id, cu.position,
                       cu.is_primary_contact, cu.can_sign_documents, cu.can_submit_evidence,
                       cu.created_at,
                       au.name, au.email, au.status AS user_status, au.last_login_at
                FROM client_users cu
                JOIN admin_users au ON au.id = cu.admin_user_id
                WHERE cu.organization_id = :org_id
                ORDER BY cu.is_primary_contact DESC, au.name ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['org_id' => $orgId]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Create organization.
     */
    public function create(array $data): int
    {
        $sql = "INSERT INTO client_organizations (
                    legal_name, trade_name, registration_number, country, city,
                    address, website, primary_contact_name, primary_contact_email,
                    primary_contact_phone, status, internal_notes
                ) VALUES (
                    :legal_name, :trade_name, :registration_number, :country, :city,
                    :address, :website, :primary_contact_name, :primary_contact_email,
                    :primary_contact_phone, :status, :internal_notes
                )";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'legal_name'            => $data['legal_name'],
            'trade_name'            => $data['trade_name'] ?? null,
            'registration_number'   => $data['registration_number'] ?? null,
            'country'               => $data['country'],
            'city'                  => $data['city'] ?? null,
            'address'               => $data['address'] ?? null,
            'website'               => $data['website'] ?? null,
            'primary_contact_name'  => $data['primary_contact_name'] ?? null,
            'primary_contact_email' => $data['primary_contact_email'] ?? null,
            'primary_contact_phone' => $data['primary_contact_phone'] ?? null,
            'status'                => $data['status'] ?? 'active',
            'internal_notes'        => $data['internal_notes'] ?? null,
        ]);

        return (int)$this->pdo->lastInsertId();
    }

    /**
     * Update organization.
     */
    public function update(int $id, array $data): bool
    {
        $fields = [
            'legal_name'            => $data['legal_name'],
            'trade_name'            => $data['trade_name'] ?? null,
            'registration_number'   => $data['registration_number'] ?? null,
            'country'               => $data['country'],
            'city'                  => $data['city'] ?? null,
            'address'               => $data['address'] ?? null,
            'website'               => $data['website'] ?? null,
            'primary_contact_name'  => $data['primary_contact_name'] ?? null,
            'primary_contact_email' => $data['primary_contact_email'] ?? null,
            'primary_contact_phone' => $data['primary_contact_phone'] ?? null,
            'status'                => $data['status'] ?? 'active',
            'internal_notes'        => $data['internal_notes'] ?? null,
            'id'                    => $id,
        ];

        $sql = "UPDATE client_organizations SET
                    legal_name = :legal_name,
                    trade_name = :trade_name,
                    registration_number = :registration_number,
                    country = :country,
                    city = :city,
                    address = :address,
                    website = :website,
                    primary_contact_name = :primary_contact_name,
                    primary_contact_email = :primary_contact_email,
                    primary_contact_phone = :primary_contact_phone,
                    status = :status,
                    internal_notes = :internal_notes
                WHERE id = :id";

        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute($fields);
    }

    /**
     * Delete organization (only if no projects linked).
     */
    public function delete(int $id): bool
    {
        $stmt = $this->pdo->prepare("DELETE FROM client_organizations WHERE id = :id");
        return $stmt->execute(['id' => $id]);
    }
}
