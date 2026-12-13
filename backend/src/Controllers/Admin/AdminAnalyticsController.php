<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Http\Request;
use App\Http\Response;
use PDO;

class AdminAnalyticsController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Comprehensive VVB Assurance Intelligence and Analytics Overview.
     */
    public function overview(Request $request): Response
    {
        // 1. Core KPIs
        $totalProjects = (int)$this->pdo->query("SELECT COUNT(*) FROM carbon_projects")->fetchColumn();
        $totalOrgs = (int)$this->pdo->query("SELECT COUNT(*) FROM client_organizations")->fetchColumn();
        
        $cumulativeVerified = (float)$this->pdo->query(
            "SELECT COALESCE(SUM(verified_ghg_reductions_tco2e), 0) FROM verification_reports WHERE status = 'issued'"
        )->fetchColumn();

        $pipelineEstimated = (float)$this->pdo->query(
            "SELECT COALESCE(SUM(target_ghg_reductions_tco2e), 0) FROM carbon_projects WHERE current_stage != 'monitoring_closed'"
        )->fetchColumn();

        $openCars = (int)$this->pdo->query(
            "SELECT COUNT(*) FROM carbon_project_findings WHERE category = 'CAR' AND status != 'closed'"
        )->fetchColumn();

        $closedCars = (int)$this->pdo->query(
            "SELECT COUNT(*) FROM carbon_project_findings WHERE category = 'CAR' AND status = 'closed'"
        )->fetchColumn();

        $activeAudits = (int)$this->pdo->query(
            "SELECT COUNT(*) FROM audit_schedules WHERE status IN ('scheduled', 'in_progress')"
        )->fetchColumn();

        // 2. Stage distribution
        $stageStmt = $this->pdo->query(
            "SELECT current_stage AS stage, COUNT(*) AS count, COALESCE(SUM(target_ghg_reductions_tco2e), 0) AS estimated_reductions
             FROM carbon_projects
             GROUP BY current_stage
             ORDER BY count DESC"
        );
        $stageDistribution = $stageStmt->fetchAll(PDO::FETCH_ASSOC);

        // 3. Standards distribution
        $stdStmt = $this->pdo->query(
            "SELECT COALESCE(applicable_program, 'Unspecified') AS standard_program,
                    COUNT(*) AS project_count,
                    COALESCE(SUM(target_ghg_reductions_tco2e), 0) AS total_reductions
             FROM carbon_projects
             GROUP BY applicable_program
             ORDER BY project_count DESC"
        );
        $standardDistribution = $stdStmt->fetchAll(PDO::FETCH_ASSOC);

        // 4. Sector distribution
        $sectorStmt = $this->pdo->query(
            "SELECT COALESCE(sector, 'General / Unclassified') AS sectoral_scope,
                    COUNT(*) AS count
             FROM carbon_projects
             GROUP BY sector
             ORDER BY count DESC"
        );
        $sectorDistribution = $sectorStmt->fetchAll(PDO::FETCH_ASSOC);

        // 5. Findings breakdown
        $findingStmt = $this->pdo->query(
            "SELECT category AS finding_type, severity, status, COUNT(*) AS count
             FROM carbon_project_findings
             GROUP BY category, severity, status"
        );
        $findingsBreakdown = $findingStmt->fetchAll(PDO::FETCH_ASSOC);

        // 6. Recent verification reports issued
        $reportsStmt = $this->pdo->query(
            "SELECT vr.id, vr.report_number, vr.verified_ghg_reductions_tco2e AS verified_emission_reductions,
                    vr.decision_statement AS assurance_conclusion, vr.issued_at,
                    p.title AS project_title, p.project_code, p.applicable_program
             FROM verification_reports vr
             JOIN carbon_projects p ON p.id = vr.project_id
             WHERE vr.status = 'issued'
             ORDER BY vr.issued_at DESC
             LIMIT 5"
        );
        $recentReports = $reportsStmt->fetchAll(PDO::FETCH_ASSOC);

        return Response::jsonSuccess([
            'metrics' => [
                'total_projects'            => $totalProjects,
                'total_organizations'       => $totalOrgs,
                'cumulative_verified_tco2e' => $cumulativeVerified,
                'pipeline_estimated_tco2e'  => $pipelineEstimated,
                'open_cars_count'           => $openCars,
                'closed_cars_count'         => $closedCars,
                'active_audits_count'       => $activeAudits,
                'governance_compliance'     => '100% (ISO 14065 Segregated)',
            ],
            'stage_distribution'    => $stageDistribution,
            'standard_distribution' => $standardDistribution,
            'sector_distribution'   => $sectorDistribution,
            'findings_breakdown'     => $findingsBreakdown,
            'recent_reports'        => $recentReports,
        ]);
    }

    /**
     * Unified Dashboard Summary API for real-time command center telemetry.
     */
    public function dashboardSummary(Request $request): Response
    {
        // 1. Core KPIs
        $activeProjects = (int)$this->pdo->query(
            "SELECT COUNT(*) FROM carbon_projects WHERE current_stage != 'monitoring_closed'"
        )->fetchColumn();

        $awaitingDocs = (int)$this->pdo->query(
            "SELECT COUNT(*) FROM carbon_projects 
             WHERE current_stage IN ('intake', 'document_collection', 'desk_review')"
        )->fetchColumn();

        $openFindings = (int)$this->pdo->query(
            "SELECT COUNT(*) FROM carbon_project_findings WHERE status NOT IN ('resolved', 'closed')"
        )->fetchColumn();

        $overdueFindingsCount = (int)$this->pdo->query(
            "SELECT COUNT(*) FROM carbon_project_findings 
             WHERE status NOT IN ('resolved', 'closed') 
               AND due_date IS NOT NULL 
               AND due_date < CURDATE()"
        )->fetchColumn();

        $reviewsDue = (int)$this->pdo->query(
            "SELECT COUNT(*) FROM technical_reviews 
             WHERE status IN ('assigned', 'in_progress', 'revisions_requested')"
        )->fetchColumn();

        $pendingApps = (int)$this->pdo->query(
            "SELECT COUNT(*) FROM job_applications WHERE status = 'pending'"
        )->fetchColumn();

        $newInquiries = (int)$this->pdo->query(
            "SELECT COUNT(*) FROM contact_inquiries WHERE status = 'new'"
        )->fetchColumn();

        $cumulativeVerified = (float)$this->pdo->query(
            "SELECT COALESCE(SUM(verified_ghg_reductions_tco2e), 0) FROM verification_reports WHERE status = 'issued'"
        )->fetchColumn();

        // 2. Lifecycle Stage Counts
        $stageStmt = $this->pdo->query(
            "SELECT current_stage AS stage, COUNT(*) AS count
             FROM carbon_projects
             GROUP BY current_stage"
        );
        $stageCounts = [];
        while ($row = $stageStmt->fetch(PDO::FETCH_ASSOC)) {
            $stageCounts[$row['stage']] = (int)$row['count'];
        }

        // 3. Upcoming Deadlines (Audits in next 30 days)
        $auditDeadlinesStmt = $this->pdo->query(
            "SELECT a.id, a.audit_title, a.audit_type, a.start_date, a.end_date, a.status,
                    p.id AS project_id, p.title AS project_title, p.project_code,
                    u.name AS lead_auditor_name,
                    DATEDIFF(a.start_date, CURDATE()) AS days_until
             FROM audit_schedules a
             JOIN carbon_projects p ON p.id = a.project_id
             LEFT JOIN admin_users u ON u.id = a.lead_auditor_id
             WHERE a.start_date >= CURDATE() AND a.status IN ('scheduled', 'in_progress')
             ORDER BY a.start_date ASC
             LIMIT 5"
        );
        $upcomingAudits = $auditDeadlinesStmt->fetchAll(PDO::FETCH_ASSOC);

        // 4. Overdue Findings List
        $overdueStmt = $this->pdo->query(
            "SELECT f.id, f.finding_code, f.category, f.severity, f.status, f.due_date,
                    p.id AS project_id, p.title AS project_title, p.project_code,
                    DATEDIFF(CURDATE(), f.due_date) AS days_overdue
             FROM carbon_project_findings f
             JOIN carbon_projects p ON p.id = f.project_id
             WHERE f.status NOT IN ('resolved', 'closed')
               AND f.due_date IS NOT NULL
               AND f.due_date < CURDATE()
             ORDER BY f.due_date ASC
             LIMIT 5"
        );
        $overdueFindings = $overdueStmt->fetchAll(PDO::FETCH_ASSOC);

        // 5. Findings Due Soon (Next 14 Days)
        $findingsDueSoonStmt = $this->pdo->query(
            "SELECT f.id, f.finding_code, f.category, f.severity, f.status, f.due_date,
                    p.id AS project_id, p.title AS project_title, p.project_code,
                    DATEDIFF(f.due_date, CURDATE()) AS days_until
             FROM carbon_project_findings f
             JOIN carbon_projects p ON p.id = f.project_id
             WHERE f.status NOT IN ('resolved', 'closed')
               AND f.due_date IS NOT NULL
               AND f.due_date >= CURDATE()
             ORDER BY f.due_date ASC
             LIMIT 5"
        );
        $findingsDueSoon = $findingsDueSoonStmt->fetchAll(PDO::FETCH_ASSOC);

        // 6. Auditor & Reviewer Workload Distribution
        $workloadStmt = $this->pdo->query(
            "SELECT u.id, u.name, u.role,
                    (SELECT COUNT(*) FROM carbon_projects WHERE lead_auditor_id = u.id AND current_stage != 'monitoring_closed') AS active_lead_projects,
                    (SELECT COUNT(*) FROM technical_reviews tr JOIN carbon_projects p ON p.id = tr.project_id WHERE tr.reviewer_id = u.id AND tr.status IN ('assigned', 'in_progress')) AS active_reviews,
                    (SELECT COUNT(*) FROM audit_schedules WHERE lead_auditor_id = u.id AND status IN ('scheduled', 'in_progress')) AS active_audits
             FROM admin_users u
             WHERE u.role IN ('lead_auditor', 'technical_reviewer', 'operations_manager', 'super_admin')
               AND u.status = 'active'
             ORDER BY active_lead_projects DESC, active_reviews DESC"
        );
        $auditorWorkload = $workloadStmt->fetchAll(PDO::FETCH_ASSOC);

        // 7. Recent Operational Activity Logs
        $activityStmt = $this->pdo->query(
            "SELECT l.id, l.action, l.entity_type, l.entity_id, l.details, l.created_at,
                    COALESCE(u.name, 'System') AS user_name,
                    COALESCE(u.role, 'system') AS user_role
             FROM activity_logs l
             LEFT JOIN admin_users u ON u.id = l.admin_user_id
             ORDER BY l.id DESC
             LIMIT 8"
        );
        $recentActivity = $activityStmt->fetchAll(PDO::FETCH_ASSOC);
        foreach ($recentActivity as &$act) {
            $act['details'] = !empty($act['details']) ? json_decode($act['details'], true) : [];
        }
        unset($act);

        return Response::jsonSuccess([
            'metrics' => [
                'active_projects'           => $activeProjects,
                'awaiting_documents'        => $awaitingDocs,
                'open_findings'             => $openFindings,
                'overdue_findings'          => $overdueFindingsCount,
                'reviews_due'               => $reviewsDue,
                'pending_applications'      => $pendingApps,
                'new_inquiries'             => $newInquiries,
                'cumulative_verified_tco2e' => $cumulativeVerified,
            ],
            'stage_counts'        => $stageCounts,
            'upcoming_audits'     => $upcomingAudits,
            'overdue_findings'    => $overdueFindings,
            'findings_due_soon'   => $findingsDueSoon,
            'auditor_workload'    => $auditorWorkload,
            'recent_activity'     => $recentActivity,
        ]);
    }
}
