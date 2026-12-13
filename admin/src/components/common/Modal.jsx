import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  size = 'md', // sm | md | lg | xl
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClass = size === 'lg' ? 'ag-modal-lg' : size === 'xl' ? 'ag-modal-xl' : '';

  return (
    <div className="ag-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className={`ag-modal ${sizeClass}`} onClick={(e) => e.stopPropagation()}>
        <div className="ag-modal-header">
          <div>
            <h3 className="ag-h3">{title}</h3>
            {subtitle && <p className="ag-subtext" style={{ marginTop: 2 }}>{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="ag-btn-ghost"
            style={{ padding: 6, borderRadius: 6, cursor: 'pointer', color: 'var(--ag-text-muted)' }}
            title="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="ag-modal-body">
          {children}
        </div>

        {footer && (
          <div className="ag-modal-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
