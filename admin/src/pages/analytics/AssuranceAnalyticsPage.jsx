import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  ShieldCheck,
  Layers,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Building2,
  Globe,
  Sparkles,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  ArrowUpRight,
  Leaf,
  Activity,
  FileCheck,
} from 'lucide-react';
import { api } from '../../api';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/common/MetricCard';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import { LoadingScreen } from '../../components/common/LoadingSpinner';

export default function AssuranceAnalyticsPage() {
  const { addNotification } = useNotification();

  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({
    metrics: {},
    stage_distribution: [],
    standard_distribution: [],
    sector_distribution: [],
    findings_breakdown: [],
    recent_reports: [],
  });

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/admin/analytics/overview');
      setData(res.data || res);
    } catch (err) {
      console.error('Failed to load assurance analytics:', err);
      addNotification({
        type: 'danger',
        message: err.message || 'Failed to retrieve assurance intelligence telemetry.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen message="Aggregating VVB Assurance Telemetry & Carbon Intelligence..." />;
  }

  const { metrics, stage_distribution, standard_distribution, sector_distribution, findings_breakdown, recent_reports } = data;

  const totalProjects = metrics.total_projects || 1;
  const cumulativeVerified = Number(metrics.cumulative_verified_tco2e || 0);
  const pipelineEstimated = Number(metrics.pipeline_estimated_tco2e || 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="VVB Assurance Intelligence & Environmental Impact Analytics"
        subtitle="Executive oversight of greenhouse gas verification portfolios, stage throughput velocities, and ISO 14065 accreditation compliance."
        breadcrumbs={[
          { label: 'Assurance Operations', href: '/admin/dashboard' },
          { label: 'Assurance Analytics' },
        ]}
        actions={
          <button
            onClick={loadAnalytics}
            className="btn btn-secondary"
          >
            <RefreshCw size={15} />
            <span>Refresh Intelligence</span>
          </button>
        }
      />

      {/* Primary KPI Grid */}
      <div className="ag-metric-grid">
        <MetricCard
          title="Cumulative Verified Reductions"
          value={`${cumulativeVerified.toLocaleString()} tCO2e`}
          icon={Award}
          subtitle="Final Positive Statements Issued"
        />
        <MetricCard
          title="Pipeline Under Assessment"
          value={`${pipelineEstimated.toLocaleString()} tCO2e/yr`}
          icon={TrendingUp}
          subtitle="Estimated Annual Impact"
        />
        <MetricCard
          title="Active Assessed Projects"
          value={totalProjects.toString()}
          icon={Layers}
          subtitle={`${metrics.total_organizations || 2} Proponent Organizations`}
        />
        <MetricCard
          title="Active Field & Desk Audits"
          value={(metrics.active_audits_count || 0).toString()}
          icon={Calendar}
          subtitle="Scheduled Assessment Windows"
        />
        <MetricCard
          title="Open Corrective Actions (CARs)"
          value={(metrics.open_cars_count || 0).toString()}
          icon={AlertTriangle}
          subtitle={`${metrics.closed_cars_count || 0} CARs Successfully Resolved`}
        />
        <MetricCard
          title="Accreditation Integrity"
          value="ISO 14065"
          icon={ShieldCheck}
          subtitle="Zero-Conflict Review Gate Active"
        />
      </div>

      {/* Main Grid: Pipeline by Stage & Standards Share */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Stage Distribution Card */}
        <div className="lg:col-span-7 ag-card" style={{ padding: '24px' }}>
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className="text-base font-bold text-[var(--ag-text-primary)]">
                Carbon Assurance Pipeline by Stage
              </h3>
              <p className="text-xs text-[var(--ag-text-secondary)] mt-1">
                Active project velocity through the 11-stage ISO validation/verification lifecycle.
              </p>
            </div>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-md"
              style={{
                backgroundColor: 'var(--ag-surface-soft)',
                color: 'var(--ag-forest-green)',
                border: '1px solid var(--ag-border-subtle)',
              }}
            >
              Live Telemetry
            </span>
          </div>

          <div className="space-y-4">
            {stage_distribution.map((item) => {
              const count = Number(item.count || 0);
              const pct = Math.round((count / totalProjects) * 100);
              const reductions = Number(item.estimated_reductions || 0);
              const stageLabel = item.stage ? item.stage.replace(/_/g, ' ') : 'Under Review';

              return (
                <div key={item.stage} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[var(--ag-text-primary)] capitalize">
                        {stageLabel}
                      </span>
                      <span className="text-[var(--ag-text-muted)]">
                        ({count} {count === 1 ? 'project' : 'projects'})
                      </span>
                    </div>
                    <div className="font-semibold text-[var(--ag-forest-green)]">
                      {reductions > 0 ? `${reductions.toLocaleString()} tCO2e` : 'In Intake'}
                    </div>
                  </div>

                  <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--ag-bg-secondary)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(8, pct)}%`,
                        background: 'linear-gradient(90deg, var(--ag-botanical-green) 0%, var(--ag-fresh-green) 100%)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Standards Registry Breakdown */}
        <div className="lg:col-span-5 ag-card" style={{ padding: '24px' }}>
          <div className="mb-5">
            <h3 className="text-base font-bold text-[var(--ag-text-primary)]">
              Standard Program Portfolio Share
            </h3>
            <p className="text-xs text-[var(--ag-text-secondary)] mt-1">
              Distribution across accredited registry crediting mechanisms.
            </p>
          </div>

          <div className="space-y-3">
            {standard_distribution.map((std, idx) => {
              const count = Number(std.project_count || 0);
              const pct = Math.round((count / totalProjects) * 100);
              const reds = Number(std.total_reductions || 0);

              const colors = ['var(--ag-forest-green)', 'var(--ag-fresh-green)', '#3478A5', '#B7791F'];
              const clr = colors[idx % colors.length];

              return (
                <div
                  key={std.standard_program}
                  className="p-3.5 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--ag-surface-soft)',
                    borderColor: 'var(--ag-border-subtle)',
                  }}
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: clr }} />
                      <span className="font-semibold text-xs text-[var(--ag-text-primary)]">
                        {std.standard_program}
                      </span>
                    </div>
                    <span className="text-xs font-bold" style={{ color: clr }}>
                      {count} ({pct}%)
                    </span>
                  </div>

                  <div className="flex justify-between text-[11px] text-[var(--ag-text-muted)]">
                    <span>Pipeline Reductions:</span>
                    <strong className="text-[var(--ag-text-primary)]">{reds.toLocaleString()} tCO2e/yr</strong>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Secondary Grid: Sectoral Scope & CAR Resolution Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sectoral Scopes */}
        <div className="ag-card" style={{ padding: '24px' }}>
          <h3 className="text-base font-bold text-[var(--ag-text-primary)] mb-1">
            Sectoral Scope & Climate Activity
          </h3>
          <p className="text-xs text-[var(--ag-text-secondary)] mb-4">
            Categorization under ISO 14065 sectoral competency frameworks.
          </p>

          <div className="space-y-2.5">
            {sector_distribution.map((sec) => (
              <div
                key={sec.sectoral_scope}
                className="flex justify-between items-center p-3 rounded-xl border"
                style={{
                  backgroundColor: 'var(--ag-surface-soft)',
                  borderColor: 'var(--ag-border-subtle)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <Leaf size={15} className="text-[var(--ag-fresh-green)]" />
                  <span className="text-xs font-semibold text-[var(--ag-text-primary)]">
                    {sec.sectoral_scope}
                  </span>
                </div>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: 'var(--ag-card-bg)',
                    color: 'var(--ag-forest-green)',
                    border: '1px solid var(--ag-border-subtle)',
                  }}
                >
                  {sec.count} {sec.count === 1 ? 'project' : 'projects'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Non-Conformity (CAR/CL) Resolution Health */}
        <div className="ag-card" style={{ padding: '24px' }}>
          <h3 className="text-base font-bold text-[var(--ag-text-primary)] mb-1">
            Audit Non-Conformity (CAR/CL) Resolution Health
          </h3>
          <p className="text-xs text-[var(--ag-text-secondary)] mb-4">
            Segregation of duties ensures open Major CARs block positive report issuance.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div
              className="rounded-xl border p-4 text-center"
              style={{
                backgroundColor: 'var(--ag-danger-bg)',
                borderColor: 'var(--ag-border-subtle)',
              }}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--ag-danger)]">
                Open CARs
              </div>
              <div className="text-3xl font-extrabold text-[var(--ag-danger)] my-1">
                {metrics.open_cars_count || 0}
              </div>
              <div className="text-[11px] text-[var(--ag-text-secondary)]">
                Corrective action plans pending client response
              </div>
            </div>

            <div
              className="rounded-xl border p-4 text-center"
              style={{
                backgroundColor: 'var(--ag-success-bg)',
                borderColor: 'var(--ag-border-subtle)',
              }}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--ag-success)]">
                Closed & Signed Off
              </div>
              <div className="text-3xl font-extrabold text-[var(--ag-success)] my-1">
                {metrics.closed_cars_count || 0}
              </div>
              <div className="text-[11px] text-[var(--ag-text-secondary)]">
                Mandatory closure rationales validated
              </div>
            </div>
          </div>

          <div
            className="mt-4 p-3 rounded-xl border text-xs flex items-center gap-2.5"
            style={{
              backgroundColor: 'var(--ag-surface-soft)',
              borderColor: 'var(--ag-border-subtle)',
              color: 'var(--ag-text-secondary)',
            }}
          >
            <ShieldCheck size={18} className="text-[var(--ag-fresh-green)] shrink-0" />
            <span>
              ISO 14065 non-bypassable decision gate enforced across all active verification cycles.
            </span>
          </div>
        </div>
      </div>

      {/* Recent Verification Statements */}
      <div className="ag-table-card">
        <div className="p-5 flex justify-between items-center border-b" style={{ borderColor: 'var(--ag-border-subtle)' }}>
          <div>
            <h3 className="text-base font-bold text-[var(--ag-text-primary)]">
              Recent Formal Verification Statements Issued
            </h3>
            <p className="text-xs text-[var(--ag-text-secondary)] mt-0.5">
              Final carbon assurance declarations published to client proponents and registries.
            </p>
          </div>
          <a
            href="/admin/reports"
            className="flex items-center gap-1 font-semibold text-xs hover:underline"
            style={{ color: 'var(--ag-forest-green)' }}
          >
            View All Reports <ChevronRight size={14} />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="ag-table">
            <thead>
              <tr>
                <th>Statement ID</th>
                <th>Project Title</th>
                <th>Program</th>
                <th>Verified Reductions</th>
                <th>Conclusion</th>
                <th>Issued Date</th>
                <th style={{ textAlign: 'right' }}>Certificate</th>
              </tr>
            </thead>
            <tbody>
              {recent_reports.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-[var(--ag-text-muted)]">
                    No reports currently issued.
                  </td>
                </tr>
              ) : (
                recent_reports.map((rep) => (
                  <tr key={rep.id}>
                    <td>
                      <span
                        className="font-mono text-xs font-bold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: 'var(--ag-surface-soft)',
                          color: 'var(--ag-forest-green)',
                          border: '1px solid var(--ag-border-subtle)',
                        }}
                      >
                        {rep.report_number}
                      </span>
                    </td>
                    <td>
                      <div className="font-semibold text-xs text-[var(--ag-text-primary)]">{rep.project_title}</div>
                      <div className="text-[11px] text-[var(--ag-text-muted)] font-mono">{rep.project_code}</div>
                    </td>
                    <td className="text-xs text-[var(--ag-text-secondary)]">
                      {rep.applicable_program}
                    </td>
                    <td className="text-xs font-bold text-[var(--ag-text-primary)]">
                      {Number(rep.verified_emission_reductions || 0).toLocaleString()} <span className="text-[var(--ag-forest-green)] font-normal text-[11px]">tCO2e</span>
                    </td>
                    <td>
                      <span
                        className="text-[11px] font-bold px-2 py-0.5 rounded capitalize"
                        style={{
                          backgroundColor: 'var(--ag-success-bg)',
                          color: 'var(--ag-success)',
                          border: '1px solid var(--ag-border-subtle)',
                        }}
                      >
                        {rep.assurance_conclusion || 'Positive'}
                      </span>
                    </td>
                    <td className="text-xs text-[var(--ag-text-muted)]">
                      {rep.issued_at ? new Date(rep.issued_at).toLocaleDateString() : 'N/A'}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <a
                        href="/admin/reports"
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '6px 10px', fontSize: '12px' }}
                      >
                        Inspect Statement <ExternalLink size={12} className="ml-1" />
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
