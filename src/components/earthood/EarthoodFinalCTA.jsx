import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Clock, FileCheck2, Award, Globe, CheckCircle2 } from 'lucide-react';
import usePageContent from '../../hooks/usePageContent';

/**
 * EarthoodFinalCTA
 * Modern, authentic, and architectural Final Call-To-Action:
 * - Brand shade #D8EDBE pastel pistachio container
 * - Minimalist concentric circular ripple rings background matching the user reference
 * - Crisp typography and high-contrast accessible styling
 * - Dual action buttons: "Schedule an Auditor Consultation" & "Explore Verification Services"
 * - Operational commitments: 48h desk assessment, Mutual NDA, Zero conflict of interest
 * - 4 structured accreditation tokens (UNFCCC CDM DOE, Verra & Gold Standard, 3,000+ Audits, ISO 14065 & GCC)
 */

const RINGS_CLUSTER_1 = Array.from({ length: 28 }, (_, i) => 70 + i * 18);
const RINGS_CLUSTER_2 = Array.from({ length: 24 }, (_, i) => 50 + i * 18);
const RINGS_CLUSTER_3 = Array.from({ length: 24 }, (_, i) => 50 + i * 18);
const RINGS_CLUSTER_4 = Array.from({ length: 22 }, (_, i) => 60 + i * 18);

