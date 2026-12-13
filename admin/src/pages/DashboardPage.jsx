import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import {
  Briefcase,
  FileText,
  AlertTriangle,
  Clock,
  FileSpreadsheet,
  Mail,
  RefreshCw,
  Plus,
  ArrowRight,
  ShieldCheck,
  Award,
  ChevronRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Calendar,
  Users,
  Activity,
  UserCheck,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import {
  MetricCard,
  StatusBadge,
  SkeletonTable,
  EmptyState,
} from '../components/common';

export default function DashboardPage() {
  const { user, hasPermission } = useAuth();
  const { showError, showSuccess } = useNotification();
  const [isLoading, setIsLoading] = useState(true);

  // Summary Telemetry
  const [summaryData, setSummaryData] = useState({
    metrics: {
      active_projects: 0,
      awaiting_documents: 0,
      open_findings: 0,
      overdue_findings: 0,
      reviews_due: 0,
      pending_applications: 0,
      new_inquiries: 0,
      cumulative_verified_tco2e: 0,
    },
    stage_counts: {},
    upcoming_audits: [],
    overdue_findings: [],
    findings_due_soon: [],
    auditor_workload: [],
    recent_activity: [],
  });

  // Recent Entities Lists
  const [projects, setProjects] = useState([]);
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [deadlinesTab, setDeadlinesTab] = useState('audits'); // 'audits' | 'findings'

  // Standard 8 Workflow Stages
  const workflowStages = [
    { key: 'intake', label: 'Intake' },
    { key: 'contract_setup', label: 'Scope & Contract' },
    { key: 'desk_review', label: 'Document Review' },
    { key: 'site_audit', label: 'Site Audit' },
    { key: 'findings_corrective', label: 'Findings (CAR)' },
    { key: 'technical_review', label: 'Technical Review' },
    { key: 'final_decision', label: 'Final Decision' },
    { key: 'report_issuance', label: 'Report Issuance' },
  ];

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const [sumRes, projRes, inqRes] = await Promise.allSettled([
        api.get('/api/v1/admin/analytics/dashboard-summary'),
        api.get('/api/v1/admin/carbon-projects?limit=5'),
        api.get('/api/v1/admin/inquiries?per_page=4'),
      ]);

      if (sumRes.status === 'fulfilled' && sumRes.value?.data) {
        setSummaryData(sumRes.value.data);
      }

      if (projRes.status === 'fulfilled') {
        const d = projRes.value?.data;
        setProjects(Array.isArray(d?.items) ? d.items : Array.isArray(d) ? d : []);
      }

      if (inqRes.status === 'fulfilled') {
        const d = inqRes.value?.data;
        setRecentInquiries(Array.isArray(d) ? d : []);
      }
    } catch (err) {
      showError('Unable to refresh all assurance dashboard metrics.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const metrics = summaryData.metrics;
  const stageCounts = summaryData.stage_counts || {};

  const getStageCount = (stageKey) => {
    if (stageCounts[stageKey] !== undefined) return stageCounts[stageKey];
    // Aliases
    if (stageKey === 'contract_setup') return (stageCounts['contract_setup'] || 0) + (stageCounts['scoping'] || 0);
    if (stageKey === 'desk_review') return (stageCounts['desk_review'] || 0) + (stageCounts['document_collection'] || 0);
    if (stageKey === 'findings_corrective') return (stageCounts['findings_corrective'] || 0) + (stageCounts['findings'] || 0);
    return 0;
  };

  const formatActivityTime = (dateStr) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      const now = new Date();
      const diffSecs = Math.floor((now - d) / 1000);
      if (diffSecs < 60) return 'Just now';
      const diffMins = Math.floor(diffSecs / 60);
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays}d ago`;
    } catch {
      return '';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Page Heading & Quick Actions */}
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Assurance Operations Command</h1>
          <p className="ag-page-subtitle">
            Enterprise carbon verification, ISO 14065 audit oversight, client submissions, and editorial governance.
          </p>
        </div>

        <div className="ag-page-actions">
          <button
            type="button"
            onClick={fetchDashboardData}
            disabled={isLoading}
            className="ag-btn ag-btn-secondary"
            title="Refresh latest telemetry"
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
            Refresh Telemetry
          </button>

          <Link to="/admin/audits" className="ag-btn ag-btn-secondary">
            <Calendar size={14} />
            Audit Schedules
          </Link>

          <Link to="/admin/carbon-projects/new" className="ag-btn ag-btn-primary">
            <Plus size={14} />
            Enroll Carbon Project
          </Link>
        </div>
      </div>

      {/* Overdue Findings Critical Attention Banner (if any exist) */}
      {summaryData.overdue_findings && summaryData.overdue_findings.length > 0 && (
        <div
          style={{
            backgroundColor: 'rgba(201, 76, 76, 0.08)',
            border: '1px solid rgba(201, 76, 76, 0.25)',
            borderRadius: 'var(--ag-radius-lg, 14px)',
            padding: '1rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                backgroundColor: 'rgba(201, 76, 76, 0.15)',
                color: 'var(--ag-status-danger, #C94C4C)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <AlertTriangle size={18} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: '#8F2828', fontSize: '0.88rem' }}>
                Attention: {summaryData.overdue_findings.length} Audit Finding(s) are Overdue
              </div>
              <div style={{ fontSize: '0.78rem', color: '#663B3B', marginTop: 2 }}>
                Critical non-conformities have exceeded the proponent resolution deadline and are blocking verification progression.
              </div>
            </div>
          </div>
          <Link
            to="/admin/findings"
            className="ag-btn"
            style={{
              backgroundColor: '#C94C4C',
              color: '#FFFFFF',
              fontSize: '0.75rem',
              padding: '6px 12px',
              borderRadius: '8px',
            }}
          >
            Review Overdue Findings
            <ArrowRight size={13} />
          </Link>
        </div>
      )}

      {/* 6 Core Metric Cards */}
      <div className="ag-metric-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
        <MetricCard
          title="Active Projects"
          value={isLoading ? '...' : (metrics.active_projects ?? 0).toString()}
          subtitle={`${metrics.cumulative_verified_tco2e ? Number(metrics.cumulative_verified_tco2e).toLocaleString() : 0} tCO2e issued`}
          icon={Briefcase}
          linkTo="/admin/carbon-projects"
          linkLabel="View all projects"
        />

        <MetricCard
          title="Awaiting Documents"
          value={isLoading ? '...' : (metrics.awaiting_documents ?? 0).toString()}
          subtitle="Intake & desk evaluations"
          icon={FileText}
          badgeText={metrics.awaiting_documents > 0 ? 'Review Needed' : undefined}
          badgeType="warning"
          linkTo="/admin/documents"
          linkLabel="Document Center"
        />

        <MetricCard
          title="Open Findings"
          value={isLoading ? '...' : (metrics.open_findings ?? 0).toString()}
          subtitle="CAR / CL action items"
          icon={AlertTriangle}
          variant={metrics.overdue_findings > 0 ? 'warning' : 'default'}
          badgeText={metrics.overdue_findings > 0 ? `${metrics.overdue_findings} Overdue` : `${metrics.open_findings} Active`}
          badgeType={metrics.overdue_findings > 0 ? 'danger' : 'warning'}
          linkTo="/admin/findings"
          linkLabel="Findings Registry"
        />

        <MetricCard
          title="Reviews Due Soon"
          value={isLoading ? '...' : (metrics.reviews_due ?? 0).toString()}
          subtitle="Independent peer evaluations"
          icon={Clock}
          linkTo="/admin/technical-reviews"
          linkLabel="Technical Review Hub"
        />

        <MetricCard
          title="Pending Applications"
          value={isLoading ? '...' : (metrics.pending_applications ?? 0).toString()}
          subtitle="Auditor talent candidates"
          icon={FileSpreadsheet}
          linkTo="/admin/applications"
          linkLabel="Review Talent"
        />

        <MetricCard
          title="New Inquiries"
          value={isLoading ? '...' : (metrics.new_inquiries ?? 0).toString()}
          subtitle="Inbound consultation leads"
          icon={Mail}
          badgeText={metrics.new_inquiries > 0 ? `${metrics.new_inquiries} New` : undefined}
          badgeType="info"
          linkTo="/admin/inquiries"
          linkLabel="Inquiry Inbox"
        />
      </div>

      {/* Project Assurance Workflow Lifecycle Stepper */}
      <div className="ag-card" style={{ padding: '1.5rem', marginBottom: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h3 className="ag-h3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={18} style={{ color: 'var(--ag-forest-green)' }} />
              Project Assurance Workflow Lifecycle
            </h3>
            <p className="ag-subtext" style={{ marginTop: '2px' }}>
              Real-time pipeline distribution benchmarked against ISO 14064-3 and VVB accreditation standards.
            </p>
          </div>

          <Link
            to="/admin/carbon-projects"
            style={{
              fontSize: '0.8125rem',
              color: 'var(--ag-forest-green)',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <span>Project Explorer</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {/* Horizontal Workflow Stepper */}
        <div style={{ overflowX: 'auto', paddingBottom: '0.5rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              minWidth: '880px',
              position: 'relative',
              gap: '0.75rem',
            }}
          >
            {workflowStages.map((stage, idx) => {
              const count = getStageCount(stage.key);
              const hasProjects = count > 0;

              return (
                <Link
                  key={stage.key}
                  to={`/admin/carbon-projects?stage=${stage.key}`}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '0.85rem 0.65rem',
                    borderRadius: 'var(--ag-radius-lg, 14px)',
                    backgroundColor: hasProjects ? 'rgba(23, 100, 72, 0.09)' : 'rgba(255, 255, 255, 0.65)',
                    backdropFilter: 'var(--ag-glass-blur-sm, blur(8px))',
                    WebkitBackdropFilter: 'var(--ag-glass-blur-sm, blur(8px))',
                    border: `1px solid ${hasProjects ? 'rgba(23, 100, 72, 0.25)' : 'var(--ag-glass-border, rgba(255, 255, 255, 0.85))'}`,
                    boxShadow: 'var(--ag-glass-shadow-sm)',
                    textDecoration: 'none',
                    transition: 'all var(--ag-transition-fast)',
                    cursor: 'pointer',
                  }}
                  className="ag-workflow-stage-pill"
                >
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: '50%',
                      backgroundColor: hasProjects ? 'var(--ag-forest-green, #123D2E)' : 'rgba(23, 100, 72, 0.08)',
                      color: hasProjects ? '#FFFFFF' : 'var(--ag-text-muted, #84958A)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      marginBottom: '0.5rem',
                      boxShadow: hasProjects ? '0 2px 6px rgba(18, 61, 46, 0.25)' : 'none',
                    }}
                  >
                    {idx + 1}
                  </div>

                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: hasProjects ? 700 : 500,
                      color: hasProjects ? 'var(--ag-forest-green, #123D2E)' : 'var(--ag-text-secondary, #586B60)',
                      textAlign: 'center',
                      lineHeight: 1.25,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {stage.label}
                  </span>

                  <span
                    style={{
                      marginTop: '4px',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      padding: '1px 7px',
                      borderRadius: '9999px',
                      backgroundColor: hasProjects ? 'var(--ag-forest-green, #123D2E)' : 'rgba(255, 255, 255, 0.6)',
                      color: hasProjects ? '#FFFFFF' : 'var(--ag-text-muted, #84958A)',
                      border: hasProjects ? 'none' : '1px solid var(--ag-glass-border-subtle, rgba(23, 100, 72, 0.10))',
                    }}
                  >
                    {count} {count === 1 ? 'project' : 'projects'}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2-Column Split: Deadlines & Projects (Left) vs Workload & Activity (Right) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))', gap: '1.5rem' }}>
        {/* Left Column: Upcoming Deadlines + Projects */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Upcoming Deadlines Widget */}
          <div className="ag-card" style={{ padding: '1.25rem 1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={18} style={{ color: 'var(--ag-forest-green)' }} />
                <h3 className="ag-h3">Upcoming Deadlines</h3>
              </div>

              {/* Toggle Tab */}
              <div style={{ display: 'flex', gap: '4px', backgroundColor: 'rgba(23, 100, 72, 0.06)', padding: '3px', borderRadius: '8px' }}>
                <button
                  type="button"
                  onClick={() => setDeadlinesTab('audits')}
                  style={{
                    padding: '3px 10px',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    backgroundColor: deadlinesTab === 'audits' ? 'var(--ag-forest-green)' : 'transparent',
                    color: deadlinesTab === 'audits' ? '#FFFFFF' : 'var(--ag-text-secondary)',
                  }}
                >
                  Audits ({summaryData.upcoming_audits.length})
                </button>
                <button
                  type="button"
                  onClick={() => setDeadlinesTab('findings')}
                  style={{
                    padding: '3px 10px',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    backgroundColor: deadlinesTab === 'findings' ? 'var(--ag-forest-green)' : 'transparent',
                    color: deadlinesTab === 'findings' ? '#FFFFFF' : 'var(--ag-text-secondary)',
                  }}
                >
                  Findings Due ({summaryData.findings_due_soon.length})
                </button>
              </div>
            </div>

            {deadlinesTab === 'audits' ? (
              summaryData.upcoming_audits.length === 0 ? (
                <div style={{ padding: '1.5rem 0', textAlign: 'center', color: 'var(--ag-text-muted)', fontSize: '0.8125rem' }}>
                  No upcoming audits scheduled in the next 30 days.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {summaryData.upcoming_audits.map((a) => (
                    <div
                      key={a.id}
                      style={{
                        padding: '0.75rem 1rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.65)',
                        border: '1px solid var(--ag-glass-border-subtle)',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--ag-forest-green)', fontSize: '0.84rem' }}>
                          {a.audit_title}
                        </div>
                        <div style={{ fontSize: '0.725rem', color: 'var(--ag-text-muted)', marginTop: 2 }}>
                          {a.project_title} • Lead: {a.lead_auditor_name || 'Unassigned'}
                        </div>
                      </div>

                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: 999,
                            backgroundColor: a.days_until <= 3 ? 'rgba(201, 76, 76, 0.12)' : 'rgba(23, 100, 72, 0.10)',
                            color: a.days_until <= 3 ? 'var(--ag-status-danger)' : 'var(--ag-emerald-primary)',
                          }}
                        >
                          {a.days_until === 0 ? 'Today' : `in ${a.days_until} days`}
                        </span>
                        <div style={{ fontSize: '0.7rem', color: 'var(--ag-text-muted)', marginTop: 2 }}>
                          {a.start_date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              summaryData.findings_due_soon.length === 0 ? (
                <div style={{ padding: '1.5rem 0', textAlign: 'center', color: 'var(--ag-text-muted)', fontSize: '0.8125rem' }}>
                  No active findings due soon.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {summaryData.findings_due_soon.map((f) => (
                    <div
                      key={f.id}
                      style={{
                        padding: '0.75rem 1rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.65)',
                        border: '1px solid var(--ag-glass-border-subtle)',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontWeight: 700, color: 'var(--ag-forest-green)', fontSize: '0.82rem' }}>
                            {f.finding_code}
                          </span>
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 700,
                              padding: '1px 6px',
                              borderRadius: 4,
                              backgroundColor: 'rgba(201, 130, 36, 0.12)',
                              color: 'var(--ag-status-warning)',
                            }}
                          >
                            {f.category}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.725rem', color: 'var(--ag-text-muted)', marginTop: 2 }}>
                          {f.project_title}
                        </div>
                      </div>

                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--ag-text-secondary)' }}>
                          Due {f.due_date}
                        </span>
                        <div style={{ fontSize: '0.68rem', color: 'var(--ag-text-muted)', marginTop: 1 }}>
                          in {f.days_until} days
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>

          {/* Active Projects Quick Table Card */}
          <div className="ag-card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--ag-border-default)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 className="ag-h3">Active Carbon Projects</h3>
                <p className="ag-subtext">Active portfolio assurance dockets</p>
              </div>
              <Link to="/admin/carbon-projects" className="ag-btn ag-btn-secondary" style={{ padding: '5px 10px', fontSize: '0.75rem' }}>
                <span>View All</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {isLoading ? (
              <div style={{ padding: '1rem' }}>
                <SkeletonTable rows={3} cols={4} />
              </div>
            ) : projects.length === 0 ? (
              <div style={{ padding: '2.5rem 1rem', textAlign: 'center', color: 'var(--ag-text-muted)' }}>
                No carbon projects currently enrolled.
              </div>
            ) : (
              <div className="ag-table-wrapper">
                <table className="ag-table">
                  <thead>
                    <tr>
                      <th>Project</th>
                      <th>Standard</th>
                      <th>Stage</th>
                      <th style={{ textAlign: 'right' }}>Workspace</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.slice(0, 4).map((p) => (
                      <tr key={p.id}>
                        <td style={{ maxWidth: '200px' }}>
                          <Link
                            to={`/admin/carbon-projects/${p.id}`}
                            style={{
                              fontWeight: 600,
                              color: 'var(--ag-forest-green, #164B35)',
                              display: 'block',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden' }}>
                              <span style={{ fontFamily: 'var(--ag-font-mono)', fontSize: '0.72rem', color: 'var(--ag-fresh-green)', flexShrink: 0 }}>
                                [{p.project_code}]
                              </span>
                              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {p.title}
                              </span>
                            </div>
                          </Link>
                          <div style={{ fontSize: '0.72rem', color: 'var(--ag-text-muted)' }}>
                            {p.sector || 'Carbon Mitigation'}
                          </div>
                        </td>
                        <td className="whitespace-nowrap">
                          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ag-text-secondary)' }}>
                            {p.applicable_program || 'Verra VCS'}
                          </span>
                        </td>
                        <td className="whitespace-nowrap">
                          <StatusBadge status={p.current_stage || p.stage || p.status} />
                        </td>
                        <td style={{ textAlign: 'right' }} className="whitespace-nowrap">
                          <Link
                            to={`/admin/carbon-projects/${p.id}`}
                            className="ag-btn-ghost"
                            style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-forest-green)' }}
                          >
                            Open
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Auditor Workload + Recent Activity Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Auditor & Reviewer Workload Distribution */}
          <div className="ag-card" style={{ padding: '1.25rem 1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Users size={18} style={{ color: 'var(--ag-forest-green)' }} />
                <h3 className="ag-h3">Assurance Workload Balance</h3>
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--ag-text-muted)' }}>ISO 14065 Impartiality</span>
            </div>

            {summaryData.auditor_workload.length === 0 ? (
              <div style={{ padding: '1.5rem 0', textAlign: 'center', color: 'var(--ag-text-muted)', fontSize: '0.8125rem' }}>
                No active auditor allocations recorded.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {summaryData.auditor_workload.slice(0, 4).map((w) => (
                  <div
                    key={w.id}
                    style={{
                      padding: '0.75rem 1rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.65)',
                      border: '1px solid var(--ag-glass-border-subtle)',
                      borderRadius: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <span style={{ fontWeight: 600, color: 'var(--ag-forest-green)', fontSize: '0.84rem' }}>
                        {w.name}
                      </span>
                      <span
                        style={{
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em',
                          color: 'var(--ag-text-muted)',
                        }}
                      >
                        {w.role.replace('_', ' ')}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', color: 'var(--ag-text-secondary)', marginTop: 6 }}>
                      <span>
                        <strong>{w.active_lead_projects}</strong> Lead Projects
                      </span>
                      <span>•</span>
                      <span>
                        <strong>{w.active_audits}</strong> Site Audits
                      </span>
                      <span>•</span>
                      <span>
                        <strong>{w.active_reviews}</strong> Peer Reviews
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Real-Time Operational Activity Feed */}
          <div className="ag-card" style={{ padding: '1.25rem 1.5rem', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity size={18} style={{ color: 'var(--ag-forest-green)' }} />
                <h3 className="ag-h3">Operational Activity Feed</h3>
              </div>
              <Link to="/admin/activity-logs" className="ag-btn-ghost" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-forest-green)' }}>
                Full Audit Log
              </Link>
            </div>

            {summaryData.recent_activity.length === 0 ? (
              <div style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--ag-text-muted)', fontSize: '0.8125rem' }}>
                No recent activity logged.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {summaryData.recent_activity.slice(0, 5).map((act) => (
                  <div
                    key={act.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem',
                      paddingBottom: '0.75rem',
                      borderBottom: '1px solid rgba(23, 100, 72, 0.06)',
                    }}
                  >
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: 'var(--ag-emerald-primary)',
                        marginTop: 5,
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ag-forest-green)' }}>
                          {act.user_name}
                        </span>
                        <span style={{ fontSize: '0.6875rem', color: 'var(--ag-text-muted)' }}>
                          {formatActivityTime(act.created_at)}
                        </span>
                      </div>
                      <p style={{ margin: '2px 0 0 0', fontSize: '0.76rem', color: 'var(--ag-text-secondary)', lineHeight: 1.35 }}>
                        Performed <code style={{ fontSize: '0.72rem', color: 'var(--ag-emerald-primary)' }}>{act.action}</code> on {act.entity_type} #{act.entity_id}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
