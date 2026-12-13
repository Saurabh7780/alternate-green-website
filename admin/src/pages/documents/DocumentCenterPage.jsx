import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  FileText,
  Upload,
  Download,
  Plus,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  ShieldCheck,
  AlertTriangle,
  History,
  FileCheck,
  Layers,
  Copy,
  ExternalLink,
  Trash2,
  FolderOpen,
} from 'lucide-react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import {
  PageHeader,
  StatusBadge,
  Modal,
  ConfirmDialog,
  SkeletonTable,
  EmptyState,
} from '../../components/common';

const CATEGORIES = [
  { id: 'all', label: 'All Document Categories' },
  { id: 'pdd', label: 'Project Design Documents (PDD)' },
  { id: 'monitoring_report', label: 'Monitoring Reports' },
  { id: 'ghg_calculations', label: 'GHG Quantification & Spreadsheets' },
  { id: 'site_visit_evidence', label: 'Field Assessment Evidence' },
  { id: 'audit_checklist', label: 'Audit Checklists & Notes' },
  { id: 'finding_response', label: 'CAR / CL Corrective Responses' },
  { id: 'technical_review_record', label: 'Technical Review Records' },
  { id: 'final_report', label: 'Verification Statements & Reports' },
  { id: 'contract_engagement', label: 'Contracts & Declarations' },
];

