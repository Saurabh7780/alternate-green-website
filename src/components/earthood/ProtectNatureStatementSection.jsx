import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * ProtectNatureStatementSection
 * Pixel-perfect match for the user's reference screenshot:
 * - Left: "The SaveWorld has carried out many successful projects for reforestation and biodiversity conservation."
 * - Center: "We strive to protect nature for future generations"
 * - Right: Circular rotating badge with "help the env • help the environment" and a centered arrow →
 */
export default function ProtectNatureStatementSection({ style = {} }) {
  return (
    <section className="ag-protect-nature-section" style={{ ...styles.section, ...style }} id="protect-nature-statement">
      <style>{`
        @keyframes agSpinCircularBadge {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .ag-circular-badge-text {
          animation: agSpinCircularBadge 16s linear infinite;
          transform-origin: center;
        }

        .ag-badge-link:hover .ag-circular-badge-text {
          animation-duration: 8s;
        }

        .ag-badge-link:hover .ag-badge-arrow {
          transform: translateX(3px);
        }

        .ag-protect-grid {
          display: grid;
          grid-template-columns: 260px 1fr auto;
          align-items: center;
          gap: 48px;
        }

        @media (max-width: 1024px) {
          .ag-protect-grid {
            grid-template-columns: 1fr auto !important;
            gap: 28px !important;
          }
          .ag-protect-left-desc {
            grid-column: 1 / -1;
            order: 2;
            max-width: 100% !important;
          }
          .ag-protect-center-title {
            order: 1;
          }
          .ag-protect-badge-col {
            order: 1;
          }
        }

        @media (max-width: 640px) {
          .ag-protect-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
            text-align: left;
          }
          .ag-protect-badge-col {
            order: 3;
            margin-top: 8px;
          }
        }
      `}</style>

      <div style={styles.container}>
        <div className="ag-protect-grid">
          {/* Left: Secondary Contextual Description */}
          <div className="ag-protect-left-desc">
            <p style={styles.leftText}>
              We help organizations navigate complex environmental requirements through informed assessment, transparent processes, and practical sustainability guidance.
            </p>
          </div>

          {/* Center: Main Statement Headline */}
          <div className="ag-protect-center-title">
            <h2 style={styles.headline}>
              Making Climate Action More Credible<br />
              Through Expertise and Evidence.
            </h2>
          </div>

          {/* Right: Circular Rotating Text Badge with Arrow */}
          <div className="ag-protect-badge-col" style={styles.badgeCol}>
            <Link
              to="/about"
              className="ag-badge-link"
              style={styles.badgeLink}
              aria-label="Learn more about our climate expertise"
            >
              <div style={styles.badgeWrap}>
                {/* Rotating SVG Curved Text */}
                <svg
                  viewBox="0 0 100 100"
                  width="86"
                  height="86"
                  className="ag-circular-badge-text"
                  style={styles.badgeSvg}
                >
                  <defs>
                    <path
                      id="protectNatureCirclePath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text style={styles.svgText}>
                    <textPath href="#protectNatureCirclePath" startOffset="0%">
                      CLIMATE • CARBON • SUSTAINABILITY • ENVIRONMENT •&nbsp;
                    </textPath>
                  </text>
                </svg>

                {/* Center Static Arrow */}
                <div style={styles.centerArrowWrap}>
                  <ArrowRight
                    size={20}
                    color="#111827"
                    strokeWidth={2}
                    className="ag-badge-arrow"
                    style={{ transition: 'transform 0.25s ease' }}
                  />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '26px 0 38px 0',
    backgroundColor: '#FFFFFF',
    width: '100%',
    boxSizing: 'border-box',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
    boxSizing: 'border-box',
  },
  leftText: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#667085',
    margin: 0,
    maxWidth: '240px',
    fontWeight: '400',
  },
  headline: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: 'clamp(28px, 3.2vw, 42px)',
    fontWeight: '500',
    color: '#111827',
    lineHeight: '1.18',
    letterSpacing: '-0.025em',
    margin: 0,
  },
  badgeCol: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeLink: {
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  badgeWrap: {
    position: 'relative',
    width: '86px',
    height: '86px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeSvg: {
    width: '100%',
    height: '100%',
    display: 'block',
    overflow: 'visible',
  },
  svgText: {
    fontSize: '8.8px',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontWeight: '600',
    fill: '#475467',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
  },
  centerArrowWrap: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
  },
};
