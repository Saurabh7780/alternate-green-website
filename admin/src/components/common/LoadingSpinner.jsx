import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ size = 20, color = 'var(--ag-primary)', text = null }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--ag-text-muted)' }}>
      <Loader2 size={size} color={color} className="ag-spinner" />
      {text && <span style={{ fontSize: '0.85rem' }}>{text}</span>}
    </div>
  );
}

export function LoadingScreen({ message = 'Loading administration data...' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '50vh',
      gap: '1rem',
    }}>
      <Loader2 size={36} color="var(--ag-primary)" className="ag-spinner" />
      <p style={{ color: 'var(--ag-text-muted)', fontSize: '0.9rem' }}>{message}</p>
    </div>
  );
}
