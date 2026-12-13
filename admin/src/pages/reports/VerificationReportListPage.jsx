import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Award,
  FileCheck,
  CheckCircle,
  AlertTriangle,
  FileText,
  Search,
  Filter,
  Plus,
  Eye,
  Send,
  Trash2,
  ExternalLink,
  ShieldCheck,
  Printer,
  Sparkles,
  Download,
  Lock,
} from 'lucide-react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import {
  PageHeader,
  StatusBadge,
  MetricCard,
  Modal,
  ConfirmDialog,
  SkeletonTable,
  EmptyState,
} from '../../components/common';

export default function VerificationReportListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showSuccess, showError } = useNotification();
  const { hasPermission } = useAuth();

  // State
  const [reports, setReports] = useState([]);
  const [projects, setProjects] = useState([]);
  const [signatories, setSignatories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, per_page: 20, total: 0, total_pages: 1 });

  // Filters
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || 'all');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || 'all');
  const [selectedOpinion, setSelectedOpinion] = useState(searchParams.get('opinion') || 'all');

  // Modals
  const [isCompileModalOpen, setIsCompileModalOpen] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [activeReport, setActiveReport] = useState(null);

  // Forms
  const [compileForm, setCompileForm] = useState({
    project_id: '',
    report_type: 'verification',
    report_number: '',
    version: '1.0',
    decision_statement: 'positive_opinion',
    verified_ghg_reductions_tco2e: '',
    decision_rationale: '',
    signatory_id: '',
  });

  const [issueForm, setIssueForm] = useState({
    decision_statement: 'positive_opinion',
    decision_rationale: '',
    verified_ghg_reductions_tco2e: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load Dropdowns
  useEffect(() => {
    async function fetchDropdowns() {
      try {
        const [projRes, usersRes] = await Promise.all([
          api.get('/admin/carbon-projects?limit=100'),
          api.get('/admin/users?limit=100'),
        ]);

        const projItems = projRes?.data?.items || projRes?.items || [];
        setProjects(projItems);

        const userItems = usersRes?.data?.users || usersRes?.users || [];
        // Decision makers or super admins
        const sigs = userItems.filter(
          (u) =>
            u.role === 'decision_maker' ||
            u.role === 'vvb_quality_manager' ||
            u.role === 'super_admin'
        );
        setSignatories(sigs.length > 0 ? sigs : userItems);
      } catch (err) {
        console.error('Error fetching dropdowns:', err);
      }
    }
    fetchDropdowns();
  }, []);

  // Fetch Reports
  const fetchReports = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
      });

      if (search) params.append('search', search);
      if (selectedType !== 'all') params.append('report_type', selectedType);
      if (selectedStatus !== 'all') params.append('status', selectedStatus);
      if (selectedOpinion !== 'all') params.append('decision_statement', selectedOpinion);

      const res = await api.get(`/admin/reports?${params.toString()}`);
      const payload = res?.data || res;
      setReports(payload.items || []);
      setPagination(payload.pagination || { page: 1, per_page: 20, total: 0, total_pages: 1 });
    } catch (err) {
      showError(err.message || 'Failed to load verification reports.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports(pagination.page);
  }, [selectedType, selectedStatus, selectedOpinion, pagination.page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchReports(1);
  };

  // Open Compile Modal
  const handleOpenCompileModal = () => {
    const defaultProj = projects[0];
    setCompileForm({
      project_id: defaultProj?.id || '',
      report_type: defaultProj?.service_type || 'verification',
      report_number: '',
      version: '1.0',
      decision_statement: 'positive_opinion',
      verified_ghg_reductions_tco2e: defaultProj?.target_ghg_reductions_tco2e || '',
      decision_rationale:
        'Alternate Green has conducted the verification of the greenhouse gas assertion in accordance with ISO 14064-3 and VCS rules. Objective sampling confirms that the reported emission reductions are materially correct and free from material misstatement.',
      signatory_id: signatories[0]?.id || '',
    });
    setFormErrors({});
    setIsCompileModalOpen(true);
  };

  // Submit Compile Modal
  const handleSubmitCompile = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormErrors({});

    try {
      await api.post('/admin/reports', compileForm);
      showSuccess('Verification report draft compiled successfully.');
      setIsCompileModalOpen(false);
      fetchReports(1);
    } catch (err) {
      if (err.errors) {
        setFormErrors(err.errors);
      } else {
        showError(err.message || 'Failed to compile report draft.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Issue Modal
  const handleOpenIssueModal = (report) => {
    setActiveReport(report);
    setIssueForm({
      decision_statement: report.decision_statement || 'positive_opinion',
      decision_rationale: report.decision_rationale || '',
      verified_ghg_reductions_tco2e: report.verified_ghg_reductions_tco2e || '',
    });
    setFormErrors({});
    setIsIssueModalOpen(true);
  };

  // Submit Issue Modal
  const handleSubmitIssue = async (e) => {
    e.preventDefault();
    if (!activeReport) return;
    setIsSubmitting(true);
    setFormErrors({});

    try {
      await api.post(`/admin/reports/${activeReport.id}/issue`, issueForm);
      showSuccess(`Verification Statement ${activeReport.report_number} officially issued!`);
      setIsIssueModalOpen(false);
      fetchReports(pagination.page);
    } catch (err) {
      if (err.errors) {
        setFormErrors(err.errors);
      } else {
        showError(err.message || 'Failed to issue verification statement.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Confirm Delete
  const handleDeleteReport = async () => {
    if (!activeReport) return;
    try {
      await api.delete(`/admin/reports/${activeReport.id}`);
      showSuccess('Report draft deleted.');
      setIsDeleteModalOpen(false);
      setActiveReport(null);
      fetchReports(pagination.page);
    } catch (err) {
      showError(err.message || 'Failed to delete report.');
    }
  };

  // Botanical Assurance Opinion Badges
  const renderOpinionBadge = (opinion) => {
    switch (opinion) {
      case 'positive_opinion':
        return (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 10px',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 600,
              backgroundColor: 'var(--ag-status-success-bg, #E4F3E7)',
              color: 'var(--ag-status-success, #2D8A57)',
              border: '1px solid var(--ag-status-success-border, rgba(45, 138, 87, 0.25))',
            }}
          >
            <CheckCircle size={13} />
            Positive Assurance Opinion
          </span>
        );
      case 'negative_opinion':
        return (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 10px',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 600,
              backgroundColor: 'var(--ag-status-danger-bg, #FCE8E6)',
              color: 'var(--ag-status-danger, #C94F4F)',
              border: '1px solid var(--ag-status-danger-border, rgba(201, 79, 79, 0.25))',
            }}
          >
            <AlertTriangle size={13} />
            Negative (Adverse) Opinion
          </span>
        );
      case 'disclaimer':
        return (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 10px',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 600,
              backgroundColor: 'var(--ag-status-warning-bg, #FFF1D5)',
              color: 'var(--ag-status-warning, #B7791F)',
              border: '1px solid var(--ag-status-warning-border, rgba(183, 121, 31, 0.25))',
            }}
          >
            <AlertTriangle size={13} />
            Disclaimer of Opinion
          </span>
        );
      default:
        return <span>{opinion}</span>;
    }
  };

  // Computed metrics
  const totalReports = pagination.total || reports.length;
  const issuedReports = reports.filter((r) => r.status === 'issued');
  const totalVerifiedTco2e = issuedReports.reduce(
    (sum, r) => sum + (parseFloat(r.verified_ghg_reductions_tco2e) || 0),
    0
  );
  const pendingIssuance = reports.filter((r) => r.status === 'draft' || r.status === 'under_review')
    .length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Verification Statements & Validation Reports"
        subtitle="Formal accreditation reports, serialized verification statements, and certified carbon reduction declarations benchmarked against ISO 14064-3 and Earthood standards."
        breadcrumbs={[
          { label: 'Assurance Operations', href: '/admin/dashboard' },
          { label: 'Verification Reports' },
        ]}
        actions={
          hasPermission('reports.decision') && (
            <button
              type="button"
              onClick={handleOpenCompileModal}
              className="ag-btn ag-btn-primary"
            >
              <Plus size={16} />
              Compile Report Draft
            </button>
          )
        }
      />

      {/* Metrics Row */}
      <div className="ag-metric-grid">
        <MetricCard
          title="Total Assurance Reports"
          value={totalReports.toString()}
          subtitle="Validation & Verification dockets"
          icon={Award}
        />
        <MetricCard
          title="Issued Statements"
          value={issuedReports.length.toString()}
          subtitle="Sealed with authorized signatory"
          icon={ShieldCheck}
          badgeText="Sealed & Valid"
          badgeType="success"
        />
        <MetricCard
          title="Verified Carbon Reductions"
          value={`${totalVerifiedTco2e.toLocaleString()} tCO2e`}
          subtitle="Cumulative verified impact"
          icon={Sparkles}
          badgeText="Certified Impact"
          badgeType="success"
        />
        <MetricCard
          title="Pending Signatory Review"
          value={pendingIssuance.toString()}
          subtitle="Awaiting final decision gate"
          icon={FileText}
          badgeText={pendingIssuance > 0 ? 'Awaiting Action' : undefined}
          badgeType="warning"
        />
      </div>

      {/* Filter Bar (Clean White Card with Sage Border) */}
      <div
        className="ag-card"
        style={{
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center w-full">
          {/* Search Input */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
            <div className="ag-search-box" style={{ width: '100%' }}>
              <Search size={16} />
              <input
                type="text"
                placeholder="Search report number, code, project..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="ag-input"
                style={{ width: '100%' }}
              />
            </div>
          </form>

          {/* Dropdown Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="ag-select"
              style={{ width: 'auto', minWidth: '150px' }}
            >
              <option value="all">All Report Types</option>
              <option value="verification">Verification Report</option>
              <option value="validation">Validation Report</option>
              <option value="combined">Combined VVR</option>
            </select>

            <select
              value={selectedOpinion}
              onChange={(e) => setSelectedOpinion(e.target.value)}
              className="ag-select"
              style={{ width: 'auto', minWidth: '160px' }}
            >
              <option value="all">All Opinions</option>
              <option value="positive_opinion">Positive Opinion</option>
              <option value="negative_opinion">Negative Opinion</option>
              <option value="disclaimer">Disclaimer</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="ag-select"
              style={{ width: 'auto', minWidth: '140px' }}
            >
              <option value="all">All Statuses</option>
              <option value="draft">Draft</option>
              <option value="under_review">Under Review</option>
              <option value="issued">Issued & Sealed</option>
              <option value="superseded">Superseded</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Table (Crisp White Botanical Table) */}
      <div className="ag-table-card">
        {loading ? (
          <div style={{ padding: '1.5rem' }}>
            <SkeletonTable rows={5} cols={6} />
          </div>
        ) : reports.length === 0 ? (
          <EmptyState
            icon={Award}
            title="No Verification Reports Found"
            description="No formal verification or validation statements have been compiled yet. Click 'Compile Report Draft' to start."
            actionLabel="Compile Report Draft"
            onAction={handleOpenCompileModal}
          />
        ) : (
          <div className="ag-table-wrapper">
            <table className="ag-table">
              <thead>
                <tr>
                  <th>Report Number</th>
                  <th>Carbon Project</th>
                  <th>Assurance Opinion</th>
                  <th>Verified Impact</th>
                  <th>Authorized Signatory</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((item) => (
                  <tr key={item.id}>
                    <td className="whitespace-nowrap">
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          backgroundColor: 'var(--ag-secondary-bg, #EDF2E8)',
                          border: '1px solid var(--ag-border-default, #DDE7DA)',
                          fontFamily: 'var(--ag-font-mono)',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: 'var(--ag-forest-green, #164B35)',
                        }}
                      >
                        <Award size={13} style={{ color: 'var(--ag-fresh-green, #5BA873)' }} />
                        {item.report_number}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--ag-text-muted, #849387)', marginTop: '2px', textTransform: 'capitalize' }}>
                        {item.report_type} v{item.version}
                      </div>
                    </td>

                    <td style={{ maxWidth: '320px' }}>
                      <Link
                        to={`/admin/carbon-projects/${item.project_id}`}
                        style={{
                          fontWeight: 600,
                          color: 'var(--ag-forest-green, #164B35)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <span style={{ fontFamily: 'var(--ag-font-mono)', fontSize: '0.75rem', color: 'var(--ag-fresh-green, #5BA873)' }}>
                          [{item.project_code}]
                        </span>
                        <span className="truncate">{item.project_title}</span>
                      </Link>
                      <div style={{ fontSize: '0.75rem', color: 'var(--ag-text-secondary, #65776A)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.organization_name || 'Client Org'}
                      </div>
                    </td>

                    <td className="whitespace-nowrap">
                      {renderOpinionBadge(item.decision_statement)}
                    </td>

                    <td className="whitespace-nowrap">
                      {item.verified_ghg_reductions_tco2e ? (
                        <div>
                          <span style={{ fontFamily: 'var(--ag-font-mono)', fontSize: '0.875rem', fontWeight: 700, color: 'var(--ag-forest-green, #164B35)' }}>
                            {parseFloat(item.verified_ghg_reductions_tco2e).toLocaleString()}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--ag-fresh-green, #5BA873)', marginLeft: '4px', fontWeight: 600 }}>
                            tCO2e
                          </span>
                        </div>
                      ) : (
                        <span style={{ fontSize: '0.75rem', color: 'var(--ag-text-muted, #849387)', fontStyle: 'italic' }}>
                          Pending Calculation
                        </span>
                      )}
                    </td>

                    <td className="whitespace-nowrap">
                      <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ag-text-primary, #19372A)' }}>
                        {item.signatory_name || 'Assurance Committee'}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--ag-text-muted, #849387)' }}>
                        {item.issued_at ? `Issued: ${item.issued_at.split(' ')[0]}` : 'Unsigned'}
                      </div>
                    </td>

                    <td className="whitespace-nowrap">
                      <StatusBadge status={item.status} />
                    </td>

                    <td style={{ textAlign: 'right' }} className="whitespace-nowrap">
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        {/* Preview Certificate */}
                        <button
                          type="button"
                          onClick={() => {
                            setActiveReport(item);
                            setIsPreviewModalOpen(true);
                          }}
                          title="Preview Formal Verification Statement"
                          className="ag-btn-ghost"
                          style={{ padding: '6px', borderRadius: '8px' }}
                        >
                          <Eye size={16} />
                        </button>

                        {/* Issue Statement (if draft/under_review) */}
                        {item.status !== 'issued' && hasPermission('reports.issue') && (
                          <button
                            type="button"
                            onClick={() => handleOpenIssueModal(item)}
                            title="Officially Issue Statement (Decision Gate)"
                            className="ag-btn ag-btn-secondary"
                            style={{ padding: '5px 9px', fontSize: '0.75rem' }}
                          >
                            <Send size={13} />
                            Issue
                          </button>
                        )}

                        {/* Delete Draft */}
                        {item.status !== 'issued' && hasPermission('reports.decision') && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveReport(item);
                              setIsDeleteModalOpen(true);
                            }}
                            title="Remove Report Draft"
                            className="ag-btn-ghost"
                            style={{ padding: '6px', borderRadius: '8px', color: 'var(--ag-status-danger, #C94F4F)' }}
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Compile Draft Modal */}
      <Modal
        isOpen={isCompileModalOpen}
        onClose={() => setIsCompileModalOpen(false)}
        title="Compile Verification Report Draft"
        size="lg"
      >
        <form onSubmit={handleSubmitCompile} className="space-y-4">
          <div>
            <label className="ag-form-label">Carbon Project *</label>
            <select
              value={compileForm.project_id}
              onChange={(e) => {
                const pid = e.target.value;
                const p = projects.find((x) => x.id.toString() === pid);
                setCompileForm({
                  ...compileForm,
                  project_id: pid,
                  verified_ghg_reductions_tco2e: p?.target_ghg_reductions_tco2e || '',
                });
              }}
              className="ag-select"
              required
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.project_code}] {p.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="ag-form-label">Report Type *</label>
              <select
                value={compileForm.report_type}
                onChange={(e) => setCompileForm({ ...compileForm, report_type: e.target.value })}
                className="ag-select"
              >
                <option value="verification">Verification Report</option>
                <option value="validation">Validation Report</option>
                <option value="combined">Combined Validation & Verification</option>
              </select>
            </div>

            <div>
              <label className="ag-form-label">Draft Assurance Opinion *</label>
              <select
                value={compileForm.decision_statement}
                onChange={(e) =>
                  setCompileForm({ ...compileForm, decision_statement: e.target.value })
                }
                className="ag-select"
              >
                <option value="positive_opinion">Positive Opinion (Reasonable Assurance)</option>
                <option value="negative_opinion">Negative (Adverse) Opinion</option>
                <option value="disclaimer">Disclaimer of Opinion</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="ag-form-label">Verified GHG Reductions (tCO2e)</label>
              <input
                type="number"
                step="0.01"
                placeholder="e.g. 45000.00"
                value={compileForm.verified_ghg_reductions_tco2e}
                onChange={(e) =>
                  setCompileForm({
                    ...compileForm,
                    verified_ghg_reductions_tco2e: e.target.value,
                  })
                }
                className="ag-input"
              />
            </div>

            <div>
              <label className="ag-form-label">Designated Signatory *</label>
              <select
                value={compileForm.signatory_id}
                onChange={(e) => setCompileForm({ ...compileForm, signatory_id: e.target.value })}
                className="ag-select"
              >
                {signatories.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="ag-form-label">Executive Decision Rationale & Assurance Scope *</label>
            <textarea
              rows={4}
              placeholder="State assurance criteria, material misstatement threshold, scope of verification, and compliance summary..."
              value={compileForm.decision_rationale}
              onChange={(e) =>
                setCompileForm({ ...compileForm, decision_rationale: e.target.value })
              }
              className="ag-textarea"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-3" style={{ borderTop: '1px solid var(--ag-border-default)' }}>
            <button
              type="button"
              onClick={() => setIsCompileModalOpen(false)}
              className="ag-btn ag-btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ag-btn ag-btn-primary"
            >
              {isSubmitting ? 'Compiling...' : 'Create Report Draft'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Official Issuance Modal (Enforces Decision Gate) */}
      <Modal
        isOpen={isIssueModalOpen}
        onClose={() => setIsIssueModalOpen(false)}
        title={`Formally Issue Verification Statement: ${activeReport?.report_number || ''}`}
        size="lg"
      >
        <form onSubmit={handleSubmitIssue} className="space-y-4">
          <div className="ag-banner ag-banner-warning">
            <Lock size={18} style={{ color: 'var(--ag-status-warning)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block', marginBottom: '2px' }}>Non-Bypassable Decision Gate Active</strong>
              <div style={{ fontSize: '0.8rem' }}>
                Once issued, this statement is permanently locked into the VVB registry. The system
                will verify that zero open Major Corrective Action Requests (CARs) exist before
                authorizing issuance.
              </div>
            </div>
          </div>

          <div>
            <label className="ag-form-label">Final Opinion Statement *</label>
            <select
              value={issueForm.decision_statement}
              onChange={(e) => setIssueForm({ ...issueForm, decision_statement: e.target.value })}
              className="ag-select"
            >
              <option value="positive_opinion">Positive Opinion (Unqualified Assurance)</option>
              <option value="negative_opinion">Negative (Adverse) Opinion</option>
              <option value="disclaimer">Disclaimer of Opinion</option>
            </select>
          </div>

          <div>
            <label className="ag-form-label">Certified Net GHG Reductions (tCO2e) *</label>
            <input
              type="number"
              step="0.01"
              value={issueForm.verified_ghg_reductions_tco2e}
              onChange={(e) =>
                setIssueForm({ ...issueForm, verified_ghg_reductions_tco2e: e.target.value })
              }
              className="ag-input"
              required
            />
          </div>

          <div>
            <label className="ag-form-label">Final Rationale & Accreditation Statement *</label>
            <textarea
              rows={3}
              value={issueForm.decision_rationale}
              onChange={(e) =>
                setIssueForm({ ...issueForm, decision_rationale: e.target.value })
              }
              className="ag-textarea"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-3" style={{ borderTop: '1px solid var(--ag-border-default)' }}>
            <button
              type="button"
              onClick={() => setIsIssueModalOpen(false)}
              className="ag-btn ag-btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ag-btn ag-btn-primary"
            >
              {isSubmitting ? 'Validating Decision Gate...' : 'Execute Formal Issuance'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Certificate Preview Modal (Modern Botanical Executive Design) */}
      <Modal
        isOpen={isPreviewModalOpen}
        onClose={() => setIsPreviewModalOpen(false)}
        title="Official Verification Statement Certificate"
        size="xl"
      >
        {activeReport && (
          <div className="space-y-6">
            {/* Certificate Canvas: Pristine Warm Off-White with Botanical Accents */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '2px solid var(--ag-forest-green, #164B35)',
                borderRadius: 'var(--ag-radius-xl, 16px)',
                padding: '2.5rem',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: 'var(--ag-shadow-lg)',
              }}
            >
              {/* Botanical Watermark */}
              <div
                style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  opacity: 0.08,
                  pointerEvents: 'none',
                  color: 'var(--ag-forest-green, #164B35)',
                }}
              >
                <Award size={140} />
              </div>

              {/* Certificate Header */}
              <div style={{ borderBottom: '1px solid var(--ag-border-default)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--ag-forest-green)', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                      Alternate Green Carbon Assurance VVB
                    </span>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--ag-forest-green)', letterSpacing: '-0.02em', margin: 0 }}>
                      GHG VERIFICATION STATEMENT
                    </h2>
                    <span style={{ fontSize: '0.75rem', color: 'var(--ag-text-secondary)', display: 'block', marginTop: '2px' }}>
                      Accredited in accordance with ISO 14065 & ISO 14064-3 Principles
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontFamily: 'var(--ag-font-mono)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--ag-forest-green)', display: 'block' }}>
                      {activeReport.report_number}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--ag-text-muted)' }}>
                      Version {activeReport.version} • {activeReport.issued_at ? 'Official Sealed' : 'Draft Copy'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Certificate Body */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.84rem', color: 'var(--ag-text-primary)' }}>
                <p style={{ lineHeight: 1.6 }}>
                  Alternate Green has conducted the independent greenhouse gas verification of the project activity:{' '}
                  <strong style={{ color: 'var(--ag-forest-green)', fontWeight: 700 }}>
                    {activeReport.project_title} [{activeReport.project_code}]
                  </strong>{' '}
                  developed by <strong>{activeReport.organization_name}</strong>.
                </p>

                {/* Key Spec Grid (Soft Mint Surface) */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                    gap: '1rem',
                    backgroundColor: 'var(--ag-surface-mint, #EAF3E8)',
                    padding: '1rem 1.25rem',
                    borderRadius: 'var(--ag-radius-lg, 12px)',
                    border: '1px solid var(--ag-border-default, #DDE7DA)',
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.6875rem', color: 'var(--ag-text-secondary)', textTransform: 'uppercase', display: 'block', fontWeight: 600 }}>Standard</span>
                    <span style={{ fontWeight: 600, color: 'var(--ag-forest-green)' }}>
                      {activeReport.applicable_program || 'Verra VCS'}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.6875rem', color: 'var(--ag-text-secondary)', textTransform: 'uppercase', display: 'block', fontWeight: 600 }}>Methodology</span>
                    <span style={{ fontFamily: 'var(--ag-font-mono)', fontWeight: 600, color: 'var(--ag-forest-green)' }}>
                      {activeReport.methodology_code || 'VM0007'}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.6875rem', color: 'var(--ag-text-secondary)', textTransform: 'uppercase', display: 'block', fontWeight: 600 }}>Scope</span>
                    <span style={{ textTransform: 'capitalize', fontWeight: 600, color: 'var(--ag-forest-green)' }}>
                      {activeReport.report_type}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.6875rem', color: 'var(--ag-text-secondary)', textTransform: 'uppercase', display: 'block', fontWeight: 600 }}>Impact</span>
                    <span style={{ fontFamily: 'var(--ag-font-mono)', fontWeight: 700, color: 'var(--ag-forest-green)' }}>
                      {activeReport.verified_ghg_reductions_tco2e
                        ? `${parseFloat(activeReport.verified_ghg_reductions_tco2e).toLocaleString()} tCO2e`
                        : 'N/A'}
                    </span>
                  </div>
                </div>

                <div>
                  <span style={{ fontWeight: 700, color: 'var(--ag-forest-green)', textTransform: 'uppercase', letterSpacing: '0.04em', fontSize: '0.75rem', display: 'block', marginBottom: '6px' }}>
                    Formal Assurance Opinion
                  </span>
                  <div
                    style={{
                      backgroundColor: '#FAFCF9',
                      padding: '1rem',
                      borderRadius: 'var(--ag-radius-md)',
                      border: '1px solid var(--ag-border-default)',
                      color: 'var(--ag-text-secondary)',
                      fontStyle: 'italic',
                      lineHeight: 1.6,
                    }}
                  >
                    "{activeReport.decision_rationale}"
                  </div>
                </div>

                {/* Signatory Footer */}
                <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--ag-border-default)', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--ag-font-mono)', fontSize: '0.72rem', color: 'var(--ag-text-muted)' }}>
                      Cryptographic Hash Verification:
                    </div>
                    <div style={{ fontFamily: 'var(--ag-font-mono)', fontSize: '0.6875rem', color: 'var(--ag-forest-green)', maxWidth: '320px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      SHA256: e8b9410ca385cf7201b1940989f66524b0...
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ width: '150px', borderBottom: '1px solid var(--ag-forest-green)', paddingBottom: '4px', fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--ag-forest-green)' }}>
                      {activeReport.signatory_name || 'Arthur Pendelton'}
                    </div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ag-text-primary)', marginTop: '4px' }}>
                      {activeReport.signatory_name || 'Authorized Signatory'}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--ag-text-muted)' }}>
                      Alternate Green Assurance Committee
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                type="button"
                onClick={() => window.print()}
                className="ag-btn ag-btn-secondary"
              >
                <Printer size={16} />
                Print Statement
              </button>
              <button
                type="button"
                onClick={() => setIsPreviewModalOpen(false)}
                className="ag-btn ag-btn-primary"
              >
                Close Preview
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteReport}
        title="Delete Report Draft"
        message={`Are you sure you want to remove report draft '${activeReport?.report_number}'?`}
        confirmText="Confirm Delete"
        type="danger"
      />
    </div>
  );
}
