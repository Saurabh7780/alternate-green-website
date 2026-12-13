import React from 'react';
import { ArrowUpRight, Play, Smile } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * TeamJourneyBentoSection
 * Pixel-accurate recreation of the reference screenshot:
 * - Header: "Your Team's Journey to Continuous Growth" (with italic serif "Journey")
 * - Subtitle & Orange CTA pill button: "Get Started Free"
 * - 3-Column Bento Grid:
 *     * Column 1:
 *         - Dark Card: "90%" with circular smiley face icon & "Employees learn better"
 *         - Portrait photo: Focused woman typing on laptop by sunny window
 *     * Column 2:
 *         - Wide co-working photo with frosted glass "► Watch Tutorial" pill badge
 *         - Bottom split row:
 *             - White card with "Collaborative" peach pill, "Collaborative Learning Environment" title & description
 *             - Meeting photo around conference table
 *     * Column 3:
 *         - Tall photo of woman in beige cardigan gesturing warmly at desk with laptop
 *         - Top-right orange circle with diagonal arrow (↗)
 *         - Bottom gradient overlay with "20K+" and "Happy Customers"
 */
export default function TeamJourneyBentoSection() {
  return (
    <section style={styles.section} id="team-journey">
      {/* Embedded CSS for strict height equalization and responsive behavior */}
      <style>{`
        .team-journey-grid {
          display: grid;
          grid-template-columns: minmax(260px, 1.05fr) minmax(360px, 1.9fr) minmax(260px, 1.05fr);
          gap: 20px;
          align-items: stretch;
          width: 100%;
          height: 520px; /* Strict uniform height across all 3 columns on desktop */
        }
        .team-journey-col-left {
          display: flex;
          flex-direction: column;
          gap: 16px;
          height: 100%;
        }
        .team-journey-col-left .stat-box {
          flex: 0 0 135px;
          height: 135px;
        }
        .team-journey-col-left .photo-box {
          flex: 1 1 0;
          min-height: 0;
          height: 100%;
        }

        .team-journey-col-center {
          display: flex;
          flex-direction: column;
          gap: 16px;
          height: 100%;
        }
        .team-journey-col-center .top-photo-box {
          flex: 0 0 295px;
          height: 295px;
        }
        .team-journey-col-center .bottom-split-box {
          flex: 1 1 0;
          min-height: 0;
          height: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .team-journey-col-center .bottom-split-box > div {
          height: 100%;
          min-height: 0;
        }

        .team-journey-col-right {
          height: 100%;
        }
        .team-journey-col-right .tall-photo-box {
          height: 100%;
        }

        @media (max-width: 991px) {
          .team-journey-grid {
            grid-template-columns: 1fr;
            height: auto;
            gap: 24px;
          }
          .team-journey-col-left {
            height: auto;
          }
          .team-journey-col-left .photo-box {
            height: 320px;
          }
          .team-journey-col-center {
            height: auto;
          }
          .team-journey-col-center .top-photo-box {
            height: 280px;
          }
          .team-journey-col-center .bottom-split-box {
            height: auto;
            grid-template-columns: 1fr;
          }
          .team-journey-col-center .bottom-split-box > div {
            min-height: 180px;
          }
          .team-journey-col-right {
            height: 480px;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Top Centered Header Row */}
        <div style={styles.header}>
          <h2 style={styles.mainTitle}>
            Your Team&apos;s{' '}
            <em style={styles.italicWord}>Journey</em>{' '}
            to<br />
            Continuous Growth
          </h2>
          <p style={styles.subtitle}>
            Empower employees to learn, track, and achieve their goals through a
            modern LMS built for growth and engagement.
          </p>
          <div style={styles.ctaRow}>
            <Link to="/contact" style={styles.orangeCtaBtn}>
              Get Started Free
            </Link>
          </div>
        </div>

        {/* 3-Column Bento Grid Showcase */}
        <div className="team-journey-grid">
          {/* ================= COLUMN 1 (Left) ================= */}
          <div className="team-journey-col-left">
            {/* Dark Metric Card */}
            <div className="stat-box" style={styles.darkStatCard}>
              <div style={styles.statTopRow}>
                <span style={styles.statNumber}>90%</span>
                <div style={styles.smileyCircle}>
                  <Smile size={18} color="#14171A" strokeWidth={2.4} />
                </div>
              </div>
              <p style={styles.statCaption}>Employees learn better</p>
            </div>

            {/* Focused Laptop Photo */}
            <div className="photo-box" style={styles.col1PhotoCard}>
              <img
                src="/showcase/bento-col1-laptop.jpg"
                alt="Professional working on laptop by sunlit window"
                style={styles.cardImage}
              />
            </div>
          </div>

          {/* ================= COLUMN 2 (Center) ================= */}
          <div className="team-journey-col-center">
            {/* Top Wide Collaborative Photo */}
            <div className="top-photo-box" style={styles.col2TopPhotoCard}>
              <img
                src="/showcase/bento-col2-top.jpg"
                alt="Two colleagues collaborating at work table with laptop"
                style={styles.cardImage}
              />
              {/* Frosted "Watch Tutorial" Badge */}
              <div style={styles.watchTutorialBadge}>
                <Play size={11} fill="#FFFFFF" color="#FFFFFF" />
                <span>Watch Tutorial</span>
              </div>
            </div>

            {/* Bottom Split Row: Text Card + Meeting Photo */}
            <div className="bottom-split-box">
              {/* Left: Collaborative Text Card */}
              <div style={styles.col2TextCard}>
                <div style={styles.col2TagPill}>Collaborative</div>
                <h3 style={styles.col2CardTitle}>
                  Collaborative Learning Environment
                </h3>
                <p style={styles.col2CardDesc}>
                  A learning environment that fosters teamwork and shared knowledge
                </p>
              </div>

              {/* Right: Team Conference Photo */}
              <div style={styles.col2MeetingCard}>
                <img
                  src="/showcase/bento-col2-bottom.jpg"
                  alt="Team meeting and strategy discussion"
                  style={styles.cardImage}
                />
              </div>
            </div>
          </div>

          {/* ================= COLUMN 3 (Right) ================= */}
          <div className="team-journey-col-right">
            <div className="tall-photo-box" style={styles.col3TallCard}>
              <img
                src="/showcase/bento-col3-tall.jpg"
                alt="Professional woman in beige cardigan gesturing warmly at desk"
                style={styles.cardImage}
              />

              {/* Top-Right Orange Arrow Circle Button */}
              <div style={styles.orangeArrowBtn}>
                <ArrowUpRight size={20} color="#FFFFFF" strokeWidth={2.5} />
              </div>

              {/* Bottom Gradient Overlay Metric */}
              <div style={styles.col3GradientOverlay}>
                <div style={styles.col3StatValue}>20K+</div>
                <div style={styles.col3StatLabel}>Happy Customers</div>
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
    padding: '90px 4% 100px 4%',
    backgroundColor: '#FAFBF8',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },

  /* Header */
  header: {
    textAlign: 'center',
    maxWidth: '720px',
    margin: '0 auto 48px auto',
  },
  mainTitle: {
    fontSize: 'clamp(34px, 4vw, 48px)',
    fontWeight: '600',
    color: '#17221B',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
    margin: '0 0 16px 0',
  },
  italicWord: {
    fontFamily: '"Playfair Display", Georgia, serif',
    fontStyle: 'italic',
    fontWeight: '400',
  },
  subtitle: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#66736A',
    margin: '0 0 24px 0',
    maxWidth: '580px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  ctaRow: {
    display: 'flex',
    justifyContent: 'center',
  },
  orangeCtaBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FA5A2A', // Vibrant coral/orange from reference
    color: '#FFFFFF',
    padding: '12px 32px',
    borderRadius: '999px',
    fontSize: '14.5px',
    fontWeight: '600',
    textDecoration: 'none',
    boxShadow: '0 6px 20px rgba(250, 90, 42, 0.35)',
    transition: 'transform 0.2s ease, background-color 0.2s ease',
  },

  /* 3-Column Bento Grid */
  bentoGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(260px, 1.05fr) minmax(360px, 1.9fr) minmax(260px, 1.05fr)',
    gap: '20px',
    alignItems: 'stretch',
    width: '100%',
  },

  /* Column 1 */
  columnLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    height: '100%',
  },
  darkStatCard: {
    backgroundColor: '#14171A', // Sleek black
    borderRadius: '22px',
    padding: '24px 22px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '125px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
  },
  statTopRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statNumber: {
    fontSize: '38px',
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 1,
    letterSpacing: '-0.02em',
  },
  smileyCircle: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statCaption: {
    fontSize: '13px',
    color: 'rgba(255, 255, 255, 0.8)',
    margin: '12px 0 0 0',
    fontWeight: '500',
  },
  col1PhotoCard: {
    height: '100%',
    borderRadius: '22px',
    overflow: 'hidden',
    backgroundColor: '#EAEFEA',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
  },

  /* Column 2 */
  columnCenter: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    height: '100%',
  },
  col2TopPhotoCard: {
    position: 'relative',
    height: '100%',
    borderRadius: '22px',
    overflow: 'hidden',
    backgroundColor: '#EAEFEA',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
  },
  watchTutorialBadge: {
    position: 'absolute',
    bottom: '16px',
    right: '16px',
    zIndex: 5,
    backgroundColor: 'rgba(20, 23, 26, 0.45)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '999px',
    padding: '7px 16px',
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  },
  col2BottomRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
    flex: 1,
  },
  col2TextCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '22px',
    padding: '22px 20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.04)',
    border: '1px solid #ECEEEB',
  },
  col2TagPill: {
    backgroundColor: '#FDF1EB',
    color: '#ED6C3A',
    padding: '3px 10px',
    borderRadius: '999px',
    fontSize: '11px',
    fontWeight: '600',
    display: 'inline-block',
    alignSelf: 'flex-start',
    marginBottom: '10px',
  },
  col2CardTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#17221B',
    lineHeight: '1.25',
    margin: '0 0 8px 0',
    letterSpacing: '-0.01em',
  },
  col2CardDesc: {
    fontSize: '12px',
    lineHeight: '1.45',
    color: '#66736A',
    margin: 0,
  },
  col2MeetingCard: {
    height: '100%',
    borderRadius: '22px',
    overflow: 'hidden',
    backgroundColor: '#EAEFEA',
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.04)',
  },

  /* Column 3 */
  columnRight: {
    height: '100%',
  },
  col3TallCard: {
    position: 'relative',
    height: '100%',
    borderRadius: '22px',
    overflow: 'hidden',
    backgroundColor: '#EAEFEA',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
  },
  orangeArrowBtn: {
    position: 'absolute',
    top: '18px',
    right: '18px',
    zIndex: 5,
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    backgroundColor: '#FA5A2A',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 14px rgba(250, 90, 42, 0.45)',
  },
  col3GradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 5,
    padding: '32px 22px 20px 22px',
    background: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 100%)',
    display: 'flex',
    flexDirection: 'column',
  },
  col3StatValue: {
    fontSize: '28px',
    fontWeight: '750',
    color: '#FFFFFF',
    lineHeight: 1,
    letterSpacing: '-0.02em',
    marginBottom: '4px',
  },
  col3StatLabel: {
    fontSize: '12.5px',
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.85)',
  },

  /* Shared Card Image */
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
};
