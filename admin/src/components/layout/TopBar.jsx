import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Plus,
  Bell,
  ExternalLink,
  User,
  LogOut,
  Shield,
  Layers,
  FileCheck,
  Calendar,
  FileText,
  Building2,
  Check,
  Award,
  AlertTriangle,
  Info,
  CheckCircle2,
  Clock,
  Leaf,
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import Breadcrumbs from '../common/Breadcrumbs';
import GlobalSearchModal from '../common/GlobalSearchModal';

export default function TopBar({
  onMenuToggle,
  isCollapsed = false,
  onToggleCollapse,
}) {
  const { user, logout } = useAuth();
  const { showSuccess } = useNotification();
  const navigate = useNavigate();

  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const createRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Hotkey listener for Ctrl+K / Cmd+K
  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close menus on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (createRef.current && !createRef.current.contains(event.target)) {
        setCreateMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifMenuOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    showSuccess('Signed out of administration session.');
    navigate('/admin/login');
  };

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifFilter, setNotifFilter] = useState('all');
  const [isNotifLoading, setIsNotifLoading] = useState(false);

  const fetchNotifications = useCallback(async () => {
    try {
      setIsNotifLoading(true);
      const res = await api.get('/api/v1/admin/notifications');
      if (res?.data) {
        setNotifications(res.data.items || []);
        setUnreadCount(res.data.unread_count || 0);
      }
    } catch {
      // Silently catch background poll
    } finally {
      setIsNotifLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
    const timer = setInterval(fetchNotifications, 60000);
    return () => clearInterval(timer);
  }, [fetchNotifications]);

  const handleMarkAsRead = async (id, link) => {
    try {
      await api.post(`/api/v1/admin/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
      );
      setUnreadCount((c) => Math.max(0, c - 1));
    } catch {}

    if (link) {
      setNotifMenuOpen(false);
      navigate(link);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.post('/api/v1/admin/notifications/mark-all-read');
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
      setUnreadCount(0);
      showSuccess('All notifications marked as read.');
    } catch {}
  };

  const formatNotifTime = (timestamp) => {
    if (!timestamp) return '';
    try {
      const d = new Date(timestamp);
      const now = new Date();
      const diffMs = now - d;
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays}d ago`;
    } catch {
      return '';
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (notifFilter === 'unread') return !n.is_read;
    return true;
  });

  return (
    <header
      className="ag-header"
      style={{
        height: 'var(--ag-header-height, 64px)',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid var(--ag-border-default, #DDE7DA)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 30,
        boxShadow: '0 1px 4px rgba(25, 55, 42, 0.02)',
      }}
    >
      {/* Left Section: Sidebar Toggles & Breadcrumbs */}
      <div className="ag-header-left" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={onMenuToggle}
          className="ag-mobile-menu-btn"
          aria-label="Toggle Mobile Menu"
          style={{
            width: 40,
            height: 40,
            padding: 0,
            borderRadius: 10,
            color: 'var(--ag-forest-green, #123D2E)',
            cursor: 'pointer',
            border: '1px solid rgba(18, 61, 46, 0.16)',
            background: 'rgba(18, 61, 46, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
          title="Toggle Mobile Menu"
        >
          <Menu size={22} />
        </button>

        {/* Mobile Brand Identity (visible on screens <= 1024px) */}
        <div className="ag-mobile-brand" style={{ display: 'none', alignItems: 'center', gap: '0.6rem', minWidth: 0 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #123D2E 0%, #176448 100%)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 6px rgba(18, 61, 46, 0.2)',
              flexShrink: 0,
            }}
          >
            <Leaf size={16} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, lineHeight: 1.15 }}>
            <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#123D2E', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Alternate Green Project
            </span>
            <span style={{ fontSize: '9px', fontWeight: 600, color: '#25845B', letterSpacing: '0.02em' }}>
              Private Limited
            </span>
            <span style={{ fontSize: '0.625rem', color: '#586B60', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', marginTop: '2px' }}>
              Admin Hub
            </span>
          </div>
        </div>

        {/* Desktop collapse toggle */}
        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="ag-btn-ghost ag-desktop-collapse-btn"
            style={{
              padding: 6,
              borderRadius: 6,
              color: 'var(--ag-text-secondary, #65776A)',
              cursor: 'pointer',
              border: 'none',
              background: 'transparent',
            }}
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        )}

        {/* Breadcrumb Trail */}
        <div className="ag-topbar-breadcrumbs" style={{ marginLeft: '0.25rem' }}>
          <Breadcrumbs />
        </div>
      </div>

      {/* Right Section: Global Search, Quick-Create, Notifications, Profile */}
      <div className="ag-header-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
        {/* Quick Search Launcher */}
        <button
          type="button"
          onClick={() => setIsSearchOpen(true)}
          className="ag-search-launcher-btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            padding: '7px 12px',
            borderRadius: 'var(--ag-radius-full, 9999px)',
            backgroundColor: 'var(--ag-glass-input, rgba(255, 255, 255, 0.85))',
            backdropFilter: 'var(--ag-glass-blur-sm, blur(8px))',
            WebkitBackdropFilter: 'var(--ag-glass-blur-sm, blur(8px))',
            border: '1px solid rgba(23, 100, 72, 0.14)',
            color: 'var(--ag-text-secondary, #586B60)',
            fontSize: '0.8125rem',
            cursor: 'pointer',
            transition: 'all var(--ag-transition-fast)',
            boxShadow: '0 2px 6px rgba(18, 61, 46, 0.04)',
          }}
          aria-label="Search carbon projects, organizations, documents and pages"
        >
          <Search size={15} style={{ color: 'var(--ag-forest-green, #123D2E)', flexShrink: 0 }} />
          <span className="d-none d-md-inline" style={{ minWidth: '110px', textAlign: 'left' }}>
            Search Portal...
          </span>
          <kbd
            className="d-none d-md-inline"
            style={{
              fontSize: '0.6875rem',
              padding: '1px 6px',
              borderRadius: '4px',
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(23, 100, 72, 0.16)',
              color: 'var(--ag-text-secondary, #586B60)',
              fontFamily: 'monospace',
              fontWeight: 600,
            }}
          >
            {typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.userAgent) ? '⌘K' : 'Ctrl K'}
          </kbd>
        </button>

        {/* Quick Create Popover */}
        <div ref={createRef} style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setCreateMenuOpen((prev) => !prev)}
            className="ag-quick-create-btn"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '7px 12px',
              borderRadius: 'var(--ag-radius-md, 10px)',
              background: 'linear-gradient(135deg, var(--ag-forest-green, #123D2E) 0%, var(--ag-emerald-primary, #176448) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#FFFFFF',
              fontSize: '0.8125rem',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(18, 61, 46, 0.22)',
            }}
          >
            <Plus size={15} strokeWidth={2.5} />
            <span className="d-none d-sm-inline">Create</span>
          </button>

          {createMenuOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                width: '240px',
                backgroundColor: 'var(--ag-glass-strong, rgba(255, 255, 255, 0.92))',
                backdropFilter: 'var(--ag-glass-blur-lg, blur(20px))',
                WebkitBackdropFilter: 'var(--ag-glass-blur-lg, blur(20px))',
                border: '1px solid var(--ag-glass-border, rgba(255, 255, 255, 0.85))',
                borderRadius: 'var(--ag-radius-xl, 16px)',
                boxShadow: 'var(--ag-glass-shadow-lg)',
                padding: '0.5rem',
                zIndex: 1000,
                animation: 'agFadeIn 0.15s ease-out',
              }}
            >
              <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--ag-text-muted, #84958A)', textTransform: 'uppercase', padding: '6px 10px 4px' }}>
                Assurance Operations
              </div>
              <Link
                to="/admin/carbon-projects/new"
                onClick={() => setCreateMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '8px 10px',
                  borderRadius: 'var(--ag-radius-md, 8px)',
                  color: 'var(--ag-text-primary, #173B2F)',
                  textDecoration: 'none',
                  fontSize: '0.84rem',
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(23, 100, 72, 0.06)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <Layers size={15} color="#176448" />
                <span>New Carbon Project</span>
              </Link>
              <Link
                to="/admin/articles/new"
                onClick={() => setCreateMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '8px 10px',
                  borderRadius: 'var(--ag-radius-md, 8px)',
                  color: 'var(--ag-text-primary, #173B2F)',
                  textDecoration: 'none',
                  fontSize: '0.84rem',
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(23, 100, 72, 0.06)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <FileText size={15} color="#27966B" />
                <span>New Editorial Article</span>
              </Link>
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setNotifMenuOpen((prev) => !prev)}
            style={{
              width: 36,
              height: 36,
              borderRadius: 'var(--ag-radius-md, 10px)',
              backgroundColor: 'rgba(255, 255, 255, 0.75)',
              backdropFilter: 'var(--ag-glass-blur-sm, blur(8px))',
              border: '1px solid var(--ag-glass-border-subtle, rgba(23, 100, 72, 0.10))',
              color: 'var(--ag-forest-green, #123D2E)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative',
              boxShadow: 'var(--ag-glass-shadow-sm)',
            }}
            title={unreadCount > 0 ? `${unreadCount} unread notification(s)` : 'Notifications'}
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -2,
                  right: -2,
                  minWidth: 16,
                  height: 16,
                  padding: '0 4px',
                  borderRadius: 999,
                  backgroundColor: 'var(--ag-status-danger, #C94C4C)',
                  color: '#FFFFFF',
                  fontSize: '0.625rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 4px rgba(201, 76, 76, 0.35)',
                }}
              >
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {notifMenuOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                width: '360px',
                maxWidth: '90vw',
                backgroundColor: 'var(--ag-glass-strong, rgba(255, 255, 255, 0.96))',
                backdropFilter: 'var(--ag-glass-blur-lg, blur(20px))',
                WebkitBackdropFilter: 'var(--ag-glass-blur-lg, blur(20px))',
                border: '1px solid var(--ag-glass-border, rgba(255, 255, 255, 0.85))',
                borderRadius: 'var(--ag-radius-xl, 16px)',
                boxShadow: 'var(--ag-glass-shadow-lg)',
                padding: '0.75rem',
                zIndex: 1000,
                animation: 'agFadeIn 0.15s ease-out',
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '4px 6px 8px',
                  borderBottom: '1px solid rgba(23, 100, 72, 0.08)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--ag-forest-green, #123D2E)' }}>
                    Assurance Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span
                      style={{
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        backgroundColor: 'rgba(23, 100, 72, 0.10)',
                        color: 'var(--ag-emerald-primary, #176448)',
                        padding: '1px 6px',
                        borderRadius: 999,
                      }}
                    >
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--ag-emerald-primary, #176448)',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: 'none',
                      background: 'none',
                      padding: 0,
                    }}
                  >
                    Mark all read
                  </button>
                )}
              </div>

              {/* Filter Tabs */}
              <div
                style={{
                  display: 'flex',
                  gap: '6px',
                  padding: '6px 2px',
                  borderBottom: '1px solid rgba(23, 100, 72, 0.06)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setNotifFilter('all')}
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    padding: '3px 8px',
                    borderRadius: 6,
                    border: 'none',
                    backgroundColor: notifFilter === 'all' ? 'var(--ag-forest-green, #123D2E)' : 'transparent',
                    color: notifFilter === 'all' ? '#FFFFFF' : 'var(--ag-text-secondary, #586B60)',
                    cursor: 'pointer',
                  }}
                >
                  All ({notifications.length})
                </button>
                <button
                  type="button"
                  onClick={() => setNotifFilter('unread')}
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    padding: '3px 8px',
                    borderRadius: 6,
                    border: 'none',
                    backgroundColor: notifFilter === 'unread' ? 'var(--ag-forest-green, #123D2E)' : 'transparent',
                    color: notifFilter === 'unread' ? '#FFFFFF' : 'var(--ag-text-secondary, #586B60)',
                    cursor: 'pointer',
                  }}
                >
                  Unread ({unreadCount})
                </button>
              </div>

              {/* Notification List */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  maxHeight: '340px',
                  overflowY: 'auto',
                  paddingTop: '6px',
                }}
              >
                {filteredNotifications.length === 0 ? (
                  <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--ag-text-muted, #84958A)' }}>
                    <Bell size={24} style={{ opacity: 0.4, margin: '0 auto 6px' }} />
                    <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: 500 }}>
                      {notifFilter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
                    </p>
                  </div>
                ) : (
                  filteredNotifications.map((n) => {
                    const isUrgent = n.type === 'urgent';
                    const isWarning = n.type === 'warning';
                    const isSuccess = n.type === 'success';

                    return (
                      <div
                        key={n.id}
                        onClick={() => handleMarkAsRead(n.id, n.link)}
                        style={{
                          padding: '10px',
                          borderRadius: '10px',
                          backgroundColor: !n.is_read ? 'rgba(23, 100, 72, 0.07)' : 'rgba(255, 255, 255, 0.4)',
                          border: !n.is_read ? '1px solid rgba(23, 100, 72, 0.12)' : '1px solid transparent',
                          cursor: 'pointer',
                          display: 'flex',
                          gap: '10px',
                          alignItems: 'flex-start',
                          transition: 'background-color 0.15s ease',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(23, 100, 72, 0.10)')}
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.backgroundColor = !n.is_read
                            ? 'rgba(23, 100, 72, 0.07)'
                            : 'rgba(255, 255, 255, 0.4)')
                        }
                      >
                        {/* Type Icon */}
                        <div
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: isUrgent
                              ? 'rgba(201, 76, 76, 0.12)'
                              : isWarning
                              ? 'rgba(201, 130, 36, 0.12)'
                              : isSuccess
                              ? 'rgba(37, 132, 91, 0.12)'
                              : 'rgba(23, 100, 72, 0.10)',
                            color: isUrgent
                              ? 'var(--ag-status-danger, #C94C4C)'
                              : isWarning
                              ? 'var(--ag-status-warning, #C98224)'
                              : isSuccess
                              ? 'var(--ag-status-success, #25845B)'
                              : 'var(--ag-emerald-primary, #176448)',
                            marginTop: 1,
                          }}
                        >
                          {isUrgent || isWarning ? (
                            <AlertTriangle size={13} />
                          ) : isSuccess ? (
                            <CheckCircle2 size={13} />
                          ) : (
                            <Info size={13} />
                          )}
                        </div>

                        {/* Text Content */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span
                              style={{
                                fontSize: '0.8125rem',
                                fontWeight: !n.is_read ? 700 : 600,
                                color: 'var(--ag-forest-green, #123D2E)',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {n.title}
                            </span>
                            <span
                              style={{
                                fontSize: '0.675rem',
                                color: 'var(--ag-text-muted, #84958A)',
                                flexShrink: 0,
                                marginLeft: 6,
                              }}
                            >
                              {formatNotifTime(n.created_at)}
                            </span>
                          </div>
                          <p
                            style={{
                              margin: '3px 0 0 0',
                              fontSize: '0.75rem',
                              color: 'var(--ag-text-secondary, #586B60)',
                              lineHeight: 1.35,
                            }}
                          >
                            {n.message}
                          </p>
                        </div>

                        {/* Unread dot indicator */}
                        {!n.is_read && (
                          <div
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: '50%',
                              backgroundColor: 'var(--ag-emerald-primary, #176448)',
                              flexShrink: 0,
                              marginTop: 6,
                            }}
                          />
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* View Public Website */}
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.8125rem',
            fontWeight: 500,
            padding: '7px 12px',
            borderRadius: 'var(--ag-radius-md, 10px)',
            backgroundColor: 'rgba(255, 255, 255, 0.75)',
            backdropFilter: 'var(--ag-glass-blur-sm, blur(8px))',
            border: '1px solid var(--ag-glass-border-subtle, rgba(23, 100, 72, 0.10))',
            color: 'var(--ag-forest-green, #123D2E)',
            textDecoration: 'none',
            boxShadow: 'var(--ag-glass-shadow-sm)',
          }}
          title="Open Public Website in new tab"
        >
          <ExternalLink size={13} />
          <span className="d-none d-md-inline">Public Site</span>
        </a>

        {/* User Account Dropdown */}
        <div ref={profileRef} style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setProfileMenuOpen((prev) => !prev)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              padding: '4px 10px 4px 5px',
              borderRadius: 'var(--ag-radius-full, 9999px)',
              backgroundColor: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'var(--ag-glass-blur-sm, blur(8px))',
              border: '1px solid var(--ag-glass-border-subtle, rgba(23, 100, 72, 0.12))',
              cursor: 'pointer',
              boxShadow: 'var(--ag-glass-shadow-sm)',
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--ag-forest-green, #123D2E) 0%, var(--ag-emerald-primary, #176448) 100%)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 700,
              }}
            >
              {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <span className="d-none d-md-inline" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ag-text-primary, #173B2F)' }}>
              {user?.name || 'Administrator'}
            </span>
          </button>

          {profileMenuOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                width: '240px',
                backgroundColor: 'var(--ag-glass-strong, rgba(255, 255, 255, 0.94))',
                backdropFilter: 'var(--ag-glass-blur-lg, blur(20px))',
                WebkitBackdropFilter: 'var(--ag-glass-blur-lg, blur(20px))',
                border: '1px solid var(--ag-glass-border, rgba(255, 255, 255, 0.85))',
                borderRadius: 'var(--ag-radius-xl, 16px)',
                boxShadow: 'var(--ag-glass-shadow-lg)',
                padding: '0.5rem',
                zIndex: 1000,
                animation: 'agFadeIn 0.15s ease-out',
              }}
            >
              <div style={{ padding: '8px 10px', borderBottom: '1px solid rgba(23, 100, 72, 0.08)' }}>
                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--ag-forest-green, #123D2E)' }}>{user?.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--ag-text-secondary, #586B60)' }}>{user?.email}</div>
                <div style={{ display: 'inline-block', marginTop: 4, padding: '2px 8px', borderRadius: 4, background: 'rgba(23, 100, 72, 0.10)', color: 'var(--ag-forest-green, #123D2E)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'capitalize' }}>
                  {user?.role ? user.role.replace(/_/g, ' ') : 'Super Admin'}
                </div>
              </div>

              <div style={{ padding: '6px 0' }}>
                <Link
                  to="/admin/settings"
                  onClick={() => setProfileMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    color: 'var(--ag-text-primary, #173B2F)',
                    fontSize: '0.84rem',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(23, 100, 72, 0.06)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <Shield size={15} color="#176448" />
                  <span>Account Settings</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    color: 'var(--ag-status-danger, #C94C4C)',
                    fontSize: '0.84rem',
                    border: 'none',
                    background: 'transparent',
                    width: '100%',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(201, 76, 76, 0.08)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <LogOut size={15} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </header>
  );
}
