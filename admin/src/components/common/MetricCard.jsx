import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/**
 * MetricCard — Classic Glassmorphism Carbon Assurance KPI Widget
 * Translucent frosted glass card, subtle blur, delicate botanical borders,
 * deep forest green numbers, and refined status pills.
 */
export default function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = 'default', // 'default' | 'success' | 'warning' | 'danger' | 'info'
  badgeText,
  badgeType,
  linkTo,
  linkLabel = 'View details',
  onClick,
  className = '',
  loading = false,
}) {
  const variantStyles = {
    default: {
      border: 'var(--ag-glass-border, rgba(255, 255, 255, 0.85))',
      borderSubtle: 'var(--ag-glass-border-subtle, rgba(23, 100, 72, 0.10))',
      iconBg: 'rgba(23, 100, 72, 0.08)',
      iconColor: 'var(--ag-forest-green, #123D2E)',
    },
    success: {
      border: 'rgba(37, 132, 91, 0.35)',
      borderSubtle: 'rgba(37, 132, 91, 0.18)',
      iconBg: 'var(--ag-status-success-bg, rgba(37, 132, 91, 0.12))',
      iconColor: 'var(--ag-status-success, #25845B)',
    },
    warning: {
      border: 'rgba(201, 130, 36, 0.35)',
      borderSubtle: 'rgba(201, 130, 36, 0.18)',
      iconBg: 'var(--ag-status-warning-bg, rgba(201, 130, 36, 0.12))',
      iconColor: 'var(--ag-status-warning, #C98224)',
    },
    danger: {
      border: 'rgba(201, 76, 76, 0.35)',
      borderSubtle: 'rgba(201, 76, 76, 0.18)',
      iconBg: 'var(--ag-status-danger-bg, rgba(201, 76, 76, 0.12))',
      iconColor: 'var(--ag-status-danger, #C94C4C)',
    },
    info: {
      border: 'rgba(43, 122, 168, 0.35)',
      borderSubtle: 'rgba(43, 122, 168, 0.18)',
      iconBg: 'var(--ag-status-info-bg, rgba(43, 122, 168, 0.12))',
      iconColor: 'var(--ag-status-info, #2B7AA8)',
    },
  };

  const v = variantStyles[variant] || variantStyles.default;

  const content = (
    <div
      className={`ag-metric-card ${className}`}
      onClick={onClick}
      style={{
        backgroundColor: 'var(--ag-glass-card, rgba(255, 255, 255, 0.78))',
        backdropFilter: 'var(--ag-glass-blur, blur(16px))',
        WebkitBackdropFilter: 'var(--ag-glass-blur, blur(16px))',
        border: `1px solid ${v.borderSubtle}`,
        borderRadius: 'var(--ag-radius-xl, 18px)',
        padding: '1.25rem 1.45rem',
        boxShadow: 'var(--ag-glass-shadow-md, 0 8px 28px rgba(18, 61, 46, 0.055))',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '136px',
        transition: 'transform var(--ag-transition-normal), border-color var(--ag-transition-fast), box-shadow var(--ag-transition-normal)',
        cursor: linkTo || onClick ? 'pointer' : 'default',
      }}
    >
      {/* Top Header Row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.75rem' }}>
        <div>
          <span
            style={{
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: 'var(--ag-text-secondary, #586B60)',
              display: 'block',
              lineHeight: 1.3,
            }}
          >
            {title}
          </span>
          {subtitle && (
            <span style={{ fontSize: '0.75rem', color: 'var(--ag-text-muted, #84958A)', display: 'block', marginTop: '2px' }}>
              {subtitle}
            </span>
          )}
        </div>

        {Icon && (
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 'var(--ag-radius-md, 10px)',
              backgroundColor: v.iconBg,
              color: v.iconColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.85)',
              border: `1px solid ${v.borderSubtle}`,
            }}
          >
            <Icon size={19} />
          </div>
        )}
      </div>

      {/* Value & Trend / Badge Row */}
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', marginTop: 'auto' }}>
        <div style={{ fontSize: '1.95rem', fontWeight: 700, color: 'var(--ag-forest-green, #123D2E)', lineHeight: 1, letterSpacing: '-0.025em', fontVariantNumeric: 'tabular-nums' }}>
          {loading ? (
            <span style={{ opacity: 0.35, fontSize: '1.25rem' }}>•••</span>
          ) : (
            value ?? '0'
          )}
        </div>

        {badgeText && (
          <span
            style={{
              fontSize: '0.725rem',
              fontWeight: 600,
              padding: '3px 9px',
              borderRadius: '9999px',
              backgroundColor:
                badgeType === 'danger'
                  ? 'var(--ag-status-danger-bg, rgba(201, 76, 76, 0.12))'
                  : badgeType === 'warning'
                  ? 'var(--ag-status-warning-bg, rgba(201, 130, 36, 0.12))'
                  : 'rgba(23, 100, 72, 0.08)',
              color:
                badgeType === 'danger'
                  ? 'var(--ag-status-danger, #C94C4C)'
                  : badgeType === 'warning'
                  ? 'var(--ag-status-warning, #C98224)'
                  : 'var(--ag-forest-green, #123D2E)',
              border: `1px solid ${
                badgeType === 'danger'
                  ? 'var(--ag-status-danger-border, rgba(201, 76, 76, 0.28))'
                  : badgeType === 'warning'
                  ? 'var(--ag-status-warning-border, rgba(201, 130, 36, 0.28))'
                  : 'rgba(23, 100, 72, 0.14)'
              }`,
              backdropFilter: 'blur(4px)',
            }}
          >
            {badgeText}
          </span>
        )}
      </div>

      {linkTo && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--ag-forest-green, #123D2E)', fontWeight: 600 }}>
          <span>{linkLabel}</span>
          <ArrowUpRight size={13} />
        </div>
      )}
    </div>
  );

  if (linkTo) {
    return (
      <Link to={linkTo} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        {content}
      </Link>
    );
  }

  return content;
}
