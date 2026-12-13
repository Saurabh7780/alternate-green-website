import React from 'react';

export default function Select({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option...',
  required = false,
  error = null,
  helpText = null,
  disabled = false,
  style = {},
  ...props
}) {
  return (
    <div className="ag-form-group" style={style}>
      {label && (
        <label className={`ag-label ${required ? 'ag-label-required' : ''}`} htmlFor={name}>
          {label}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value ?? ''}
        onChange={onChange}
        disabled={disabled}
        className={`ag-select ${error ? 'ag-input-error' : ''}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => {
          const val = typeof opt === 'object' ? opt.value : opt;
          const lbl = typeof opt === 'object' ? opt.label : opt;
          return (
            <option key={val} value={val}>
              {lbl}
            </option>
          );
        })}
      </select>
      {error && <span className="ag-field-error">{error}</span>}
      {helpText && !error && <span className="ag-field-help">{helpText}</span>}
    </div>
  );
}
