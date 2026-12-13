import React from 'react';

/**
 * LoadingSkeleton — Shimmer Loading Placeholder Components
 * Provides visual feedback while assurance tables, project cards, or metrics are loading.
 */

export function SkeletonLine({ width = '100%', height = '16px', className = '', style = {} }) {
  return (
    <div
      className={`ag-skeleton ${className}`}
      style={{
        width,
        height,
        borderRadius: 'var(--ag-radius-xs, 4px)',
        backgroundColor: 'var(--ag-secondary-bg, #EDF2E8)',
        ...style,
      }}
    />
  );
}

export function SkeletonCard({ height = '140px', className = '' }) {
  return (
    <div
      className={`ag-skeleton-card ${className}`}
      style={{
        height,
        backgroundColor: 'var(--ag-card-bg, #FFFFFF)',
        border: '1px solid var(--ag-border-default, #DDE7DA)',
        borderRadius: 'var(--ag-radius-xl, 16px)',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: 'var(--ag-shadow-sm, 0 2px 6px rgba(25, 55, 42, 0.04))',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <SkeletonLine width="45%" height="14px" />
        <SkeletonLine width="32px" height="32px" style={{ borderRadius: '8px' }} />
      </div>
      <div>
        <SkeletonLine width="30%" height="28px" style={{ marginBottom: '8px' }} />
        <SkeletonLine width="60%" height="12px" />
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5, cols = 4, className = '' }) {
  return (
    <div
      className={`ag-skeleton-table ${className}`}
      style={{
        backgroundColor: 'var(--ag-card-bg, #FFFFFF)',
        border: '1px solid var(--ag-border-default, #DDE7DA)',
        borderRadius: 'var(--ag-radius-xl, 16px)',
        overflow: 'hidden',
        padding: '1rem',
        boxShadow: 'var(--ag-shadow-sm, 0 2px 6px rgba(25, 55, 42, 0.04))',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--ag-border-default, #DDE7DA)' }}>
        {Array.from({ length: cols }).map((_, i) => (
          <SkeletonLine key={i} width={`${100 / cols}%`} height="18px" />
        ))}
      </div>

      {/* Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', paddingTop: '1rem' }}>
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} style={{ display: 'flex', gap: '1rem' }}>
            {Array.from({ length: cols }).map((_, c) => (
              <SkeletonLine key={c} width={`${100 / cols}%`} height="15px" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default {
  Line: SkeletonLine,
  Card: SkeletonCard,
  Table: SkeletonTable,
};
