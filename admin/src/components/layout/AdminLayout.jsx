import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

export default function AdminLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    try {
      return localStorage.getItem('ag_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('ag_sidebar_collapsed', String(next));
      } catch {
        // ignore storage error
      }
      return next;
    });
  };

  return (
    <div className={`ag-app-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        isOpen={mobileSidebarOpen}
        isCollapsed={isCollapsed}
        onClose={() => setMobileSidebarOpen(false)}
      />

      <div className={`ag-main-content ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
        <TopBar
          onMenuToggle={() => setMobileSidebarOpen((prev) => !prev)}
          isCollapsed={isCollapsed}
          onToggleCollapse={handleToggleCollapse}
        />
        <main className="ag-page-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

