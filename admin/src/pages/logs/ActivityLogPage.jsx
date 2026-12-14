import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import { Eye, Shield, History } from 'lucide-react';

export default function ActivityLogPage() {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionFilter, setActionFilter] = useState('all');
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalItems: 0, perPage: 25 });
  const [selectedLog, setSelectedLog] = useState(null);

  const { showError } = useNotification();

  const fetchLogs = useCallback(async (page = 1, action = actionFilter) => {
    setIsLoading(true);
    try {
      let query = `?page=${page}&per_page=25`;
      if (action !== 'all') query += `&action=${action}`;

      const res = await api.get(`/api/v1/admin/logs${query}`);
      setLogs(res?.data || []);
      if (res?.meta) {
        setPagination({
          currentPage: res.meta.page,
          totalPages: res.meta.total_pages,
          totalItems: res.meta.total,
          perPage: res.meta.per_page,
        });
      }
    } catch (err) {
      showError(err.message || 'Failed to fetch activity logs');
    } finally {
      setIsLoading(false);
    }
  }, [actionFilter, showError]);

  useEffect(() => {
    fetchLogs(1, actionFilter);
  }, [fetchLogs, actionFilter]);

  const columns = [
    {
      key: 'created_at',
      label: 'Timestamp',
      width: '160px',
      render: (item) => (
        <span className="ag-mono" style={{ color: 'var(--ag-text-muted)', fontSize: '0.75rem' }}>
          {item.created_at || '—'}
        </span>
      ),
    },
    {
      key: 'admin_name',
      label: 'Administrator',
      render: (item) => (
        <strong style={{ color: 'var(--ag-text-primary, #19372A)' }}>{item.admin_name || `Admin #${item.admin_id || 'System'}`}</strong>
      ),
    },
    {
      key: 'action',
      label: 'Action Event',
      render: (item) => <Badge text={item.action} />,
    },
    {
      key: 'entity_type',
      label: 'Entity Target',
      render: (item) => (
        <span style={{ color: 'var(--ag-text-secondary, #65776A)', fontSize: '0.8rem' }}>
          {item.entity_type} {item.entity_id ? `(#${item.entity_id})` : ''}
        </span>
      ),
    },
    {
      key: 'ip_address',
      label: 'IP Address',
      width: '120px',
      render: (item) => <span className="ag-mono">{item.ip_address || '—'}</span>,
    },
    {
      key: 'actions',
      label: 'Details',
      width: '70px',
      align: 'right',
      render: (item) => (
        <button
          onClick={() => setSelectedLog(item)}
          className="ag-btn-ghost"
          style={{ padding: 6, borderRadius: 4 }}
          title="Inspect Payload"
        >
          <Eye size={15} />
        </button>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="ag-h1">System Audit & Activity Logs</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Immutable forensic audit trail recording authentication attempts, content alterations, and system changes.
          </p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={logs}
        isLoading={isLoading}
        pagination={{
          currentPage: pagination.currentPage,
          totalPages: pagination.totalPages,
          totalItems: pagination.totalItems,
          perPage: pagination.perPage,
          onPageChange: (p) => fetchLogs(p),
        }}
        emptyTitle="No activity logs registered"
        emptyMessage="Security events and administrator actions will be recorded here."
      />

      {/* Log Details Modal */}
      <Modal
        isOpen={!!selectedLog}
        onClose={() => setSelectedLog(null)}
        title={`Audit Event: ${selectedLog?.action}`}
        size="lg"
        footer={
          <Button variant="secondary" onClick={() => setSelectedLog(null)}>
            Dismiss
          </Button>
        }
      >
        {selectedLog && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div><strong>Actor:</strong> {selectedLog.admin_name} (ID: {selectedLog.admin_id})</div>
              <div><strong>IP Address:</strong> {selectedLog.ip_address}</div>
              <div><strong>Target:</strong> {selectedLog.entity_type} {selectedLog.entity_id ? `(#${selectedLog.entity_id})` : ''}</div>
              <div><strong>Timestamp:</strong> {selectedLog.created_at}</div>
            </div>

            <div>
              <label className="ag-label">Raw Action Payload / Diff</label>
              <pre className="ag-mono" style={{
                backgroundColor: '#050a09',
                padding: '1rem',
                borderRadius: 8,
                border: '1px solid var(--ag-border)',
                color: '#34d399',
                fontSize: '0.8rem',
                overflowX: 'auto',
                maxHeight: 300,
              }}>
                {typeof selectedLog.details === 'object'
                  ? JSON.stringify(selectedLog.details, null, 2)
                  : selectedLog.details || 'No structured diff captured.'}
              </pre>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
