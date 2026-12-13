import React from 'react';
import { ArrowUpRight, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * EnvironmentalCampaignSection
 * Pixel-accurate recreation matching reference screenshot:
 * - Clean white background (#FFFFFF)
 * - 2-Column composition: Left sidebar (~260px) + Right content area (~1fr)
 * - Left Sidebar:
 *     * Contribution card with local lush moss thumbnail + 3-line copy
 *     * Supporting narrative + 2 avatar faces + "Join the community of 89+" black pill
 *     * "Green the Planet" eyebrow + "Share with us your results" + "Lean More ↗" pill
 *     * Bottom note: "The SaveWorld has carried out many successful projects for reforestation..."
 * - Right Main Area:
 *     * Headline: "Join us in the [fight] for the environment" with outlined capsule + 4-petal sage flower icon
 *     * Full-width stadium panoramic banner of wind turbines on green hills (/images/wind_turbines_landscape.jpg)
 *     * Overlapping white frosted "+685 trees planted" stats card on the left
 *     * Narrative paragraph + "About Us" sage pill + "View Campaigns ↗" link on the right
 *     * Large statement: "We strive to protect nature for future generations"
 *     * Spinning circular badge: "• help the environment • help the environment" with center arrow
 */
export default function EnvironmentalCampaignSection() {
  return (
    <section style={styles.section} id="eco-campaign">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .eco-campaign-wrap {
          font-family: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        @keyframes spinEcoBadge {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .eco-spin-badge {
          animation: spinEcoBadge 16s linear infinite;
          transform-origin: center;
        }

        .eco-main-layout {
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 48px;
          align-items: stretch;
        }

        .eco-right-bottom-grid {
          display: grid;
          grid-template-columns: 245px 1fr;
          gap: 32px;
          align-items: start;
          margin-top: -65px;
          position: relative;
          z-index: 5;
        }

        .eco-footer-row {
          display: grid;
          grid-template-columns: 260px 1fr auto;
          gap: 48px;
          align-items: center;
          margin-top: 44px;
          padding-top: 10px;
        }

        @media (max-width: 1024px) {
          .eco-main-layout {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .eco-right-bottom-grid {
            grid-template-columns: 1fr;
            margin-top: 24px;
            gap: 24px;
          }
          .eco-right-bottom-text {
            padding-top: 0 !important;
          }
          .eco-footer-row {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
      `}</style>

      <div style={styles.container} className="eco-campaign-wrap">
        {/* ================= MAIN TWO-COLUMN LAYOUT ================= */}
        <div className="eco-main-layout">
          {/* ---------------- LEFT SIDEBAR ---------------- */}
          <div style={styles.leftCol}>
            {/* Small Contribution Card */}
            <div style={styles.contribCard}>
              <div style={styles.natureThumbWrap}>
                <img
                  src="/images/nature_terrace.jpg"
                  alt="Nature preservation"
                  style={styles.natureThumbImg}
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=300&auto=format&fit=crop&q=80';
                  }}
                />
              </div>
              <p style={styles.contribCardText}>
                You can contribute<br />
                to the preservation<br />
                of nature!
              </p>
            </div>

            {/* Supporting Paragraph & Community */}
            <div style={styles.supportBlock}>
              <p style={styles.supportDesc}>
                Join our team to protect nature together. To do this , you can donate any amount or help us .
              </p>
              <div style={styles.communityRow}>
                <div style={styles.avatarStack}>
                  <img
                    src="/showcase/avatar-1.jpg"
                    alt="Community member"
                    style={{ ...styles.avatarImg, zIndex: 2 }}
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80';
                    }}
                  />
                  <img
                    src="/showcase/avatar-2.jpg"
                    alt="Community member"
                    style={{ ...styles.avatarImg, marginLeft: '-9px', zIndex: 1 }}
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&auto=format&fit=crop&q=80';
                    }}
                  />
                </div>
                <Link to="/contact" style={styles.communityBtn}>
                  Join the community of 89+
                </Link>
              </div>
            </div>

            {/* Share With Us Your Results Block */}
            <div style={styles.resultsBlock}>
              <span style={styles.resultsLabel}>Green the Planet</span>
              <h3 style={styles.resultsHeading}>
                Share with us<br />your results
              </h3>
              <Link to="/about" style={styles.leanMoreBtn}>
                <span>Lean More</span>
                <ArrowUpRight size={14} color="#111827" strokeWidth={2.2} />
              </Link>
            </div>
          </div>

          {/* ---------------- RIGHT CONTENT AREA ---------------- */}
          <div style={styles.rightCol}>
            {/* Header: Headline + 4-Petal Flower Symbol */}
            <div style={styles.headerRow}>
              <h2 style={styles.mainHeading}>
                Join us in the <span style={styles.fightCapsule}>fight</span><br />
                for the environment
              </h2>

              {/* 4-Petal Flower / Leaf Graphic */}
              <div style={styles.flowerSymbol} title="Environmental symbol">
                <svg width="58" height="58" viewBox="0 0 100 100" fill="none">
                  {/* Four soft rounded leaf petals */}
                  <path
                    d="M 50,48 C 36,20 18,36 48,50 C 20,64 36,82 50,52 C 64,82 82,64 52,50 C 82,36 64,20 50,48 Z"
                    fill="#D5E8B3"
                  />
                  <circle cx="50" cy="50" r="3.5" fill="#FFFFFF" />
                </svg>
              </div>
            </div>

            {/* Stadium Panoramic Banner */}
            <div style={styles.stadiumBannerWrap}>
              <img
                src="/images/wind_turbines_landscape.jpg"
                alt="Wind turbines on lush green rolling hills"
                style={styles.stadiumBannerImg}
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&auto=format&fit=crop&q=80';
                }}
              />
              <div style={styles.bannerChevronBtn}>
                <ChevronDown size={14} color="#FFFFFF" strokeWidth={2.5} />
              </div>
            </div>

            {/* Overlap Area: +685 Stats Card (left) & Narrative + Buttons (right) */}
            <div className="eco-right-bottom-grid">
              {/* Overlapping Frosted +685 Card */}
              <div style={styles.statsCard}>
                <div style={styles.statsTopRow}>
                  <span style={styles.statsNumber}>+685</span>
                  <span style={styles.statsLabel}>
                    trees<br />planted
                  </span>
                </div>
                <p style={styles.statsDesc}>
                  Last year, with the help of our activists, more than 685 trees were planted, in addition, our specialists were launched and developed to educate young people
                </p>
              </div>

              {/* Narrative Description & Action Buttons */}
              <div className="eco-right-bottom-text" style={styles.rightNarrativeWrap}>
                <p style={styles.narrativeParagraph}>
                  We strive to protect nature for future generations. The SaveWorld has carried out many successful projects for reforestation and biodiversity conservation.
                </p>
                <div style={styles.narrativeBtnRow}>
                  <Link to="/about" style={styles.aboutUsBtn}>
                    About Us
                  </Link>
                  <Link to="/projects" style={styles.viewCampaignsLink}>
                    <span>View Campaigns</span>
                    <ArrowUpRight size={14} color="#111827" strokeWidth={2.2} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= FULL-WIDTH BOTTOM ROW ================= */}
        <div className="eco-footer-row">
          {/* Bottom Left Note */}
          <p style={styles.bottomLeftNote}>
            The SaveWorld has carried out many successful projects for reforestation and biodiversity conservation.
          </p>

          {/* Bottom Center Large Editorial Statement */}
          <h3 style={styles.bottomCenterStatement}>
            We strive to protect nature<br />
            for future generations
          </h3>

          {/* Bottom Right Rotating Circular Badge */}
          <div style={styles.rotatingBadgeWrap}>
            <svg
              className="eco-spin-badge"
              width="92"
              height="92"
              viewBox="0 0 100 100"
              style={styles.rotatingBadgeSvg}
            >
              <defs>
                <path
                  id="ecoCircleBadgePath"
                  d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                />
              </defs>
              <text fontSize="8.8" fontWeight="500" letterSpacing="2.2" fill="#1A241E">
                <textPath xlinkHref="#ecoCircleBadgePath" href="#ecoCircleBadgePath">
                  • help the environment • help the environment
                </textPath>
              </text>
            </svg>
            <div style={styles.badgeCenterArrow}>
              <ArrowRight size={17} color="#111827" strokeWidth={2.2} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '70px 4% 80px 4%',
    backgroundColor: '#FFFFFF',
    color: '#111827',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
  },

  /* Left Column */
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    justifyContent: 'space-between',
  },
  contribCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    padding: '12px 14px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
    border: '1px solid #ECEFEA',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    maxWidth: '255px',
  },
  natureThumbWrap: {
    width: '52px',
    height: '52px',
    borderRadius: '12px',
    overflow: 'hidden',
    flexShrink: 0,
    backgroundColor: '#E4ECE2',
  },
  natureThumbImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  contribCardText: {
    fontSize: '12px',
    lineHeight: '1.38',
    color: '#526056',
    margin: 0,
    fontWeight: '450',
  },

  /* Supporting Block */
  supportBlock: {
    maxWidth: '250px',
  },
  supportDesc: {
    fontSize: '12px',
    lineHeight: '1.55',
    color: '#5E6D63',
    margin: '0 0 14px 0',
  },
  communityRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  avatarStack: {
    display: 'flex',
    alignItems: 'center',
  },
  avatarImg: {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #FFFFFF',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  communityBtn: {
    backgroundColor: '#0F1411',
    color: '#FFFFFF',
    borderRadius: '999px',
    padding: '7px 15px',
    fontSize: '11px',
    fontWeight: '500',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    boxShadow: '0 2px 8px rgba(10, 13, 11, 0.12)',
  },

  /* Results Block */
  resultsBlock: {
    marginTop: '6px',
    maxWidth: '250px',
  },
  resultsLabel: {
    fontSize: '12px',
    color: '#7A897F',
    display: 'block',
    marginBottom: '5px',
    fontWeight: '400',
  },
  resultsHeading: {
    fontSize: '28px',
    fontWeight: '500',
    color: '#111827',
    lineHeight: '1.18',
    letterSpacing: '-0.02em',
    margin: '0 0 14px 0',
  },
  leanMoreBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    border: '1.5px solid #111827',
    borderRadius: '999px',
    padding: '7px 20px',
    fontSize: '12.5px',
    fontWeight: '500',
    color: '#111827',
    textDecoration: 'none',
    transition: 'background-color 0.15s ease',
  },

  /* Right Column */
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  headerRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: '22px',
    gap: '16px',
  },
  mainHeading: {
    fontSize: 'clamp(32px, 3.8vw, 46px)',
    fontWeight: '450',
    color: '#111827',
    lineHeight: '1.18',
    letterSpacing: '-0.025em',
    margin: 0,
  },
  fightCapsule: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1.5px solid #111827',
    borderRadius: '999px',
    padding: '0 24px',
    margin: '0 6px',
    fontWeight: '450',
  },
  flowerSymbol: {
    flexShrink: 0,
    marginTop: '4px',
  },

  /* Stadium Banner */
  stadiumBannerWrap: {
    position: 'relative',
    width: '100%',
    height: '240px',
    borderRadius: '999px',
    overflow: 'hidden',
    backgroundColor: '#E6ECE4',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.05)',
  },
  stadiumBannerImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 46%',
    display: 'block',
  },
  bannerChevronBtn: {
    position: 'absolute',
    right: '28px',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Stats Card (+685 trees planted) */
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    padding: '22px',
    boxShadow: '0 16px 36px rgba(0, 0, 0, 0.07)',
    border: '1px solid #ECEFEA',
  },
  statsTopRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px',
  },
  statsNumber: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#111827',
    lineHeight: 1,
    letterSpacing: '-0.02em',
  },
  statsLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#111827',
    lineHeight: '1.2',
  },
  statsDesc: {
    fontSize: '11px',
    lineHeight: '1.55',
    color: '#6E7D73',
    margin: 0,
  },

  /* Right Narrative Text & Action Buttons */
  rightNarrativeWrap: {
    paddingTop: '80px',
    maxWidth: '430px',
  },
  narrativeParagraph: {
    fontSize: '13.5px',
    lineHeight: '1.6',
    color: '#49584F',
    margin: '0 0 18px 0',
  },
  narrativeBtnRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '18px',
  },
  aboutUsBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#CCE2AC',
    color: '#142E1B',
    borderRadius: '999px',
    padding: '9px 26px',
    fontSize: '13px',
    fontWeight: '600',
    textDecoration: 'none',
    boxShadow: '0 2px 8px rgba(180, 220, 130, 0.22)',
  },
  viewCampaignsLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    color: '#111827',
    fontSize: '13px',
    fontWeight: '600',
    textDecoration: 'none',
  },

  /* Full-width Bottom Row */
  bottomLeftNote: {
    fontSize: '12px',
    lineHeight: '1.55',
    color: '#68766E',
    margin: 0,
    maxWidth: '240px',
  },
  bottomCenterStatement: {
    fontSize: 'clamp(26px, 3.2vw, 36px)',
    fontWeight: '400',
    color: '#111827',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    margin: 0,
  },
  rotatingBadgeWrap: {
    position: 'relative',
    width: '92px',
    height: '92px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    justifySelf: 'flex-end',
  },
  rotatingBadgeSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  badgeCenterArrow: {
    position: 'relative',
    zIndex: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};
