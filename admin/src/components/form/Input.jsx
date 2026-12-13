import React from 'react';

export default function Input({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  error = null,
  helpText = null,
  disabled = false,
  prefix = null,
  suffix = null,
  autoComplete = 'off',
  style = {},
  ...props
}) {
  return (
    <div className="ag-form-group" style={style}>
      {label && (
        <label className={`ag-label ${required ? 'ag-label-required' : ''}`} htmlFor={name}>
          <span>{label}</span>
          {suffix}
        </label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {prefix && (
          <span style={{ position: 'absolute', left: 10, color: 'var(--ag-text-dim)', fontSize: '0.85rem' }}>
            {prefix}
          </span>
        )}
        <input
          id={name}
          name={name}
          type={type}
          value={value ?? ''}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          className={`ag-input ${error ? 'ag-input-error' : ''}`}
          style={{ paddingLeft: prefix ? '2.2rem' : undefined }}
          {...props}
        />
      </div>
      {error && <span className="ag-field-error">{error}</span>}
      {helpText && !error && <span className="ag-field-help">{helpText}</span>}
    </div>
  );
}
