import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageBreadcrumb from '../common/PageBreadcrumb';

/**
 * EcoProtectionRecyclingSection
 * Pixel-accurate recreation of Screenshot 1:
 * - Subtitle: "Creating a cleaner, healthier future with clients and partners."
 * - Large Headline: "01 ECO-PROTECTION & RECYCLING"
 * - Upper Right: Narrative + "Get Started" link
 * - Left mini-card: "02" + conveyor recycling machinery + Play button
 * - "\ PROTECTING NATURE TOGETHER" with (< >) carousel navigation
 * - Three cards in row:
 *     1. Woman smiling with reusable tote of fresh produce ("Free replacement of your plastic containers with eco-friendly alternatives")
 *     2. "5,000 TONS ." stats card ("▲ 20% reduced CO2", description, "03" marker)
 *     3. Test tubes laboratory card ("State-of-the-art laboratory for research", "raed more" green pill, circular arrow button)
 * - Bottom Bar: "Why Choose Clover?" + "company advantages" accordion bar
 */
export default function EcoProtectionRecyclingSection({
  eyebrow = 'BUILDING A MORE SUSTAINABLE FUTURE',
  heading = 'CLIMATE PROJECTS &\nENVIRONMENTAL IMPACT',
  description = 'Explore climate-focused initiatives and sustainability projects across carbon management, renewable energy, nature-based solutions, and environmental assessment.',
  ctaText = 'Explore Our Projects',
  ctaUrl = '#projects-portfolio',
} = {}) {
  return (
    <section style={styles.section} id="eco-protection-recycling" className="eco-protect-section">
      <style>{`
        @media (max-width: 1024px) {
          .eco-protect-section {
            padding: 20px 20px 44px 20px !important;
            min-height: auto !important;
            display: block !important;
          }
          .eco-protect-middle-row {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .eco-protect-cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 640px) {
          .eco-protect-section {
            padding: 20px 12px 40px 12px !important;
          }
          .eco-protect-container {
            padding: 0 !important;
          }
          .eco-protect-title-row {
            flex-direction: column !important;
            gap: 16px !important;
          }
          .eco-protect-title-left {
            flex: none !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
          }
          .eco-protect-mini-media {
            width: 100% !important;
            height: 190px !important;
          }
          .eco-protect-label-br {
            display: none !important;
          }
          .eco-protect-label {
            text-align: center !important;
            white-space: nowrap !important;
            margin-top: 14px !important;
          }
          .eco-protect-nav-btns {
            justify-content: center !important;
          }
          .eco-protect-cards-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .eco-protect-bottom-bar {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 14px !important;
            padding: 16px !important;
          }
        }
      `}</style>
      <div style={styles.container} className="eco-protect-container">
        {/* Breadcrumb Navigation */}
        <PageBreadcrumb items={[{ label: 'Projects' }]} style={{ marginBottom: '6px' }} />

        {/* Top Header Row */}
        <div style={styles.headerBlock}>
          <div style={styles.titleRow} className="eco-protect-title-row">
            <div style={styles.titleLeft} className="eco-protect-title-left">
              <span style={styles.stepNum01}>01</span>
              <h2 style={styles.hugeTitle}>
                {typeof heading === 'string' && heading.includes('\n') ? (
                  heading.split('\n').map((line, i, arr) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < arr.length - 1 && <br />}
                    </React.Fragment>
                  ))
                ) : (
                  heading
                )}
              </h2>
            </div>

            <div style={styles.titleRight}>
              <p style={styles.rightDesc}>
                {description}
              </p>
              <a href={ctaUrl} style={styles.getStartedLink}>
                {ctaText}
              </a>
            </div>
          </div>
        </div>

        {/* Middle Showcase Row */}
        <div style={styles.middleRow} className="eco-protect-middle-row">
          {/* Left Column: 02 Mini Card & Carousel Header */}
          <div style={styles.leftControlCol}>
            {/* 02 Mini Card */}
            <div style={styles.miniCardWrap}>
              <span style={styles.stepNum02}>02</span>
              <div style={styles.miniCardMedia} className="eco-protect-mini-media">
                <img
                  src="/showcase/s2-tech-assessment.jpg"
                  alt="Environmental assessment and field monitoring"
                  style={styles.miniCardImg}
                  onError={(e) => {
                    e.currentTarget.src = '/images/nature_terrace.jpg';
                  }}
                />
                <button type="button" style={styles.playBtn} aria-label="Play video">
                  <Play size={11} color="#111827" fill="#111827" style={{ marginLeft: 2 }} />
                </button>
              </div>
            </div>

            {/* Protecting Nature Together label & Nav buttons */}
            <div style={styles.navBlock}>
              <div style={styles.protectingLabel} className="eco-protect-label">
                <span style={styles.slash}>\</span> OUR PROJECT<span className="eco-protect-label-br"><br /></span> PORTFOLIO
              </div>
              <div style={styles.navBtnsRow} className="eco-protect-nav-btns">
                <button type="button" style={styles.circleNavBtnActive} aria-label="Previous">
                  <ChevronLeft size={16} color="#FFFFFF" strokeWidth={2.5} />
                </button>
                <button type="button" style={styles.circleNavBtnOutline} aria-label="Next">
                  <ChevronRight size={16} color="#111827" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Cards 3-Grid */}
          <div style={styles.cardsGrid} className="eco-protect-cards-grid">
            {/* Card 1: Renewable energy & nature conservation showcase */}
            <div style={styles.cardWoman}>
              <img
                src="/images/forest_aerial_road.jpg"
                alt="Forest conservation and renewable climate landscape"
                style={styles.cardWomanImg}
                onError={(e) => {
                  e.currentTarget.src = '/images/nature_terrace.jpg';
                }}
              />
              <div style={styles.cardWomanOverlay}>
                <p style={styles.cardWomanText}>
                  Advancing credible climate action through technical expertise and environmental assessment.
                </p>
              </div>
            </div>

            {/* Card 2: Project Portfolio Stat Card */}
            <div style={styles.cardTons}>
              <div style={styles.cardTonsWatermark}>
                <svg width="140" height="140" viewBox="0 0 100 100" fill="none" style={{ opacity: 0.06 }}>
                  <path d="M50 48 C36 20 18 36 48 50 C20 64 36 82 50 52 C64 82 82 64 52 50 C82 36 64 20 50 48 Z" fill="#185C43" />
                </svg>
              </div>

              <div>
                <div style={styles.tonsMetricRow}>
                  <span style={styles.tonsNumber}>PORTFOLIO</span>
                </div>
                <div style={{ ...styles.tonsLabel, marginTop: '6px' }}>
                  Climate &amp; Sustainability Initiatives
                </div>
              </div>

              <div style={styles.portfolioImgWrap}>
                <img
                  src="/showcase/s2-team-table.jpg"
                  alt="Climate and Sustainability Project Management"
                  style={styles.portfolioImg}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/showcase/s1-laptop-data.jpg';
                  }}
                />
              </div>

              <div style={styles.tonsBottomBlock}>
                <div style={styles.co2Tag}>
                  <span style={styles.greenTriangle}>▲</span> EVIDENCE-BASED <strong style={{ color: '#111827' }}>CLIMATE ACTION</strong>
                </div>
                <p style={styles.tonsDescription}>
                  Explore projects and initiatives focused on measurable environmental outcomes and responsible climate action.
                </p>
                <div style={styles.stepNum03}>03</div>
              </div>
            </div>

            {/* Card 3: Environmental assessment & documentation */}
            <div style={styles.cardLab}>
              <div style={styles.labImgWrap}>
                <img
                  src="/showcase/s1-collab-docs.jpg"
                  alt="Environmental assessment and sustainability project development"
                  style={styles.labImg}
                  onError={(e) => {
                    e.currentTarget.src = '/showcase/s2-tech-assessment.jpg';
                  }}
                />
              </div>

              <p style={styles.labDesc}>
                Environmental assessment and sustainability project development.
              </p>

              <div style={styles.labActionsRow}>
                <Link to="/services" style={styles.readMoreGreenBtn}>
                  Explore Services
                </Link>
                <Link to="/services" style={styles.roundGreenArrowBtn} aria-label="Explore services">
                  <ChevronRight size={17} color="#FFFFFF" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '20px 0 44px 0',
    minHeight: 'calc(100vh - 68px)',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#111827',
    boxSizing: 'border-box',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },

  /* Header */
  headerBlock: {
    marginBottom: '18px',
  },
  topSubtitle: {
    fontSize: '12px',
    color: '#8D9A91',
    marginBottom: '6px',
    fontWeight: '400',
  },
  titleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '24px',
  },
  titleLeft: {
    position: 'relative',
    paddingLeft: '28px',
    flex: '1 1 540px',
    maxWidth: '640px',
  },
  stepNum01: {
    position: 'absolute',
    top: '3px',
    left: '0',
    fontSize: '11px',
    fontWeight: '600',
    color: '#111827',
  },
  hugeTitle: {
    fontSize: 'clamp(30px, 3.5vw, 48px)',
    fontWeight: '600',
    lineHeight: '1.05',
    letterSpacing: '-0.025em',
    color: '#111827',
    margin: 0,
  },
  titleRight: {
    maxWidth: '320px',
    marginTop: '6px',
  },
  rightDesc: {
    fontSize: '12.5px',
    lineHeight: '1.55',
    color: '#65746A',
    marginBottom: '10px',
  },
  getStartedLink: {
    display: 'inline-block',
    fontSize: '13px',
    fontWeight: '700',
    color: '#111827',
    textDecoration: 'none',
  },

  /* Middle Row */
  middleRow: {
    display: 'grid',
    gridTemplateColumns: '165px 1fr',
    gap: '28px',
    alignItems: 'stretch',
    marginBottom: '0',
  },

  /* Left Controls Column */
  leftControlCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingTop: '4px',
  },
  miniCardWrap: {
    position: 'relative',
    paddingTop: '18px',
  },
  stepNum02: {
    position: 'absolute',
    top: '0',
    left: '0',
    fontSize: '11px',
    fontWeight: '600',
    color: '#111827',
  },
  miniCardMedia: {
    position: 'relative',
    width: '132px',
    height: '96px',
    borderRadius: '18px',
    overflow: 'hidden',
    boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
  },
  miniCardImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  playBtn: {
    position: 'absolute',
    bottom: '6px',
    left: '6px',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
  },
  navBlock: {
    marginTop: 'auto',
    paddingBottom: '6px',
  },
  protectingLabel: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.3',
    letterSpacing: '0.04em',
    marginBottom: '16px',
  },
  slash: {
    fontWeight: '400',
    color: '#8D9A91',
    marginRight: '2px',
  },
  navBtnsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  circleNavBtnActive: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#185C43',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0, 208, 108, 0.28)',
  },
  circleNavBtnOutline: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    border: '1px solid #D1D9D3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },

  /* 3 Cards Grid */
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '22px',
    alignItems: 'stretch',
  },

  /* Card 1: Woman */
  cardWoman: {
    position: 'relative',
    borderRadius: '26px',
    overflow: 'hidden',
    minHeight: '385px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
    backgroundColor: '#F5F7F5',
  },
  cardWomanImg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  cardWomanOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 60%)',
    display: 'flex',
    alignItems: 'flex-end',
    padding: '24px 20px',
  },
  cardWomanText: {
    color: '#FFFFFF',
    fontSize: '13px',
    lineHeight: '1.45',
    margin: 0,
    fontWeight: '450',
  },

  /* Card 2: 5,000 Tons */
  cardTons: {
    position: 'relative',
    backgroundColor: '#F7F8F7',
    borderRadius: '26px',
    padding: '28px 22px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '385px',
    overflow: 'hidden',
  },
  cardTonsWatermark: {
    position: 'absolute',
    top: '40px',
    right: '-20px',
    pointerEvents: 'none',
  },
  tonsMetricRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '8px',
  },
  tonsNumber: {
    fontSize: 'clamp(36px, 3.4vw, 46px)',
    fontWeight: '600',
    letterSpacing: '-0.02em',
    color: '#111827',
    lineHeight: 1,
  },
  tonsLabel: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#185C43',
    letterSpacing: '0.06em',
  },
  portfolioImgWrap: {
    width: '100%',
    height: '128px',
    borderRadius: '16px',
    overflow: 'hidden',
    margin: '14px 0',
    backgroundColor: '#EEF4EF',
    border: '1px solid #E3EAE4',
  },
  portfolioImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  tonsBottomBlock: {
    position: 'relative',
  },
  co2Tag: {
    fontSize: '11px',
    color: '#4B5A51',
    fontWeight: '500',
    marginBottom: '6px',
  },
  greenTriangle: {
    color: '#185C43',
    fontSize: '10px',
    marginRight: '2px',
  },
  tonsDescription: {
    fontSize: '12px',
    lineHeight: '1.55',
    color: '#65746A',
    margin: 0,
    maxWidth: '220px',
  },
  stepNum03: {
    position: 'absolute',
    bottom: '0',
    right: '0',
    fontSize: '11px',
    fontWeight: '600',
    color: '#111827',
  },

  /* Card 3: Lab */
  cardLab: {
    backgroundColor: '#FFFFFF',
    borderRadius: '26px',
    padding: '18px 18px 20px 18px',
    border: '1px solid #ECEFEA',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '385px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.03)',
  },
  labImgWrap: {
    width: '100%',
    height: '195px',
    borderRadius: '18px',
    overflow: 'hidden',
    backgroundColor: '#EEF4EF',
  },
  labImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  labDesc: {
    fontSize: '12px',
    color: '#707F75',
    lineHeight: '1.45',
    margin: '12px 0',
  },
  labActionsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    marginTop: 'auto',
  },
  readMoreGreenBtn: {
    flex: 1,
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    borderRadius: '999px',
    padding: '10px 20px',
    fontSize: '12.5px',
    fontWeight: '600',
    textAlign: 'center',
    textDecoration: 'none',
    boxShadow: '0 4px 14px rgba(0, 208, 108, 0.25)',
  },
  roundGreenArrowBtn: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#185C43',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    boxShadow: '0 4px 14px rgba(0, 208, 108, 0.25)',
  },
};
