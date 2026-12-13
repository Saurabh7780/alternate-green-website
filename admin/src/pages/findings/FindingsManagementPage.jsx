import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  AlertTriangle,
  FileCheck,
  CheckCircle,
  Clock,
  Search,
  Filter,
  Plus,
  ArrowRight,
  ShieldAlert,
  MessageSquare,
  FileText,
  ExternalLink,
  Edit,
  Trash2,
  HelpCircle,
  Eye,
  CheckCircle2,
  XCircle,
  AlertCircle,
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

export default function FindingsManagementPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showSuccess, showError } = useNotification();
  const { hasPermission } = useAuth();

  // State
  const [findings, setFindings] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, per_page: 20, total: 0, total_pages: 1 });

  // Filters
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedSeverity, setSelectedSeverity] = useState(searchParams.get('severity') || 'all');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || 'all');
  const [selectedProject, setSelectedProject] = useState(searchParams.get('project') || 'all');

  // Modals
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [activeFinding, setActiveFinding] = useState(null);

  // Forms
  const [formData, setFormData] = useState({
    project_id: '',
    category: 'CAR',
    finding_code: '',
    severity: 'major',
    standard_reference: '',
    description: '',
    evidence_reference: '',
    due_date: '',
  });

  const [reviewData, setReviewData] = useState({
    decision: 'close',
    reviewer_comments: '',
    closure_rationale: '',
  });

  const [clientResponseText, setClientResponseText] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load Projects Dropdown
  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await api.get('/admin/carbon-projects?limit=100');
        const items = res?.data?.items || res?.items || [];
        setProjects(items);
      } catch (err) {
        console.error('Error fetching carbon projects:', err);
      }
    }
    fetchProjects();
  }, []);

  // Fetch Findings
  const fetchFindings = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
      });

      if (search) params.append('search', search);
      if (selectedCategory !== 'all') params.append('category', selectedCategory);
      if (selectedSeverity !== 'all') params.append('severity', selectedSeverity);
      if (selectedStatus !== 'all') params.append('status', selectedStatus);
      if (selectedProject !== 'all') params.append('project_id', selectedProject);

      const res = await api.get(`/admin/findings?${params.toString()}`);
      const payload = res?.data || res;
      setFindings(payload.items || []);
      setPagination(payload.pagination || { page: 1, per_page: 20, total: 0, total_pages: 1 });
    } catch (err) {
      showError(err.message || 'Failed to load findings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFindings(pagination.page);
  }, [selectedCategory, selectedSeverity, selectedStatus, selectedProject, pagination.page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchFindings(1);
  };

  // Open Log Modal
  const handleOpenLogModal = () => {
    setFormData({
      project_id: projects[0]?.id || '',
      category: 'CAR',
      finding_code: '',
      severity: 'major',
      standard_reference: '',
      description: '',
      evidence_reference: '',
      due_date: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
    });
    setFormErrors({});
    setIsLogModalOpen(true);
  };

  // Submit Log Finding
  const handleSubmitLogFinding = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormErrors({});

    try {
      await api.post('/admin/findings', formData);
      showSuccess('Finding registered and issued to project sponsor.');
      setIsLogModalOpen(false);
      fetchFindings(1);
    } catch (err) {
      if (err.errors) {
        setFormErrors(err.errors);
      } else {
        showError(err.message || 'Failed to issue finding.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Review Modal
  const handleOpenReviewModal = (finding) => {
    setActiveFinding(finding);
    setReviewData({
      decision: 'close',
      reviewer_comments: finding.reviewer_comments || '',
      closure_rationale:
        finding.closure_rationale ||
        'Verified revised monitoring methodology and supporting objective sample calculation spreadsheets.',
    });
    setFormErrors({});
    setIsReviewModalOpen(true);
  };

  // Submit Review Sign-Off
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!activeFinding) return;
    setIsSubmitting(true);
    setFormErrors({});

    try {
      await api.post(`/admin/findings/${activeFinding.id}/review`, reviewData);
      showSuccess(`Finding ${activeFinding.finding_code} successfully reviewed.`);
      setIsReviewModalOpen(false);
      fetchFindings(pagination.page);
    } catch (err) {
      if (err.errors) {
        setFormErrors(err.errors);
      } else {
        showError(err.message || 'Failed to complete finding review.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Client Response Modal
  const handleOpenResponseModal = (finding) => {
    setActiveFinding(finding);
    setClientResponseText(finding.client_response || '');
    setIsResponseModalOpen(true);
  };

  // Submit Client Response
  const handleSubmitClientResponse = async (e) => {
    e.preventDefault();
    if (!activeFinding) return;
    setIsSubmitting(true);

    try {
      await api.post(`/admin/findings/${activeFinding.id}/response`, {
        client_response: clientResponseText,
      });
      showSuccess(`Corrective response registered for ${activeFinding.finding_code}.`);
      setIsResponseModalOpen(false);
      fetchFindings(pagination.page);
    } catch (err) {
      showError(err.message || 'Failed to register client response.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Confirm Delete
  const handleDeleteFinding = async () => {
    if (!activeFinding) return;
    try {
      await api.delete(`/admin/findings/${activeFinding.id}`);
      showSuccess(`Finding ${activeFinding.finding_code} deleted.`);
      setIsDeleteModalOpen(false);
      setActiveFinding(null);
      fetchFindings(pagination.page);
    } catch (err) {
      showError(err.message || 'Failed to delete finding.');
    }
  };

  // Badges Helpers (Botanical Palette)
  const renderCategoryBadge = (cat) => {
    const config = {
      CAR: { bg: 'var(--ag-status-danger-bg, #FCE8E6)', text: 'var(--ag-status-danger, #C94F4F)', border: 'var(--ag-status-danger-border, rgba(201, 79, 79, 0.25))', label: 'CAR (Non-Conformity)' },
      CL: { bg: 'var(--ag-status-info-bg, #E5F0F8)', text: 'var(--ag-status-info, #3478A5)', border: 'var(--ag-status-info-border, rgba(52, 120, 165, 0.25))', label: 'CL (Clarification)' },
      FAR: { bg: 'var(--ag-surface-mint, #EAF3E8)', text: 'var(--ag-forest-green, #164B35)', border: 'var(--ag-border-default, #DDE7DA)', label: 'FAR (Forward Action)' },
      NIR: { bg: 'var(--ag-status-warning-bg, #FFF1D5)', text: 'var(--ag-status-warning, #B7791F)', border: 'var(--ag-status-warning-border, rgba(183, 121, 31, 0.25))', label: 'NIR (Info Request)' },
    };
    const c = config[cat] || { bg: 'var(--ag-secondary-bg, #EDF2E8)', text: 'var(--ag-text-secondary, #65776A)', border: 'var(--ag-border-default, #DDE7DA)', label: cat };
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '2px 8px',
          borderRadius: '9999px',
          fontSize: '0.72rem',
          fontWeight: 700,
          backgroundColor: c.bg,
          color: c.text,
          border: `1px solid ${c.border}`,
        }}
      >
        {c.label}
      </span>
    );
  };

  const renderSeverityBadge = (sev) => {
    switch (sev) {
      case 'critical':
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--ag-status-danger, #C94F4F)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--ag-status-danger, #C94F4F)' }} />
            Critical Blocker
          </span>
        );
      case 'major':
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-status-warning, #B7791F)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--ag-status-warning, #B7791F)' }} />
            Major CAR
          </span>
        );
      case 'minor':
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-fresh-green, #5BA873)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--ag-fresh-green, #5BA873)' }} />
            Minor Finding
          </span>
        );
      case 'observation':
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--ag-text-muted, #849387)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--ag-text-muted, #849387)' }} />
            Observation
          </span>
        );
      default:
        return <span>{sev}</span>;
    }
  };

  // Metrics computation
  const totalFindings = pagination.total || findings.length;
  const openMajorCars = findings.filter(
    (f) => f.status !== 'closed' && (f.severity === 'critical' || f.severity === 'major')
  ).length;
  const pendingAuditorReview = findings.filter((f) => f.status === 'client_responded').length;
  const closedCount = findings.filter((f) => f.status === 'closed').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Findings & Corrective Action Requests (CAR / CL)"
        subtitle="Manage formal validation/verification non-conformities, technical clarifications, corrective evidence, and auditor closure sign-offs."
        breadcrumbs={[
          { label: 'Assurance Operations', href: '/admin/dashboard' },
          { label: 'Findings Management' },
        ]}
        actions={
          hasPermission('findings.manage') && (
            <button
              type="button"
              onClick={handleOpenLogModal}
              className="ag-btn ag-btn-primary"
            >
              <Plus size={16} />
              Log Non-Conformity
            </button>
          )
        }
      />

      {/* Decision Gate Alert Banner if open major findings exist */}
      {openMajorCars > 0 && (
        <div className="ag-banner ag-banner-warning">
          <ShieldAlert size={20} style={{ color: 'var(--ag-status-warning)', flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: '0.84rem' }}>
            <strong style={{ display: 'block', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '2px' }}>
              VVB Governance Alert: {openMajorCars} Major Finding(s) Currently Open
            </strong>
            <div>
              ISO 14065 & VVB standards mandate that all Major Corrective Action Requests (CARs)
              must be formally accepted and closed before a project can advance to the{' '}
              <strong style={{ color: 'var(--ag-text-primary)' }}>Final Decision</strong> or{' '}
              <strong style={{ color: 'var(--ag-text-primary)' }}>Report Issuance</strong> stage.
            </div>
          </div>
        </div>
      )}

      {/* Metrics Row */}
      <div className="ag-metric-grid">
        <MetricCard
          title="Total Logged Findings"
          value={totalFindings.toString()}
          subtitle="CAR, CL, FAR, and NIR records"
          icon={FileText}
        />
        <MetricCard
          title="Major Non-Conformities"
          value={openMajorCars.toString()}
          subtitle="Decision gatekeepers (Must be 0)"
          icon={AlertTriangle}
          variant={openMajorCars > 0 ? 'warning' : 'default'}
          badgeText={openMajorCars === 0 ? 'Gate Clear' : 'Blocking Final Decision'}
          badgeType={openMajorCars === 0 ? 'success' : 'danger'}
        />
        <MetricCard
          title="Awaiting Auditor Sign-Off"
          value={pendingAuditorReview.toString()}
          subtitle="Client corrective evidence submitted"
          icon={MessageSquare}
          badgeText={pendingAuditorReview > 0 ? 'Pending Review' : undefined}
          badgeType="warning"
        />
        <MetricCard
          title="Closed & Resolved"
          value={closedCount.toString()}
          subtitle="Verified & accepted by auditor"
          icon={CheckCircle}
          badgeText="Verified Closure"
          badgeType="success"
        />
      </div>

      {/* Filter & Search Bar */}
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
          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
            <div className="ag-search-box" style={{ width: '100%' }}>
              <Search size={16} />
              <input
                type="text"
                placeholder="Search code (CAR-01), standard, clause..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="ag-input"
                style={{ width: '100%' }}
              />
            </div>
          </form>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Category */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="ag-select"
              style={{ width: 'auto', minWidth: '150px' }}
            >
              <option value="all">All Categories</option>
              <option value="CAR">CAR (Corrective Action)</option>
              <option value="CL">CL (Clarification)</option>
              <option value="FAR">FAR (Forward Action)</option>
              <option value="NIR">NIR (Information Request)</option>
            </select>

            {/* Severity */}
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="ag-select"
              style={{ width: 'auto', minWidth: '140px' }}
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical Blocker</option>
              <option value="major">Major Non-Conformity</option>
              <option value="minor">Minor Finding</option>
              <option value="observation">Observation</option>
            </select>

            {/* Status */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="ag-select"
              style={{ width: 'auto', minWidth: '140px' }}
            >
              <option value="all">All Statuses</option>
              <option value="issued">Issued (Open)</option>
              <option value="client_responded">Client Responded</option>
              <option value="clarification_needed">Clarification Needed</option>
              <option value="closed">Closed / Accepted</option>
            </select>

            {/* Project */}
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="ag-select"
              style={{ width: 'auto', minWidth: '180px', maxWidth: '280px' }}
            >
              <option value="all">All Carbon Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.project_code} — {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="ag-table-card">
        {loading ? (
          <div style={{ padding: '1.5rem' }}>
            <SkeletonTable rows={5} cols={6} />
          </div>
        ) : findings.length === 0 ? (
          <EmptyState
            icon={AlertTriangle}
            title="No Findings Found"
            description="No corrective action requests or clarifications match your criteria. Click 'Log Non-Conformity' to register a new finding."
            actionLabel="Log Non-Conformity"
            onAction={handleOpenLogModal}
          />
        ) : (
          <div className="ag-table-wrapper">
            <table className="ag-table">
              <thead>
                <tr>
                  <th>Code & Category</th>
                  <th>Severity</th>
                  <th>Project & Sponsor</th>
                  <th>Standard & Methodology Clause</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {findings.map((item) => {
                  const isOverdue =
                    item.status !== 'closed' && new Date(item.due_date) < new Date();

                  return (
                    <tr key={item.id}>
                      <td className="whitespace-nowrap">
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          <span
                            style={{
                              fontFamily: 'var(--ag-font-mono)',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              color: 'var(--ag-forest-green, #164B35)',
                              backgroundColor: 'var(--ag-secondary-bg, #EDF2E8)',
                              padding: '2px 8px',
                              borderRadius: '6px',
                              border: '1px solid var(--ag-border-default, #DDE7DA)',
                            }}
                          >
                            {item.finding_code}
                          </span>
                          {renderCategoryBadge(item.category)}
                        </div>
                      </td>

                      <td className="whitespace-nowrap">
                        {renderSeverityBadge(item.severity)}
                      </td>

                      <td style={{ maxWidth: '280px' }}>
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
                          <span style={{ fontFamily: 'var(--ag-font-mono)', fontSize: '0.75rem', color: 'var(--ag-fresh-green)' }}>
                            [{item.project_code}]
                          </span>
                          <span className="truncate">{item.project_title}</span>
                        </Link>
                        <div style={{ fontSize: '0.72rem', color: 'var(--ag-text-muted)' }} className="truncate">
                          {item.organization_name || 'Client Org'}
                        </div>
                      </td>

                      <td style={{ maxWidth: '320px' }}>
                        <div style={{ fontWeight: 600, color: 'var(--ag-text-primary)' }} className="truncate">
                          {item.standard_reference}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--ag-text-secondary)', marginTop: '2px' }} className="truncate">
                          {item.description}
                        </div>
                      </td>

                      <td className="whitespace-nowrap">
                        <StatusBadge status={item.status} />
                      </td>

                      <td className="whitespace-nowrap">
                        <div
                          style={{
                            fontFamily: 'var(--ag-font-mono)',
                            fontSize: '0.75rem',
                            fontWeight: isOverdue ? 700 : 500,
                            color: isOverdue ? 'var(--ag-status-danger, #C94F4F)' : 'var(--ag-text-secondary)',
                          }}
                        >
                          {item.due_date}
                        </div>
                        {isOverdue && (
                          <div style={{ fontSize: '0.6875rem', color: 'var(--ag-status-danger, #C94F4F)', fontWeight: 700, textTransform: 'uppercase' }}>
                            Overdue
                          </div>
                        )}
                      </td>

                      <td style={{ textAlign: 'right' }} className="whitespace-nowrap">
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          {/* View Detail */}
                          <button
                            type="button"
                            onClick={() => {
                              setActiveFinding(item);
                              setIsDetailModalOpen(true);
                            }}
                            title="View Finding Details & Responses"
                            className="ag-btn-ghost"
                            style={{ padding: '6px', borderRadius: '8px' }}
                          >
                            <Eye size={16} />
                          </button>

                          {/* Client Response Simulator */}
                          <button
                            type="button"
                            onClick={() => handleOpenResponseModal(item)}
                            title="Register Client Response"
                            className="ag-btn-ghost"
                            style={{ padding: '6px', borderRadius: '8px', color: 'var(--ag-status-info, #3478A5)' }}
                          >
                            <MessageSquare size={16} />
                          </button>

                          {/* Auditor Sign-off / Review */}
                          {hasPermission('findings.manage') && (
                            <button
                              type="button"
                              onClick={() => handleOpenReviewModal(item)}
                              title="Auditor Review & Sign-Off"
                              className="ag-btn ag-btn-secondary"
                              style={{ padding: '5px 9px', fontSize: '0.75rem' }}
                            >
                              <CheckCircle2 size={13} />
                              Sign-Off
                            </button>
                          )}

                          {/* Delete (if admin) */}
                          {hasPermission('findings.manage') && (
                            <button
                              type="button"
                              onClick={() => {
                                setActiveFinding(item);
                                setIsDeleteModalOpen(true);
                              }}
                              title="Remove Finding"
                              className="ag-btn-ghost"
                              style={{ padding: '6px', borderRadius: '8px', color: 'var(--ag-status-danger, #C94F4F)' }}
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Log Finding Modal */}
      <Modal
        isOpen={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        title="Issue Non-Conformity or Clarification"
        size="lg"
      >
        <form onSubmit={handleSubmitLogFinding} className="space-y-4">
          <div>
            <label className="ag-form-label">Target Carbon Project *</label>
            <select
              value={formData.project_id}
              onChange={(e) => setFormData({ ...formData, project_id: e.target.value })}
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
              <label className="ag-form-label">Finding Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="ag-select"
              >
                <option value="CAR">Corrective Action Request (CAR)</option>
                <option value="CL">Clarification Request (CL)</option>
                <option value="FAR">Forward Action Request (FAR)</option>
                <option value="NIR">New Information Request (NIR)</option>
              </select>
            </div>

            <div>
              <label className="ag-form-label">Severity Level *</label>
              <select
                value={formData.severity}
                onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                className="ag-select"
              >
                <option value="critical">Critical Blocker (Direct Non-Conformity)</option>
                <option value="major">Major Non-Conformity (Blocks Report)</option>
                <option value="minor">Minor Discrepancy</option>
                <option value="observation">Observation / Best Practice</option>
              </select>
            </div>
          </div>

          <div>
            <label className="ag-form-label">Standard & Methodology Clause Reference *</label>
            <input
              type="text"
              placeholder="e.g. VCS Standard v4.4 Section 3.1.2 or VM0007 Equation 14"
              value={formData.standard_reference}
              onChange={(e) => setFormData({ ...formData, standard_reference: e.target.value })}
              className="ag-input"
              required
            />
          </div>

          <div>
            <label className="ag-form-label">Non-Conformity Statement & Objective Evidence *</label>
            <textarea
              rows={4}
              placeholder="State exactly how the project design, monitoring calculation, or field sample fails to conform with the standard..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="ag-textarea"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="ag-form-label">Client Response Due Date *</label>
              <input
                type="date"
                value={formData.due_date}
                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                className="ag-input"
                required
              />
            </div>

            <div>
              <label className="ag-form-label">Evidence Document Identifier</label>
              <input
                type="text"
                placeholder="e.g. DOC-PDD-01 or Sampling Plot #14"
                value={formData.evidence_reference}
                onChange={(e) => setFormData({ ...formData, evidence_reference: e.target.value })}
                className="ag-input"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3" style={{ borderTop: '1px solid var(--ag-border-default)' }}>
            <button
              type="button"
              onClick={() => setIsLogModalOpen(false)}
              className="ag-btn ag-btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ag-btn ag-btn-primary"
            >
              {isSubmitting ? 'Issuing Finding...' : 'Issue Finding Statement'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Auditor Review & Closure Modal */}
      <Modal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        title={`Auditor Sign-Off: ${activeFinding?.finding_code || ''}`}
        size="lg"
      >
        <form onSubmit={handleSubmitReview} className="space-y-4">
          <div
            style={{
              backgroundColor: '#FAFCF9',
              padding: '1rem',
              borderRadius: 'var(--ag-radius-lg)',
              border: '1px solid var(--ag-border-default)',
              fontSize: '0.84rem',
            }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <span style={{ fontWeight: 700, color: 'var(--ag-forest-green)' }}>
                [{activeFinding?.finding_code}] {activeFinding?.standard_reference}
              </span>
              {activeFinding && renderCategoryBadge(activeFinding.category)}
            </div>
            <div style={{ color: 'var(--ag-text-secondary)', lineHeight: 1.5 }}>{activeFinding?.description}</div>
            {activeFinding?.client_response && (
              <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--ag-border-subtle)' }}>
                <span style={{ fontWeight: 600, color: 'var(--ag-status-success)', display: 'block', marginBottom: '2px' }}>
                  Client Corrective Response:
                </span>
                <span style={{ color: 'var(--ag-text-primary)', fontStyle: 'italic' }}>{activeFinding.client_response}</span>
              </div>
            )}
          </div>

          <div>
            <label className="ag-form-label">Auditor Determination *</label>
            <select
              value={reviewData.decision}
              onChange={(e) => setReviewData({ ...reviewData, decision: e.target.value })}
              className="ag-select"
            >
              <option value="close">Accept Corrective Response & Close Finding</option>
              <option value="clarify">Request Further Clarification / Reject Response</option>
              <option value="reopen">Reopen Finding as Active</option>
            </select>
          </div>

          {reviewData.decision === 'close' && (
            <div>
              <label className="ag-form-label" style={{ color: 'var(--ag-status-success)' }}>
                Formal Auditor Closure Rationale (Mandatory for Audit Trail) *
              </label>
              <textarea
                rows={3}
                placeholder="Explain the technical basis and objective evidence verified that justifies closing this finding..."
                value={reviewData.closure_rationale}
                onChange={(e) =>
                  setReviewData({ ...reviewData, closure_rationale: e.target.value })
                }
                className="ag-textarea"
                style={{ borderColor: 'var(--ag-status-success-border)' }}
                required
              />
              {formErrors.closure_rationale && (
                <p style={{ color: 'var(--ag-status-danger)', fontSize: '0.75rem', marginTop: '4px' }}>{formErrors.closure_rationale}</p>
              )}
            </div>
          )}

          <div>
            <label className="ag-form-label">Reviewer Notes / Instructions to Client</label>
            <textarea
              rows={2}
              placeholder="Notes appended to verification findings log..."
              value={reviewData.reviewer_comments}
              onChange={(e) =>
                setReviewData({ ...reviewData, reviewer_comments: e.target.value })
              }
              className="ag-textarea"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3" style={{ borderTop: '1px solid var(--ag-border-default)' }}>
            <button
              type="button"
              onClick={() => setIsReviewModalOpen(false)}
              className="ag-btn ag-btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ag-btn ag-btn-primary"
            >
              {isSubmitting ? 'Signing Off...' : 'Confirm Sign-Off'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Client Response Modal */}
      <Modal
        isOpen={isResponseModalOpen}
        onClose={() => setIsResponseModalOpen(false)}
        title={`Register Corrective Response: ${activeFinding?.finding_code || ''}`}
        size="lg"
      >
        <form onSubmit={handleSubmitClientResponse} className="space-y-4">
          <div
            style={{
              backgroundColor: '#FAFCF9',
              padding: '1rem',
              borderRadius: 'var(--ag-radius-lg)',
              border: '1px solid var(--ag-border-default)',
              fontSize: '0.84rem',
            }}
          >
            <div style={{ fontWeight: 600, color: 'var(--ag-forest-green)' }}>{activeFinding?.standard_reference}</div>
            <div style={{ color: 'var(--ag-text-secondary)', marginTop: '4px' }}>{activeFinding?.description}</div>
          </div>

          <div>
            <label className="ag-form-label">Client Corrective Action Response *</label>
            <textarea
              rows={4}
              placeholder="Explain how the non-conformity has been corrected, changes made to monitoring protocols, and files uploaded..."
              value={clientResponseText}
              onChange={(e) => setClientResponseText(e.target.value)}
              className="ag-textarea"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-3" style={{ borderTop: '1px solid var(--ag-border-default)' }}>
            <button
              type="button"
              onClick={() => setIsResponseModalOpen(false)}
              className="ag-btn ag-btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ag-btn ag-btn-primary"
            >
              {isSubmitting ? 'Saving...' : 'Submit Corrective Response'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`Finding Details: ${activeFinding?.finding_code || ''}`}
        size="lg"
      >
        {activeFinding && (
          <div className="space-y-4 text-sm">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                backgroundColor: 'var(--ag-surface-mint, #EAF3E8)',
                padding: '1.25rem',
                borderRadius: 'var(--ag-radius-lg)',
                border: '1px solid var(--ag-border-default)',
              }}
            >
              <div>
                <span className="ag-form-label" style={{ marginBottom: '2px' }}>Category & Severity</span>
                <div className="flex items-center gap-2 mt-1">
                  {renderCategoryBadge(activeFinding.category)}
                  {renderSeverityBadge(activeFinding.severity)}
                </div>
              </div>
              <div>
                <span className="ag-form-label" style={{ marginBottom: '2px' }}>Status & Due Date</span>
                <div className="flex items-center gap-2 mt-1">
                  <StatusBadge status={activeFinding.status} />
                  <span style={{ fontFamily: 'var(--ag-font-mono)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--ag-forest-green)' }}>
                    {activeFinding.due_date}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <span className="ag-form-label">Standard & Methodology Reference</span>
              <div style={{ backgroundColor: '#FAFCF9', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--ag-border-default)', color: 'var(--ag-text-primary)', fontWeight: 500 }}>
                {activeFinding.standard_reference}
              </div>
            </div>

            <div>
              <span className="ag-form-label">Non-Conformity Description</span>
              <div style={{ backgroundColor: '#FFFFFF', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--ag-border-default)', color: 'var(--ag-text-primary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                {activeFinding.description}
              </div>
            </div>

            {activeFinding.client_response && (
              <div>
                <span className="ag-form-label" style={{ color: 'var(--ag-status-info)' }}>Client Corrective Response</span>
                <div style={{ backgroundColor: 'var(--ag-status-info-bg)', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--ag-status-info-border)', color: 'var(--ag-text-primary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                  {activeFinding.client_response}
                </div>
              </div>
            )}

            {activeFinding.closure_rationale && (
              <div>
                <span className="ag-form-label" style={{ color: 'var(--ag-status-success)' }}>Auditor Closure Rationale</span>
                <div style={{ backgroundColor: 'var(--ag-status-success-bg)', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--ag-status-success-border)', color: 'var(--ag-text-primary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                  {activeFinding.closure_rationale}
                </div>
              </div>
            )}

            <div className="flex justify-end pt-3" style={{ borderTop: '1px solid var(--ag-border-default)' }}>
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="ag-btn ag-btn-primary"
              >
                Close View
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteFinding}
        title="Delete Finding Statement"
        message={`Are you sure you want to remove finding '${activeFinding?.finding_code}'? This will remove the finding and its response history.`}
        confirmText="Confirm Delete"
        type="danger"
      />
    </div>
  );
}
