import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

/**
 * Breadcrumbs — Dynamic enterprise breadcrumb navigation
 * Supports explicit items or automatic derivation from the active route.
 */
export default function Breadcrumbs({ items, className = '' }) {
  const location = useLocation();

  const routeNameMap = {
    admin: 'Operations',
    dashboard: 'Dashboard',
    articles: 'Editorial Insights',
    pages: 'Pages & Builder',
    categories: 'Categories',
    projects: 'Case Studies',
    services: 'Services & Methodologies',
    team: 'Team Directory',
    jobs: 'Job Openings',
    applications: 'Candidate Applications',
    inquiries: 'Contact Inquiries',
    media: 'Media Library',
    navigation: 'Navigation Menus',
    settings: 'Site Settings',
    users: 'Admin Users',
    'activity-logs': 'Audit Logs',
    // Enterprise Assurance routes
    'carbon-projects': 'Carbon Projects',
    audits: 'Audit Planning',
    findings: 'Findings & Non-Conformities',
    'technical-reviews': 'Technical Reviews',
    reports: 'Verification Reports',
    organizations: 'Client Organizations',
    standards: 'Standards & Methodologies',
    analytics: 'Assurance Analytics',
    portal: 'Client Portal',
    new: 'New Registration',
    edit: 'Edit Record',
  };

  let resolvedItems = items;
  if (!resolvedItems) {
    const parts = location.pathname.split('/').filter(Boolean);
    let accum = '';
    resolvedItems = parts.map((part, index) => {
      accum += `/${part}`;
      const isLast = index === parts.length - 1;
      const isId = !isNaN(Number(part)) || part.length > 20;
      const displayLabel = isId ? `#${part.substring(0, 8)}` : (routeNameMap[part] || part.replace(/-/g, ' '));

      return {
        label: displayLabel,
        path: isLast ? null : accum,
        isCurrent: isLast,
      };
    });
  }

  if (!resolvedItems || resolvedItems.length <= 1) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className={`ag-breadcrumbs-nav ${className}`}>
      <ol style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.35rem', listStyle: 'none', margin: 0, padding: 0 }}>
        <li>
          <Link
            to="/admin/dashboard"
            style={{
              color: 'var(--ag-text-muted, #849387)',
              display: 'inline-flex',
              alignItems: 'center',
              textDecoration: 'none',
              transition: 'color var(--ag-transition-fast)',
            }}
            title="Dashboard"
          >
            <Home size={13} />
          </Link>
        </li>

        {resolvedItems.map((item, index) => {
          const isLast = index === resolvedItems.length - 1 || item.isCurrent;
          return (
            <React.Fragment key={index}>
              <li aria-hidden="true" style={{ color: 'var(--ag-text-muted, #849387)', display: 'inline-flex', alignItems: 'center', opacity: 0.6 }}>
                <ChevronRight size={12} />
              </li>
              <li>
                {isLast || !item.path ? (
                  <span
                    aria-current="page"
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      color: 'var(--ag-text-primary, #19372A)',
                      textTransform: 'capitalize',
                    }}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.path}
                    style={{
                      fontSize: '0.8125rem',
                      color: 'var(--ag-text-secondary, #65776A)',
                      textDecoration: 'none',
                      textTransform: 'capitalize',
                      transition: 'color var(--ag-transition-fast)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ag-forest-green, #164B35)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ag-text-secondary, #65776A)')}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
