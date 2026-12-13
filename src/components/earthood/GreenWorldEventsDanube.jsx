import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * GreenWorldEventsDanube — Screenshot 2
 * "Our Projects" / "Cleaning up the Danube" / "GREEN CAMPAIGN" display
 */
export default function GreenWorldEventsDanube({
  eyebrow = 'OUR AREAS OF ENGAGEMENT',
  heading = (
    <>
      Turning Environmental Priorities into<br />
      <span style={styles.envHighlight}>Practical Climate Action</span>
    </>
  ),
  description = 'We support organizations and project developers with technical assessment, carbon management, sustainability advisory, and environmental project evaluation.',
  items = null,
} = {}) {
  const card1Title = items && items[0]?.title ? items[0].title : (<>Carbon Project<br />Development</>);
  const card1Desc = items && (items[0]?.desc || items[0]?.description) ? (items[0].desc || items[0].description) : 'Technical guidance for climate-focused projects across the full project lifecycle—from early feasibility assessment, baseline definition, and methodology selection to monitoring frameworks, stakeholder documentation, and registration under recognized carbon standards.';
  const card2Title = items && items[1]?.title ? items[1].title : 'GHG Assessment & Management';
  const card2Desc = items && (items[1]?.desc || items[1]?.description) ? (items[1].desc || items[1].description) : 'Understanding organizational emissions and supporting informed carbon management decisions.';
  const card3Title = items && items[2]?.title ? items[2].title : 'Sustainability & ESG';
  const card3Desc = items && (items[2]?.desc || items[2]?.description) ? (items[2].desc || items[2].description) : 'Supporting sustainability performance assessment and responsible environmental reporting.';
  return (
    <section style={styles.section} id="green-world-events" className="danube-section">
      <style>{`
        .danube-card-hover {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }
        .danube-card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.08) !important;
        }
        .danube-arrow-circle {
          transition: transform 0.25s ease, background-color 0.25s ease;
        }
        .danube-card-hover:hover .danube-arrow-circle {
          transform: translate(2px, -2px) scale(1.06);
          background-color: #E2F2D1 !important;
        }
        .sage-img-zoom {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .danube-card-hover:hover .sage-img-zoom {
          transform: scale(1.05);
        }
        .danube-campaign-wrap {
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
        }
        .green-campaign-marquee {
          white-space: nowrap;
        }
        @media (max-width: 1024px) {
          .danube-cards-grid {
            grid-template-columns: 1fr !important;
          }
          .danube-card-first {
            grid-template-columns: 1fr !important;
          }
          .green-campaign-marquee {
            font-size: clamp(30px, 5.2vw, 56px) !important;
            -webkit-text-stroke-width: 2.2px !important;
          }
          .danube-campaign-wrap {
            gap: clamp(12px, 2vw, 24px) !important;
          }
        }
        @media (max-width: 640px) {
          .danube-section {
            padding: 40px 14px 32px 14px !important;
          }
          .danube-cards-grid {
            margin-bottom: 18px !important;
          }
          .danube-eyebrow-wrap {
            text-align: center !important;
          }
          .danube-section-headline {
            font-size: 25px !important;
            line-height: 1.2 !important;
            text-align: center !important;
            margin-bottom: 14px !important;
          }
          .danube-section-desc {
            text-align: center !important;
            margin: 0 auto 28px auto !important;
            font-size: 14.5px !important;
          }
          .green-campaign-marquee {
            font-size: 32px !important;
            -webkit-text-stroke-width: 1.5px !important;
            text-align: center !important;
          }
          .danube-campaign-wrap {
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 12px !important;
            padding: 8px 8px 0 8px !important;
          }
          .danube-text-col {
            align-items: center !important;
            text-align: center !important;
          }
          .danube-logo-badge {
            display: none !important;
          }
          .danube-circle-img {
            width: 72px !important;
            height: 72px !important;
          }
          .danube-river-cutout {
            width: 100% !important;
            height: 210px !important;
            border-radius: 20px !important;
            margin: 0 !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Eyebrow Pill */}
        <div style={styles.eyebrowWrap} className="danube-eyebrow-wrap">
          <span style={styles.eyebrowPill}>{eyebrow}</span>
        </div>

        {/* Section Headline */}
        <h2 style={styles.sectionHeadline} className="danube-section-headline">
          {heading}
        </h2>
        <p className="danube-section-desc" style={{ fontSize: '16.5px', lineHeight: '1.6', color: '#55645A', maxWidth: '780px', margin: '-24px 0 44px 0' }}>
          {description}
        </p>

        {/* 3 Project Cards Grid */}
        <div className="danube-cards-grid" style={styles.cardsGrid}>
          {/* CARD 1: Carbon Project Development */}
          <div className="danube-card-hover danube-card-first" style={styles.danubeCard}>
            <div style={styles.danubeLeftContent}>
              <h3 style={styles.danubeTitle}>{card1Title}</h3>
              <p style={styles.danubeDesc}>
                {card1Desc}
              </p>
              <Link to="/services" style={styles.readMoreRow}>
                <span style={styles.readMoreText}>Explore Initiative</span>
                <div className="danube-arrow-circle" style={styles.arrowCircle}>
                  <ArrowUpRight size={14} color="#111827" strokeWidth={2.4} />
                </div>
              </Link>
            </div>

            {/* Hourglass/8 shaped River Photo Mask */}
            <div style={styles.riverCutoutWrap} className="danube-river-cutout">
              <img
                src="/images/forest_aerial_road.jpg"
                alt="Carbon project development and forest canopy"
                style={styles.riverImg}
                onError={(e) => {
                  e.currentTarget.src = '/images/nature_terrace.jpg';
                }}
              />
            </div>
          </div>

          {/* CARD 2: GHG Assessment & Management */}
          <div className="danube-card-hover" style={styles.sageCard}>
            {/* Big Feature Image */}
            <div style={styles.sageCardImageWrap}>
              <img
                src="/images/eco_ghg_emissions.jpg"
                alt="Greenhouse gas assessment and emissions monitoring"
                className="sage-img-zoom"
                style={styles.sageCardImg}
                onError={(e) => {
                  e.currentTarget.src = '/showcase/s2-tech-assessment.jpg';
                }}
              />
            </div>

            <div style={{ position: 'relative', zIndex: 2, marginBottom: '12px' }}>
              <h4 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', margin: '0 0 6px 0', lineHeight: '1.25' }}>
                {card2Title}
              </h4>
              <p style={{ fontSize: '12px', color: '#374151', lineHeight: '1.45', margin: 0 }}>
                {card2Desc}
              </p>
            </div>

            {/* Concentric watermark decor */}
            <div style={styles.watermarkRings}>
              <div style={styles.wmRing1} />
              <div style={styles.wmRing2} />
            </div>

            {/* Bottom Read More */}
            <Link to="/services" style={styles.readMoreBottom}>
              <span style={styles.readMoreText}>Explore Initiative</span>
              <div className="danube-arrow-circle" style={styles.arrowCircle}>
                <ArrowUpRight size={14} color="#111827" strokeWidth={2.4} />
              </div>
            </Link>
          </div>

          {/* CARD 3: Sustainability & ESG */}
          <div className="danube-card-hover" style={styles.sageCard}>
            {/* Big Feature Image */}
            <div style={styles.sageCardImageWrap}>
              <img
                src="/images/nature_terrace.jpg"
                alt="Sustainability and ESG performance assessment"
                className="sage-img-zoom"
                style={styles.sageCardImg}
                onError={(e) => {
                  e.currentTarget.src = '/images/wind_turbines_landscape.jpg';
                }}
              />
            </div>

            <div style={{ position: 'relative', zIndex: 2, marginBottom: '12px' }}>
              <h4 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', margin: '0 0 6px 0', lineHeight: '1.25' }}>
                {card3Title}
              </h4>
              <p style={{ fontSize: '12px', color: '#374151', lineHeight: '1.45', margin: 0 }}>
                {card3Desc}
              </p>
            </div>

            {/* Concentric watermark decor */}
            <div style={styles.watermarkRings}>
              <div style={styles.wmRing1} />
              <div style={styles.wmRing2} />
            </div>

            {/* Bottom Read More */}
            <Link to="/services" style={styles.readMoreBottom}>
              <span style={styles.readMoreText}>Explore Initiative</span>
              <div className="danube-arrow-circle" style={styles.arrowCircle}>
                <ArrowUpRight size={14} color="#111827" strokeWidth={2.4} />
              </div>
            </Link>
          </div>
        </div>

        {/* Large Display Typography: CLIMATE ACTION • SUSTAINABLE FUTURE (2-LINE STACKED LAYOUT MATCHING USER SCREENSHOT) */}
        <div className="danube-campaign-wrap" style={styles.campaignDisplayWrap}>
          {/* Left Decorative 3-tile Badge */}
          <div className="danube-logo-badge" style={styles.displayLogoBadge}>
            <div style={{ ...styles.geoTile, top: 0, left: 0 }} />
            <div style={{ ...styles.geoTile, top: 12, left: 14 }} />
            <div style={{ ...styles.geoTile, top: 24, left: 28 }} />
          </div>

          {/* Left Block: CLIMATE / ACTION (Outlined) */}
          <div style={styles.textColumn} className="danube-text-col">
            <span className="green-campaign-marquee" style={styles.outlineGreenText}>
              CLIMATE
            </span>
            <span className="green-campaign-marquee" style={styles.outlineGreenText}>
              ACTION
            </span>
          </div>

          {/* Center Circular Leaf Image */}
          <div style={styles.leafVignetteWrap} className="danube-circle-img">
            <img
              src="/images/sage_leaves_circle.jpg"
              alt="Environmental sustainability icon"
              style={styles.leafImg}
            />
          </div>

          {/* Right Block: SUSTAINABLE / FUTURE (Solid) */}
          <div style={styles.textColumn} className="danube-text-col">
            <span className="green-campaign-marquee" style={styles.solidCampaignText}>
              SUSTAINABLE
            </span>
            <span className="green-campaign-marquee" style={styles.solidCampaignText}>
              FUTURE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '70px 6% 80px 6%',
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
  eyebrowWrap: {
    marginBottom: '20px',
  },
  eyebrowPill: {
    display: 'inline-block',
    border: '1.5px solid #111827',
    borderRadius: '999px',
    padding: '6px 18px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#111827',
  },
  sectionHeadline: {
    fontSize: 'clamp(32px, 3.8vw, 48px)',
    fontWeight: '400',
    color: '#111827',
    lineHeight: '1.22',
    letterSpacing: '-0.015em',
    margin: '0 0 44px 0',
  },
  envHighlight: {
    display: 'inline-block',
    backgroundColor: '#DCECCB',
    padding: '2px 16px',
    borderRadius: '999px',
    color: '#111827',
    fontWeight: '500',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: '1.6fr 1fr 1fr',
    gap: '20px',
    alignItems: 'stretch',
    marginBottom: '64px',
  },
  danubeCard: {
    backgroundColor: '#F0F3EF',
    borderRadius: '26px',
    padding: '32px 28px',
    display: 'grid',
    gridTemplateColumns: '1fr 140px',
    gap: '24px',
    alignItems: 'center',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)',
  },
  danubeLeftContent: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '100%',
    minHeight: '220px',
  },
  danubeTitle: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 12px 0',
    lineHeight: '1.2',
  },
  danubeDesc: {
    fontSize: '12.5px',
    lineHeight: '1.5',
    color: '#4B5563',
    margin: '0 0 24px 0',
  },
  readMoreRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '12px',
    textDecoration: 'none',
    marginTop: 'auto',
  },
  readMoreText: {
    fontSize: '12.5px',
    fontWeight: '600',
    color: '#111827',
  },
  arrowCircle: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 3px 10px rgba(0, 0, 0, 0.08)',
  },
  riverCutoutWrap: {
    width: '130px',
    height: '210px',
    borderRadius: '40px',
    overflow: 'hidden',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.12)',
    margin: '0 auto',
  },
  riverImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  sageCard: {
    backgroundColor: '#D1E6C5',
    borderRadius: '26px',
    padding: '20px 20px 22px 20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)',
  },
  sageCardImageWrap: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    height: '215px',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 8px 22px rgba(0, 0, 0, 0.09)',
    marginBottom: '14px',
  },
  sageCardImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  watermarkRings: {
    position: 'absolute',
    bottom: '-20px',
    left: '-20px',
    pointerEvents: 'none',
    zIndex: 1,
  },
  wmRing1: {
    width: '160px',
    height: '160px',
    borderRadius: '50%',
    border: '22px solid rgba(255, 255, 255, 0.28)',
  },
  wmRing2: {
    position: 'absolute',
    top: '30px',
    left: '30px',
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    border: '18px solid rgba(255, 255, 255, 0.35)',
  },
  readMoreBottom: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '12px',
    textDecoration: 'none',
    position: 'relative',
    zIndex: 2,
    marginTop: 'auto',
  },
  campaignDisplayWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(14px, 2.2vw, 32px)',
    width: '100%',
    maxWidth: '100%',
    boxSizing: 'border-box',
    paddingTop: '32px',
    paddingBottom: '8px',
  },
  displayLogoBadge: {
    position: 'relative',
    width: '42px',
    height: '38px',
    marginRight: '4px',
    flexShrink: 0,
  },
  geoTile: {
    position: 'absolute',
    width: '14px',
    height: '14px',
    backgroundColor: '#B5DC8D',
    borderRadius: '3px',
  },
  textColumn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    lineHeight: 0.92,
  },
  outlineGreenText: {
    fontSize: 'clamp(36px, 5.8vw, 84px)',
    fontWeight: '800',
    letterSpacing: '0.025em',
    color: '#FFFFFF',
    WebkitTextStroke: '2.8px #111827',
    paintOrder: 'stroke fill',
    lineHeight: 0.94,
    whiteSpace: 'nowrap',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  leafVignetteWrap: {
    width: 'clamp(64px, 8vw, 114px)',
    height: 'clamp(64px, 8vw, 114px)',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '4px solid #FFFFFF',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.14)',
    flexShrink: 0,
  },
  leafImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  solidCampaignText: {
    fontSize: 'clamp(36px, 5.8vw, 84px)',
    fontWeight: '800',
    letterSpacing: '0.02em',
    color: '#111827',
    lineHeight: 0.94,
    whiteSpace: 'nowrap',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
};
