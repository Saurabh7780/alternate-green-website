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
import { Eye, Trash2, Mail, Phone, Building, Calendar } from 'lucide-react';

export default function InquiryListPage() {
  const [inquiries, setInquiries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [inquiryToDelete, setInquiryToDelete] = useState(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [inquiryStatus, setInquiryStatus] = useState('new');
  const [adminNotes, setAdminNotes] = useState('');

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchInquiries = useCallback(async () => {
    setIsLoading(true);
    try {
      let query = '';
      if (statusFilter !== 'all') query = `?status=${statusFilter}`;
      const res = await api.get(`/api/v1/admin/inquiries${query}`);
      setInquiries(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch contact inquiries');
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, showError]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const openDetailModal = (inq) => {
    setSelectedInquiry(inq);
    setInquiryStatus(inq.status || 'new');
    setAdminNotes(inq.notes || '');
    setIsDetailOpen(true);
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    if (!selectedInquiry) return;

    setIsUpdatingStatus(true);
    try {
      await api.patch(`/api/v1/admin/inquiries/${selectedInquiry.id}/status`, {
        status: inquiryStatus,
        notes: adminNotes,
      });
      showSuccess(`Inquiry status updated to ${inquiryStatus}.`);
      setIsDetailOpen(false);
      fetchInquiries();
    } catch (err) {
      showError(err.message || 'Failed to update inquiry status');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!inquiryToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/inquiries/${inquiryToDelete.id}`);
      showSuccess('Inquiry deleted.');
      setInquiryToDelete(null);
      fetchInquiries();
    } catch (err) {
      showError(err.message || 'Failed to delete inquiry');
    } finally {
      setIsDeleting(false);
    }
  };

  const columns = [
    {
      key: 'name',
      label: 'Prospect / Client',
      render: (item) => (
        <div>
          <div style={{ fontWeight: 600, color: '#fff' }}>{item.name}</div>
          <span style={{ color: 'var(--ag-text-muted)', fontSize: '0.75rem' }}>
            {item.company ? `${item.company} &bull; ` : ''}{item.email}
          </span>
        </div>
      ),
    },
    {
      key: 'subject',
      label: 'Inquiry Subject / Area',
      render: (item) => item.subject || item.service_interest || 'General Inquiry',
    },
    {
      key: 'status',
      label: 'Status',
      width: '130px',
      render: (item) => <Badge status={item.status} />,
    },
    {
      key: 'created_at',
      label: 'Received Date',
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
            title="Review Inquiry"
          >
            <Eye size={15} />
          </button>
          {hasPermission('inquiries.manage') && (
            <button
              onClick={() => setInquiryToDelete(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
              title="Delete Inquiry"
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
          <h1 className="ag-h1">Client Inquiries & Contact Submissions</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Manage inbound corporate client consultations, verification inquiries, and carbon asset advisory leads.
          </p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={inquiries}
        isLoading={isLoading}
        filterSlot={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="ag-select"
            style={{ width: 160, height: 36, fontSize: '0.8125rem' }}
          >
            <option value="all">All Inquiries</option>
            <option value="new">New Inquiries</option>
            <option value="in_progress">In Progress</option>
            <option value="responded">Responded</option>
            <option value="archived">Archived</option>
          </select>
        }
        emptyTitle="No client inquiries received"
        emptyMessage="Public contact inquiries will appear here when submitted."
      />

      {/* Inquiry Detail Modal */}
      <Modal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title="Client Inquiry Details"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsDetailOpen(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={handleStatusUpdate} isLoading={isUpdatingStatus}>
              Save Inquiry Status
            </Button>
          </>
        }
      >
        {selectedInquiry && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem',
              backgroundColor: 'var(--ag-bg-surface-elevated)',
              borderRadius: 8,
              border: '1px solid var(--ag-border)',
            }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', color: '#fff', fontWeight: 700 }}>
                  {selectedInquiry.name}
                </h3>
                <span style={{ color: 'var(--ag-primary-text)', fontSize: '0.85rem' }}>
                  {selectedInquiry.company ? `Company: ${selectedInquiry.company}` : 'Private Inquirer'}
                </span>
              </div>
              <Badge status={selectedInquiry.status} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ag-text-muted)', fontSize: '0.85rem' }}>
                <Mail size={16} color="var(--ag-primary)" />
                <a href={`mailto:${selectedInquiry.email}`} style={{ color: '#fff' }}>
                  {selectedInquiry.email}
                </a>
              </div>
              {selectedInquiry.phone && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ag-text-muted)', fontSize: '0.85rem' }}>
                  <Phone size={16} color="var(--ag-primary)" />
                  <span>{selectedInquiry.phone}</span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ag-text-muted)', fontSize: '0.85rem' }}>
                <Calendar size={16} color="var(--ag-primary)" />
                <span>Received: {selectedInquiry.created_at ? selectedInquiry.created_at.substring(0, 16) : '—'}</span>
              </div>
            </div>

            {/* Inquiry Message */}
            <div>
              <label className="ag-label">Inquiry Message Body</label>
              <div style={{
                padding: '1rem',
                backgroundColor: 'var(--ag-bg-surface-elevated)',
                border: '1px solid var(--ag-border)',
                borderRadius: 8,
                fontSize: '0.9rem',
                color: 'var(--ag-text-main)',
                lineHeight: 1.7,
                whiteSpace: 'pre-wrap',
                maxHeight: 220,
                overflowY: 'auto',
              }}>
                {selectedInquiry.message || 'No written message provided.'}
              </div>
            </div>

            <hr style={{ borderColor: 'var(--ag-border)' }} />

            {/* Administrative Follow-Up Form */}
            <form onSubmit={handleStatusUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Select
                label="Update Inquiry Status"
                value={inquiryStatus}
                onChange={(e) => setInquiryStatus(e.target.value)}
                options={[
                  { value: 'new', label: 'New / Unreviewed' },
                  { value: 'in_progress', label: 'In Progress / Assigned' },
                  { value: 'responded', label: 'Responded / Consult Scheduled' },
                  { value: 'archived', label: 'Archived / Closed' },
                ]}
              />

              <Textarea
                label="Internal Follow-up Notes"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={3}
                placeholder="Log internal consultation date, proposal sent, or client feedback..."
              />
            </form>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!inquiryToDelete}
        onClose={() => setInquiryToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Delete Contact Inquiry"
        message={`Are you sure you want to delete inquiry from "${inquiryToDelete?.name}"?`}
      />
    </div>
  );
}
