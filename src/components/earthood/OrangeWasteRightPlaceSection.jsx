import React from 'react';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * OrangeWasteRightPlaceSection
 * Technical Assessment & Climate Integrity Highlight Section
 * Matches the reference screenshot:
 * - Top-left sunburst icon (8 radiating dashes in #CD7B32)
 * - Uppercase orange category eyebrow
 * - Bold dark heading and concise sustainability narrative
 * - 3 structured rounded cards (peach border #F6D6C2, warm off-white #FFFBF8)
 * - Dual pill CTA: Vibrant orange primary button + White pill hotline call button
 * - Hand-drawn curved doodle arrow pointing to the call button
 * - Trust indicator badge with ShieldCheck icon
 * - Right collage: Soft rounded canvas with macaroni doodle, recycling bins, hands holding seedling, and sunset wind turbines
 */
export default function OrangeWasteRightPlaceSection({
  eyebrow = 'CARBON MARKET INTEGRITY',
  heading = 'Safeguarding Environmental & Economic Value',
  description = 'Carbon credits derive their legitimacy and value entirely from third-party audit rigor. We ensure that claimed emissions reductions are accurately monitored, scientifically conservative, and free from exaggeration.',
  blocks = null,
  buttonText = 'EXPLORE OUR APPROACH',
  buttonLink = '/about',
  phone = '+91 9327549577',
  showPhone = true,
  trustText = 'Certified under ISO 14001 Environmental Standards',
  images = null,
}) {
  const defaultBlocks = [
    {
      title: 'Additionality & Baselines',
      desc: 'Rigorous proof that climate benefits exceed business-as-usual scenarios.',
    },
    {
      title: 'Permanence & Buffers',
      desc: 'Safeguarding durable carbon removals and reversal insurance pools.',
    },
    {
      title: 'Registry Alignment',
      desc: 'Seamless adherence to Verra, Gold Standard, GCC, and Article 6 standards.',
    },
  ];

  const activeBlocks = blocks && blocks.length > 0 ? blocks : defaultBlocks;

  return (
    <section style={styles.section} id="orange-waste-right-place" className="orange-section">
      <style>{`
        .orange-primary-btn {
          transition: transform 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
        }
        .orange-primary-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(24, 92, 67, 0.35) !important;
          background-color: #185C43 !important;
        }
        .orange-call-btn {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
        }
        .orange-call-btn:hover {
          transform: translateY(-2px);
          border-color: #21865A !important;
          background-color: #F0F8F2 !important;
          color: #185C43 !important;
        }
        .orange-media-card {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
          position: relative;
          overflow: hidden;
        }
        .orange-media-card img {
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .orange-media-card:hover img {
          transform: scale(1.05);
        }
        .orange-media-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.12) !important;
        }
        .orange-block-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .orange-block-card:hover {
          transform: translateX(3px);
          border-color: #21865A !important;
        }
        @media (max-width: 960px) {
          .orange-layout-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .orange-cards-cluster {
            justify-content: center !important;
          }
          .orange-cta-group {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .orange-arrow-wrap {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .orange-main-heading {
            font-size: 30px !important;
          }
        }
        @media (max-width: 640px) {
          .orange-section {
            padding: 52px 12px !important;
          }
          .orange-section-container {
            padding: 0 !important;
          }
          .orange-collage-canvas {
            padding: 14px !important;
          }
          .orange-cards-cluster {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
          .orange-card-tall {
            height: 240px !important;
            min-height: 240px !important;
          }
        }
        @media (max-width: 480px) {
          .orange-main-heading {
            font-size: 25px !important;
          }
        }
      `}</style>

      <div style={styles.container} className="orange-section-container">
        <div className="orange-layout-grid" style={styles.layoutGrid}>
          {/* LEFT COLUMN: Narrative, 3 Block Cards & Dual Actions */}
          <div style={styles.leftCol}>
            {/* Top-left Green Sunburst Doodle */}
            <div style={styles.flowerDoodleWrap}>
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
                <line x1="20" y1="3" x2="20" y2="9" stroke="#21865A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="20" y1="31" x2="20" y2="37" stroke="#21865A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="3" y1="20" x2="9" y2="20" stroke="#21865A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="31" y1="20" x2="37" y2="20" stroke="#21865A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="8" y1="8" x2="12.5" y2="12.5" stroke="#21865A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="27.5" y1="27.5" x2="32" y2="32" stroke="#21865A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="8" y1="32" x2="12.5" y2="27.5" stroke="#21865A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="27.5" y1="12.5" x2="32" y2="8" stroke="#21865A" strokeWidth="2.8" strokeLinecap="round" />
              </svg>
            </div>

            {/* Category Eyebrow */}
            {eyebrow && (
              <span style={styles.eyebrow}>
                {eyebrow}
              </span>
            )}

            {/* Main Heading */}
            <h2 className="orange-main-heading" style={styles.mainHeading}>
              {heading}
            </h2>

            {/* Supporting Description */}
            <p style={styles.bodyText}>
              {description}
            </p>

            {/* 3 Structured Feature / Assessment Cards */}
            <div style={styles.blocksWrap}>
              {activeBlocks.map((b, idx) => (
                <div key={idx} className="orange-block-card" style={styles.blockCard}>
                  <div style={styles.blockTitle}>
                    {b.title}
                  </div>
                  <div style={styles.blockDesc}>
                    {b.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: 3-Image High-Resolution Collage Canvas */}
          <div style={styles.rightCol}>
            {/* Top-right green arc doodle */}
            <div style={styles.macaroniDoodle}>
              <svg width="40" height="32" viewBox="0 0 40 32" fill="none">
                <path
                  d="M10 8 C 15 2, 28 4, 32 14 C 36 24, 25 30, 18 28"
                  stroke="#21865A"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Collage Canvas with subtle gray backdrop */}
            <div style={styles.collageCanvas} className="orange-collage-canvas">
              <div className="orange-cards-cluster" style={styles.collageGrid}>
                {/* Left sub-column: 2 stacked cards */}
                <div style={styles.subColStacked}>
                  {/* Card 1: Modern Circular Recycling & Sorting */}
                  <div className="orange-media-card" style={styles.cardTunnel}>
                    <img
                      src={
                        images && images[0]
                          ? images[0]
                          : 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format&fit=crop&q=80'
                      }
                      alt="Modern circular sorting and recycling"
                      style={styles.cardImage}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/solar_wind_island.jpg';
                      }}
                    />
                  </div>

                  {/* Card 2: Resource Stewardship & Seedling */}
                  <div className="orange-media-card" style={styles.cardBicycle}>
                    <img
                      src={
                        images && images[1]
                          ? images[1]
                          : 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&auto=format&fit=crop&q=80'
                      }
                      alt="Eco-friendly resource recovery"
                      style={styles.cardImage}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/eco_tree_planting.jpg';
                      }}
                    />
                  </div>
                </div>

                {/* Right tall card: Sunset Clean Energy & Environmental Horizon */}
                <div className="orange-media-card orange-card-tall" style={styles.cardTowerTall}>
                  <img
                    src={
                      images && images[2]
                        ? images[2]
                        : 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&auto=format&fit=crop&q=80'
                    }
                    alt="Clean energy & environmental horizon"
                    style={styles.cardImage}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/wind_turbines_landscape.jpg';
                    }}
                  />
                  {/* Gentle warm sunset overlay */}
                  <div style={styles.sunsetWarmOverlay} />
                </div>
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
    backgroundColor: '#FFFFFF',
    padding: '85px 0 95px 0',
    fontFamily: '"Outfit", "Inter", sans-serif',
    color: '#111827',
    borderTop: '1px solid #EEF3EE',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: '1.05fr 1.15fr',
    gap: '60px',
    alignItems: 'stretch',
  },
  leftCol: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  flowerDoodleWrap: {
    marginBottom: '14px',
  },
  eyebrow: {
    fontSize: '12.5px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#21865A',
    textTransform: 'uppercase',
    display: 'inline-block',
    marginBottom: '10px',
  },
  mainHeading: {
    fontSize: 'clamp(24px, 2.5vw, 32px)',
    fontWeight: '800',
    color: '#111827',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
    margin: '0 0 16px 0',
  },
  bodyText: {
    fontSize: '14.5px',
    lineHeight: '1.68',
    color: '#55605A',
    margin: '0 0 24px 0',
    maxWidth: '510px',
  },
  blocksWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: 0,
    width: '100%',
    maxWidth: '510px',
  },
  blockCard: {
    padding: '16px 22px',
    borderRadius: '16px',
    backgroundColor: '#F5FAF6',
    border: '1px solid #CFE3D5',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
  },
  blockTitle: {
    fontSize: '15.5px',
    fontWeight: '700',
    color: '#123D2B',
    marginBottom: '4px',
    lineHeight: '1.3',
  },
  blockDesc: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#66736A',
    margin: 0,
  },
  actionRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    position: 'relative',
    width: '100%',
    marginBottom: '18px',
  },
  ctaGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#21865A',
    color: '#FFFFFF',
    padding: '13px 26px',
    borderRadius: '999px',
    fontSize: '14px',
    fontWeight: '700',
    letterSpacing: '0.04em',
    textDecoration: 'none',
    boxShadow: '0 6px 20px rgba(33, 134, 90, 0.28)',
  },
  callButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    color: '#111827',
    padding: '13px 22px',
    borderRadius: '999px',
    fontSize: '14.5px',
    fontWeight: '600',
    textDecoration: 'none',
    border: '1.5px solid #E5E7EB',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
  },
  arrowWrap: {
    position: 'absolute',
    left: '100%',
    bottom: '-12px',
    marginLeft: '6px',
    pointerEvents: 'none',
  },
  trustBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    fontWeight: '500',
    color: '#6B7280',
  },
  rightCol: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
  },
  macaroniDoodle: {
    position: 'absolute',
    top: '-24px',
    left: '80px',
    zIndex: 2,
  },
  collageCanvas: {
    backgroundColor: '#F5F6F8',
    borderRadius: '34px',
    padding: '26px',
    flex: 1,
    display: 'flex',
    boxSizing: 'border-box',
  },
  collageGrid: {
    display: 'grid',
    gridTemplateColumns: '1.05fr 1fr',
    gap: '16px',
    alignItems: 'stretch',
    width: '100%',
  },
  subColStacked: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    height: '100%',
  },
  cardTunnel: {
    flex: 1,
    minHeight: '230px',
    borderRadius: '22px',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
  },
  cardBicycle: {
    flex: 1,
    minHeight: '230px',
    borderRadius: '22px',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
  },
  cardTowerTall: {
    height: '100%',
    minHeight: '476px',
    borderRadius: '24px',
    overflow: 'hidden',
    position: 'relative',
    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.1)',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  sunsetWarmOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(180deg, rgba(240, 93, 35, 0.15) 0%, rgba(245, 158, 11, 0.2) 60%, rgba(18, 61, 43, 0.25) 100%)',
    mixBlendMode: 'multiply',
    pointerEvents: 'none',
  },
};
