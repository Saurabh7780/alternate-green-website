import React from 'react';
import { ArrowRight, Trees, Sparkles, Send } from 'lucide-react';
import PageBreadcrumb from '../common/PageBreadcrumb';

/**
 * Eco-Friendly Packaging Solutions Hero
 * Boxed viewport-fitting hero section:
 * - Boxed lateral padding (6%) and maxWidth 1200px matching all other assurance sections
 * - minHeight: calc(100vh - 80px) centered flex layout
 * - Clean off-white background (#FAFBF8) with subtle ambient mint radial glow
 * - Deep forest green typography (#123D2B) & electric lime highlighted pill (#D1E9B6)
 * - 4-card showcase grid (GreenWrap, Mountain Ridge, Mission Statement, Botanical Fronds)
 */
export default function DarkEcoPackagingHero({
  breadcrumbItems = [{ label: 'Services' }],
  smallLabel = null,
  customHeading = null,
  customDescription = null,
  badgeText = null,
  navTags = null,
  customCards = null,
}) {
  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
  ];

  return (
    <section style={styles.section} id="eco-packaging-hero">
      <style>{`
        .eco-card-hover {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }
        .eco-card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(18, 61, 43, 0.12) !important;
        }
        @media (max-width: 1024px) {
          .eco-cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .eco-header-flex {
            flex-direction: column !important;
            gap: 22px !important;
          }
        }
        @media (max-width: 768px) {
          .eco-main-headline {
            font-size: 30px !important;
          }
        }
        @media (max-width: 640px) {
          .eco-cards-grid {
            grid-template-columns: 1fr !important;
          }
          .eco-category-pills-row {
            justify-content: center !important;
          }
        }
        @media (max-width: 480px) {
          .eco-main-headline {
            font-size: 25px !important;
          }
        }
      `}</style>

      {/* Atmospheric ambient glow layers */}
      <div style={styles.ambientGlow} />

      <div style={styles.container} className="section-container">
        {/* Breadcrumb Navigation */}
        <div style={styles.breadcrumbWrap}>
          <PageBreadcrumb items={breadcrumbItems} light={false} />
        </div>

        {/* Top Header Row */}
        <div className="eco-header-flex" style={styles.headerRow}>
          {/* Left: Main Headline with highlighted capsule and scribble arrow */}
          <div style={styles.headlineCol}>
            {smallLabel && (
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  letterSpacing: '0.1em',
                  color: '#21865A',
                  textTransform: 'uppercase',
                  display: 'inline-block',
                  marginBottom: '10px',
                }}
              >
                {smallLabel}
              </span>
            )}
            {customHeading ? (
              <h1 className="eco-main-headline" style={styles.mainHeadline}>
                {customHeading}
              </h1>
            ) : (
              <h2 className="eco-main-headline" style={styles.mainHeadline}>
              Eco-friendly{' '}
              <span style={styles.flowerIconWrap}>
                <span style={styles.flowerSymbol}>✤</span>
              </span>{' '}
              packaging<br />
              <span style={styles.solutionsPill}>solutions</span>{' '}
              are designed to<br />
              reduce plastic waste
            </h2>
            )}

            {/* Scribble Arrow + Free Delivery Badge */}
            <div style={styles.deliveryBadgeWrap}>
              <svg width="44" height="26" viewBox="0 0 60 35" fill="none" style={styles.arrowSvg}>
                <path
                  d="M5 5 C 20 2, 45 8, 48 24 M 48 24 L 40 22 M 48 24 L 46 16"
                  stroke="#185C43"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div style={styles.freeDeliveryBadge}>
                <Send size={11} color="#185C43" style={{ transform: 'rotate(45deg)' }} />
                <span>{badgeText || 'FREE DELIVERY'}</span>
              </div>
            </div>
          </div>

          {/* Right: Description & Category Filter Pills */}
          <div style={styles.rightWidgetsCol}>
            {customDescription ? (
              <div style={{ maxWidth: '480px', marginBottom: '16px' }}>
                <p style={{ fontSize: '16px', lineHeight: '1.65', color: '#4B5563', margin: '0 0 16px 0' }}>
                  {customDescription}
                </p>
              </div>
            ) : (
              <div style={styles.treeWidgetPill}>
                <div style={styles.treeCircleDark}>
                  <Trees size={15} color="#BDE8D0" />
                </div>
                <div style={styles.treeMeta}>
                  <span style={styles.treeNum}>1700+</span>
                  <span style={styles.treeLabel}>TREES WE PLANT EVERY MONTH.</span>
                </div>
                <div style={styles.avatarStack}>
                  {avatars.map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt="Member avatar"
                      style={{ ...styles.avatarImg, marginLeft: i > 0 ? '-7px' : 0, zIndex: avatars.length - i }}
                    />
                  ))}
                </div>
                <button style={styles.joinBtn}>
                  <span>Join</span>
                  <span style={styles.joinPlus}>+</span>
                </button>
              </div>
            )}

            {/* Navigation / Category Filter Pills */}
            <div style={styles.categoryPillsRow} className="eco-category-pills-row">
              {navTags && navTags.length > 0 ? (
                navTags.map((tag, idx) => (
                  <div key={idx} style={styles.catPill}>
                    <Sparkles size={12} color="#185C43" />
                    <span>{tag}</span>
                  </div>
                ))
              ) : (
                <>
                  <div style={styles.catPill}>
                    <Sparkles size={12} color="#185C43" />
                    <span>Sustainability</span>
                  </div>
                  <div style={styles.catPill}>About</div>
                  <div style={styles.catPill}>Catalog</div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 4 Cards Row */}
        {customCards ? (
          <div className="eco-cards-grid" style={styles.cardsGrid}>
            {customCards.map((card, idx) => (
              <div
                key={idx}
                className="eco-card-hover"
                style={{
                  position: 'relative',
                  height: '270px',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  backgroundColor: '#E8F5EE',
                  border: '1px solid #D1E7DD',
                  boxShadow: '0 8px 24px rgba(18, 61, 43, 0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '24px',
                  boxSizing: 'border-box',
                }}
              >
                {card.image && (
                  <img
                    src={card.image}
                    alt={card.title}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      zIndex: 1,
                    }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/forest_aerial_road.jpg';
                    }}
                  />
                )}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: card.image
                      ? 'linear-gradient(to top, rgba(18, 61, 43, 0.9) 0%, rgba(18, 61, 43, 0.4) 50%, rgba(0,0,0,0) 100%)'
                      : 'linear-gradient(135deg, #E8F5EE 0%, #D1E7DD 100%)',
                    zIndex: 2,
                  }}
                />
                <div style={{ position: 'relative', zIndex: 3 }}>
                  {card.badge && (
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        color: card.image ? '#D1E9B6' : '#185C43',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        display: 'inline-block',
                        marginBottom: '6px',
                      }}
                    >
                      {card.badge}
                    </span>
                  )}
                  <h3
                    style={{
                      fontSize: '18px',
                      fontWeight: '700',
                      color: card.image ? '#FFFFFF' : '#123D2B',
                      margin: '0 0 4px 0',
                      fontFamily: '"Outfit", "Inter", sans-serif',
                      lineHeight: '1.25',
                    }}
                  >
                    {card.title}
                  </h3>
                  {card.subtitle && (
                    <p
                      style={{
                        fontSize: '13px',
                        color: card.image ? 'rgba(255,255,255,0.85)' : '#4B5563',
                        margin: 0,
                        lineHeight: '1.45',
                      }}
                    >
                      {card.subtitle}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="eco-cards-grid" style={styles.cardsGrid}>
            {/* Card 1: Climate & Carbon Advisory */}
            <div className="eco-card-hover" style={styles.cardMountainTrail}>
              <img
                src="/images/solar_wind_island.jpg"
                alt="Clean energy and carbon consultancy"
                style={styles.cardImageBg}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/forest_aerial_road.jpg';
                }}
              />
              <div style={styles.imageOverlayGradient} />
              <div style={styles.mountainTopText}>
                Carbon &amp; GHG<br />Assurance
              </div>
              <div style={styles.greenWrapVerticalText}>ALTERNATE GREEN</div>
            </div>

            {/* Card 2: Forest & Environmental Assessment */}
            <div className="eco-card-hover" style={styles.cardMountainTrail}>
              <img
                src="/images/forest_aerial_road.jpg"
                alt="Forest carbon and environmental assessment"
                style={styles.cardImageBg}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/nature_terrace.jpg';
                }}
              />
              <div style={styles.imageOverlayGradient} />
              <div style={styles.mountainTopText}>
                Climate &amp; Environmental<br />Assessment
              </div>
              {/* Vertical equalizer bars */}
              <div style={styles.equalizerRow}>
                <div style={{ ...styles.eqBar, height: '20px' }} />
                <div style={{ ...styles.eqBar, height: '32px' }} />
                <div style={{ ...styles.eqBar, height: '24px' }} />
                <div style={{ ...styles.eqBar, height: '38px' }} />
                <div style={{ ...styles.eqBar, height: '26px' }} />
              </div>
            </div>

            {/* Card 3: Net-Zero & Sustainability Advisory */}
            <div className="eco-card-hover" style={styles.cardMountainTrail}>
              <img
                src="/images/wind_turbines_landscape.jpg"
                alt="Renewable energy and ESG advisory"
                style={styles.cardImageBg}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/technical_rigor_wind.jpg';
                }}
              />
              <div style={styles.imageOverlayGradient} />
              <div style={{ ...styles.missionTopIcons, position: 'relative', zIndex: 2 }}>
                <div style={styles.miniIconGroup}>
                  <span style={{ ...styles.sunIcon, color: '#D1E9B6' }}>☼</span>
                  <span style={{ ...styles.globeIcon, color: '#D1E9B6' }}>⊕</span>
                </div>
                <ArrowRight size={17} color="#FFFFFF" strokeWidth={2.4} />
              </div>
              <p style={{ ...styles.missionText, color: '#FFFFFF', position: 'relative', zIndex: 2 }}>
                Supporting organizations with credible, evidence-based climate and ESG advisory.
              </p>
            </div>

            {/* Card 4: Nature-Based Solutions & Reforestation */}
            <div className="eco-card-hover" style={styles.cardPalms}>
              <img
                src="/images/eco_tree_planting.jpg"
                alt="Nature-based climate solutions and reforestation"
                style={styles.cardImageBg}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/nature_holding_seedling.jpg';
                }}
              />
              <div style={styles.imageOverlayGradient} />
              <div style={styles.frostedRecycleBadge}>
                <div style={styles.recycleArrowsIcon}>♻</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: '#FAFBF8',
    color: '#123D2B',
    padding: '44px 0 60px 0',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
    overflow: 'hidden',
  },
  ambientGlow: {
    position: 'absolute',
    top: '-15%',
    left: '10%',
    width: '80%',
    height: '420px',
    background: 'radial-gradient(ellipse at 50% 20%, rgba(189, 232, 208, 0.45) 0%, rgba(250, 251, 248, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 2,
  },
  breadcrumbWrap: {
    marginBottom: '18px',
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '30px',
    gap: '24px',
  },
  headlineCol: {
    flex: '1 1 auto',
    maxWidth: '660px',
  },
  mainHeadline: {
    fontSize: 'clamp(28px, 3.4vw, 42px)',
    fontWeight: '700',
    lineHeight: '1.24',
    letterSpacing: '-0.025em',
    color: '#123D2B',
    margin: '0 0 12px 0',
  },
  flowerIconWrap: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    verticalAlign: 'middle',
    margin: '0 3px',
    border: '1px solid #E3EAE4',
  },
  flowerSymbol: {
    fontSize: '14px',
    lineHeight: 1,
  },
  solutionsPill: {
    display: 'inline-block',
    padding: '2px 14px',
    borderRadius: '999px',
    backgroundColor: '#D1E9B6',
    color: '#123D2B',
    fontWeight: '700',
  },
  deliveryBadgeWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '10px',
  },
  arrowSvg: {
    display: 'block',
  },
  freeDeliveryBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '5px 12px',
    borderRadius: '999px',
    border: '1px solid #CDE2D5',
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.08em',
  },
  rightWidgetsCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '12px',
    flexShrink: 0,
  },
  treeWidgetPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '11px',
    backgroundColor: '#FFFFFF',
    borderRadius: '999px',
    padding: '5px 9px 5px 13px',
    border: '1px solid #E3EAE4',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.04)',
  },
  treeCircleDark: {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    backgroundColor: '#123D2B',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  treeMeta: {
    display: 'flex',
    flexDirection: 'column',
  },
  treeNum: {
    fontSize: '13.5px',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
  },
  treeLabel: {
    fontSize: '8.5px',
    fontWeight: '700',
    color: '#55645A',
    letterSpacing: '0.04em',
  },
  avatarStack: {
    display: 'flex',
    alignItems: 'center',
  },
  avatarImg: {
    width: '27px',
    height: '27px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #FFFFFF',
  },
  joinBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    backgroundColor: '#123D2B',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '999px',
    padding: '5px 13px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  },
  joinPlus: {
    fontSize: '13px',
    fontWeight: '700',
  },
  categoryPillsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  catPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '5px 13px',
    borderRadius: '999px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E3EAE4',
    color: '#55645A',
    fontSize: '11.5px',
    fontWeight: '500',
    boxShadow: '0 2px 6px rgba(18, 61, 43, 0.03)',
    cursor: 'pointer',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '18px',
    width: '100%',
  },
  cardGreenWrap: {
    backgroundColor: '#123D2B',
    borderRadius: '22px',
    height: '280px',
    position: 'relative',
    overflow: 'hidden',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    boxShadow: '0 8px 24px rgba(18, 61, 43, 0.1)',
  },
  sageCircleLarge: {
    position: 'absolute',
    top: '-25px',
    left: '-15px',
    width: '175px',
    height: '175px',
    borderRadius: '50%',
    backgroundColor: '#3E7D5C',
  },
  sageCircleSmall: {
    position: 'absolute',
    bottom: '-35px',
    left: '15px',
    width: '110px',
    height: '110px',
    borderRadius: '50%',
    backgroundColor: '#3E7D5C',
  },
  whiteCurveShape: {
    position: 'absolute',
    top: '130px',
    left: '36px',
    width: '42px',
    height: '42px',
    borderBottom: '12px solid #FFFFFF',
    borderLeft: '12px solid #FFFFFF',
    borderRadius: '0 0 0 20px',
  },
  whiteSquareShape: {
    position: 'absolute',
    top: '130px',
    left: '92px',
    width: '20px',
    height: '20px',
    backgroundColor: '#FFFFFF',
    borderRadius: '5px',
  },
  greenWrapVerticalText: {
    position: 'absolute',
    bottom: '20px',
    right: '18px',
    writingMode: 'vertical-rl',
    transform: 'rotate(180deg)',
    fontSize: '10.5px',
    letterSpacing: '0.12em',
    color: '#BDE8D0',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  cardMountainTrail: {
    borderRadius: '22px',
    height: '280px',
    position: 'relative',
    overflow: 'hidden',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    border: '1px solid #E3EAE4',
    boxShadow: '0 8px 24px rgba(18, 61, 43, 0.05)',
  },
  cardImageBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  imageOverlayGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(180deg, rgba(18, 61, 43, 0.25) 0%, rgba(18, 61, 43, 0.75) 100%)',
  },
  mountainTopText: {
    position: 'relative',
    zIndex: 2,
    fontSize: '12.5px',
    lineHeight: '1.4',
    color: '#FFFFFF',
    fontWeight: '600',
  },
  equalizerRow: {
    position: 'relative',
    zIndex: 2,
    display: 'flex',
    alignItems: 'flex-end',
    gap: '5px',
  },
  eqBar: {
    width: '5px',
    backgroundColor: '#FFFFFF',
    borderRadius: '999px',
  },
  cardMissionSage: {
    backgroundColor: '#E8F5EE',
    color: '#123D2B',
    borderRadius: '22px',
    height: '280px',
    position: 'relative',
    overflow: 'hidden',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    border: '1px solid #CDE2D5',
    boxShadow: '0 8px 24px rgba(18, 61, 43, 0.04)',
  },
  missionTopIcons: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    zIndex: 2,
  },
  miniIconGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  sunIcon: {
    fontSize: '15px',
    color: '#185C43',
  },
  globeIcon: {
    fontSize: '15px',
    color: '#185C43',
  },
  concentricWavesWrap: {
    position: 'absolute',
    top: '25px',
    right: '-30px',
    width: '155px',
    height: '155px',
    pointerEvents: 'none',
  },
  waveArc1: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '105px',
    height: '105px',
    borderRadius: '50%',
    border: '1px solid rgba(24, 92, 67, 0.25)',
  },
  waveArc2: {
    position: 'absolute',
    top: -15,
    right: -15,
    width: '135px',
    height: '135px',
    borderRadius: '50%',
    border: '1px solid rgba(24, 92, 67, 0.2)',
  },
  waveArc3: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: '165px',
    height: '165px',
    borderRadius: '50%',
    border: '1px solid rgba(24, 92, 67, 0.15)',
  },
  missionText: {
    position: 'relative',
    zIndex: 2,
    fontSize: '13.5px',
    lineHeight: '1.45',
    color: '#123D2B',
    fontWeight: '600',
    margin: 0,
  },
  cardPalms: {
    borderRadius: '22px',
    height: '280px',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#EDF3EE',
    border: '1px solid #E3EAE4',
    boxShadow: '0 8px 24px rgba(18, 61, 43, 0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  frostedRecycleBadge: {
    position: 'relative',
    zIndex: 2,
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.65)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(255, 255, 255, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(18, 61, 43, 0.1)',
  },
  recycleArrowsIcon: {
    fontSize: '21px',
    color: '#123D2B',
    lineHeight: 1,
  },
};