export default function EarthoodFinalCTA({
  eyebrow = null,
  heading = null,
  description = null,
  primaryBtnText = null,
  primaryBtnLink = null,
  secondaryBtnText = null,
  secondaryBtnLink = null,
  supportingPoints = null,
  trustCards = null,
}) {
  const { getBlockContent } = usePageContent('home');
  const ctaContent = getBlockContent('cta', {
    badge: 'CLIMATE & SUSTAINABILITY CONSULTANCY',
    heading: 'Ready to Advance Your Climate Goals?',
    subheading: 'Discuss your carbon project, emissions assessment, or sustainability reporting needs with our team and identify a practical next step.',
    cta_text: 'Discuss Your Project',
    cta_url: '/contact',
    secondary_cta_text: 'Explore Our Services',
    secondary_cta_url: '/services',
  });

  const displayEyebrow = eyebrow || ctaContent.badge || 'CLIMATE & SUSTAINABILITY CONSULTANCY';
  const displayHeading = heading || ctaContent.heading || 'Ready to Advance Your Climate Goals?';
  const displayDescription = description || ctaContent.subheading || 'Discuss your carbon project, emissions assessment, or sustainability reporting needs with our team and identify a practical next step.';
  const displayPrimaryBtnText = primaryBtnText || ctaContent.cta_text || 'Discuss Your Project';
  const displayPrimaryBtnLink = primaryBtnLink || ctaContent.cta_url || '/contact';
  const displaySecondaryBtnText = secondaryBtnText || ctaContent.secondary_cta_text || 'Explore Our Services';
  const displaySecondaryBtnLink = secondaryBtnLink || ctaContent.secondary_cta_url || '/services';
  const displayPoints = supportingPoints || ctaContent.points || [
    'Clear Scope Definition',
    'Evidence-Led Assessment',
    'Transparent Communication',
  ];
  return (
    <section style={styles.section} id="final-cta">
      <style>{`
        .ag-cta-primary-btn {
          transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease, color 0.2s ease;
        }
        .ag-cta-primary-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(16, 52, 34, 0.35) !important;
          background-color: #153A28 !important;
          color: #FFFFFF !important;
        }
        .ag-cta-primary-btn:hover .ag-cta-arrow {
          transform: translateX(4px);
        }
        .ag-cta-arrow {
          transition: transform 0.2s ease;
        }
        .ag-cta-secondary-btn {
          transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }
        .ag-cta-secondary-btn:hover {
          background-color: #F4FAF5 !important;
          border-color: rgba(30, 77, 53, 0.4) !important;
          transform: translateY(-2px);
        }
        .ag-trust-card {
          transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }
        .ag-trust-card:hover {
          border-color: rgba(33, 134, 90, 0.35) !important;
          box-shadow: 0 8px 24px rgba(22, 64, 46, 0.12) !important;
          transform: translateY(-2px);
        }
        @media (max-width: 900px) {
          .ag-trust-cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
          }
          .ag-cta-card {
            padding: 52px 24px 44px 24px !important;
          }
        }
        @media (max-width: 600px) {
          .ag-trust-cards-grid {
            grid-template-columns: 1fr !important;
          }
          .ag-cta-btn-row {
            flex-direction: column !important;
            width: 100% !important;
          }
          .ag-cta-primary-btn, .ag-cta-secondary-btn {
            width: 100% !important;
            justify-content: center !important;
            box-sizing: border-box !important;
          }
          .ag-commitments-row {
            flex-direction: column !important;
            align-items: center !important;
            gap: 8px !important;
          }
          .ag-commitment-dot {
            display: none !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        <div style={styles.card} className="ag-cta-card">
          {/* ========================================================================= */}
          {/* LAYER 1: AMBIENT GLOW & CONCENTRIC CIRCULAR RINGS (MINIMALIST PATTERN)    */}
          {/* ========================================================================= */}
          <div style={styles.ambientTopGlow} />
          <div style={styles.ambientBottomGlow} />

          {/* Concentric Circular Rings SVG matching user reference */}
          <svg
            style={styles.ringsSvg}
            viewBox="0 0 1200 540"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ctaRingGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#21865A" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#315E46" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#42B883" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="ctaRingGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E4D35" stopOpacity="0.38" />
                <stop offset="60%" stopColor="#2E7D56" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#42B883" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="ctaRingGrad3" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#21865A" stopOpacity="0.35" />
                <stop offset="70%" stopColor="#315E46" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#1B4D35" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Cluster 1: Upper Center Ripples (Top Focal Wave) */}
            <g opacity="0.9">
              {RINGS_CLUSTER_1.map((r, i) => (
                <circle
                  key={`c1-${i}`}
                  cx="430"
                  cy="-35"
                  r={r}
                  stroke="url(#ctaRingGrad1)"
                  strokeWidth={i % 4 === 0 ? "1.5" : "1"}
                  strokeOpacity={Math.max(0.08, 0.44 - (i / 28) * 0.3)}
                  fill="none"
                />
              ))}
            </g>

            {/* Cluster 2: Bottom-Left Ripples */}
            <g opacity="0.85">
              {RINGS_CLUSTER_2.map((r, i) => (
                <circle
                  key={`c2-${i}`}
                  cx="110"
                  cy="560"
                  r={r}
                  stroke="url(#ctaRingGrad2)"
                  strokeWidth={i % 3 === 0 ? "1.5" : "1"}
                  strokeOpacity={Math.max(0.08, 0.4 - (i / 24) * 0.28)}
                  fill="none"
                />
              ))}
            </g>

            {/* Cluster 3: Bottom-Center/Right Ripples */}
            <g opacity="0.85">
              {RINGS_CLUSTER_3.map((r, i) => (
                <circle
                  key={`c3-${i}`}
                  cx="690"
                  cy="590"
                  r={r}
                  stroke="url(#ctaRingGrad3)"
                  strokeWidth={i % 4 === 0 ? "1.5" : "1"}
                  strokeOpacity={Math.max(0.07, 0.38 - (i / 24) * 0.26)}
                  fill="none"
                />
              ))}
            </g>

            {/* Cluster 4: Top-Right Ripple Arc */}
            <g opacity="0.8">
              {RINGS_CLUSTER_4.map((r, i) => (
                <circle
                  key={`c4-${i}`}
                  cx="1160"
                  cy="80"
                  r={r}
                  stroke="url(#ctaRingGrad1)"
                  strokeWidth="1.1"
                  strokeOpacity={Math.max(0.07, 0.35 - (i / 22) * 0.24)}
                  fill="none"
                />
              ))}
            </g>
          </svg>

          {/* ========================================================================= */}
          {/* LAYER 2: STRUCTURED EDITORIAL CONTENT                                     */}
          {/* ========================================================================= */}
          <div style={styles.contentWrap}>
            {/* Eyebrow Status Badge */}
            <div style={styles.badgeWrap}>
              <div style={styles.badgePill}>
                <span style={styles.statusDot} />
                <span style={styles.badgeText}>{displayEyebrow}</span>
              </div>
            </div>

            {/* Direct, Impactful Headline */}
            <h2 style={styles.heading}>
              {displayHeading}
            </h2>

            {/* Subtitle with Clear Technical Value Proposition */}
            <p style={styles.subtext}>
              {displayDescription}
            </p>

            {/* Action Buttons Row */}
            <div style={styles.btnRow} className="ag-cta-btn-row">
              {displayPrimaryBtnLink && displayPrimaryBtnLink.startsWith('#') ? (
                <a href={displayPrimaryBtnLink} className="ag-cta-primary-btn" style={styles.primaryBtn}>
                  <span>{displayPrimaryBtnText}</span>
                  <ArrowRight size={16} className="ag-cta-arrow" />
                </a>
              ) : (
                <Link to={displayPrimaryBtnLink} className="ag-cta-primary-btn" style={styles.primaryBtn}>
                  <span>{displayPrimaryBtnText}</span>
                  <ArrowRight size={16} className="ag-cta-arrow" />
                </Link>
              )}

              {displaySecondaryBtnLink && displaySecondaryBtnLink.startsWith('#') ? (
                <a href={displaySecondaryBtnLink} className="ag-cta-secondary-btn" style={styles.secondaryBtn}>
                  <FileCheck2 size={16} color="#21865A" />
                  <span>{displaySecondaryBtnText}</span>
                </a>
              ) : (
                <Link to={displaySecondaryBtnLink} className="ag-cta-secondary-btn" style={styles.secondaryBtn}>
                  <FileCheck2 size={16} color="#21865A" />
                  <span>{displaySecondaryBtnText}</span>
                </Link>
              )}
            </div>

            {/* Operational Commitments (Tactile Reassurance) */}
            <div style={styles.commitmentsRow} className="ag-commitments-row">
              {displayPoints.map((point, pIdx) => (
                <React.Fragment key={pIdx}>
                  {pIdx > 0 && <span style={styles.commitmentDot} className="ag-commitment-dot">•</span>}
                  <div style={styles.commitmentItem}>
                    <CheckCircle2 size={14} color="#21865A" />
                    <span>{point}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>

            {/* ========================================================================= */}
            {/* LAYER 3: 4 ACCREDITATION MICRO-CARDS (STRUCTURED CREDIBILITY)             */}
            {/* ========================================================================= */}
            <div style={styles.trustGrid} className="ag-trust-cards-grid">
              {trustCards && Array.isArray(trustCards) && trustCards.length > 0 ? (
                trustCards.map((c, cIdx) => (
                  <div key={cIdx} className="ag-trust-card" style={styles.trustCard}>
                    <div style={styles.cardIconBox}>
                      {React.isValidElement(c.icon)
                        ? c.icon
                        : typeof c.icon === 'function' || (typeof c.icon === 'object' && c.icon !== null)
                        ? React.createElement(c.icon, { size: 18, color: '#21865A' })
                        : <ShieldCheck size={18} color="#21865A" />}
                    </div>
                    <div style={styles.cardTextBox}>
                      <div style={styles.cardTitle}>{c.title}</div>
                      <div style={styles.cardDesc}>{c.desc || c.sub}</div>
                    </div>
                  </div>
                ))
              ) : (
                <>
                  {/* Card 1: Carbon Assessment */}
                  <div className="ag-trust-card" style={styles.trustCard}>
                    <div style={styles.cardIconBox}>
                      <ShieldCheck size={18} color="#21865A" />
                    </div>
                    <div style={styles.cardTextBox}>
                      <div style={styles.cardTitle}>Carbon Assessment</div>
                      <div style={styles.cardDesc}>Project Scope &amp; Evidence</div>
                    </div>
                  </div>

                  {/* Card 2: GHG Accounting */}
                  <div className="ag-trust-card" style={styles.trustCard}>
                    <div style={styles.cardIconBox}>
                      <FileCheck2 size={18} color="#21865A" />
                    </div>
                    <div style={styles.cardTextBox}>
                      <div style={styles.cardTitle}>GHG Accounting</div>
                      <div style={styles.cardDesc}>Emissions Data &amp; Reporting</div>
                    </div>
                  </div>

                  {/* Card 3: Climate Expertise */}
                  <div className="ag-trust-card" style={styles.trustCard}>
                    <div style={styles.cardIconBox}>
                      <Globe size={18} color="#21865A" />
                    </div>
                    <div style={styles.cardTextBox}>
                      <div style={styles.cardTitle}>Climate Expertise</div>
                      <div style={styles.cardDesc}>Methodology-Led Review</div>
                    </div>
                  </div>

                  {/* Card 4: Environmental Integrity */}
                  <div className="ag-trust-card" style={styles.trustCard}>
                    <div style={styles.cardIconBox}>
                      <Award size={18} color="#21865A" />
                    </div>
                    <div style={styles.cardTextBox}>
                      <div style={styles.cardTitle}>Environmental Integrity</div>
                      <div style={styles.cardDesc}>Quality &amp; Transparency</div>
                    </div>
                  </div>
                </>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '76px 24px 90px 24px',
    backgroundColor: '#FAFBF8',
    position: 'relative',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },

  /* Shade #D8EDBE Pastel Pistachio Card Container */
  card: {
    background: 'linear-gradient(145deg, #E2F3CB 0%, #D8EDBE 52%, #CCE6B0 100%)',
    borderRadius: '28px',
    padding: '62px 44px 50px 44px',
    position: 'relative',
    overflow: 'hidden',
    border: '1px solid rgba(49, 94, 70, 0.16)',
    boxShadow: '0 24px 64px -12px rgba(49, 94, 70, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.65)',
    boxSizing: 'border-box',
    textAlign: 'center',
  },

  /* Ambient Soft Glows */
  ambientTopGlow: {
    position: 'absolute',
    top: '-20%',
    left: '38%',
    width: '560px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.6) 0%, rgba(216, 237, 190, 0) 70%)',
    filter: 'blur(55px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  ambientBottomGlow: {
    position: 'absolute',
    bottom: '-25%',
    right: '20%',
    width: '500px',
    height: '350px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.5) 0%, rgba(216, 237, 190, 0) 70%)',
    filter: 'blur(50px)',
    pointerEvents: 'none',
    zIndex: 0,
  },

  /* Concentric Ripple Rings SVG */
  ringsSvg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 1,
    overflow: 'hidden',
  },

  /* Content Wrapper */
  contentWrap: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '820px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },

  badgeWrap: {
    marginBottom: '18px',
  },
  badgePill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(22, 64, 46, 0.08)',
    border: '1px solid rgba(22, 64, 46, 0.16)',
    padding: '6px 16px',
    borderRadius: '9999px',
    backdropFilter: 'blur(10px)',
  },
  statusDot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    backgroundColor: '#21865A',
    boxShadow: '0 0 6px #21865A',
  },
  badgeText: {
    color: '#16432E',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },

  heading: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: 'clamp(30px, 3.7vw, 46px)',
    fontWeight: '700',
    color: '#0E2E1F',
    lineHeight: 1.18,
    letterSpacing: '-0.03em',
    margin: '0 0 16px 0',
  },

  subtext: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '15.5px',
    lineHeight: 1.62,
    color: '#264D37',
    margin: '0 0 30px 0',
    maxWidth: '640px',
    fontWeight: '400',
  },

  /* Buttons Row */
  btnRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '14px',
    flexWrap: 'wrap',
    marginBottom: '24px',
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '9px',
    backgroundColor: '#1E4D35',
    color: '#FFFFFF',
    fontSize: '14.5px',
    fontWeight: '650',
    padding: '13px 26px',
    borderRadius: '9999px',
    textDecoration: 'none',
    boxShadow: '0 6px 20px rgba(30, 77, 53, 0.28)',
    letterSpacing: '-0.01em',
  },
  secondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    color: '#16432E',
    fontSize: '14px',
    fontWeight: '600',
    padding: '13px 22px',
    borderRadius: '9999px',
    textDecoration: 'none',
    border: '1px solid rgba(30, 77, 53, 0.22)',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
    letterSpacing: '-0.01em',
  },

  /* Commitments / Reassurance */
  commitmentsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    flexWrap: 'wrap',
    marginBottom: '38px',
  },
  commitmentItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12.5px',
    color: '#224D36',
    fontWeight: '500',
  },
  commitmentDot: {
    color: 'rgba(22, 64, 46, 0.28)',
    fontSize: '12px',
  },

  /* 4 Structured Credibility Cards */
  trustGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '14px',
    width: '100%',
    paddingTop: '30px',
    borderTop: '1px solid rgba(30, 77, 53, 0.14)',
  },
  trustCard: {
    backgroundColor: '#FFFFFF',
    border: '1px solid rgba(30, 77, 53, 0.12)',
    borderRadius: '16px',
    padding: '14px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textAlign: 'left',
    boxSizing: 'border-box',
    boxShadow: '0 4px 14px rgba(22, 64, 46, 0.05)',
  },
  cardIconBox: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    backgroundColor: '#E8F5EE',
    border: '1px solid rgba(33, 134, 90, 0.25)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  cardTextBox: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: 1.25,
  },
  cardTitle: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#0E2E1F',
    letterSpacing: '-0.01em',
  },
  cardDesc: {
    fontSize: '11px',
    color: '#3D6350',
    marginTop: '2px',
    fontWeight: '450',
  },
};
