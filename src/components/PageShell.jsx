import React from 'react';

export default function PageShell({ children }) {
  return (
    <div className="site-wrapper">
      {/* Centered Main Website Container */}
      <div className="site-shell">
        <div className="site-shell-content">
          {children}
        </div>
      </div>

      <style>{`
        .site-wrapper {
          width: 100%;
          min-height: 100vh;
          position: relative;
          background-color: var(--surface);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .site-shell-content {
          width: 100%;
          position: relative;
          display: flex;
          flex-direction: column;
        }
      `}</style>
    </div>
  );
}
