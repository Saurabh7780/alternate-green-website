import React from 'react';

/**
 * Tabs — Enterprise segmented / pill tab switcher
 * Used in project workspaces, audit modules, and filter bars.
 */
export default function Tabs({
  tabs = [],
  activeTab,
  onChange,
  variant = 'pill', // 'pill' | 'underline'
  className = '',
}) {
  if (!tabs || tabs.length === 0) return null;

  return (
    <div
      className={`ag-tabs-wrapper ${className}`}
      style={{
        borderBottom: variant === 'underline' ? '1px solid var(--ag-border, #294037)' : 'none',
        marginBottom: '1.25rem',
        overflowX: 'auto',
      }}
    >
      <div
        role="tablist"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: variant === 'pill' ? '0.35rem' : '1.5rem',
          backgroundColor: variant === 'pill' ? 'rgba(11, 23, 20, 0.75)' : 'transparent',
          padding: variant === 'pill' ? '4px' : '0',
          borderRadius: variant === 'pill' ? 'var(--ag-radius-md, 8px)' : '0',
          border: variant === 'pill' ? '1px solid var(--ag-border, #294037)' : 'none',
        }}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          const Icon = tab.icon;

          if (variant === 'underline') {
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => onChange(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.65rem 0.25rem',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: `2px solid ${isActive ? 'var(--ag-primary, #20B486)' : 'transparent'}`,
                  color: isActive ? 'var(--ag-text, #F4F7F5)' : 'var(--ag-text-secondary, #A6B7AF)',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '0.8125rem',
                  cursor: 'pointer',
                  transition: 'all var(--ag-transition-fast)',
                  marginBottom: '-1px',
                  whiteSpace: 'nowrap',
                }}
              >
                {Icon && <Icon size={15} style={{ color: isActive ? 'var(--ag-highlight, #8BE0B8)' : 'currentColor' }} />}
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '1px 6px',
                      borderRadius: '9999px',
                      backgroundColor: isActive ? 'var(--ag-primary-alpha-20)' : 'rgba(41, 64, 55, 0.6)',
                      color: isActive ? 'var(--ag-highlight)' : 'var(--ag-muted)',
                    }}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          }

          // Pill variant (Default)
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.45rem 0.85rem',
                backgroundColor: isActive ? 'var(--ag-card, #172720)' : 'transparent',
                border: `1px solid ${isActive ? 'var(--ag-border, #294037)' : 'transparent'}`,
                borderRadius: 'var(--ag-radius-sm, 6px)',
                color: isActive ? 'var(--ag-text, #F4F7F5)' : 'var(--ag-text-secondary, #A6B7AF)',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.8125rem',
                cursor: 'pointer',
                transition: 'all var(--ag-transition-fast)',
                boxShadow: isActive ? 'var(--ag-shadow-xs)' : 'none',
                whiteSpace: 'nowrap',
              }}
            >
              {Icon && <Icon size={14} style={{ color: isActive ? 'var(--ag-highlight, #8BE0B8)' : 'currentColor' }} />}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '1px 6px',
                    borderRadius: '9999px',
                    backgroundColor: isActive ? 'var(--ag-primary-alpha-20)' : 'rgba(41, 64, 55, 0.6)',
                    color: isActive ? 'var(--ag-highlight)' : 'var(--ag-muted)',
                  }}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
