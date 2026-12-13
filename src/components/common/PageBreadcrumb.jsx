import React from 'react';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * PageBreadcrumb
 * Standard breadcrumb navigation matching user's reference:
 * [Home Icon] Home / Current Page
 * Or [Home Icon] Home / Section / Current Page
 */
export default function PageBreadcrumb({ items = [], light = false, style = {} }) {
  const baseColor = light ? 'rgba(255, 255, 255, 0.72)' : '#66736A';
  const activeColor = light ? '#FFFFFF' : '#101828';
  const sepColor = light ? 'rgba(255, 255, 255, 0.4)' : '#A0ACA3';
  const hoverColor = light ? '#DDFB88' : '#185C43';

  const filteredItems = items.filter(
    (item, idx) => !(idx === 0 && item?.label?.trim().toLowerCase() === 'home')
  );

  return (
    <div
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '6px',
        fontSize: '13px',
        color: baseColor,
        marginBottom: '24px',
        fontWeight: '500',
        fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        ...style,
      }}
      className="page-breadcrumb"
    >
      <Home size={14} color={baseColor} style={{ marginRight: '2px', flexShrink: 0 }} />
      <Link
        to="/"
        style={{
          color: baseColor,
          textDecoration: 'none',
          transition: 'color 0.2s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
        onMouseLeave={(e) => (e.currentTarget.style.color = baseColor)}
      >
        Home
      </Link>

      {filteredItems.map((item, idx) => {
        const isLast = idx === filteredItems.length - 1;
        return (
          <React.Fragment key={idx}>
            <span style={{ color: sepColor, margin: '0 3px' }}>/</span>
            {isLast || !item.path ? (
              <span
                style={{
                  color: activeColor,
                  fontWeight: '700',
                }}
              >
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                style={{
                  color: baseColor,
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
                onMouseLeave={(e) => (e.currentTarget.style.color = baseColor)}
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

