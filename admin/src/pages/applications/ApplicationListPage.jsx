import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import DataTable from '../../components/common/DataTable';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Select from '../../components/form/Select';
import Textarea from '../../components/form/Textarea';
import { Eye, Trash2, Download, User, Mail, Phone, Calendar } from 'lucide-react';

export default function ApplicationListPage() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [appToDelete, setAppToDelete] = useState(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Review Form
  const [reviewStatus, setReviewStatus] = useState('pending');
  const [reviewNotes, setReviewNotes] = useState('');

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchApplications = useCallback(async () => {
    setIsLoading(true);
    try {
      let query = '';
      if (statusFilter !== 'all') query = `?status=${statusFilter}`;
      const res = await api.get(`/api/v1/admin/applications${query}`);
      setApplications(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch job applications');
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, showError]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const openDetailModal = (app) => {
    setSelectedApp(app);
    setReviewStatus(app.status || 'pending');
    setReviewNotes(app.notes || '');
    setIsDetailOpen(true);
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    if (!selectedApp) return;

    setIsUpdatingStatus(true);
    try {
      await api.patch(`/api/v1/admin/applications/${selectedApp.id}/status`, {
        status: reviewStatus,
        notes: reviewNotes,
      });
      showSuccess(`Application status updated to ${reviewStatus}.`);
      setIsDetailOpen(false);
      fetchApplications();
    } catch (err) {
      showError(err.message || 'Failed to update application');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!appToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/applications/${appToDelete.id}`);
      showSuccess('Application deleted.');
      setAppToDelete(null);
      fetchApplications();
    } catch (err) {
      showError(err.message || 'Failed to delete application');
    } finally {
      setIsDeleting(false);
    }
  };

  const columns = [
    {
      key: 'applicant_name',
      label: 'Candidate',
      render: (item) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #19372A)' }}>{item.applicant_name}</div>
          <span style={{ color: 'var(--ag-text-muted)', fontSize: '0.75rem' }}>{item.applicant_email}</span>
        </div>
      ),
    },
    {
      key: 'job_title',
      label: 'Applied Position',
      render: (item) => item.job_title || `Job ID #${item.job_id}`,
    },
    {
      key: 'status',
      label: 'Candidate Status',
      width: '130px',
      render: (item) => <Badge status={item.status} />,
    },
    {
      key: 'created_at',
      label: 'Applied Date',
      width: '130px',
      render: (item) => (item.created_at ? item.created_at.substring(0, 10) : '—'),
    },
    {
      key: 'actions',
      label: 'Actions',
      width: '120px',
      align: 'right',
      render: (item) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
          <button
            onClick={() => openDetailModal(item)}
            className="ag-btn-ghost"
            style={{ padding: 6, borderRadius: 4 }}
            title="Review Candidate"
          >
            <Eye size={15} />
          </button>
          {hasPermission('careers.manage') && (
            <button
              onClick={() => setAppToDelete(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
              title="Delete Application"
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="ag-h1">Job Applications & Candidate Pipeline</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Review candidate resumes, credentials, cover letters, and track hiring stages.
          </p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={applications}
        isLoading={isLoading}
        filterSlot={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="ag-select"
            style={{ width: 160, height: 36, fontSize: '0.8125rem' }}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending Review</option>
            <option value="reviewed">Reviewed</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="rejected">Rejected</option>
            <option value="hired">Hired</option>
          </select>
        }
        emptyTitle="No job applications found"
        emptyMessage="Candidate submissions will appear here once candidates apply through public job postings."
      />

      {/* Candidate Review Drawer/Modal */}
      <Modal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title="Candidate Application Review"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsDetailOpen(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={handleStatusUpdate} isLoading={isUpdatingStatus}>
              Update Candidate Status
            </Button>
          </>
        }
      >
        {selectedApp && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Applicant Summary Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem',
              backgroundColor: 'var(--ag-surface-mint, #EAF3E8)',
              borderRadius: 8,
              border: '1px solid var(--ag-border-default, #DDE7DA)',
            }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--ag-forest-green, #164B35)', fontWeight: 700 }}>
                  {selectedApp.applicant_name}
                </h3>
                <span style={{ color: 'var(--ag-text-secondary, #65776A)', fontSize: '0.85rem' }}>
                  Position: {selectedApp.job_title || `Job ID #${selectedApp.job_id}`}
                </span>
              </div>
              <Badge status={selectedApp.status} />
            </div>

            {/* Contact Details */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ag-text-secondary, #65776A)', fontSize: '0.85rem' }}>
                <Mail size={16} color="var(--ag-forest-green, #164B35)" />
                <a href={`mailto:${selectedApp.applicant_email}`} style={{ color: 'var(--ag-text-primary, #19372A)', fontWeight: 500 }}>
                  {selectedApp.applicant_email}
                </a>
              </div>
              {selectedApp.applicant_phone && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ag-text-secondary, #65776A)', fontSize: '0.85rem' }}>
                  <Phone size={16} color="var(--ag-forest-green, #164B35)" />
                  <span>{selectedApp.applicant_phone}</span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ag-text-secondary, #65776A)', fontSize: '0.85rem' }}>
                <Calendar size={16} color="var(--ag-forest-green, #164B35)" />
                <span>Submitted: {selectedApp.created_at ? selectedApp.created_at.substring(0, 10) : '—'}</span>
              </div>
            </div>

            {/* Resume File */}
            {selectedApp.resume_path && (
              <div style={{
                padding: '0.75rem 1rem',
                backgroundColor: 'rgba(22, 75, 53, 0.08)',
                border: '1px solid var(--ag-border-default, #DDE7DA)',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--ag-forest-green, #164B35)', fontWeight: 600 }}>
                  Candidate CV / Resume Attachment
                </span>
                <a
                  href={selectedApp.resume_path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ag-btn ag-btn-secondary ag-btn-sm"
                >
                  <Download size={14} />
                  <span>Download CV</span>
                </a>
              </div>
            )}

            {/* Cover Letter */}
            <div>
              <label className="ag-label">Cover Note / Candidate Statement</label>
              <div style={{
                padding: '0.85rem 1rem',
                backgroundColor: 'var(--ag-bg-surface-elevated)',
                border: '1px solid var(--ag-border)',
                borderRadius: 8,
                fontSize: '0.875rem',
                color: 'var(--ag-text-main)',
                lineHeight: 1.6,
                maxHeight: 180,
                overflowY: 'auto',
              }}>
                {selectedApp.cover_note || selectedApp.notes || 'No statement provided by candidate.'}
              </div>
            </div>

            <hr style={{ borderColor: 'var(--ag-border)' }} />

            {/* Administrative Review Form */}
            <form onSubmit={handleStatusUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Select
                label="Update Application Status"
                value={reviewStatus}
                onChange={(e) => setReviewStatus(e.target.value)}
                options={[
                  { value: 'pending', label: 'Pending Initial Screen' },
                  { value: 'reviewed', label: 'Reviewed by Hiring Manager' },
                  { value: 'shortlisted', label: 'Shortlisted for Interview' },
                  { value: 'rejected', label: 'Rejected' },
                  { value: 'hired', label: 'Hired' },
                ]}
              />

              <Textarea
                label="Internal Recruiter Notes"
                value={reviewNotes}
                onChange={(e) => setReviewNotes(e.target.value)}
                rows={3}
                placeholder="Log interview feedback, salary expectations, or next round schedule..."
              />
            </form>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!appToDelete}
        onClose={() => setAppToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Delete Candidate Application"
        message={`Are you sure you want to remove the application from "${appToDelete?.applicant_name}"?`}
      />
    </div>
  );
}
