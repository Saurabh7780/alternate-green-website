import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Layers,
  Building2,
  FolderLock,
  Calendar,
  AlertTriangle,
  ClipboardCheck,
  Award,
  BookOpen,
  BarChart3,
  Globe,
  FileText,
  X,
  ArrowRight,
  Sparkles,
  Command,
  LayoutDashboard,
  Settings,
  Users,
  Shield,
  Briefcase,
  HelpCircle,
  FileCheck,
} from 'lucide-react';
import { api } from '../../api';

// Comprehensive Quick Navigation Index across the entire platform
const STATIC_NAVIGATION = [
  // Assurance Operations
  { title: 'Executive Operations Dashboard', category: 'Assurance Operations', path: '/admin/dashboard', icon: LayoutDashboard },
  { title: 'Carbon Assurance Projects', category: 'Assurance Operations', path: '/admin/carbon-projects', icon: Layers },
  { title: 'Register New Carbon Project', category: 'Assurance Operations', path: '/admin/carbon-projects/new', icon: Layers },
  { title: 'Document Center & Evidence Vault', category: 'Secure Evidence', path: '/admin/documents', icon: FolderLock },
  { title: 'Audit Planning Calendar & Missions', category: 'Field & Desk Audits', path: '/admin/audits', icon: Calendar },
  { title: 'Findings & Corrective Action (CAR/CL)', category: 'Audit Findings', path: '/admin/findings', icon: AlertTriangle },
  { title: 'Independent Technical Review', category: 'VVB Governance', path: '/admin/technical-reviews', icon: ClipboardCheck },
  { title: 'Verification Reports & Statements', category: 'Decision Gate', path: '/admin/reports', icon: Award },
  { title: 'Standards & Methodologies Matrix', category: 'Standards & Methodologies', path: '/admin/standards', icon: BookOpen },
  { title: 'VVB Assurance Analytics & KPIs', category: 'Intelligence & Metrics', path: '/admin/analytics', icon: BarChart3 },

  // Client Management & Portal
  { title: 'Client Organizations Registry', category: 'Client Management', path: '/admin/organizations', icon: Building2 },
  { title: 'Multi-Tenant Proponent Portal', category: 'Client Portal', path: '/admin/portal', icon: Globe },

  // Corporate CMS & Editorial
  { title: 'Editorial Articles & Insights', category: 'Corporate CMS', path: '/admin/articles', icon: FileText },
  { title: 'Compose New Editorial Article', category: 'Corporate CMS', path: '/admin/articles/new', icon: FileText },
  { title: 'CMS Pages & Block Builder', category: 'Corporate CMS', path: '/admin/pages', icon: FileCheck },
  { title: 'Case Studies & Showcases', category: 'Corporate CMS', path: '/admin/projects', icon: Award },
  { title: 'Services & Advisory Catalog', category: 'Corporate CMS', path: '/admin/services', icon: Briefcase },
  { title: 'Team Members & Committee', category: 'Corporate CMS', path: '/admin/team', icon: Users },
  { title: 'Content Categories Taxonomy', category: 'Corporate CMS', path: '/admin/categories', icon: BookOpen },
  { title: 'Job Openings & Careers', category: 'Corporate CMS', path: '/admin/jobs', icon: Briefcase },
  { title: 'Job Applications Inbox', category: 'Corporate CMS', path: '/admin/applications', icon: Users },
  { title: 'Contact Inquiries & Submissions', category: 'Corporate CMS', path: '/admin/inquiries', icon: HelpCircle },
  { title: 'Media Library & Assets', category: 'Corporate CMS', path: '/admin/media', icon: FolderLock },
  { title: 'Site Navigation Menus', category: 'Corporate CMS', path: '/admin/navigation', icon: Layers },

  // System Administration & Security
  { title: 'User Management & Roles', category: 'System Administration', path: '/admin/users', icon: Users },
  { title: 'Security Activity & Audit Logs', category: 'System Administration', path: '/admin/logs', icon: Shield },
  { title: 'System Configuration & Settings', category: 'System Administration', path: '/admin/settings', icon: Settings },
];

