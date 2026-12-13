import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileCheck,
  Plus,
  Search,
  Filter,
  Building2,
  Globe,
  AlertTriangle,
  UserCheck,
  Eye,
  Calendar,
  Layers,
  Sparkles,
  Award,
} from 'lucide-react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import {
  PageHeader,
  StatusBadge,
  MetricCard,
  SkeletonTable,
  EmptyState,
} from '../../components/common';

export default function CarbonProjectListPage() {
  const { showError } = useNotification();
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [programFilter, setProgramFilter] = useState('all');
  const [sectorFilter, setSectorFilter] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [pagination, setPagination] = useState({ page: 1, per_page: 25, total: 0, total_pages: 1 });

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const query = new URLSearchParams({
        page: pagination.page,
        limit: pagination.per_page,
        ...(search ? { search } : {}),
        ...(programFilter !== 'all' ? { program: programFilter } : {}),
        ...(sectorFilter !== 'all' ? { sector: sectorFilter } : {}),
        ...(stageFilter !== 'all' ? { stage: stageFilter } : {}),
        ...(serviceFilter !== 'all' ? { service_type: serviceFilter } : {}),
      });

      const res = await api.get(`/api/v1/admin/carbon-projects?${query.toString()}`);
      if (res?.data) {
        setProjects(res.data.items || []);
        setPagination(res.data.pagination || pagination);
      }
    } catch (err) {
      showError(err.message || 'Failed to load carbon projects.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [pagination.page, programFilter, sectorFilter, stageFilter, serviceFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPagination((prev) => ({ ...prev, page: 1 }));
    fetchProjects();
  };

  // Quick stats computed from current results or total
  const deskCount = projects.filter((p) => p.current_stage === 'desk_review').length;
  const auditCount = projects.filter((p) => p.current_stage === 'site_audit').length;
  const findingsCount = projects.filter((p) => p.current_stage === 'findings_corrective').length;
  const reviewCount = projects.filter((p) => p.current_stage === 'technical_review').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Carbon Projects Registry"
        subtitle="Validation & Verification assurance body (VVB) lifecycle portfolio, standards compliance, and audit cockpits."
        breadcrumbs={[
          { label: 'Assurance Operations', href: '/admin/dashboard' },
          { label: 'Carbon Projects' },
        ]}
        actions={
          <Link
            to="/admin/carbon-projects/new"
            className="btn btn-primary"
          >
            <Plus size={16} />
            <span>New Assurance Engagement</span>
          </Link>
        }
      />

      {/* KPI Metrics Ribbon */}
      <div className="ag-metric-grid">
        <MetricCard
          title="Total Engagements"
          value={(pagination.total || projects.length).toString()}
          subtitle="Portfolio active assurance projects"
          icon={FileCheck}
        />
        <MetricCard
          title="Desk Review Phase"
          value={deskCount.toString()}
          subtitle="PDD & monitoring data analysis"
          icon={Layers}
        />
        <MetricCard
          title="Findings Resolution"
          value={findingsCount.toString()}
          subtitle="CAR / CL corrective responses pending"
          icon={AlertTriangle}
        />
        <MetricCard
          title="Technical Review Due"
          value={reviewCount.toString()}
          subtitle="Independent peer review gate"
          icon={Award}
        />
      </div>

      {/* Multi-Criteria Filter Bar */}
      <div className="ag-card" style={{ padding: '16px 20px' }}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full md:w-96">
            <div className="relative flex-1">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ag-text-muted)]"
              />
              <input
                type="text"
                className="ag-input w-full pl-10"
                placeholder="Search code, title, country..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-secondary">
              Filter
            </button>
          </form>

          <div className="flex gap-3 flex-wrap items-center w-full md:w-auto">
            <select
              className="ag-select text-xs"
              value={programFilter}
              onChange={(e) => setProgramFilter(e.target.value)}
            >
              <option value="all">All Standards</option>
              <option value="Verra VCS">Verra VCS</option>
              <option value="Gold Standard">Gold Standard</option>
              <option value="CDM">CDM</option>
              <option value="GCC">GCC</option>
              <option value="ISO 14064">ISO 14064</option>
            </select>

            <select
              className="ag-select text-xs"
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
            >
              <option value="all">All Lifecycle Stages</option>
              <option value="intake">Intake</option>
              <option value="desk_review">Desk Review</option>
              <option value="site_audit">Site Audit</option>
              <option value="findings_corrective">Findings Resolution</option>
              <option value="technical_review">Technical Review</option>
              <option value="final_decision">Final Decision</option>
              <option value="report_issuance">Report Issuance</option>
              <option value="monitoring_closed">Monitoring Closed</option>
            </select>

            <select
              className="ag-select text-xs"
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
            >
              <option value="all">All Services</option>
              <option value="verification">Verification</option>
              <option value="validation">Validation</option>
              <option value="combined">Combined</option>
            </select>
          </div>
        </div>
      </div>

      {/* Projects Table */}
      {isLoading ? (
        <SkeletonTable rows={5} columns={7} />
      ) : projects.length === 0 ? (
        <EmptyState
          icon={FileCheck}
          title="No carbon assurance projects found"
          description="No records match your selected standard, sector, or lifecycle stage filters."
          actionLabel="Register New Project"
          onAction={() => {}}
        />
      ) : (
        <div className="ag-table-card">
          <div className="overflow-x-auto">
            <table className="ag-table">
              <thead>
                <tr>
                  <th>Project Code & Scope</th>
                  <th>Client Entity</th>
                  <th>Standard & Methodology</th>
                  <th>Service</th>
                  <th>Stage</th>
                  <th style={{ textAlign: 'center' }}>Open CAR/CL</th>
                  <th>Lead Auditor</th>
                  <th style={{ textAlign: 'right' }}>Cockpit</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((proj) => (
                  <tr key={proj.id}>
                    <td>
                      <Link
                        to={`/admin/carbon-projects/${proj.id}`}
                        className="font-semibold block hover:underline"
                        style={{ color: 'var(--ag-text-primary)' }}
                      >
                        <span
                          className="font-mono text-xs font-bold px-2 py-0.5 rounded mr-2 inline-block mb-1"
                          style={{
                            backgroundColor: 'var(--ag-surface-soft)',
                            color: 'var(--ag-forest-green)',
                            border: '1px solid var(--ag-border-subtle)',
                          }}
                        >
                          {proj.project_code}
                        </span>
                        <div className="text-sm font-semibold" style={{ color: 'var(--ag-text-primary)', lineHeight: 1.3 }}>
                          {proj.title}
                        </div>
                      </Link>
                      <div className="text-xs text-[var(--ag-text-muted)] flex items-center gap-1.5 mt-1">
                        <Globe size={12} />
                        <span>{proj.country}</span>
                        <span>•</span>
                        <span>{proj.sector}</span>
                      </div>
                    </td>

                    <td>
                      <Link
                        to={`/admin/organizations/${proj.client_organization_id}`}
                        className="font-medium flex items-center gap-1.5 text-xs hover:underline"
                        style={{ color: 'var(--ag-forest-green)' }}
                      >
                        <Building2 size={14} />
                        <span>{proj.organization_name}</span>
                      </Link>
                      <div className="text-xs text-[var(--ag-text-muted)] mt-0.5 pl-5">
                        {proj.organization_country}
                      </div>
                    </td>

                    <td>
                      <div className="font-semibold text-xs text-[var(--ag-text-primary)]">
                        {proj.applicable_program}
                      </div>
                      <div className="text-xs mt-0.5 text-[var(--ag-text-secondary)]">
                        Methodology: <strong className="text-[var(--ag-forest-green)]">{proj.methodology_code}</strong> v{proj.methodology_version}
                      </div>
                    </td>

                    <td>
                      <span
                        className="uppercase text-[11px] font-bold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor:
                            proj.service_type === 'validation'
                              ? 'var(--ag-info-bg)'
                              : 'var(--ag-success-bg)',
                          color:
                            proj.service_type === 'validation'
                              ? 'var(--ag-info)'
                              : 'var(--ag-success)',
                          border: '1px solid var(--ag-border-subtle)',
                        }}
                      >
                        {proj.service_type}
                      </span>
                    </td>

                    <td>
                      <StatusBadge status={proj.current_stage} />
                    </td>

                    <td style={{ textAlign: 'center' }}>
                      {Number(proj.open_findings_count) > 0 ? (
                        <span
                          className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: 'var(--ag-warning-bg)',
                            color: 'var(--ag-warning)',
                          }}
                        >
                          <AlertTriangle size={12} />
                          {proj.open_findings_count} Open
                        </span>
                      ) : (
                        <span className="text-xs text-[var(--ag-text-muted)]">0 Open</span>
                      )}
                    </td>

                    <td>
                      {proj.lead_auditor_name ? (
                        <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--ag-text-primary)]">
                          <UserCheck size={14} className="text-[var(--ag-fresh-green)]" />
                          <span>{proj.lead_auditor_name}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-[var(--ag-text-muted)] italic">Unassigned</span>
                      )}
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <Link
                        to={`/admin/carbon-projects/${proj.id}`}
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '6px 10px', fontSize: '12px' }}
                      >
                        <Eye size={14} className="mr-1" />
                        <span>Cockpit</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
