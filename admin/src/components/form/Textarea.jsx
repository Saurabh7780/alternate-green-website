import React from 'react';

export default function Textarea({
  label,
  name,
  value,
  onChange,
  placeholder = '',
  rows = 4,
  required = false,
  error = null,
  helpText = null,
  disabled = false,
  maxLength = null,
  style = {},
  ...props
}) {
  return (
    <div className="ag-form-group" style={style}>
      {label && (
        <label className={`ag-label ${required ? 'ag-label-required' : ''}`} htmlFor={name}>
          <span>{label}</span>
          {maxLength && (
            <span style={{ fontSize: '0.75rem', color: 'var(--ag-text-dim)', fontWeight: 400 }}>
              {(value || '').length}/{maxLength}
            </span>
          )}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        value={value ?? ''}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        maxLength={maxLength}
        className={`ag-textarea ${error ? 'ag-input-error' : ''}`}
        {...props}
      />
      {error && <span className="ag-field-error">{error}</span>}
      {helpText && !error && <span className="ag-field-help">{helpText}</span>}
    </div>
  );
}
