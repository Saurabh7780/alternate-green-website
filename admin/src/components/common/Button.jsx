import React from 'react';
import LoadingSpinner from './LoadingSpinner';

export default function Button({
  children,
  type = 'button',
  variant = 'primary', // primary | secondary | outline | danger | ghost
  size = 'md', // sm | md | lg
  isLoading = false,
  disabled = false,
  icon = null,
  onClick,
  className = '',
  style = {},
  ...props
}) {
  const sizeClass = size === 'sm' ? 'ag-btn-sm' : size === 'lg' ? 'ag-btn-lg' : '';
  const variantClass = `ag-btn-${variant}`;

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`ag-btn ${variantClass} ${sizeClass} ${className}`}
      style={style}
      {...props}
    >
      {isLoading ? (
        <LoadingSpinner size={size === 'sm' ? 14 : 16} color="currentColor" />
      ) : (
        icon && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>
      )}
      <span>{children}</span>
    </button>
  );
}
