import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * GreenWorldGetInvolved — Section 6
 * "How We Support Your Climate Journey" 4-Row Interactive Accordion
 */
export default function GreenWorldGetInvolved({
  heading = 'How We Support Your Climate Journey',
  subheading = (
    <>
      A structured path from scoping to technical assessment<br />
      and actionable climate recommendations.
    </>
  ),
  buttonText = 'Discuss Your Project',
  buttonLink = '/contact',
  items: customItems = null,
} = {}) {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const defaultItems = [
    {
      title: 'Define Your Project Scope',
      desc: 'Understand objectives, boundaries, applicable requirements, and project expectations.',
    },
    {
      title: 'Assess Environmental Performance',
      desc: 'Review relevant environmental data, emissions information, and supporting documentation.',
    },
    {
      title: 'Strengthen Technical Documentation',
      desc: 'Identify information gaps and support clear, evidence-based documentation.',
    },
    {
      title: 'Plan the Next Steps',
      desc: 'Establish practical recommendations and a clear path forward.',
    },
  ];

  const items = Array.isArray(customItems) && customItems.length > 0 ? customItems : defaultItems;

  return (
    <section style={styles.section} id="get-involved">
      <style>{`
        .involved-row-btn {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, background-color 0.25s ease;
        }
        .involved-row-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.05);
        }
        .involved-arrow-badge {
          transition: transform 0.25s ease;
        }
        .involved-row-btn:hover .involved-arrow-badge {
          transform: scale(1.08);
        }
        .involved-cta-btn {
          transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
        }
        .involved-cta-btn:hover {
          transform: translateY(-2px);
          background-color: #103422 !important;
          box-shadow: 0 8px 24px rgba(18, 61, 43, 0.25) !important;
        }
        @media (max-width: 768px) {
          .involved-header-wrap {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 16px !important;
          }
          .involved-subtitle {
            text-align: left !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Header Row: Left Title + Right Subtitle */}
        <div className="involved-header-wrap" style={styles.headerRow}>
          <h2 style={styles.mainTitle}>
            {heading}
          </h2>
          <p className="involved-subtitle" style={styles.subtitle}>
            {subheading}
          </p>
        </div>

        {/* 4 Accordion Rows */}
        <div style={styles.rowsList}>
          {items.map((item, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <div
                key={idx}
                className="involved-row-btn"
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                style={{
                  ...styles.accordionRow,
                  backgroundColor: isExpanded ? '#D5E8B3' : '#F0F3EF',
                }}
              >
                {/* Top Title Row inside Pill */}
                <div style={styles.rowTopHeader}>
                  <span style={styles.rowTitle}>{item.title}</span>

                  <div
                    className="involved-arrow-badge"
                    style={{
                      ...styles.arrowCircle,
                      backgroundColor: '#FFFFFF',
                    }}
                  >
                    {isExpanded ? (
                      <ArrowUpRight size={18} color="#111827" strokeWidth={2.4} />
                    ) : (
                      <ArrowDownRight size={18} color="#111827" strokeWidth={2.4} />
                    )}
                  </div>
                </div>

                {/* Expanded Description */}
                {isExpanded && (
                  <div style={styles.expandedContent}>
                    <p style={styles.expandedDesc}>{item.desc}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Button */}
        <div style={{ marginTop: '36px', textAlign: 'center' }}>
          <Link
            to={buttonLink}
            className="involved-cta-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#185C43',
              color: '#FFFFFF',
              padding: '14px 28px',
              borderRadius: '999px',
              fontSize: '14px',
              fontWeight: '600',
              textDecoration: 'none',
              boxShadow: '0 4px 16px rgba(24, 92, 67, 0.2)',
            }}
          >
            <span>{buttonText}</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '70px 6% 85px 6%',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    color: '#111827',
    borderTop: '1px solid #EEF3EE',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
  },
  headerRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: '40px',
  },
  mainTitle: {
    fontSize: 'clamp(34px, 3.8vw, 48px)',
    fontWeight: '500',
    color: '#111827',
    margin: 0,
    letterSpacing: '-0.025em',
  },
  titleArrow: {
    display: 'inline-block',
    marginLeft: '6px',
    fontWeight: '400',
  },
  subtitle: {
    fontSize: '13px',
    lineHeight: '1.5',
    color: '#6B7280',
    margin: 0,
    textAlign: 'right',
    maxWidth: '380px',
  },
  rowsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  accordionRow: {
    borderRadius: '26px',
    padding: '26px 32px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  rowTopHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowTitle: {
    fontSize: 'clamp(18px, 1.8vw, 22px)',
    fontWeight: '600',
    color: '#111827',
    letterSpacing: '-0.01em',
  },
  arrowCircle: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 3px 10px rgba(0, 0, 0, 0.08)',
    flexShrink: 0,
  },
  expandedContent: {
    marginTop: '16px',
    paddingTop: '8px',
    maxWidth: '820px',
  },
  expandedDesc: {
    fontSize: '13px',
    lineHeight: '1.55',
    color: '#2C4A28',
    margin: 0,
    fontWeight: '500',
  },
};
