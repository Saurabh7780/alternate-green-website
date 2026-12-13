import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Plus,
  Search,
  ExternalLink,
  Users,
  Briefcase,
  Globe,
  Mail,
  Phone,
  Filter,
  CheckCircle,
  AlertCircle,
  Trash2,
  Eye,
} from 'lucide-react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import {
  PageHeader,
  StatusBadge,
  Modal,
  ConfirmDialog,
  SkeletonTable,
  EmptyState,
} from '../../components/common';

export default function OrganizationListPage() {
  const { showSuccess, showError } = useNotification();
  const [organizations, setOrganizations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [pagination, setPagination] = useState({ page: 1, per_page: 25, total: 0, total_pages: 1 });

  // Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    legal_name: '',
    trade_name: '',
    registration_number: '',
    country: '',
    city: '',
    address: '',
    website: '',
    primary_contact_name: '',
    primary_contact_email: '',
    primary_contact_phone: '',
    status: 'active',
    internal_notes: '',
  });

  const fetchOrganizations = async () => {
    setIsLoading(true);
    try {
      const query = new URLSearchParams({
        page: pagination.page,
        limit: pagination.per_page,
        ...(search ? { search } : {}),
        ...(statusFilter !== 'all' ? { status: statusFilter } : {}),
      });

      const res = await api.get(`/api/v1/admin/organizations?${query.toString()}`);
      if (res?.data) {
        setOrganizations(res.data.items || []);
        setPagination(res.data.pagination || pagination);
      }
    } catch (err) {
      showError(err.message || 'Failed to load client organizations.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, [pagination.page, statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPagination((prev) => ({ ...prev, page: 1 }));
    fetchOrganizations();
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post('/api/v1/admin/organizations', formData);
      showSuccess('Client organization created successfully.');
      setIsCreateModalOpen(false);
      setFormData({
        legal_name: '',
        trade_name: '',
        registration_number: '',
        country: '',
        city: '',
        address: '',
        website: '',
        primary_contact_name: '',
        primary_contact_email: '',
        primary_contact_phone: '',
        status: 'active',
        internal_notes: '',
      });
      fetchOrganizations();
    } catch (err) {
      showError(err.message || 'Failed to create organization.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/api/v1/admin/organizations/${deleteTarget.id}`);
      showSuccess(`Organization "${deleteTarget.legal_name}" deleted.`);
      setDeleteTarget(null);
      fetchOrganizations();
    } catch (err) {
      showError(err.message || 'Failed to delete organization.');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Client Organizations"
        subtitle="Manage verified project sponsors, assured corporate entities, and multi-tenant portal linkages."
        breadcrumbs={[
          { label: 'Assurance Operations', href: '/admin/dashboard' },
          { label: 'Client Organizations' },
        ]}
        actions={
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="btn btn-primary"
          >
            <Plus size={16} />
            <span>Register Client Entity</span>
          </button>
        }
      />

      {/* Filter and Search Bar */}
      <div className="ag-card" style={{ padding: '16px 20px' }}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full md:w-96">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ag-text-muted)]"
              />
              <input
                type="text"
                className="ag-input w-full pl-10"
                placeholder="Search by legal name, country, or code..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-secondary">
              Search
            </button>
          </form>

          <div className="flex gap-2.5 items-center w-full md:w-auto">
            <Filter size={15} className="text-[var(--ag-text-muted)]" />
            <span className="text-xs font-semibold text-[var(--ag-text-secondary)]">Status:</span>
            <select
              className="ag-select text-xs"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="onboarding">Onboarding</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Organizations Table */}
      {isLoading ? (
        <SkeletonTable rows={5} columns={6} />
      ) : organizations.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No client organizations found"
          description="No entities match your current search criteria or status filter."
          actionLabel="Register Entity"
          onAction={() => setIsCreateModalOpen(true)}
        />
      ) : (
        <div className="ag-table-card">
          <div className="overflow-x-auto">
            <table className="ag-table">
              <thead>
                <tr>
                  <th>Organization Legal Entity</th>
                  <th>Country / Region</th>
                  <th>Primary Assurance Contact</th>
                  <th style={{ textAlign: 'center' }}>Carbon Projects</th>
                  <th style={{ textAlign: 'center' }}>Portal Users</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {organizations.map((org) => (
                  <tr key={org.id}>
                    <td>
                      <Link
                        to={`/admin/organizations/${org.id}`}
                        className="font-bold flex items-center gap-2 hover:underline"
                        style={{ color: 'var(--ag-text-primary)' }}
                      >
                        <Building2 size={16} className="text-[var(--ag-forest-green)]" />
                        <span>{org.legal_name}</span>
                      </Link>
                      {org.trade_name && (
                        <div className="text-xs text-[var(--ag-text-secondary)] mt-0.5 pl-6">
                          Operating as: {org.trade_name}
                        </div>
                      )}
                      {org.registration_number && (
                        <div className="text-[11px] text-[var(--ag-text-muted)] mt-0.5 pl-6">
                          Reg: <code className="text-[var(--ag-forest-green)] font-mono">{org.registration_number}</code>
                        </div>
                      )}
                    </td>

                    <td>
                      <div className="flex items-center gap-1.5 text-xs text-[var(--ag-text-primary)]">
                        <Globe size={13} className="text-[var(--ag-text-muted)]" />
                        <span>{org.country}</span>
                      </div>
                      {org.city && <div className="text-[11px] text-[var(--ag-text-muted)] mt-0.5">{org.city}</div>}
                    </td>

                    <td>
                      <div className="font-semibold text-xs text-[var(--ag-text-primary)]">
                        {org.primary_contact_name || '—'}
                      </div>
                      {org.primary_contact_email && (
                        <div className="text-[11px] text-[var(--ag-text-muted)] flex items-center gap-1 mt-0.5">
                          <Mail size={12} />
                          <span>{org.primary_contact_email}</span>
                        </div>
                      )}
                    </td>

                    <td style={{ textAlign: 'center' }}>
                      <span
                        className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: 'var(--ag-surface-soft)',
                          color: 'var(--ag-forest-green)',
                          border: '1px solid var(--ag-border-subtle)',
                        }}
                      >
                        <Briefcase size={12} />
                        {org.project_count || 0}
                      </span>
                    </td>

                    <td style={{ textAlign: 'center' }}>
                      <span
                        className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: 'var(--ag-info-bg)',
                          color: 'var(--ag-info)',
                          border: '1px solid var(--ag-border-subtle)',
                        }}
                      >
                        <Users size={12} />
                        {org.portal_user_count || 0}
                      </span>
                    </td>

                    <td>
                      <StatusBadge status={org.status} />
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <div className="inline-flex gap-1.5 items-center justify-end">
                        <Link
                          to={`/admin/organizations/${org.id}`}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '6px 10px', fontSize: '12px' }}
                          title="View Organization Workspace"
                        >
                          <Eye size={14} className="mr-1" />
                          <span>Cockpit</span>
                        </Link>
                        {Number(org.project_count) === 0 && (
                          <button
                            onClick={() => setDeleteTarget(org)}
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '6px 8px', borderColor: 'var(--ag-danger-bg)' }}
                            title="Delete Organization"
                          >
                            <Trash2 size={14} className="text-[var(--ag-danger)]" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Register Client Entity Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Register Client Entity"
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                Legal Entity Name <span className="text-[var(--ag-danger)]">*</span>
              </label>
              <input
                type="text"
                required
                className="ag-input w-full"
                placeholder="e.g. Verdant Highlands Agroforestry Ltd."
                value={formData.legal_name}
                onChange={(e) => setFormData({ ...formData, legal_name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Trade / Brand Name</label>
              <input
                type="text"
                className="ag-input w-full"
                placeholder="e.g. Verdant Carbon"
                value={formData.trade_name}
                onChange={(e) => setFormData({ ...formData, trade_name: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                Country <span className="text-[var(--ag-danger)]">*</span>
              </label>
              <input
                type="text"
                required
                className="ag-input w-full"
                placeholder="e.g. United Kingdom"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">City</label>
              <input
                type="text"
                className="ag-input w-full"
                placeholder="e.g. Edinburgh"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Reg Number</label>
              <input
                type="text"
                className="ag-input w-full"
                placeholder="e.g. SC-482019"
                value={formData.registration_number}
                onChange={(e) => setFormData({ ...formData, registration_number: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Primary Contact Name</label>
              <input
                type="text"
                className="ag-input w-full"
                placeholder="e.g. Alastair Campbell"
                value={formData.primary_contact_name}
                onChange={(e) => setFormData({ ...formData, primary_contact_name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Contact Email</label>
              <input
                type="email"
                className="ag-input w-full"
                placeholder="alastair@verdant.example"
                value={formData.primary_contact_email}
                onChange={(e) => setFormData({ ...formData, primary_contact_email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Contact Phone</label>
              <input
                type="tel"
                className="ag-input w-full"
                placeholder="+44 131 496 0192"
                value={formData.primary_contact_phone}
                onChange={(e) => setFormData({ ...formData, primary_contact_phone: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Website URL</label>
            <input
              type="url"
              className="ag-input w-full"
              placeholder="https://verdant-highlands.example"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">Internal Confidential Notes</label>
            <textarea
              className="ag-textarea w-full"
              rows={3}
              placeholder="Internal compliance assessment, parent company structure, credit rating, etc."
              value={formData.internal_notes}
              onChange={(e) => setFormData({ ...formData, internal_notes: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t" style={{ borderColor: 'var(--ag-border-subtle)' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsCreateModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? 'Registering Entity...' : 'Register Organization'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Client Organization"
        message={`Are you certain you wish to delete "${deleteTarget?.legal_name}"? This action cannot be reversed.`}
        confirmText="Confirm Delete"
        type="danger"
      />
    </div>
  );
}
