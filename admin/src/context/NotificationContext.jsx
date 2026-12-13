import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  const showSuccess = useCallback((msg, duration) => showToast(msg, 'success', duration), [showToast]);
  const showError = useCallback((msg, duration = 6000) => showToast(msg, 'error', duration), [showToast]);
  const showInfo = useCallback((msg, duration) => showToast(msg, 'info', duration), [showToast]);

  const addNotification = useCallback((payload) => {
    if (typeof payload === 'string') {
      showToast(payload);
    } else if (payload && typeof payload === 'object') {
      const type = payload.type === 'danger' ? 'error' : (payload.type || 'info');
      showToast(payload.message || '', type, payload.duration || 4000);
    }
  }, [showToast]);

  return (
    <NotificationContext.Provider value={{ showToast, showSuccess, showError, showInfo, addNotification }}>
      {children}
      <div className="ag-toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`ag-toast ag-toast-${t.type}`}>
            {t.type === 'success' && <CheckCircle2 size={18} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} />}
            {t.type === 'error' && <AlertCircle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: 2 }} />}
            {t.type === 'info' && <Info size={18} color="#3b82f6" style={{ flexShrink: 0, marginTop: 2 }} />}
            
            <div style={{ flex: 1, fontSize: '0.85rem', color: '#fff', wordBreak: 'break-word' }}>
              {t.message}
            </div>

            <button
              onClick={() => removeToast(t.id)}
              className="ag-btn-ghost"
              style={{ padding: 2, borderRadius: 4, cursor: 'pointer', color: 'var(--ag-text-dim)' }}
              title="Dismiss"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
}
