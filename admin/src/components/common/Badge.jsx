import React from 'react';

export default function Badge({ status, text, customClass = '' }) {
  const norm = (status || text || '').toLowerCase().replace(/[^a-z0-9_]/g, '_');
  const label = text || status;

  return (
    <span className={`ag-badge ag-badge-${norm} ${customClass}`}>
      <span style={{
        width: 6,
        height: 6,
        borderRadius: '50%',
        backgroundColor: 'currentColor',
        display: 'inline-block'
      }} />
      {label}
    </span>
  );
}
