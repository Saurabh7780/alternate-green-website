import React from 'react';
import { MapPin, ChevronLeft, ChevronRight, Play } from 'lucide-react';

/**
 * SolarIslandShowcaseSection
 * Standalone 3D solar pavilion and wind turbine showcase card:
 * - Left floating badge: "2689 Greenland, Sp9, UEA" with location pin & < > buttons
 * - Central 3D island image: Solar pavilion canopy, rolling lawn, wind turbines
 * - Floating bottom badge: "▶ Green Energy Saving"
 * - Right floating badge: 3 avatars, "+29k New Projects", eco glyphs, indicator dots
 *
 * Moved to SectionPage per user request.
 */
export default function SolarIslandShowcaseSection() {
  return (
    <section className="solar-island-showcase-section" style={styles.section}>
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
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '48px 24px',
    backgroundColor: '#FAFBF8',
    width: '100%',
    boxSizing: 'border-box',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    textAlign: 'center',
    boxSizing: 'border-box',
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
    fontFamily: '"Outfit", "Inter", -apple-system, sans-serif',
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
    fontFamily: '"Inter", -apple-system, sans-serif',
  },
  locationState: {
    fontSize: '12px',
    color: '#667085',
    fontFamily: '"Inter", -apple-system, sans-serif',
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
    fontFamily: '"Outfit", "Inter", -apple-system, sans-serif',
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
    gap: '6px',
    marginTop: '2px',
  },
  indicatorDot: {
    height: '6px',
    width: '6px',
    borderRadius: '999px',
    display: 'inline-block',
  },
};

