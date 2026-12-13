import React from 'react';

/**
 * StatusBadge — Enterprise Carbon Assurance & CMS Status Indicator
 * Maps domain statuses to curated colors, dots, and accessible labels.
 */

const STATUS_CONFIGS = {
  // Published / Approved / Completed / Closed (Success Green)
  published: { label: 'Published', type: 'success' },
  active: { label: 'Active', type: 'success' },
  approved: { label: 'Approved', type: 'success' },
  issued: { label: 'Issued', type: 'success' },
  closed: { label: 'Closed', type: 'success' },
  resolved: { label: 'Resolved', type: 'success' },
  hired: { label: 'Hired', type: 'success' },

  // In-Progress / Under Review / Audit / Scheduled (Info Blue)
  in_progress: { label: 'In Progress', type: 'info' },
  under_review: { label: 'Under Review', type: 'info' },
  site_visit: { label: 'Site Assessment', type: 'info' },
  desk_review: { label: 'Desk Review', type: 'info' },
  scheduled: { label: 'Scheduled', type: 'info' },
  interview_scheduled: { label: 'Interview Scheduled', type: 'info' },
  open: { label: 'Open', type: 'info' },

  // Pending Review / Client Action / Draft (Warning Amber)
  draft: { label: 'Draft', type: 'warning' },
  pending: { label: 'Pending', type: 'warning' },
  pending_review: { label: 'Pending Review', type: 'warning' },
  client_responded: { label: 'Client Responded', type: 'warning' },
  revisions_requested: { label: 'Revisions Requested', type: 'warning' },
  unread: { label: 'Unread', type: 'warning' },
  submitted: { label: 'Submitted', type: 'warning' },

  // Critical / Overdue / Rejected / Blocked (Danger Red)
  overdue: { label: 'Overdue', type: 'danger' },
  rejected: { label: 'Rejected', type: 'danger' },
  suspended: { label: 'Suspended', type: 'danger' },
  critical: { label: 'Critical Finding', type: 'danger' },

  // Non-Conformity / Finding Types (CAR/CL/FAR/NIR)
  car: { label: 'CAR (Corrective Action)', type: 'danger' },
  cl: { label: 'CL (Clarification)', type: 'warning' },
  far: { label: 'FAR (Forward Action)', type: 'info' },
  nir: { label: 'NIR (Non-Conformity)', type: 'danger' },

  // Archived / Inactive (Neutral Gray)
  archived: { label: 'Archived', type: 'neutral' },
  inactive: { label: 'Inactive', type: 'neutral' },
};

export default function StatusBadge({ status, text, type: customType, size = 'md', className = '' }) {
  const normKey = String(status || text || '').toLowerCase().replace(/[^a-z0-9_]/g, '_');
  const matched = STATUS_CONFIGS[normKey] || {};

  const resolvedLabel = text || matched.label || status || 'Unknown';
  const resolvedType = customType || matched.type || 'neutral';

  const typeStyles = {
    success: {
      backgroundColor: 'var(--ag-status-success-bg, #E4F3E7)',
      color: 'var(--ag-status-success, #2D8A57)',
      borderColor: 'var(--ag-status-success-border, rgba(45, 138, 87, 0.25))',
      dotColor: 'var(--ag-status-success, #2D8A57)',
    },
    info: {
      backgroundColor: 'var(--ag-status-info-bg, #E5F0F8)',
      color: 'var(--ag-status-info, #3478A5)',
      borderColor: 'var(--ag-status-info-border, rgba(52, 120, 165, 0.25))',
      dotColor: 'var(--ag-status-info, #3478A5)',
    },
    warning: {
      backgroundColor: 'var(--ag-status-warning-bg, #FFF1D5)',
      color: 'var(--ag-status-warning, #B7791F)',
      borderColor: 'var(--ag-status-warning-border, rgba(183, 121, 31, 0.25))',
      dotColor: 'var(--ag-status-warning, #B7791F)',
    },
    danger: {
      backgroundColor: 'var(--ag-status-danger-bg, #FCE8E6)',
      color: 'var(--ag-status-danger, #C94F4F)',
      borderColor: 'var(--ag-status-danger-border, rgba(201, 79, 79, 0.25))',
      dotColor: 'var(--ag-status-danger, #C94F4F)',
    },
    neutral: {
      backgroundColor: 'var(--ag-secondary-bg, #EDF2E8)',
      color: 'var(--ag-text-secondary, #65776A)',
      borderColor: 'var(--ag-border-default, #DDE7DA)',
      dotColor: 'var(--ag-text-muted, #849387)',
    },
  };

  const style = typeStyles[resolvedType] || typeStyles.neutral;
  const isSmall = size === 'sm';

  return (
    <span
      className={`ag-status-badge ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isSmall ? '0.35rem' : '0.45rem',
        padding: isSmall ? '2px 7px' : '3px 10px',
        fontSize: isSmall ? '0.7rem' : '0.75rem',
        fontWeight: 600,
        borderRadius: '9999px',
        lineHeight: 1.25,
        backgroundColor: style.backgroundColor,
        color: style.color,
        border: `1px solid ${style.borderColor}`,
        textTransform: 'none',
        letterSpacing: '0.01em',
        whiteSpace: 'nowrap',
      }}
      role="status"
    >
      <span
        aria-hidden="true"
        style={{
          width: isSmall ? 5 : 6,
          height: isSmall ? 5 : 6,
          borderRadius: '50%',
          backgroundColor: style.dotColor,
          display: 'inline-block',
          boxShadow: `0 0 6px ${style.dotColor}`,
        }}
      />
      {resolvedLabel}
    </span>
  );
}