export default function DocumentCenterPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showSuccess, showError } = useNotification();
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(searchParams.get('project_id') || '');
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filters
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [confidentialityFilter, setConfidentialityFilter] = useState('all');
  const [search, setSearch] = useState('');

  // Modals & Drawers
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isVersionModalOpen, setIsVersionModalOpen] = useState(false);
  const [selectedDocForVersion, setSelectedDocForVersion] = useState(null);
  const [versionHistory, setVersionHistory] = useState([]);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedVersionForReview, setSelectedVersionForReview] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [uploadForm, setUploadForm] = useState({
    title: '',
    category: 'pdd',
    confidentiality: 'client_restricted',
    file: null,
  });

  const [requestForm, setRequestForm] = useState({
    title: '',
    category: 'monitoring_report',
    confidentiality: 'client_restricted',
    due_date: '',
  });

  const [reviewForm, setReviewForm] = useState({
    status: 'approved',
    notes: '',
  });

  // Load active projects for selector
  useEffect(() => {
    const loadProjects = async () => {
      try {
        const res = await api.get('/api/v1/admin/carbon-projects?limit=100');
        if (res?.data?.items) {
          setProjects(res.data.items);
          if (!selectedProjectId && res.data.items.length > 0) {
            setSelectedProjectId(String(res.data.items[0].id));
          }
        }
      } catch (err) {
        showError('Failed to load carbon projects.');
      }
    };
    loadProjects();
  }, []);

  // Fetch documents for selected project
  const fetchDocuments = async () => {
    if (!selectedProjectId) return;
    setIsLoading(true);
    try {
      const query = new URLSearchParams({
        ...(categoryFilter !== 'all' ? { category: categoryFilter } : {}),
        ...(confidentialityFilter !== 'all' ? { confidentiality: confidentialityFilter } : {}),
      });

      const res = await api.get(`/api/v1/admin/carbon-projects/${selectedProjectId}/documents?${query.toString()}`);
      if (res?.data) {
        setDocuments(res.data.documents || []);
      }
    } catch (err) {
      showError(err.message || 'Failed to load project documents.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedProjectId) {
      fetchDocuments();
    }
  }, [selectedProjectId, categoryFilter, confidentialityFilter]);

  const handleProjectChange = (e) => {
    const newId = e.target.value;
    setSelectedProjectId(newId);
    setSearchParams(newId ? { project_id: newId } : {});
  };

  // Upload handler
  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!uploadForm.file) {
      showError('Please choose a file to upload.');
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('title', uploadForm.title);
      formData.append('category', uploadForm.category);
      formData.append('confidentiality', uploadForm.confidentiality);
      formData.append('file', uploadForm.file);

      await api.post(`/api/v1/admin/carbon-projects/${selectedProjectId}/documents`, formData);
      showSuccess('Document evidence file successfully uploaded and hashed.');
      setIsUploadModalOpen(false);
      setUploadForm({
        title: '',
        category: 'pdd',
        confidentiality: 'client_restricted',
        file: null,
      });
      fetchDocuments();
    } catch (err) {
      showError(err.message || 'Failed to upload document.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Missing Document Request handler
  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post(`/api/v1/admin/carbon-projects/${selectedProjectId}/documents`, {
        ...requestForm,
        project_id: selectedProjectId,
      });
      showSuccess('Document request issued to client organization.');
      setIsRequestModalOpen(false);
      setRequestForm({
        title: '',
        category: 'monitoring_report',
        confidentiality: 'client_restricted',
        due_date: '',
      });
      fetchDocuments();
    } catch (err) {
      showError(err.message || 'Failed to submit document request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Version History Drawer
  const handleOpenVersions = async (doc) => {
    setSelectedDocForVersion(doc);
    setIsVersionModalOpen(true);
    try {
      const res = await api.get(`/api/v1/admin/carbon-projects/${selectedProjectId}/documents/${doc.id}`);
      if (res?.data?.versions) {
        setVersionHistory(res.data.versions);
      }
    } catch (err) {
      showError('Failed to load version history.');
    }
  };

  // Review status submit
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!selectedVersionForReview) return;

    setIsSubmitting(true);
    try {
      await api.put(
        `/api/v1/admin/carbon-projects/${selectedProjectId}/documents/${selectedVersionForReview.document_id}/versions/${selectedVersionForReview.id}/review`,
        reviewForm
      );
      showSuccess(`Document version marked as ${reviewForm.status}.`);
      setIsReviewModalOpen(false);
      if (selectedDocForVersion) {
        handleOpenVersions(selectedDocForVersion);
      }
      fetchDocuments();
    } catch (err) {
      showError(err.message || 'Failed to update review status.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/api/v1/admin/carbon-projects/${selectedProjectId}/documents/${deleteTarget.id}`);
      showSuccess('Document and associated storage files deleted.');
      setDeleteTarget(null);
      fetchDocuments();
    } catch (err) {
      showError(err.message || 'Failed to delete document.');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showSuccess('SHA-256 hash copied to clipboard.');
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
  };

  const filteredDocuments = documents.filter((doc) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      doc.title.toLowerCase().includes(q) ||
      doc.category.toLowerCase().includes(q) ||
      (doc.latest_filename && doc.latest_filename.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Document Evidence Center"
        subtitle="Secure, auditable project documentation registry with SHA-256 integrity verification, versioning, and private storage outside public root."
        breadcrumbs={[
          { label: 'Assurance Operations', href: '/admin/dashboard' },
          { label: 'Document Center' },
        ]}
        actions={
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsRequestModalOpen(true)}
              className="btn btn-secondary"
            >
              <Clock size={14} />
              <span>Request Missing Doc</span>
            </button>
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="btn btn-primary"
            >
              <Upload size={14} />
              <span>Upload Document Evidence</span>
            </button>
          </div>
        }
      />

      {/* Project Selector & Search Ribbon */}
      <div className="ag-card" style={{ padding: '16px 20px' }}>
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-3 w-full lg:w-96">
            <FolderOpen size={18} className="text-[var(--ag-forest-green)] shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--ag-text-secondary)] whitespace-nowrap">
              Project:
            </span>
            <select
              className="ag-select flex-1 text-xs"
              value={selectedProjectId}
              onChange={handleProjectChange}
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.project_code} — {p.title} ({p.country})
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 flex-wrap items-center w-full lg:w-auto">
            <div className="relative w-full sm:w-60">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ag-text-muted)]"
              />
              <input
                type="text"
                className="ag-input w-full pl-9 text-xs"
                placeholder="Search title, filename..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="ag-select text-xs"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>

            <select
              className="ag-select text-xs"
              value={confidentialityFilter}
              onChange={(e) => setConfidentialityFilter(e.target.value)}
            >
              <option value="all">All Confidentiality</option>
              <option value="client_restricted">Client Restricted</option>
              <option value="internal_only">Internal Only (VVB)</option>
              <option value="public">Public</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Table */}
      {isLoading ? (
        <SkeletonTable rows={5} columns={7} />
      ) : filteredDocuments.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No documents found for this project"
          description="Upload project design documents, calculation spreadsheets, or issue missing document requests to the project sponsor."
          actionLabel="Upload Document"
          onAction={() => setIsUploadModalOpen(true)}
        />
      ) : (
        <div className="ag-table-card">
          <div className="overflow-x-auto">
            <table className="ag-table">
              <thead>
                <tr>
                  <th>Document Title & Category</th>
                  <th>Classification</th>
                  <th style={{ textAlign: 'center' }}>Version</th>
                  <th>Latest Evidence File</th>
                  <th>SHA-256 Hash</th>
                  <th>Review State</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocuments.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <div className="font-bold text-sm text-[var(--ag-text-primary)]">{doc.title}</div>
                      <div className="text-xs uppercase font-semibold text-[var(--ag-forest-green)] mt-0.5">
                        {doc.category?.replace(/_/g, ' ')}
                      </div>
                      {doc.due_date && (
                        <div className="text-xs text-[var(--ag-warning)] mt-1 flex items-center gap-1 font-medium">
                          <Clock size={12} />
                          <span>Due date: {doc.due_date}</span>
                        </div>
                      )}
                    </td>

                    <td>
                      <span
                        className="text-[11px] font-bold px-2 py-0.5 rounded uppercase"
                        style={{
                          backgroundColor:
                            doc.confidentiality === 'internal_only'
                              ? 'var(--ag-danger-bg)'
                              : 'var(--ag-surface-soft)',
                          color:
                            doc.confidentiality === 'internal_only'
                              ? 'var(--ag-danger)'
                              : 'var(--ag-text-secondary)',
                          border: '1px solid var(--ag-border-subtle)',
                        }}
                      >
                        {doc.confidentiality?.replace(/_/g, ' ')}
                      </span>
                    </td>

                    <td style={{ textAlign: 'center' }}>
                      <span
                        className="font-mono text-xs font-bold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: 'var(--ag-surface-soft)',
                          color: 'var(--ag-forest-green)',
                          border: '1px solid var(--ag-border-subtle)',
                        }}
                      >
                        v{doc.current_version}
                      </span>
                      {Number(doc.version_count) > 1 && (
                        <div className="text-[11px] text-[var(--ag-text-muted)] mt-0.5">
                          {doc.version_count} revisions
                        </div>
                      )}
                    </td>

                    <td className="text-xs">
                      {doc.latest_filename ? (
                        <div>
                          <div className="font-semibold text-[var(--ag-text-primary)]">{doc.latest_filename}</div>
                          <div className="text-[11px] text-[var(--ag-text-muted)] mt-0.5">
                            {formatFileSize(doc.latest_file_size)} • {new Date(doc.latest_uploaded_at).toLocaleDateString()}
                          </div>
                        </div>
                      ) : (
                        <span className="text-[var(--ag-warning)] italic">
                          Awaiting client upload
                        </span>
                      )}
                    </td>

                    <td>
                      {doc.latest_sha256_hash ? (
                        <div className="flex items-center gap-1.5">
                          <code
                            className="text-xs px-1.5 py-0.5 rounded font-mono"
                            style={{
                              backgroundColor: 'var(--ag-surface-soft)',
                              color: 'var(--ag-forest-green)',
                              border: '1px solid var(--ag-border-subtle)',
                            }}
                            title={doc.latest_sha256_hash}
                          >
                            {doc.latest_sha256_hash.substring(0, 12)}...
                          </code>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(doc.latest_sha256_hash)}
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '3px 6px' }}
                            title="Copy SHA-256 hash"
                          >
                            <Copy size={12} className="text-[var(--ag-text-muted)]" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-[var(--ag-text-muted)]">—</span>
                      )}
                    </td>

                    <td>
                      <StatusBadge status={doc.latest_review_status || doc.status} />
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <div className="inline-flex gap-1.5 items-center justify-end">
                        {doc.latest_version_id && (
                          <a
                            href={`/api/v1/admin/carbon-projects/${selectedProjectId}/documents/${doc.id}/versions/${doc.latest_version_id}/download`}
                            className="btn btn-primary btn-sm"
                            style={{ padding: '6px 10px', fontSize: '12px' }}
                            title="Download verified binary stream"
                          >
                            <Download size={13} className="mr-1" />
                            <span>Download</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => handleOpenVersions(doc)}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '6px 10px', fontSize: '12px' }}
                          title="Open Revision History Drawer"
                        >
                          <History size={13} className="mr-1 text-[var(--ag-text-secondary)]" />
                          <span>Versions</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteTarget(doc)}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '6px 8px', borderColor: 'var(--ag-danger-bg)' }}
                          title="Delete Document Record"
                        >
                          <Trash2 size={13} className="text-[var(--ag-danger)]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Upload Document Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Document Evidence"
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
              Document Title <span className="text-[var(--ag-danger)]">*</span>
            </label>
            <input
              type="text"
              required
              className="ag-input w-full"
              placeholder="e.g. Monitoring Report Period 3 (2024)"
              value={uploadForm.title}
              onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Document Category</label>
              <select
                className="ag-select w-full"
                value={uploadForm.category}
                onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })}
              >
                {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Confidentiality</label>
              <select
                className="ag-select w-full"
                value={uploadForm.confidentiality}
                onChange={(e) => setUploadForm({ ...uploadForm, confidentiality: e.target.value })}
              >
                <option value="client_restricted">Client Restricted (Shared with Sponsor)</option>
                <option value="internal_only">Internal Only (VVB Auditors Only)</option>
                <option value="public">Public (Registry Publication)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
              Select File <span className="text-[var(--ag-danger)]">*</span>
            </label>
            <input
              type="file"
              required
              className="ag-input w-full"
              onChange={(e) => setUploadForm({ ...uploadForm, file: e.target.files[0] })}
            />
            <div className="text-[11px] text-[var(--ag-text-muted)] mt-1.5">
              Supported formats: PDF, DOCX, XLSX, CSV, TIFF, PNG, JPG, ZIP (Max 25MB). SHA-256 hash automatically calculated upon upload.
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t" style={{ borderColor: 'var(--ag-border-subtle)' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsUploadModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? 'Uploading & Hashing...' : 'Upload & Compute Hash'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Missing Document Request Modal */}
      <Modal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
        title="Request Missing Evidence from Client"
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleRequestSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
              Requested Document Title <span className="text-[var(--ag-danger)]">*</span>
            </label>
            <input
              type="text"
              required
              className="ag-input w-full"
              placeholder="e.g. Scada Telemetry Export Calibration Certificate"
              value={requestForm.title}
              onChange={(e) => setRequestForm({ ...requestForm, title: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Category</label>
              <select
                className="ag-select w-full"
                value={requestForm.category}
                onChange={(e) => setRequestForm({ ...requestForm, category: e.target.value })}
              >
                {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Submission Due Date</label>
              <input
                type="date"
                className="ag-input w-full"
                value={requestForm.due_date}
                onChange={(e) => setRequestForm({ ...requestForm, due_date: e.target.value })}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t" style={{ borderColor: 'var(--ag-border-subtle)' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsRequestModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? 'Issuing Request...' : 'Issue Document Request'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Version History Drawer / Modal */}
      <Modal
        isOpen={isVersionModalOpen}
        onClose={() => setIsVersionModalOpen(false)}
        title={`Revisions & SHA-256 Hashes: ${selectedDocForVersion?.title || ''}`}
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="text-xs text-[var(--ag-text-secondary)]">
            Immutable audit record of all uploaded revisions, uploader identities, and reviewer sign-offs.
          </div>

          {versionHistory.length === 0 ? (
            <div className="text-center py-8 text-[var(--ag-text-muted)] text-sm">
              No file revisions uploaded yet for this request.
            </div>
          ) : (
            <div className="space-y-3">
              {versionHistory.map((ver) => (
                <div
                  key={ver.id}
                  className="p-4 rounded-xl border space-y-2.5"
                  style={{
                    backgroundColor: 'var(--ag-surface-soft)',
                    borderColor: 'var(--ag-border-subtle)',
                  }}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-xs font-bold px-2 py-0.5 rounded"
                          style={{
                            backgroundColor: 'var(--ag-card-bg)',
                            color: 'var(--ag-forest-green)',
                            border: '1px solid var(--ag-border-subtle)',
                          }}
                        >
                          v{ver.version_number}
                        </span>
                        <strong className="text-sm text-[var(--ag-text-primary)]">{ver.filename}</strong>
                      </div>
                      <div className="text-[11px] text-[var(--ag-text-muted)] mt-1">
                        {formatFileSize(ver.file_size)} • Uploaded by {ver.uploaded_by_name || 'System'} ({ver.uploaded_by_role || 'User'}) on {new Date(ver.created_at).toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={ver.review_status} />
                      <a
                        href={`/api/v1/admin/carbon-projects/${selectedProjectId}/documents/${selectedDocForVersion.id}/versions/${ver.id}/download`}
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '4px 8px', fontSize: '11px' }}
                      >
                        <Download size={12} className="mr-1" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>

                  <div
                    className="text-xs flex items-center gap-2 p-2 rounded-lg font-mono"
                    style={{
                      backgroundColor: 'var(--ag-card-bg)',
                      border: '1px solid var(--ag-border-subtle)',
                      color: 'var(--ag-forest-green)',
                    }}
                  >
                    <span className="text-[var(--ag-text-muted)] font-sans">SHA-256:</span>
                    <code className="text-xs break-all">{ver.sha256_hash}</code>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(ver.sha256_hash)}
                      className="btn btn-secondary btn-sm ml-auto shrink-0"
                      style={{ padding: '2px 6px' }}
                      title="Copy full hash"
                    >
                      <Copy size={12} />
                    </button>
                  </div>

                  {ver.reviewer_notes && (
                    <div className="text-xs text-[var(--ag-text-secondary)]">
                      Reviewer Note ({ver.reviewed_by_name}): <span className="font-medium text-[var(--ag-text-primary)]">{ver.reviewer_notes}</span>
                    </div>
                  )}

                  {/* Review Action for Auditor */}
                  {['super_admin', 'lead_auditor', 'technical_reviewer'].includes(user?.role) && (
                    <div className="pt-2 border-t flex justify-end" style={{ borderColor: 'var(--ag-border-subtle)' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVersionForReview(ver);
                          setReviewForm({ status: ver.review_status || 'approved', notes: ver.reviewer_notes || '' });
                          setIsReviewModalOpen(true);
                        }}
                        className="btn btn-secondary btn-sm"
                        style={{ fontSize: '11px' }}
                      >
                        Sign-off / Review Version
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </Modal>

      {/* Review Sign-off Modal */}
      <Modal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        title="Auditor Sign-off & Review"
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Review Decision</label>
            <select
              className="ag-select w-full"
              value={reviewForm.status}
              onChange={(e) => setReviewForm({ ...reviewForm, status: e.target.value })}
            >
              <option value="approved">Approved & Verified</option>
              <option value="rejected">Rejected (Non-Compliant / Revision Required)</option>
              <option value="pending">Pending Further Audit Clarification</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Audit Review Notes</label>
            <textarea
              className="ag-textarea w-full"
              rows={3}
              placeholder="State compliance findings or reasons for approval/rejection against standards..."
              value={reviewForm.notes}
              onChange={(e) => setReviewForm({ ...reviewForm, notes: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t" style={{ borderColor: 'var(--ag-border-subtle)' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsReviewModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? 'Recording Decision...' : 'Record Review Decision'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Document Record"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? All physical files stored on the server will be permanently removed.`}
        confirmText="Confirm Delete"
        type="danger"
      />
    </div>
  );
}