export default function GlobalSearchModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const modalBoxRef = useRef(null);
  const resultsContainerRef = useRef(null);

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [liveProjects, setLiveProjects] = useState([]);
  const [liveOrgs, setLiveOrgs] = useState([]);
  const [liveAudits, setLiveAudits] = useState([]);
  const [liveArticles, setLiveArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Close search on click outside anywhere in document
  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (e) => {
      if (modalBoxRef.current && !modalBoxRef.current.contains(e.target)) {
        onClose();
      }
    };

    // Delay attaching so the triggering click doesn't immediately dismiss it
    const timer = setTimeout(() => {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('touchstart', handleOutsideClick);
    }, 10);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [isOpen, onClose]);

  // Focus input and pre-fetch index on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
          inputRef.current.select();
        }
      }, 50);
      loadLiveIndex();
    } else {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const loadLiveIndex = async () => {
    try {
      setIsLoading(true);
      const [projRes, orgRes, audRes, artRes] = await Promise.allSettled([
        api.get('/admin/carbon-projects?limit=50'),
        api.get('/admin/organizations?limit=50'),
        api.get('/admin/audits?limit=50'),
        api.get('/admin/articles?per_page=50'),
      ]);

      if (projRes.status === 'fulfilled') {
        const d = projRes.value?.data;
        const list = Array.isArray(d?.items) ? d.items : Array.isArray(d) ? d : [];
        setLiveProjects(list);
      }

      if (orgRes.status === 'fulfilled') {
        const d = orgRes.value?.data;
        const list = Array.isArray(d?.items) ? d.items : Array.isArray(d) ? d : [];
        setLiveOrgs(list);
      }

      if (audRes.status === 'fulfilled') {
        const d = audRes.value?.data;
        const list = Array.isArray(d?.items) ? d.items : Array.isArray(d) ? d : [];
        setLiveAudits(list);
      }

      if (artRes.status === 'fulfilled') {
        const d = artRes.value?.data;
        const list = Array.isArray(d) ? d : Array.isArray(d?.items) ? d.items : [];
        setLiveArticles(list);
      }
    } catch (err) {
      console.warn('Could not load search index:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Build filtered search results
  const q = query.trim().toLowerCase();

  const filteredNav = STATIC_NAVIGATION.filter((item) => {
    if (!q) return true;
    return item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
  });

  const filteredProjects = (liveProjects || [])
    .filter((p) => {
      if (!q) return false;
      return (
        p.title?.toLowerCase().includes(q) ||
        p.project_code?.toLowerCase().includes(q) ||
        p.applicable_program?.toLowerCase().includes(q) ||
        p.methodology_code?.toLowerCase().includes(q) ||
        p.country?.toLowerCase().includes(q) ||
        p.organization_name?.toLowerCase().includes(q)
      );
    })
    .map((p) => ({
      title: `${p.project_code} — ${p.title}`,
      subtitle: `${p.applicable_program || 'Verra VCS'} • ${p.country || 'Global'} • Sponsor: ${p.organization_name || 'N/A'}`,
      badge: 'Project',
      badgeColor: 'var(--ag-emerald-primary, #176448)',
      badgeBg: 'rgba(23, 100, 72, 0.1)',
      path: `/admin/carbon-projects/${p.id}`,
      icon: Layers,
    }));

  const filteredOrgs = (liveOrgs || [])
    .filter((o) => {
      if (!q) return false;
      return (
        o.legal_name?.toLowerCase().includes(q) ||
        o.trade_name?.toLowerCase().includes(q) ||
        o.country?.toLowerCase().includes(q) ||
        o.registration_number?.toLowerCase().includes(q)
      );
    })
    .map((o) => ({
      title: o.legal_name,
      subtitle: `${o.trade_name ? o.trade_name + ' • ' : ''}${o.country || 'International'} • Projects: ${o.project_count || 0}`,
      badge: 'Client Org',
      badgeColor: '#2563eb',
      badgeBg: 'rgba(37, 99, 235, 0.1)',
      path: `/admin/organizations/${o.id}`,
      icon: Building2,
    }));

  const filteredAudits = (liveAudits || [])
    .filter((a) => {
      if (!q) return false;
      return (
        a.audit_title?.toLowerCase().includes(q) ||
        a.project_code?.toLowerCase().includes(q) ||
        a.project_title?.toLowerCase().includes(q) ||
        a.location?.toLowerCase().includes(q) ||
        a.lead_auditor_name?.toLowerCase().includes(q)
      );
    })
    .map((a) => ({
      title: a.audit_title,
      subtitle: `[${a.project_code || 'AUDIT'}] ${a.start_date} to ${a.end_date} • ${a.lead_auditor_name || 'Assigned Lead'}`,
      badge: 'Audit Mission',
      badgeColor: '#d97706',
      badgeBg: 'rgba(217, 119, 6, 0.1)',
      path: `/admin/audits`,
      icon: Calendar,
    }));

  const filteredArticles = (liveArticles || [])
    .filter((a) => {
      if (!q) return false;
      return (
        a.title?.toLowerCase().includes(q) ||
        a.slug?.toLowerCase().includes(q) ||
        a.author_name?.toLowerCase().includes(q) ||
        a.primary_category?.toLowerCase().includes(q)
      );
    })
    .map((a) => ({
      title: a.title,
      subtitle: `By ${a.author_name || 'Editorial Team'} • Status: ${a.status || 'draft'}`,
      badge: 'Article',
      badgeColor: '#7c3aed',
      badgeBg: 'rgba(124, 58, 237, 0.1)',
      path: `/admin/articles/${a.id}/edit`,
      icon: FileText,
    }));

  // Combine results: exact live matches first, then navigation links
  const combinedResults = q
    ? [...filteredProjects, ...filteredOrgs, ...filteredAudits, ...filteredArticles, ...filteredNav]
    : filteredNav;

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => {
        const next = (prev + 1) % Math.max(1, combinedResults.length);
        scrollItemIntoView(next);
        return next;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => {
        const next = (prev - 1 + combinedResults.length) % Math.max(1, combinedResults.length);
        scrollItemIntoView(next);
        return next;
      });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (combinedResults[selectedIndex]) {
        handleSelect(combinedResults[selectedIndex].path);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  const scrollItemIntoView = (index) => {
    if (!resultsContainerRef.current) return;
    const items = resultsContainerRef.current.children;
    if (items[index]) {
      items[index].scrollIntoView({ block: 'nearest' });
    }
  };

  const handleSelect = (path) => {
    onClose();
    navigate(path);
  };

  if (!isOpen) return null;

  return (
    <div
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'transparent', // NO dark/black overlay
        backdropFilter: 'none',          // NO background blur
        WebkitBackdropFilter: 'none',    // NO background blur
        zIndex: 99999,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '72px 1rem 1rem',      // Floats neatly right beneath top navigation
      }}
    >
      <div
        ref={modalBoxRef}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 680,
          backgroundColor: '#FFFFFF', // 100% Solid pure white card
          border: '1px solid rgba(23, 100, 72, 0.16)',
          borderRadius: '14px',
          boxShadow: '0 16px 48px rgba(18, 61, 46, 0.18), 0 4px 16px rgba(0, 0, 0, 0.08)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '75vh',
        }}
      >
        {/* Search Input Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '16px 20px',
            borderBottom: '1px solid rgba(23, 100, 72, 0.12)',
            backgroundColor: '#FAFDF9', // Pale sage solid surface
          }}
        >
          <Search size={20} color="var(--ag-forest-green, #123D2E)" style={{ flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type to search projects, documents, organizations, or jump to page..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '1rem',
              color: '#123D2E',
              fontWeight: 500,
            }}
          />
          {query && (
            <button
              onClick={() => {
                setQuery('');
                setSelectedIndex(0);
                if (inputRef.current) inputRef.current.focus();
              }}
              style={{
                background: 'rgba(0,0,0,0.06)',
                border: 'none',
                borderRadius: '50%',
                width: 22,
                height: 22,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#64766B',
                cursor: 'pointer',
              }}
              title="Clear search"
            >
              <X size={13} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              display: 'flex',
            }}
            title="Press ESC or click to close search"
          >
            <kbd
              style={{
                fontSize: '0.7rem',
                padding: '2px 7px',
                borderRadius: 4,
                backgroundColor: '#EDF3EC',
                border: '1px solid rgba(23, 100, 72, 0.15)',
                color: '#586B60',
                fontFamily: 'monospace',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              ESC
            </kbd>
          </button>
        </div>

        {/* Results List */}
        <div
          ref={resultsContainerRef}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '10px 12px',
            backgroundColor: '#FFFFFF', // Solid opaque white background
          }}
        >
          {combinedResults.length === 0 ? (
            <div style={{ padding: '3rem 1rem', textAlign: 'center', color: '#64766B' }}>
              <Search size={28} style={{ margin: '0 auto 0.75rem', opacity: 0.4, color: '#176448' }} />
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#123D2E' }}>
                No matches found for "{query}"
              </div>
              <div style={{ fontSize: '0.8rem', marginTop: 4 }}>
                Try searching by project code, client organization, audit mission, or section name.
              </div>
            </div>
          ) : (
            combinedResults.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const Icon = item.icon || Layers;

              return (
                <div
                  key={`${item.path}-${idx}`}
                  onClick={() => handleSelect(item.path)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    backgroundColor: isSelected ? 'rgba(23, 100, 72, 0.08)' : 'transparent',
                    border: isSelected ? '1px solid rgba(23, 100, 72, 0.25)' : '1px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.12s ease',
                    marginBottom: 2,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 8,
                        backgroundColor: isSelected ? '#123D2E' : '#EDF3EC',
                        color: isSelected ? '#FFFFFF' : '#176448',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.12s ease',
                      }}
                    >
                      <Icon size={17} />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          color: isSelected ? '#123D2E' : '#1F2923',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: '0.74rem',
                          color: '#64766B',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          marginTop: 1,
                        }}
                      >
                        {item.subtitle || item.category}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, marginLeft: 12 }}>
                    {item.badge ? (
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 4,
                          color: item.badgeColor,
                          backgroundColor: item.badgeBg,
                        }}
                      >
                        {item.badge}
                      </span>
                    ) : (
                      <span style={{ fontSize: '0.72rem', color: '#89968D' }}>
                        {item.category}
                      </span>
                    )}

                    <ArrowRight
                      size={14}
                      color={isSelected ? '#176448' : 'transparent'}
                      style={{ transition: 'color 0.12s' }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Shortcuts */}
        <div
          style={{
            padding: '12px 20px',
            borderTop: '1px solid rgba(23, 100, 72, 0.12)',
            backgroundColor: '#FAFDF9', // Pale sage solid surface
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.75rem',
            color: '#64766B',
          }}
        >
          <div style={{ display: 'flex', gap: 14 }}>
            <span>
              <kbd style={{ padding: '1px 5px', borderRadius: 3, backgroundColor: '#EDF3EC', border: '1px solid rgba(23, 100, 72, 0.15)' }}>↑</kbd>{' '}
              <kbd style={{ padding: '1px 5px', borderRadius: 3, backgroundColor: '#EDF3EC', border: '1px solid rgba(23, 100, 72, 0.15)' }}>↓</kbd> Navigate
            </span>
            <span>
              <kbd style={{ padding: '1px 5px', borderRadius: 3, backgroundColor: '#EDF3EC', border: '1px solid rgba(23, 100, 72, 0.15)' }}>↵</kbd> Select
            </span>
            <span>
              <kbd style={{ padding: '1px 5px', borderRadius: 3, backgroundColor: '#EDF3EC', border: '1px solid rgba(23, 100, 72, 0.15)' }}>ESC</kbd> Close
            </span>
          </div>
          <span style={{ color: '#176448', fontWeight: 600 }}>
            Alternate Green Assurance Platform
          </span>
        </div>
      </div>
    </div>
  );
}