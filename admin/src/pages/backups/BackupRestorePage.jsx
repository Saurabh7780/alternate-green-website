import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import DataTable from '../../components/common/DataTable';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Database, Download, Plus, HardDrive, RefreshCw, Server, AlertCircle } from 'lucide-react';

export default function BackupRestorePage() {
  const [backups, setBackups] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  const { showSuccess, showError } = useNotification();

  const fetchBackups = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/backups');
      setBackups(res?.data?.backups || []);
    } catch (err) {
      showError(err.message || 'Failed to list backup archives');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchBackups();
  }, [fetchBackups]);

  const handleCreateBackup = async () => {
    setIsCreating(true);
    try {
      const res = await api.post('/api/v1/admin/backups/create', {});
      showSuccess(res?.message || 'Database snapshot created successfully.');
      fetchBackups();
    } catch (err) {
      showError(err.message || 'Failed to create database snapshot');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDownload = async (item) => {
    try {
      const res = await api.get(`/api/v1/admin/backups/${item.id}/download`);
      if (res?.data?.content) {
        const blob = new Blob([res.data.content], { type: 'application/sql' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = res.data.filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        showSuccess(`Downloaded ${res.data.filename}`);
      }
    } catch (err) {
      showError('Failed to download backup file');
    }
  };

  const columns = [
    {
      header: 'Backup Archive',
      accessor: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: '#F0FDF4',
              color: '#158F4D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Database size={17} />
          </div>
          <div>
            <div style={{ fontWeight: 600, color: '#172A22', fontFamily: 'monospace' }}>
              {row.filename}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#78857E' }}>
              Full SQL Database Dump (All 18 tables + seeds)
            </div>
          </div>
        </div>
      ),
    },
    {
      header: 'Archive Size',
      accessor: (row) => (
        <span style={{ fontWeight: 500, color: '#172A22' }}>{row.size_formatted}</span>
      ),
    },
    {
      header: 'Timestamp',
      accessor: (row) => (
        <span style={{ fontSize: '0.85rem', color: '#78857E' }}>{row.created_at}</span>
      ),
    },
    {
      header: 'Actions',
      accessor: (row) => (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant="outline" size="sm" onClick={() => handleDownload(row)}>
            <Download size={14} /> Download SQL
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="ag-page-container">
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Backup & System Snapshots</h1>
          <p className="ag-page-subtitle">
            Generate on-demand database snapshots, download SQL archives, and ensure disaster recovery readiness on Hostinger Premium hosting.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="primary" onClick={handleCreateBackup} disabled={isCreating}>
            <Plus size={16} /> {isCreating ? 'Generating SQL...' : 'Create Database Snapshot'}
          </Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', margin: '1.2rem 0' }}>
        <div style={{ padding: '1rem 1.25rem', borderRadius: 8, background: '#FFF', border: '1px solid #E7ECE8', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Server size={28} color="#158F4D" />
          <div>
            <div style={{ fontSize: '0.85rem', color: '#78857E' }}>Storage Target</div>
            <div style={{ fontWeight: 600, color: '#172A22' }}>backend/storage/backups/</div>
          </div>
        </div>

        <div style={{ padding: '1rem 1.25rem', borderRadius: 8, background: '#FFF', border: '1px solid #E7ECE8', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <HardDrive size={28} color="#429C95" />
          <div>
            <div style={{ fontSize: '0.85rem', color: '#78857E' }}>Available Snapshots</div>
            <div style={{ fontWeight: 600, color: '#172A22' }}>{backups.length} archives recorded</div>
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={backups}
        isLoading={isLoading}
        emptyMessage="No backup snapshots found. Click 'Create Database Snapshot' to generate your first backup."
      />

      <div style={{ marginTop: '2rem', padding: '1rem 1.25rem', borderRadius: 8, background: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', gap: '0.75rem' }}>
        <AlertCircle size={20} color="#64748B" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.5 }}>
          <strong>Hostinger Production Recommendation:</strong> Database backups can also be scheduled via Hostinger's Cron Jobs panel by running:
          <code style={{ display: 'block', margin: '0.4rem 0', padding: '0.4rem 0.6rem', background: '#FFF', borderRadius: 4, border: '1px solid #CBD5E1' }}>
            /usr/bin/php /home/username/public_html/api/v1/bin/backup.php
          </code>
          Never commit SQL dump archives containing client confidential GHG data or credentials to public Git repositories.
        </div>
      </div>
    </div>
  );
}

