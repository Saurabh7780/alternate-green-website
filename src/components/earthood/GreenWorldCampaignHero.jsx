import React from 'react';
import { ArrowUpRight, ArrowDownLeft, ArrowRight, Sun, Link2, Lightbulb, Flower2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import usePageContent from '../../hooks/usePageContent';

/**
 * GreenWorldCampaignHero — Screenshot 1
 * "Join us in the fight for the environment"
 * Includes the 5-card cluster, marquee ticker, and lower statement.
 */
export default function GreenWorldCampaignHero({ hideFooterStatement = false }) {
  const { getBlockContent } = usePageContent('home');
  const campaignContent = getBlockContent('campaign', {
    heading: 'Building Trust in Every Climate Action',
    subheading: 'We help organizations turn climate commitments into measurable, evidence-based action.',
    cta_text: 'Our Approach',
    cta_url: '/services',
  });
  return (
    <section
      style={{
        ...styles.section,
        paddingBottom: hideFooterStatement ? '30px' : '80px',
      }}
      id="green-world-campaign"
      className="green-campaign-section"
    >
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .green-marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeScroll 22s linear infinite;
        }
        .green-card-hover {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }
        .green-card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(46, 104, 48, 0.12) !important;
        }
        @media (max-width: 1024px) {
          .green-hero-cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .green-hero-footer-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
        @media (max-width: 768px) {
          .green-campaign-section {
            padding: 48px 0 56px 0 !important;
          }
          .green-campaign-container {
            padding: 0 16px !important;
          }
          .green-top-left-icons,
          .green-top-right-icons {
            display: none !important;
          }
          .green-main-headline {
            font-size: clamp(28px, 7.5vw, 38px) !important;
            width: 100% !important;
          }
          .green-subheader-row {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 16px !important;
            margin-bottom: 28px !important;
          }
          .green-left-subtext {
            max-width: 100% !important;
            text-align: center !important;
            font-size: 14px !important;
          }
          .green-learn-more-btn {
            white-space: nowrap !important;
          }
        }
        @media (max-width: 640px) {
          .green-hero-cards-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <div style={styles.container} className="green-campaign-container">
        {/* Floating Top Accent Icons */}
        <div style={styles.topHeaderWrap}>
          {/* Top-left icon cluster */}
          <div style={styles.topLeftIcons} className="green-top-left-icons">
            <div style={styles.cloverCircle}>
              <Flower2 size={16} color="#355E3B" />
            </div>
            <div style={styles.chainCircle}>
              <Link2 size={15} color="#FFFFFF" />
            </div>
          </div>

          {/* Main Headline with Highlight Pill */}
          <h2 style={styles.mainHeadline} className="green-main-headline">
            {campaignContent.heading ? (
              campaignContent.heading.includes('Trust') ? (
                <>
                  {campaignContent.heading.split('Trust')[0]}
                  <span style={styles.fightHighlight}>Trust</span>
                  {campaignContent.heading.split('Trust')[1]}
                </>
              ) : (
                campaignContent.heading
              )
            ) : (
              <>
                Building <span style={styles.fightHighlight}>Trust</span> in<br />Every Climate Action
              </>
            )}
          </h2>

          {/* Top-right icon cluster */}
          <div style={styles.topRightIcons} className="green-top-right-icons">
            <div style={styles.bulbCircle}>
              <Lightbulb size={16} color="#4A7C59" />
            </div>
            <div style={styles.arrowCircle}>
              <ArrowDownLeft size={16} color="#111827" />
            </div>
          </div>
        </div>

        {/* Subheader Row: Left info text + Right Learn More button */}
        <div style={styles.subHeaderRow} className="green-subheader-row">
          <p style={styles.leftSubtext} className="green-left-subtext">
            {campaignContent.subheading || 'We help organizations turn climate commitments into measurable, evidence-based action.'}
          </p>
          <Link to={campaignContent.cta_url || '/services'} style={styles.learnMoreBtn} className="green-learn-more-btn">
            <span>{campaignContent.cta_text || 'Our Approach'}</span>
            <ArrowUpRight size={15} strokeWidth={2.4} />
          </Link>
        </div>

        {/* The 5-Card Visual Cluster */}
        <div className="green-hero-cards-grid" style={styles.cardsGrid}>
          {/* CARD 1: Carbon Project Integrity */}
          <div className="green-card-hover" style={styles.cardFabric}>
            <img
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&auto=format&fit=crop&q=80"
              alt="Carbon Integrity"
              style={styles.cardCoverImg}
              onError={(e) => {
                e.currentTarget.src = '/images/forest_aerial_road.jpg';
              }}
            />
            <div style={styles.cardOverlayGradientDark} />
            <div style={{ position: 'relative', zIndex: 3, padding: '16px', color: '#FFFFFF', textAlign: 'left', width: '100%', alignSelf: 'flex-end' }}>
              <div style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px', letterSpacing: '-0.01em' }}>Carbon Integrity</div>
              <p style={{ fontSize: '12px', lineHeight: 1.45, opacity: 0.9, margin: 0 }}>Assessing project documentation, methodologies, and supporting evidence.</p>
            </div>
          </div>

          {/* CARD 2: Stacked Stats (GHG Assessment + Evidence-Led Review) */}
          <div style={styles.cardStatsStack}>
            <div className="green-card-hover" style={styles.statBoxTop}>
              <div style={styles.statContentRow}>
                <div>
                  <div style={styles.statTitle}>GHG Assessment</div>
                  <p style={styles.statDesc}>
                    Understand emissions sources, boundaries, and reporting requirements.
                  </p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=120&auto=format&fit=crop&q=80"
                  alt="Emissions data and satellite monitoring"
                  style={styles.statThumbImg}
                />
              </div>
            </div>
            <div className="green-card-hover" style={styles.statBoxBottom}>
              <div style={styles.statContentRow}>
                <div>
                  <div style={styles.statTitleDark}>Evidence-Led Review</div>
                  <p style={styles.statDescDark}>
                    Reviewing data, assumptions, and monitoring evidence with technical rigor.
                  </p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=120&auto=format&fit=crop&q=80"
                  alt="Technical assessment and documentation"
                  style={styles.statThumbImg}
                />
              </div>
            </div>
          </div>

          {/* CARD 3 (Center Tall): Verified Climate Action */}
          <div className="green-card-hover" style={styles.cardCenterTall}>
            <img
              src="/images/eco_tree_planting.jpg"
              alt="Climate project implementation"
              style={styles.treePlantingImg}
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&auto=format&fit=crop&q=80';
              }}
            />
            {/* Top geometric badge */}
            <div style={styles.centerTopBadge}>
              <div style={styles.miniCubeBadge} />
            </div>
            {/* Bottom floating pill */}
            <div style={styles.shareResultsPill}>
              <span>Methodology & Evidence</span>
            </div>
          </div>

          {/* CARD 4: Support & Technical Review with Full Background Image */}
          <div className="green-card-hover" style={styles.cardSupportCharity}>
            <img
              src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&auto=format&fit=crop&q=80"
              alt="Climate project assessment"
              style={styles.cardCoverImg}
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&auto=format&fit=crop&q=80';
              }}
            />
            <div style={styles.cardOverlayGradientDark} />
            <div style={styles.supportPillsRow}>
              <span style={styles.outlinePill}>Carbon Projects</span>
              <span style={styles.outlinePill}>Technical Review</span>
            </div>
            <Link to="/about" style={{ ...styles.donatePill, textDecoration: 'none' }}>
              <span>Explore Our Approach</span>
              <ArrowUpRight size={13} strokeWidth={2.4} />
            </Link>
          </div>

          {/* CARD 5: Concentric Ripple Circles - Environmental Integrity */}
          <div className="green-card-hover" style={styles.cardRipple}>
            <img
              src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=600&auto=format&fit=crop&q=80"
              alt="Environmental integrity and forest canopy"
              style={styles.cardCoverImg}
              onError={(e) => {
                e.currentTarget.src = '/images/danube_river_forest.jpg';
              }}
            />
            <div style={styles.cardOverlayGradientDark} />
            <div style={styles.rippleBadgeArrow}>
              <ArrowUpRight size={13} color="#2E6830" strokeWidth={2.4} />
            </div>
            {/* Concentric rings */}
            <div style={styles.rippleRing1} />
            <div style={styles.rippleRing2} />
            <div style={styles.rippleRing3} />
            <div style={styles.rippleText}>
              Environmental<br />Integrity
            </div>
          </div>
        </div>

        {/* Marquee Ticker Ribbon */}
        <div
          style={{
            ...styles.marqueeWrap,
            marginBottom: hideFooterStatement ? '0px' : '56px',
          }}
        >
          <div className="green-marquee-track">
            {['Evidence-Led Technical Rigor', 'Carbon Project Assessment', 'GHG Inventory Verification', 'ESG & Sustainability Assurance', 'Transparent Review Processes', 'Methodology Compliance'].map((item, i) => (
              <div key={i} style={styles.marqueeItem}>
                <span style={styles.marqueeText}>{item}</span>
                <span style={styles.marqueeDot}>☼</span>
              </div>
            ))}
            {['Evidence-Led Technical Rigor', 'Carbon Project Assessment', 'GHG Inventory Verification', 'ESG & Sustainability Assurance', 'Transparent Review Processes', 'Methodology Compliance'].map((item, i) => (
              <div key={`dup-${i}`} style={styles.marqueeItem}>
                <span style={styles.marqueeText}>{item}</span>
                <span style={styles.marqueeDot}>☼</span>
              </div>
            ))}
          </div>
        </div>

        {/* Lower Statement Footer */}
        {!hideFooterStatement && (
          <div className="green-hero-footer-grid" style={styles.footerRow}>
            <p style={styles.footerLeftText}>
              Credible climate action starts with reliable evidence, clear boundaries, and documented technical findings.
            </p>
            <div style={styles.footerRightBlock}>
              <h3 style={styles.footerHeadline}>
                Building trust in carbon assessments and environmental reporting.
              </h3>
              <div style={styles.footerButtons}>
                <Link to="/about" style={styles.aboutUsBtn}>
                  Our Approach
                </Link>
                <Link to="/services" style={styles.viewCampaignsLink}>
                  <span>Explore Services</span>
                  <ArrowRight size={14} strokeWidth={2.2} />
                </Link>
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
    padding: '70px 0 80px 0',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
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
  topHeaderWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
    position: 'relative',
  },
  topLeftIcons: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  cloverCircle: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#DDE9D1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chainCircle: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#1E4D38',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topRightIcons: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  bulbCircle: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#DDE9D1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowCircle: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    border: '1px solid #D5E1D5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainHeadline: {
    fontSize: 'clamp(36px, 4.4vw, 56px)',
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    lineHeight: '1.14',
    letterSpacing: '-0.03em',
    margin: 0,
    flex: 1,
  },
  fightHighlight: {
    display: 'inline-block',
    backgroundColor: '#DCECCB',
    padding: '2px 18px',
    borderRadius: '999px',
    color: '#111827',
    fontWeight: '700',
  },
  subHeaderRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: '36px',
    gap: '24px',
  },
  leftSubtext: {
    fontSize: '13px',
    lineHeight: '1.5',
    color: '#4B5563',
    maxWidth: '240px',
    margin: 0,
    fontWeight: '450',
  },
  learnMoreBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#D5E8B3',
    color: '#111827',
    borderRadius: '999px',
    padding: '9px 20px',
    fontSize: '13px',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'transform 0.2s ease, background-color 0.2s ease',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: '1.05fr 1.35fr 1.45fr 1.4fr 1.05fr',
    gap: '16px',
    alignItems: 'stretch',
    marginBottom: '44px',
  },
  cardFabric: {
    backgroundColor: '#C8DEC0',
    borderRadius: '24px',
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '260px',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
  },
  cardCoverImg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    zIndex: 1,
    transition: 'transform 0.4s ease',
  },
  cardOverlayGradient: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(30, 77, 56, 0.25) 0%, rgba(30, 77, 56, 0.65) 100%)',
    zIndex: 2,
    pointerEvents: 'none',
  },
  cardOverlayGradientDark: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(17, 34, 23, 0.3) 0%, rgba(17, 34, 23, 0.72) 100%)',
    zIndex: 2,
    pointerEvents: 'none',
  },
  geometricLogo: {
    position: 'relative',
    zIndex: 3,
    width: '44px',
    height: '40px',
  },
  geoSquare: {
    position: 'absolute',
    width: '16px',
    height: '16px',
    backgroundColor: '#FFFFFF',
    borderRadius: '3px',
    opacity: 0.95,
  },
  cardStatsStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    justifyContent: 'space-between',
  },
  statBoxTop: {
    backgroundColor: '#EAEFE9',
    borderRadius: '22px',
    padding: '16px 18px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  statContentRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
  },
  statThumbImg: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    objectFit: 'cover',
    flexShrink: 0,
    boxShadow: '0 3px 8px rgba(0, 0, 0, 0.1)',
  },
  statTitle: {
    fontSize: '15px',
    fontWeight: '700',
    color: '#111827',
    marginBottom: '4px',
  },
  statDesc: {
    fontSize: '11px',
    lineHeight: '1.45',
    color: '#4B5563',
    margin: 0,
  },
  statBoxBottom: {
    backgroundColor: '#DCECCB',
    borderRadius: '22px',
    padding: '16px 18px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  statTitleDark: {
    fontSize: '14.5px',
    fontWeight: '700',
    color: '#111827',
    marginBottom: '4px',
  },
  statDescDark: {
    fontSize: '11px',
    lineHeight: '1.45',
    color: '#2C4A28',
    margin: 0,
  },
  cardCenterTall: {
    position: 'relative',
    borderRadius: '28px',
    overflow: 'hidden',
    minHeight: '320px',
    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.1)',
  },
  treePlantingImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  centerTopBadge: {
    position: 'absolute',
    top: '12px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#FFFFFF',
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
    zIndex: 3,
  },
  miniCubeBadge: {
    width: '8px',
    height: '8px',
    backgroundColor: '#111827',
    transform: 'rotate(45deg)',
    borderRadius: '1.5px',
  },
  shareResultsPill: {
    position: 'absolute',
    bottom: '16px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#FFFFFF',
    borderRadius: '999px',
    padding: '8px 18px',
    fontSize: '11px',
    fontWeight: '600',
    color: '#111827',
    whiteSpace: 'nowrap',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)',
    zIndex: 3,
  },
  cardSupportCharity: {
    backgroundColor: '#A9CE9C',
    borderRadius: '24px',
    padding: '22px 18px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '260px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
    position: 'relative',
    overflow: 'hidden',
  },
  supportPillsRow: {
    display: 'flex',
    gap: '8px',
    position: 'relative',
    zIndex: 3,
  },
  outlinePill: {
    border: '1px solid rgba(255, 255, 255, 0.75)',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(4px)',
    color: '#FFFFFF',
    borderRadius: '999px',
    padding: '4px 13px',
    fontSize: '11px',
    fontWeight: '600',
  },
  donatePill: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '10px 14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '11px',
    fontWeight: '600',
    color: '#111827',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    marginTop: 'auto',
    position: 'relative',
    zIndex: 3,
  },
  cardRipple: {
    backgroundColor: '#D1E6C5',
    borderRadius: '24px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '260px',
    position: 'relative',
    overflow: 'hidden',
  },
  rippleBadgeArrow: {
    position: 'absolute',
    top: '14px',
    right: '14px',
    backgroundColor: '#FFFFFF',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  },
  rippleRing1: {
    position: 'absolute',
    width: '240px',
    height: '240px',
    borderRadius: '50%',
    border: '14px solid rgba(255, 255, 255, 0.25)',
    zIndex: 2,
  },
  rippleRing2: {
    position: 'absolute',
    width: '180px',
    height: '180px',
    borderRadius: '50%',
    border: '14px solid rgba(255, 255, 255, 0.32)',
    zIndex: 2,
  },
  rippleRing3: {
    position: 'absolute',
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    border: '14px solid rgba(255, 255, 255, 0.4)',
    zIndex: 2,
  },
  rippleText: {
    position: 'relative',
    zIndex: 3,
    textAlign: 'center',
    fontSize: '13px',
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: '1.35',
    textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
  },
  marqueeWrap: {
    backgroundColor: '#D8EDBE',
    borderRadius: '999px',
    padding: '10px 0',
    overflow: 'hidden',
    marginBottom: '56px',
  },
  marqueeItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '16px',
    padding: '0 24px',
  },
  marqueeText: {
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.04em',
    color: '#1E4D38',
    textTransform: 'uppercase',
  },
  marqueeDot: {
    color: '#1E4D38',
    fontSize: '14px',
  },
  footerRow: {
    display: 'grid',
    gridTemplateColumns: '260px 1fr',
    gap: '64px',
    alignItems: 'center',
  },
  footerLeftText: {
    fontSize: '12.5px',
    lineHeight: '1.6',
    color: '#6B7280',
    margin: 0,
  },
  footerRightBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  footerHeadline: {
    fontSize: 'clamp(28px, 3.2vw, 42px)',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.18',
    letterSpacing: '-0.025em',
    margin: 0,
  },
  footerButtons: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  aboutUsBtn: {
    backgroundColor: '#D8EDBE',
    color: '#111827',
    padding: '10px 24px',
    borderRadius: '999px',
    fontSize: '13px',
    fontWeight: '600',
    textDecoration: 'none',
  },
  viewCampaignsLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: '#111827',
    fontSize: '13px',
    fontWeight: '600',
    textDecoration: 'none',
  },
};
