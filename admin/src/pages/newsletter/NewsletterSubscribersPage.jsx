import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import DataTable from '../../components/common/DataTable';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { Mail, Download, Trash2, CheckCircle2, UserCheck } from 'lucide-react';

export default function NewsletterSubscribersPage() {
  const [subscribers, setSubscribers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [subscriberToDelete, setSubscriberToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const { showSuccess, showError } = useNotification();

  const fetchSubscribers = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/newsletter');
      setSubscribers(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch subscribers');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchSubscribers();
  }, [fetchSubscribers]);

  const handleDelete = async () => {
    if (!subscriberToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/newsletter/${subscriberToDelete.id}`);
      showSuccess(`Subscriber ${subscriberToDelete.email} removed.`);
      setSubscriberToDelete(null);
      fetchSubscribers();
    } catch (err) {
      showError(err.message || 'Failed to delete subscriber');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExportCSV = () => {
    setIsExporting(true);
    try {
      const headers = ['ID', 'Email', 'Status', 'Source', 'Subscribed At'];
      const rows = subscribers.map((s) => [
        s.id,
        `"${s.email}"`,
        s.status,
        `"${s.source || 'website'}"`,
        `"${s.subscribed_at || s.created_at}"`,
      ]);

      const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `alternate_green_newsletter_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showSuccess(`Exported ${subscribers.length} subscribers to CSV.`);
    } catch (err) {
      showError('Failed to generate CSV export.');
    } finally {
      setIsExporting(false);
    }
  };

  const filteredSubscribers = subscribers.filter((s) => {
    const q = search.toLowerCase();
    return s.email && s.email.toLowerCase().includes(q);
  });

  const columns = [
    {
      header: 'Subscriber Email',
      accessor: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: '#E8F5E9',
              color: '#158F4D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Mail size={15} />
          </div>
          <span style={{ fontWeight: 600, color: 'var(--ag-text-primary, #172A22)' }}>
            {row.email}
          </span>
        </div>
      ),
    },
    {
      header: 'Channel / Source',
      accessor: (row) => (
        <span style={{ fontSize: '0.85rem', color: 'var(--ag-text-secondary, #4B5A52)', textTransform: 'capitalize' }}>
          {row.source || 'Website Footer'}
        </span>
      ),
    },
    {
      header: 'Status',
      accessor: (row) => (
        <Badge variant={row.status === 'subscribed' ? 'success' : 'neutral'}>
          {row.status || 'Subscribed'}
        </Badge>
      ),
    },
    {
      header: 'Subscribed Date',
      accessor: (row) => (
        <span style={{ fontSize: '0.85rem', color: 'var(--ag-text-muted, #78857E)' }}>
          {row.subscribed_at || row.created_at || '—'}
        </span>
      ),
    },
    {
      header: 'Actions',
      accessor: (row) => (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSubscriberToDelete(row)}
            title="Remove subscriber"
          >
            <Trash2 size={15} color="var(--ag-error, #D32F2F)" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="ag-page-container">
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Newsletter Subscribers</h1>
          <p className="ag-page-subtitle">
            Manage inbound subscribers to the Alternate Green carbon intelligence insights digest.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="outline" onClick={handleExportCSV} disabled={subscribers.length === 0 || isExporting}>
            <Download size={16} /> Export to CSV
          </Button>
        </div>
      </div>

      <div style={{ margin: '1rem 0' }}>
        <input
          type="text"
          className="ag-input"
          placeholder="Filter subscribers by email address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 360 }}
        />
      </div>

      <DataTable
        columns={columns}
        data={filteredSubscribers}
        isLoading={isLoading}
        emptyMessage="No newsletter subscribers recorded yet."
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!subscriberToDelete}
        onClose={() => setSubscriberToDelete(null)}
        onConfirm={handleDelete}
        title="Remove Subscriber"
        message={`Are you sure you want to remove "${subscriberToDelete?.email}" from the newsletter subscription registry?`}
        confirmText="Remove"
        variant="danger"
        isLoading={isDeleting}
      />
    </div>
  );
}

