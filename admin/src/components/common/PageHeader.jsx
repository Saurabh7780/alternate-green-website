import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Breadcrumbs from './Breadcrumbs';

/**
 * PageHeader — Standardized Header for Enterprise Admin & Assurance Screens
 * Encapsulates breadcrumbs, title, explanatory subtitle, status pill, and action toolbar.
 */
export default function PageHeader({
  title,
  subtitle,
  badge,
  actions,
  backTo,
  onBack,
  breadcrumbs,
  className = '',
}) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (backTo) {
      navigate(backTo);
    } else {
      navigate(-1);
    }
  };

  return (
    <div
      className={`ag-page-header ${className}`}
      style={{
        marginBottom: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.65rem',
      }}
    >
      {/* Optional Breadcrumbs */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Title & Actions Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '240px' }}>
          {(backTo || onBack) && (
            <button
              type="button"
              onClick={handleBack}
              style={{
                width: 36,
                height: 36,
                borderRadius: 'var(--ag-radius-md, 10px)',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--ag-border-default, #DDE7DA)',
                color: 'var(--ag-forest-green, #164B35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all var(--ag-transition-fast)',
                boxShadow: 'var(--ag-shadow-xs)',
              }}
              title="Go Back"
            >
              <ArrowLeft size={16} />
            </button>
          )}

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <h1
                style={{
                  fontSize: '1.85rem',
                  fontWeight: 700,
                  color: 'var(--ag-forest-green, #164B35)',
                  margin: 0,
                  lineHeight: 1.25,
                  letterSpacing: '-0.025em',
                }}
              >
                {title}
              </h1>
              {badge}
            </div>

            {subtitle && (
              <p
                style={{
                  margin: '0.35rem 0 0 0',
                  fontSize: '0.88rem',
                  color: 'var(--ag-text-secondary, #65776A)',
                  lineHeight: 1.5,
                  maxWidth: '820px',
                }}
              >
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Action Toolbar */}
        {actions && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              flexWrap: 'wrap',
            }}
          >
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
