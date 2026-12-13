import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ClipboardCheck,
  ShieldCheck,
  AlertTriangle,
  FileText,
  UserCheck,
  CheckCircle,
  XCircle,
  RotateCcw,
  Search,
  Filter,
  Plus,
  Eye,
  CheckCircle2,
  Trash2,
  ExternalLink,
  ShieldAlert,
  FileCheck2,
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

export default function TechnicalReviewListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showSuccess, showError } = useNotification();
  const { hasPermission } = useAuth();

  // State
  const [reviews, setReviews] = useState([]);
  const [projects, setProjects] = useState([]);
  const [reviewers, setReviewers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, per_page: 20, total: 0, total_pages: 1 });

  // Filters
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || 'all');
  const [selectedProject, setSelectedProject] = useState(searchParams.get('project') || 'all');

  // Modals
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isSignOffModalOpen, setIsSignOffModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [activeReview, setActiveReview] = useState(null);

  // Forms
  const [assignForm, setAssignForm] = useState({
    project_id: '',
    reviewer_id: '',
    conflict_of_interest_cleared: false,
    conflict_notes: '',
  });

  const [signOffForm, setSignOffForm] = useState({
    decision: 'approved',
    conflict_of_interest_cleared: true,
    conflict_notes: '',
    review_summary: '',
    rejection_reason: '',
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
        setProjects(Array.isArray(projItems) ? projItems : []);

        const userItems = usersRes?.data?.users || usersRes?.users || [];
        const validUsers = Array.isArray(userItems) ? userItems : [];
        const techReviewers = validUsers.filter(
          (u) =>
            u.role === 'technical_reviewer' ||
            u.role === 'vvb_quality_manager' ||
            u.role === 'super_admin'
        );
        setReviewers(techReviewers.length > 0 ? techReviewers : validUsers);
      } catch (err) {
        console.error('Error fetching dropdown references:', err);
      }
    }
    fetchDropdowns();
  }, []);

  // Fetch Reviews
  const fetchReviews = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
      });

      if (search) params.append('search', search);
      if (selectedStatus !== 'all') params.append('status', selectedStatus);
      if (selectedProject !== 'all') params.append('project_id', selectedProject);

      const res = await api.get(`/admin/technical-reviews?${params.toString()}`);
      const payload = res?.data || res;
      const items = Array.isArray(payload?.items) ? payload.items : Array.isArray(payload) ? payload : [];
      setReviews(items);
      setPagination(payload?.pagination || { page: 1, per_page: 20, total: items.length, total_pages: 1 });
    } catch (err) {
      showError(err.message || 'Failed to load technical reviews.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews(pagination.page);
  }, [selectedStatus, selectedProject, pagination.page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchReviews(1);
  };

  // Open Assign Modal
  const handleOpenAssignModal = () => {
    setAssignForm({
      project_id: projects[0]?.id || '',
      reviewer_id: reviewers[0]?.id || '',
      conflict_of_interest_cleared: false,
      conflict_notes: '',
    });
    setFormErrors({});
    setIsAssignModalOpen(true);
  };

  // Submit Assign Modal
  const handleSubmitAssign = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormErrors({});

    try {
      await api.post('/admin/technical-reviews', assignForm);
      showSuccess('Independent Technical Review round initiated.');
      setIsAssignModalOpen(false);
      fetchReviews(1);
    } catch (err) {
      if (err.errors) {
        setFormErrors(err.errors);
      } else {
        showError(err.message || 'Failed to assign technical review.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Sign-Off Modal
  const handleOpenSignOffModal = (review) => {
    setActiveReview(review);
    setSignOffForm({
      decision: review.status === 'approved' ? 'approved' : 'approved',
      conflict_of_interest_cleared: true,
      conflict_notes:
        review.conflict_notes ||
        'Certified that no financial, commercial, or consulting interest exists with project sponsors.',
      review_summary:
        review.review_summary ||
        'Technical checklist verified. Methodology applicability and baseline quantification comply with accreditation rules.',
      rejection_reason: review.rejection_reason || '',
    });
    setFormErrors({});
    setIsSignOffModalOpen(true);
  };

  // Submit Sign-Off Modal
  const handleSubmitSignOff = async (e) => {
    e.preventDefault();
    if (!activeReview) return;
    setIsSubmitting(true);
    setFormErrors({});

    try {
      await api.post(`/admin/technical-reviews/${activeReview.id}/sign-off`, signOffForm);
      showSuccess(`Technical review signed off as ${signOffForm.decision}.`);
      setIsSignOffModalOpen(false);
      fetchReviews(pagination.page);
    } catch (err) {
      if (err.errors) {
        setFormErrors(err.errors);
      } else {
        showError(err.message || 'Failed to sign off technical review.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Confirm Delete
  const handleDeleteReview = async () => {
    if (!activeReview) return;
    try {
      await api.delete(`/admin/technical-reviews/${activeReview.id}`);
      showSuccess('Technical review round cancelled.');
      setIsDeleteModalOpen(false);
      setActiveReview(null);
      fetchReviews(pagination.page);
    } catch (err) {
      showError(err.message || 'Failed to remove review round.');
    }
  };

  // Metrics
  const totalReviews = pagination.total || reviews.length;
  const approvedCount = reviews.filter((r) => r.status === 'approved').length;
  const pendingCount = reviews.filter((r) => r.status === 'assigned' || r.status === 'in_progress').length;
  const revisionsCount = reviews.filter((r) => r.status === 'revisions_requested').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Independent Technical Reviews (TR)"
        subtitle="Mandatory ISO 14065 peer review and technical quality assurance. Reviewers maintain strict segregation of duties from the field audit team."
        breadcrumbs={[
          { label: 'Assurance Operations', href: '/admin/dashboard' },
          { label: 'Technical Reviews' },
        ]}
        actions={
          hasPermission('technical_reviews.manage') && (
            <button
              type="button"
              onClick={handleOpenAssignModal}
              className="btn btn-primary"
            >
              <Plus className="w-4 h-4" />
              Assign Review Round
            </button>
          )
        }
      />

      {/* Segregation of Duties Banner */}
      <div className="ag-banner ag-banner-info">
        <ShieldCheck className="w-5 h-5 text-[#3478A5] shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <div className="font-bold text-[#19372A] uppercase tracking-wide">
            ISO 14065 / VVB Impartiality Gate Enforced
          </div>
          <div className="text-[#65776A]">
            The Independent Technical Reviewer operates with complete autonomy from the Field Audit
            Team. A Lead Auditor cannot conduct the technical review for their own project under any
            circumstances.
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="ag-metric-grid">
        <MetricCard
          title="Total Review Rounds"
          value={totalReviews.toString()}
          subtitle="All peer reviews across projects"
          icon={ClipboardCheck}
        />
        <MetricCard
          title="Reviews In Progress"
          value={pendingCount.toString()}
          subtitle="Awaiting reviewer checklist sign-off"
          icon={RotateCcw}
        />
        <MetricCard
          title="Revisions Requested"
          value={revisionsCount.toString()}
          subtitle="Returned to Lead Auditor"
          icon={AlertTriangle}
        />
        <MetricCard
          title="Approved Reviews"
          value={approvedCount.toString()}
          subtitle="Passed technical evaluation"
          icon={CheckCircle}
          trend={{ value: 'Accreditation Ready', isPositive: true }}
        />
      </div>

      {/* Filter Bar */}
      <div className="ag-card" style={{ padding: '16px' }}>
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--ag-text-muted)]" />
            <input
              type="text"
              placeholder="Search by project, code, reviewer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ag-input w-full pl-10"
            />
          </form>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="ag-select text-xs"
            >
              <option value="all">All Review Statuses</option>
              <option value="assigned">Assigned</option>
              <option value="in_progress">In Progress</option>
              <option value="revisions_requested">Revisions Requested</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>

            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="ag-select text-xs max-w-xs truncate"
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
          <div className="p-6">
            <SkeletonTable rows={5} columns={6} />
          </div>
        ) : reviews.length === 0 ? (
          <EmptyState
            icon={ClipboardCheck}
            title="No Technical Reviews Found"
            description="No technical review rounds currently match your criteria. Click 'Assign Review Round' to initiate one."
            actionLabel="Assign Review Round"
            onAction={handleOpenAssignModal}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="ag-table">
              <thead>
                <tr>
                  <th>Review Round</th>
                  <th>Carbon Project</th>
                  <th>Technical Reviewer</th>
                  <th>Lead Auditor</th>
                  <th>Conflict Clearance</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map((item) => (
                  <tr key={item.id}>
                    <td className="whitespace-nowrap">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md" style={{ background: 'var(--ag-surface-soft)', color: 'var(--ag-forest-green)', border: '1px solid var(--ag-border-subtle)' }}>
                        Round #{item.review_round}
                      </span>
                    </td>
                    <td className="max-w-xs">
                      <Link
                        to={`/admin/carbon-projects/${item.project_id}`}
                        className="font-medium text-[var(--ag-forest-green)] hover:underline flex items-center gap-1.5"
                      >
                        <span className="font-mono text-xs font-semibold text-[var(--ag-fresh-green)]">
                          [{item.project_code}]
                        </span>
                        <span className="truncate">{item.project_title}</span>
                      </Link>
                      <div className="text-xs text-[var(--ag-text-secondary)] truncate">
                        {item.organization_name || 'Client Org'}
                      </div>
                    </td>
                    <td className="whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{ background: 'var(--ag-surface-soft)', color: 'var(--ag-forest-green)', border: '1px solid var(--ag-border-subtle)' }}
                        >
                          {item.reviewer_name?.charAt(0) || 'R'}
                        </div>
                        <div>
                          <div className="font-medium text-xs text-[var(--ag-text-primary)]">{item.reviewer_name}</div>
                          <div className="text-[11px] text-[var(--ag-text-muted)]">{item.reviewer_email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap">
                      <div className="text-xs font-medium text-[var(--ag-text-primary)]">
                        {item.lead_auditor_name || 'Assigned Lead'}
                      </div>
                      <div className="text-[11px] text-[var(--ag-text-muted)]">Lead Assessor</div>
                    </td>
                    <td className="whitespace-nowrap">
                      {item.conflict_of_interest_cleared ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--ag-success)' }}>
                          <CheckCircle className="w-3.5 h-3.5" />
                          Cleared
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--ag-warning)' }}>
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Pending Declaration
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="whitespace-nowrap" style={{ textAlign: 'right' }}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveReview(item);
                            setIsDetailModalOpen(true);
                          }}
                          title="View Review Details"
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '6px 8px' }}
                        >
                          <Eye className="w-4 h-4 text-[var(--ag-text-secondary)]" />
                        </button>

                        {hasPermission('technical_reviews.sign') && (
                          <button
                            type="button"
                            onClick={() => handleOpenSignOffModal(item)}
                            title="Reviewer Determination Sign-Off"
                            className="btn btn-primary btn-sm"
                            style={{ padding: '6px 10px', fontSize: '12px' }}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                            Sign Off
                          </button>
                        )}

                        {hasPermission('technical_reviews.manage') && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveReview(item);
                              setIsDeleteModalOpen(true);
                            }}
                            title="Remove Review Round"
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '6px 8px', borderColor: 'var(--ag-danger-bg)' }}
                          >
                            <Trash2 className="w-4 h-4 text-[var(--ag-danger)]" />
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

      {/* Assign Review Modal */}
      <Modal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        title="Assign Independent Technical Review"
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmitAssign} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
              Carbon Project *
            </label>
            <select
              value={assignForm.project_id}
              onChange={(e) => setAssignForm({ ...assignForm, project_id: e.target.value })}
              className="ag-select w-full"
              required
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.project_code}] {p.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
              Certified Technical Reviewer *
            </label>
            <select
              value={assignForm.reviewer_id}
              onChange={(e) => setAssignForm({ ...assignForm, reviewer_id: e.target.value })}
              className="ag-select w-full"
              required
            >
              {reviewers.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.role}) — {u.email}
                </option>
              ))}
            </select>
            {formErrors.reviewer_id && (
              <p className="text-xs text-[var(--ag-danger)] mt-1 font-semibold">{formErrors.reviewer_id}</p>
            )}
          </div>

          <div className="p-3.5 rounded-xl border space-y-2" style={{ background: 'var(--ag-surface-soft)', borderColor: 'var(--ag-border-subtle)' }}>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={assignForm.conflict_of_interest_cleared}
                onChange={(e) =>
                  setAssignForm({
                    ...assignForm,
                    conflict_of_interest_cleared: e.target.checked,
                  })
                }
                className="mt-1 rounded"
              />
              <span className="text-xs text-[var(--ag-text-secondary)]">
                Preliminary Conflict of Interest Declaration: Confirm reviewer has had no commercial
                or consulting involvement with the project in the prior 24 months.
              </span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t" style={{ borderColor: 'var(--ag-border-subtle)' }}>
            <button
              type="button"
              onClick={() => setIsAssignModalOpen(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? 'Assigning...' : 'Assign Technical Review'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Sign-Off Modal */}
      <Modal
        isOpen={isSignOffModalOpen}
        onClose={() => setIsSignOffModalOpen(false)}
        title={`Technical Review Determination: Round #${activeReview?.review_round || 1}`}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmitSignOff} className="space-y-4">
          <div className="p-3.5 rounded-xl border space-y-1 text-xs" style={{ background: 'var(--ag-surface-soft)', borderColor: 'var(--ag-border-subtle)' }}>
            <div className="font-bold text-sm text-[var(--ag-text-primary)]">
              [{activeReview?.project_code}] {activeReview?.project_title}
            </div>
            <div className="text-[var(--ag-text-secondary)]">
              Assigned Lead Auditor:{' '}
              <span className="font-semibold text-[var(--ag-text-primary)]">{activeReview?.lead_auditor_name}</span>
            </div>
          </div>

          {/* Decision */}
          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
              Review Determination *
            </label>
            <select
              value={signOffForm.decision}
              onChange={(e) => setSignOffForm({ ...signOffForm, decision: e.target.value })}
              className="ag-select w-full"
            >
              <option value="approved">Approve Project for Final Assurance Opinion</option>
              <option value="revisions_requested">Request Revisions from Lead Auditor</option>
              <option value="rejected">Reject Validation / Verification Findings</option>
            </select>
          </div>

          {/* Conflict Checkbox (Mandatory for Approval) */}
          <div className="p-3.5 rounded-xl border space-y-2" style={{ background: 'var(--ag-success-bg)', borderColor: 'var(--ag-sage-green)' }}>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={signOffForm.conflict_of_interest_cleared}
                onChange={(e) =>
                  setSignOffForm({
                    ...signOffForm,
                    conflict_of_interest_cleared: e.target.checked,
                  })
                }
                className="mt-0.5 rounded"
              />
              <span className="text-xs text-[var(--ag-dark-botanical)]">
                <strong className="block text-[var(--ag-forest-green)]">
                  ISO 14065 Conflict of Interest Sign-off (Mandatory)
                </strong>
                I solemnly certify that I have conducted this evaluation independently without
                commercial bias, and I have not participated in the project design or field audit.
              </span>
            </label>
          </div>

          {/* Technical Review Summary */}
          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
              Technical Review Executive Summary *
            </label>
            <textarea
              rows={3}
              placeholder="State technical basis of approval, methodology applicability verification, and baseline credibility..."
              value={signOffForm.review_summary}
              onChange={(e) => setSignOffForm({ ...signOffForm, review_summary: e.target.value })}
              className="ag-textarea w-full"
              required
            />
          </div>

          {/* Rejection Reason if Rejected */}
          {signOffForm.decision === 'rejected' && (
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-danger)]">
                Formal Rejection Grounds *
              </label>
              <textarea
                rows={2}
                placeholder="State non-conforming parameters or fatal flaws in project design..."
                value={signOffForm.rejection_reason}
                onChange={(e) =>
                  setSignOffForm({ ...signOffForm, rejection_reason: e.target.value })
                }
                className="ag-textarea w-full"
                style={{ borderColor: 'var(--ag-danger)' }}
                required
              />
            </div>
          )}

          <div className="flex justify-end gap-3 pt-3 border-t" style={{ borderColor: 'var(--ag-border-subtle)' }}>
            <button
              type="button"
              onClick={() => setIsSignOffModalOpen(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? 'Signing Off...' : 'Record Determination'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`Technical Review Round #${activeReview?.review_round || ''}`}
        maxWidth="max-w-2xl"
      >
        {activeReview && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl border" style={{ background: 'var(--ag-surface-soft)', borderColor: 'var(--ag-border-subtle)' }}>
              <div>
                <span className="text-xs uppercase block text-[var(--ag-text-muted)] font-semibold">Project</span>
                <span className="font-semibold text-[var(--ag-text-primary)]">
                  [{activeReview.project_code}] {activeReview.project_title}
                </span>
              </div>
              <div>
                <span className="text-xs uppercase block text-[var(--ag-text-muted)] font-semibold">Reviewer</span>
                <span className="font-semibold text-[var(--ag-text-primary)]">{activeReview.reviewer_name}</span>
              </div>
            </div>

            <div>
              <span className="text-xs uppercase block mb-1.5 font-semibold text-[var(--ag-text-secondary)]">
                Technical Review Summary & Findings
              </span>
              <div className="p-3.5 rounded-xl border whitespace-pre-wrap text-sm text-[var(--ag-text-primary)]" style={{ background: 'var(--ag-card-bg)', borderColor: 'var(--ag-border-default)' }}>
                {activeReview.review_summary || 'No review notes recorded yet.'}
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t" style={{ borderColor: 'var(--ag-border-subtle)' }}>
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="btn btn-secondary"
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
        onConfirm={handleDeleteReview}
        title="Cancel Technical Review Round"
        message={`Are you sure you want to remove technical review round #${activeReview?.review_round}? This action is recorded in the activity audit trail.`}
        confirmText="Confirm Delete"
        type="danger"
      />
    </div>
  );
}
