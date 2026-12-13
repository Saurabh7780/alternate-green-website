import React from 'react';

export default function Switch({
  label,
  name,
  checked,
  onChange,
  disabled = false,
  description = null,
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', margin: '0.75rem 0' }}>
      <div>
        <label
          htmlFor={name}
          style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ag-text-primary, #19372A)', cursor: disabled ? 'not-allowed' : 'pointer' }}
        >
          {label}
        </label>
        {description && (
          <p style={{ fontSize: '0.75rem', color: 'var(--ag-text-muted, #849387)', marginTop: 2 }}>{description}</p>
        )}
      </div>

      <button
        type="button"
        id={name}
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        style={{
          width: 44,
          height: 24,
          borderRadius: 9999,
          backgroundColor: checked ? 'var(--ag-forest-green, #164B35)' : 'var(--ag-border-default, #DDE7DA)',
          border: '1px solid',
          borderColor: checked ? 'var(--ag-forest-green, #164B35)' : 'var(--ag-border-default, #DDE7DA)',
          position: 'relative',
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 2,
            left: checked ? 22 : 2,
            width: 18,
            height: 18,
            borderRadius: '50%',
            backgroundColor: '#fff',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
            transition: 'left 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
      </button>
    </div>
  );
}
