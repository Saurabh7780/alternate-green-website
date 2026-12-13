import React from 'react';
import { MapPin, ChevronLeft, ChevronRight, Play, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageBreadcrumb from '../common/PageBreadcrumb';

/**
 * SunlightWindHeroSection
 * High-fidelity hero section for Alternate Green Services page:
 * - Breadcrumb: Services
 * - Eyebrow pill: OUR SERVICES
 * - Heading: "Comprehensive Climate, Carbon & Sustainability Solutions."
 * - Description: "From carbon project assessment and greenhouse gas accounting..."
 * - Action buttons: "Explore Our Services" & "Discuss Your Requirements"
 */
export default function SunlightWindHeroSection({
  showBreadcrumb = true,
  showEyebrow = true,
  showSponsors = false,
  showVisualStage = false,
  style = {},
}) {
  const sponsors = [
    { name: 'Retool', icon: 'Retool' },
    { name: 'Remote', icon: 'R remote' },
    { name: 'ARC', icon: '🜛 ARC' },
    { name: 'Raycast', icon: '❖ Raycast' },
    { name: 'runway', icon: 'R runway' },
    { name: 'ramp', icon: 'ramp ⊿' },
    { name: 'HEX', icon: 'HEX' },
    { name: 'Vercel', icon: '▲ Vercel' },
    { name: 'descript', icon: '☷ descript' },
    { name: 'Cash App', icon: '$ Cash' },
  ];

  return (
    <section
      style={{
        ...styles.section,
        paddingBottom: showVisualStage || showSponsors ? '54px' : '22px',
        ...style,
      }}
      id="sunlight-wind-hero"
    >
      <style>{`
        @keyframes floatSubtle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .sunlight-floating-badge {
          animation: floatSubtle 4s ease-in-out infinite;
        }

        .sunlight-interactive-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .sunlight-interactive-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08) !important;
        }

        .sunlight-sponsor-logo {
          transition: opacity 0.2s ease, color 0.2s ease;
        }
        .sunlight-sponsor-logo:hover {
          color: #123D2B !important;
          opacity: 1 !important;
        }

        @media (max-width: 1080px) {
          .sunlight-side-widget-left {
            left: 10px !important;
          }
          .sunlight-side-widget-right {
            right: 10px !important;
          }
        }

        @media (max-width: 860px) {
          .sunlight-side-widget-left,
          .sunlight-side-widget-right {
            position: static !important;
            transform: none !important;
            margin: 16px auto !important;
          }
          .sunlight-stage-inner {
            flex-direction: column !important;
          }
          .sunlight-art-box {
            height: 340px !important;
          }
        }

        @media (max-width: 540px) {
          .sunlight-art-box {
            height: 240px !important;
          }
          .sunlight-side-widget-left,
          .sunlight-side-widget-right {
            width: 100% !important;
            max-width: 320px !important;
            box-sizing: border-box !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Breadcrumb Navigation */}
        {showBreadcrumb && (
          <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '24px' }}>
            <PageBreadcrumb items={[{ label: 'Services' }]} />
          </div>
        )}

        {/* Eyebrow Pill */}
        {showEyebrow && (
          <div style={styles.eyebrowWrap}>
            <div style={styles.eyebrowPill}>
              <span style={styles.eyebrowText}>OUR SERVICES</span>
            </div>
          </div>
        )}

        {/* Display Heading */}
        <h1 style={styles.displayHeading}>
          Comprehensive Climate, Carbon &amp;<br />
          Sustainability Solutions.
        </h1>

        {/* Subtitle */}
        <p style={styles.subtitle}>
          From carbon project assessment and greenhouse gas accounting to ESG advisory and environmental consulting, Alternate Green supports organizations in understanding, managing, and advancing their climate and sustainability objectives.
        </p>

        {/* Action Buttons */}
        <div style={{ ...styles.actionRow, marginBottom: showVisualStage ? '44px' : '16px' }}>
          <Link to="/services" style={styles.greenSolutionsBtn}>
            <span>Explore Our Services</span>
            <div style={styles.playIconCircle}>
              <ArrowRight size={12} color="#FFFFFF" />
            </div>
          </Link>

          <Link to="/contact" style={styles.joinSystemsBtn}>
            <span>Discuss Your Requirements</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Optional Central 3D Stage Composition */}
        {showVisualStage && (
          <div style={styles.stageWrapper}>
            {/* Left Floating Widget: Location Pin & Nav Arrows */}
            <div className="sunlight-side-widget-left sunlight-interactive-card" style={styles.leftWidget}>
              <div style={styles.locationPinIcon}>
                <MapPin size={18} color="#21865A" fill="#E8F5EE" />
              </div>
              <div style={styles.locationTextGroup}>
                <span style={styles.locationCity}>2689 Greenland,</span>
                <span style={styles.locationState}>Sp9, UEA</span>
              </div>
              <div style={styles.navPillButtons}>
                <button style={styles.arrowCircleBtn} aria-label="Previous location">
                  <ChevronLeft size={14} color="#FFFFFF" />
                </button>
                <button style={styles.arrowCircleBtn} aria-label="Next location">
                  <ChevronRight size={14} color="#FFFFFF" />
                </button>
              </div>
            </div>

            {/* Central 3D Render Canvas Box */}
            <div className="sunlight-art-box" style={styles.centerArtBox}>
              <img
                src="/images/solar_wind_island.jpg"
                alt="Sunlight & Wind Green Power 3D Concept Island"
                style={styles.islandImage}
              />

              {/* Overlapping Floating Pill Badge: Green Energy Saving */}
              <div className="sunlight-floating-badge" style={styles.savingBadge}>
                <div style={styles.savingPlayCircle}>
                  <Play size={12} fill="#143B2A" color="#143B2A" style={{ marginLeft: '1px' }} />
                </div>
                <span style={styles.savingText}>Green Energy Saving</span>
              </div>
            </div>

            {/* Right Floating Widget: +29k New Projects & Eco Glyphs */}
            <div className="sunlight-side-widget-right sunlight-interactive-card" style={styles.rightWidget}>
              <div style={styles.avatarStack}>
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&auto=format&fit=crop&q=80"
                  alt="Project member 1"
                  style={{ ...styles.avatarThumb, zIndex: 3 }}
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80"
                  alt="Project member 2"
                  style={{ ...styles.avatarThumb, marginLeft: '-10px', zIndex: 2 }}
                />
                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&auto=format&fit=crop&q=80"
                  alt="Project member 3"
                  style={{ ...styles.avatarThumb, marginLeft: '-10px', zIndex: 1 }}
                />
              </div>

              <div style={styles.projectsCounter}>+29k New Projects</div>

              {/* Row of Eco Glyphs */}
              <div style={styles.ecoGlyphsRow}>
                <span style={styles.ecoGlyph} title="Eco Material">♻</span>
                <span style={styles.ecoGlyph} title="Solar Panel">☀</span>
                <span style={styles.ecoGlyph} title="Wind Power">⎈</span>
                <span style={styles.ecoGlyph} title="Zero Carbon">🜛</span>
                <span style={styles.ecoGlyph} title="Renewable">☘</span>
              </div>

              {/* Active Indicator Dots */}
              <div style={styles.indicatorDotsRow}>
                <span style={{ ...styles.indicatorDot, backgroundColor: '#A8BCB0' }} />
                <span style={{ ...styles.indicatorDot, backgroundColor: '#143B2A', width: '14px' }} />
                <span style={{ ...styles.indicatorDot, backgroundColor: '#A8BCB0' }} />
              </div>
            </div>
          </div>
        )}

        {/* Optional Sponsor Logos Row */}
        {showSponsors && (
          <div style={styles.sponsorBar}>
            {sponsors.map((sp, idx) => (
              <span key={idx} className="sunlight-sponsor-logo" style={styles.sponsorItem}>
                {sp.icon}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '36px 4% 54px 4%',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#101828',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    textAlign: 'center',
    boxSizing: 'border-box',
  },
  eyebrowWrap: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  eyebrowPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '9px',
    padding: '7px 22px',
    backgroundColor: '#FFFFFF',
    borderRadius: '999px',
    border: '1px solid #E6ECE8',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)',
    fontSize: '13px',
  },
  arrowDim: {
    color: '#98A2B3',
    fontSize: '12px',
  },
  eyebrowText: {
    fontWeight: '500',
    color: '#1D3D2D',
  },
  displayHeading: {
    fontSize: 'clamp(32px, 4.2vw, 54px)',
    fontWeight: '500',
    color: '#163B2A',
    lineHeight: '1.18',
    letterSpacing: '-0.03em',
    margin: '0 0 18px 0',
  },
  subtitle: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#55685D',
    maxWidth: '680px',
    margin: '0 auto 32px auto',
  },
  actionRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    rowGap: '12px',
    marginBottom: '44px',
  },
  greenSolutionsBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#2F5943',
    color: '#FFFFFF',
    padding: '12px 26px',
    borderRadius: '999px',
    fontSize: '14px',
    fontWeight: '600',
    textDecoration: 'none',
    boxShadow: '0 6px 20px rgba(47, 89, 67, 0.22)',
  },
  playIconCircle: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinSystemsBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    color: '#101828',
    padding: '12px 24px',
    borderRadius: '999px',
    border: '1.5px solid #D5DDD7',
    fontSize: '14px',
    fontWeight: '600',
    textDecoration: 'none',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
  },
  stageWrapper: {
    position: 'relative',
    maxWidth: '1200px',
    margin: '0 auto',
    minHeight: '480px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerArtBox: {
    width: '100%',
    maxWidth: '1040px',
    height: '520px',
    borderRadius: '32px',
    overflow: 'hidden',
    position: 'relative',
    boxShadow: '0 20px 50px rgba(18, 61, 43, 0.07)',
    border: '1px solid #EDF3EF',
    backgroundColor: '#FFFFFF',
  },
  islandImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  savingBadge: {
    position: 'absolute',
    bottom: '36px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.95)',
    borderRadius: '999px',
    padding: '10px 24px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '12px',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
    zIndex: 5,
  },
  savingPlayCircle: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: 'rgba(20, 59, 42, 0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  savingText: {
    fontSize: '13.5px',
    fontWeight: '600',
    color: '#143B2A',
    letterSpacing: '-0.01em',
  },
  leftWidget: {
    position: 'absolute',
    left: '20px',
    top: '55%',
    transform: 'translateY(-50%)',
    zIndex: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: '22px',
    padding: '18px 20px',
    boxShadow: '0 16px 36px rgba(0, 0, 0, 0.08)',
    border: '1px solid #EDF2EE',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '10px',
    textAlign: 'left',
  },
  locationPinIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#F0F8F3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationTextGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  locationCity: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#101828',
  },
  locationState: {
    fontSize: '12px',
    color: '#667085',
  },
  navPillButtons: {
    backgroundColor: '#0D1110',
    borderRadius: '999px',
    display: 'flex',
    alignItems: 'center',
    padding: '4px 6px',
    gap: '4px',
  },
  arrowCircleBtn: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
  },
  rightWidget: {
    position: 'absolute',
    right: '20px',
    top: '55%',
    transform: 'translateY(-50%)',
    zIndex: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: '22px',
    padding: '18px 22px',
    boxShadow: '0 16px 36px rgba(0, 0, 0, 0.08)',
    border: '1px solid #EDF2EE',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '10px',
    textAlign: 'left',
  },
  avatarStack: {
    display: 'flex',
    alignItems: 'center',
  },
  avatarThumb: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: '2px solid #FFFFFF',
    objectFit: 'cover',
  },
  projectsCounter: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#101828',
    letterSpacing: '-0.01em',
  },
  ecoGlyphsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '15px',
    color: '#344054',
  },
  ecoGlyph: {
    opacity: 0.8,
  },
  indicatorDotsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    marginTop: '2px',
  },
  indicatorDot: {
    width: '6px',
    height: '6px',
    borderRadius: '999px',
  },
  sponsorBar: {
    marginTop: '56px',
    paddingTop: '32px',
    borderTop: '1px solid #F0F4F1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '24px',
  },
  sponsorItem: {
    fontSize: '16px',
    fontWeight: '600',
    letterSpacing: '-0.02em',
    color: '#A0ABA4',
    cursor: 'default',
  },
};
