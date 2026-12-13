import React from 'react';
import { FolderOpen } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  icon = null,
  title = 'No records found',
  message = 'There are no items to display matching the current criteria.',
  actionLabel = null,
  onAction = null,
}) {
  return (
    <div style={{
      padding: '3.5rem 1.5rem',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--ag-surface-mint, #EAF3E8)',
      borderRadius: 'var(--ag-radius-lg, 12px)',
      border: '1px dashed var(--ag-border-default, #DDE7DA)',
    }}>
      <div style={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1rem',
        color: 'var(--ag-forest-green, #164B35)',
        boxShadow: 'var(--ag-shadow-xs)',
      }}>
        {icon || <FolderOpen size={24} />}
      </div>
      <h4 style={{ color: 'var(--ag-forest-green, #164B35)', fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>
        {title}
      </h4>
      <p style={{ color: 'var(--ag-text-secondary, #65776A)', fontSize: '0.85rem', maxWidth: 400, marginBottom: actionLabel ? '1.25rem' : 0 }}>
        {message}
      </p>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
