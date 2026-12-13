import React from 'react';
import { Check, Clock, AlertCircle } from 'lucide-react';

/**
 * StepWizard — Multi-stage Carbon Assurance Lifecycle & Workflow Step Indicator
 * Displays completed, current/active, and upcoming stages with connecting bars.
 */
export default function StepWizard({
  steps = [],
  currentStepIndex = 0,
  onStepClick,
  className = '',
}) {
  if (!steps || steps.length === 0) return null;

  return (
    <div
      className={`ag-step-wizard ${className}`}
      style={{
        width: '100%',
        overflowX: 'auto',
        padding: '0.75rem 0.25rem',
        marginBottom: '1.5rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minWidth: `${steps.length * 120}px`,
          position: 'relative',
        }}
      >
        {steps.map((step, index) => {
          const isCompleted = index < currentStepIndex;
          const isCurrent = index === currentStepIndex;
          const isUpcoming = index > currentStepIndex;
          const isClickable = !!onStepClick;

          // Botanical status colors
          let circleBg = 'var(--ag-secondary-bg, #EDF2E8)';
          let circleBorder = 'var(--ag-border-default, #DDE7DA)';
          let circleColor = 'var(--ag-text-muted, #849387)';
          let titleColor = 'var(--ag-text-secondary, #65776A)';

          if (isCompleted) {
            circleBg = 'var(--ag-status-success-bg, #E4F3E7)';
            circleBorder = 'var(--ag-status-success, #2D8A57)';
            circleColor = 'var(--ag-status-success, #2D8A57)';
            titleColor = 'var(--ag-forest-green, #164B35)';
          } else if (isCurrent) {
            circleBg = 'var(--ag-forest-green, #164B35)';
            circleBorder = 'var(--ag-forest-green, #164B35)';
            circleColor = '#FFFFFF';
            titleColor = 'var(--ag-forest-green, #164B35)';
          }

          return (
            <div
              key={step.id || index}
              onClick={() => isClickable && onStepClick(index, step)}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
                cursor: isClickable ? 'pointer' : 'default',
                userSelect: 'none',
              }}
            >
              {/* Connector Bar before (except first) */}
              {index > 0 && (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '15px',
                    right: '50%',
                    width: '100%',
                    height: '2px',
                    backgroundColor: index <= currentStepIndex ? 'var(--ag-fresh-green, #5BA873)' : 'var(--ag-border-default, #DDE7DA)',
                    zIndex: 1,
                    transition: 'background-color var(--ag-transition-normal)',
                  }}
                />
              )}

              {/* Numbered / Icon Circle */}
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: circleBg,
                  border: `2px solid ${circleBorder}`,
                  color: circleColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  zIndex: 2,
                  boxShadow: isCurrent ? '0 2px 8px rgba(22, 75, 53, 0.25)' : 'none',
                  transition: 'all var(--ag-transition-normal)',
                }}
              >
                {isCompleted ? (
                  <Check size={16} strokeWidth={2.5} />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>

              {/* Step Label */}
              <div style={{ marginTop: '0.5rem', textAlign: 'center', padding: '0 4px' }}>
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: isCurrent ? 700 : isCompleted ? 600 : 500,
                    color: titleColor,
                    display: 'block',
                    lineHeight: 1.25,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {step.title || step.label}
                  {step.count !== undefined && (
                    <span
                      style={{
                        marginLeft: '5px',
                        padding: '1px 6px',
                        borderRadius: '9999px',
                        fontSize: '0.6875rem',
                        fontWeight: 600,
                        backgroundColor: isCurrent ? 'var(--ag-forest-green, #164B35)' : 'var(--ag-soft-mint, #E6F2E5)',
                        color: isCurrent ? '#FFFFFF' : 'var(--ag-forest-green, #164B35)',
                      }}
                    >
                      {step.count}
                    </span>
                  )}
                </span>

                {step.subtitle && (
                  <span
                    style={{
                      fontSize: '0.7rem',
                      color: 'var(--ag-text-muted, #849387)',
                      display: 'block',
                      marginTop: '2px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {step.subtitle}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
