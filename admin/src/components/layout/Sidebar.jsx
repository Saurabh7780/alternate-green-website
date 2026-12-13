import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileCheck,
  Calendar,
  FolderLock,
  AlertTriangle,
  ClipboardCheck,
  Award,
  Building2,
  Globe,
  BookOpen,
  BarChart3,
  FileText,
  Layers,
  Briefcase,
  Wrench,
  Users,
  Tag,
  Building,
  FileSpreadsheet,
  Mail,
  Image as ImageIcon,
  Compass,
  Sliders,
  ShieldCheck,
  History,
  LogOut,
  Leaf,
  X,
  MessageSquareQuote,
  Send,
  Search,
  KeyRound,
  Database,
  LayoutGrid,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

export default function Sidebar({
  isOpen = false,
  isCollapsed = false,
  onClose,
}) {
  const { user, logout, hasPermission } = useAuth();
  const { showSuccess } = useNotification();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    showSuccess('Signed out of administration session.');
    navigate('/admin/login');
  };

  const navGroups = [
    {
      title: 'Overview',
      items: [
        { label: 'Operations Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      title: 'Website',
      items: [
        { label: 'Pages & Builder', path: '/admin/pages', icon: Layers, perm: 'pages.manage' },
        { label: 'Section Manager', path: '/admin/sections', icon: LayoutGrid, perm: 'pages.manage' },
        { label: 'Navigation Menus', path: '/admin/navigation', icon: Compass, perm: 'navigation.manage' },
        { label: 'Media Library', path: '/admin/media', icon: ImageIcon, perm: 'media.manage' },
      ],
    },
    {
      title: 'Content',
      items: [
        { label: 'Editorial Articles', path: '/admin/articles', icon: FileText, perm: 'articles.manage' },
        { label: 'Categories', path: '/admin/categories', icon: Tag, perm: 'categories.manage' },
        { label: 'Services', path: '/admin/services', icon: Wrench, perm: 'services.manage' },
        { label: 'Case Studies', path: '/admin/projects', icon: Briefcase, perm: 'projects.manage' },
        { label: 'Team Members', path: '/admin/team', icon: Users, perm: 'team.manage' },
        { label: 'Testimonials', path: '/admin/testimonials', icon: MessageSquareQuote, perm: 'team.manage' },
      ],
    },
    {
      title: 'Assurance Operations',
      items: [
        { label: 'Carbon Projects', path: '/admin/carbon-projects', icon: FileCheck },
        { label: 'Document Center', path: '/admin/documents', icon: FolderLock },
        { label: 'Audit Planning', path: '/admin/audits', icon: Calendar },
        { label: 'Findings (CAR / CL)', path: '/admin/findings', icon: AlertTriangle, badge: 'VVB' },
        { label: 'Technical Review', path: '/admin/technical-reviews', icon: ClipboardCheck },
        { label: 'Verification Reports', path: '/admin/reports', icon: Award },
        { label: 'Client Organizations', path: '/admin/organizations', icon: Building2 },
        { label: 'Standards & Methodologies', path: '/admin/standards', icon: BookOpen },
        { label: 'Assurance Analytics', path: '/admin/analytics', icon: BarChart3 },
      ],
    },
    {
      title: 'Communication',
      items: [
        { label: 'Contact Inquiries', path: '/admin/inquiries', icon: Mail, perm: 'inquiries.manage' },
        { label: 'Newsletter Subscribers', path: '/admin/newsletter', icon: Send, perm: 'inquiries.manage' },
        { label: 'Job Openings', path: '/admin/jobs', icon: Building, perm: 'careers.manage' },
        { label: 'Applications', path: '/admin/applications', icon: FileSpreadsheet, perm: 'applications.view' },
      ],
    },
    {
      title: 'SEO & Settings',
      items: [
        { label: 'SEO Manager', path: '/admin/seo', icon: Search, perm: 'settings.manage' },
        { label: 'Site Settings', path: '/admin/settings', icon: Sliders, perm: 'settings.manage' },
      ],
    },
    {
      title: 'System & Security',
      items: [
        { label: 'Admin Users', path: '/admin/users', icon: ShieldCheck, perm: 'users.manage' },
        { label: 'Roles & Permissions', path: '/admin/roles', icon: KeyRound, perm: 'users.manage' },
        { label: 'Activity Audit Logs', path: '/admin/activity-logs', icon: History, perm: 'logs.view' },
        { label: 'Backup & Restore', path: '/admin/backups', icon: Database, perm: 'settings.manage' },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Drawer Dimming Backdrop */}
      {isOpen && (
        <div
          className="ag-sidebar-backdrop"
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 30, 20, 0.55)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            zIndex: 1045,
            transition: 'opacity 0.25s ease',
          }}
        />
      )}

      <aside className={`ag-sidebar ${isOpen ? 'open' : ''} ${isCollapsed ? 'collapsed' : ''}`}>
        {/* Brand Header */}
        <div className="ag-sidebar-brand" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div className="ag-brand-logo-icon" title="Alternate Green">
              <Leaf size={18} />
            </div>
            {!isCollapsed && (
              <div className="ag-brand-text">
                <div className="ag-brand-title" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
                  <span>Alternate Green Project</span>
                  <span style={{ fontSize: '9px', fontWeight: 600, color: '#25845B', letterSpacing: '0.02em' }}>
                    Private Limited
                  </span>
                </div>
                <span className="ag-brand-badge">VVB Assurance Hub</span>
              </div>
            )}
          </div>

          {/* Close button on mobile devices */}
          <button
            type="button"
            onClick={onClose}
            className="ag-mobile-sidebar-close"
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              color: 'var(--ag-forest-green, #123D2E)',
              cursor: 'pointer',
              border: '1px solid rgba(18, 61, 46, 0.15)',
              background: 'rgba(18, 61, 46, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title="Close Navigation Drawer"
            aria-label="Close Navigation Drawer"
          >
            <X size={20} />
          </button>
        </div>

      {/* Navigation Groups */}
      <nav className="ag-sidebar-nav">
        {navGroups.map((group) => {
          const visibleItems = group.items.filter((item) => !item.perm || hasPermission(item.perm));
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.title} className="ag-nav-group">
              {!isCollapsed && <div className="ag-nav-group-title">{group.title}</div>}
              <ul className="ag-nav-list">
                {visibleItems.map((item) => {
                  const Icon = item.icon;

                  if (item.externalTab) {
                    return (
                      <li key={item.path} className="ag-nav-item">
                        <a
                          href={item.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-tooltip={item.label}
                          title={isCollapsed ? item.label : undefined}
                          onClick={() => onClose && onClose()}
                        >
                          <Icon size={18} />
                          {!isCollapsed && <span className="ag-nav-label">{item.label}</span>}
                          {!isCollapsed && (
                            <span
                              className="ag-nav-badge"
                              style={{
                                marginLeft: 'auto',
                                fontSize: '0.65rem',
                                padding: '1px 5px',
                                borderRadius: '4px',
                                backgroundColor: 'rgba(101, 168, 243, 0.15)',
                                color: 'var(--ag-info, #65A8F3)',
                                fontWeight: 600,
                              }}
                            >
                              PORTAL
                            </span>
                          )}
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li key={item.path} className="ag-nav-item">
                      <NavLink
                        to={item.path}
                        data-tooltip={item.label}
                        title={isCollapsed ? item.label : undefined}
                        onClick={() => onClose && onClose()}
                        className={({ isActive }) => (isActive ? 'active' : '')}
                      >
                        <Icon size={18} />
                        {!isCollapsed && <span className="ag-nav-label">{item.label}</span>}
                        {!isCollapsed && item.badge && (
                          <span
                            className="ag-nav-badge"
                            style={{
                              marginLeft: 'auto',
                              fontSize: '0.65rem',
                              padding: '1px 5px',
                              borderRadius: '4px',
                              backgroundColor: 'rgba(32, 180, 134, 0.15)',
                              color: 'var(--ag-highlight, #8BE0B8)',
                              fontWeight: 600,
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* User Footer */}
      <div className="ag-sidebar-footer">
        <div
          className="ag-user-pill"
          title={user?.name ? `${user.name} (${user.role ? user.role.replace(/_/g, ' ') : 'super admin'})` : 'Administrator'}
        >
          <div className="ag-avatar">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
          </div>
          {!isCollapsed && (
            <div className="ag-user-info">
              <span className="ag-user-name">{user?.name || 'Administrator'}</span>
              <span className="ag-user-role">{user?.role ? user.role.replace(/_/g, ' ') : 'super admin'}</span>
            </div>
          )}
        </div>

        <button
          onClick={handleLogout}
          className="ag-btn-ghost"
          style={{
            padding: 6,
            borderRadius: 6,
            display: 'inline-flex',
            color: 'var(--ag-danger, #E66A6A)',
            cursor: 'pointer',
            border: 'none',
            background: 'transparent',
          }}
          title="Sign Out"
        >
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  </>
  );
}
