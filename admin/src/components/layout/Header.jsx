import React from 'react';
import { Menu, ExternalLink, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Badge from '../common/Badge';

export default function Header({ onMenuToggle }) {
  const { user } = useAuth();

  return (
    <header className="ag-header">
      <div className="ag-header-left">
        <button
          onClick={onMenuToggle}
          className="ag-btn-ghost"
          style={{ padding: 6, borderRadius: 6, display: 'inline-flex' }}
          title="Toggle Navigation"
        >
          <Menu size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--ag-text-muted)' }}>
            Welcome back, <strong style={{ color: '#fff' }}>{user?.name}</strong>
          </span>
          {user?.role && <Badge status={user.role} />}
        </div>
      </div>

      <div className="ag-header-actions">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="ag-btn ag-btn-secondary ag-btn-sm"
          title="Open Public Website in new tab"
        >
          <ExternalLink size={14} />
          <span>View Public Website</span>
        </a>
      </div>
    </header>
  );
}
