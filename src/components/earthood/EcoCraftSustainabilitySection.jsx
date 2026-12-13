import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * EcoCraftSustainabilitySection
 * Clean editorial sustainability hero banner:
 * - Left: "Sculpting Tomorrow with Sustainable Choices", headline "Craft a Future of Sustainability",
 *   descriptive narrative, and action buttons "Explore Initiatives" & "Join the Movement".
 * - Right: Large curved landscape card with wind turbines on green hills,
 *   plus 2 floating frosted callout cards: "Explore Green Power Options" & "Let's Talk!"
 */
export default function EcoCraftSustainabilitySection({
  eyebrow = 'OUR COMMITMENT',
  heading = (
    <>
      Advancing Climate Action<br />Through Technical Excellence.
    </>
  ),
  description = 'We support organizations and project developers in understanding environmental performance, strengthening carbon management, and advancing responsible sustainability initiatives through evidence-based technical expertise.',
  primaryBtnText = 'Explore Our Expertise',
  primaryBtnLink = '/services',
  secondaryBtnText = 'Discuss Your Project',
  secondaryBtnLink = '/contact',
  cards = null,
} = {}) {
  const card1Title = cards && cards[0]?.title ? cards[0].title : 'CARBON PROJECTS';
  const card1Desc = cards && (cards[0]?.desc || cards[0]?.description) ? (cards[0].desc || cards[0].description) : 'Supporting credible climate initiatives.';
  const card2Title = cards && cards[1]?.title ? cards[1].title : 'ENVIRONMENTAL ASSESSMENT';
  const card2Desc = cards && (cards[1]?.desc || cards[1]?.description) ? (cards[1].desc || cards[1].description) : 'Evidence-based environmental insights.';

  return (
    <section style={styles.section} id="ecocraft-sustainability" className="ecocraft-section">
      <style>{`
        @media (max-width: 1024px) {
          .ecocraft-section {
            padding: 50px 20px 60px 20px !important;
          }
          .ecocraft-split-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 640px) {
          .ecocraft-section {
            padding: 36px 14px 44px 14px !important;
          }
          .ecocraft-main-title {
            font-size: 28px !important;
            line-height: 1.15 !important;
          }
          .ecocraft-buttons-row {
            flex-direction: column !important;
            align-items: stretch !important;
            width: 100% !important;
            gap: 10px !important;
          }
          .ecocraft-cta-btn {
            width: 100% !important;
            justify-content: center !important;
            text-align: center !important;
            box-sizing: border-box !important;
          }
          .ecocraft-right-card {
            min-height: 400px !important;
          }
          .ecocraft-floating-cards {
            bottom: 14px !important;
            right: 14px !important;
            max-width: 190px !important;
          }
        }
      `}</style>
      <div style={styles.container}>
        {/* 2-Column Showcase */}
        <div style={styles.splitGrid} className="ecocraft-split-grid">
          {/* Left Column */}
          <div style={styles.leftCol} className="ecocraft-left-col">
            <div>
              <p style={styles.eyebrow}>{eyebrow}</p>
              <h2 style={styles.mainTitle} className="ecocraft-main-title">
                {heading}
              </h2>
              <p style={styles.description}>
                {description}
              </p>

              <div style={styles.buttonsRow} className="ecocraft-buttons-row">
                <Link to={primaryBtnLink} style={styles.outlinedPillBtn} className="ecocraft-cta-btn">
                  {primaryBtnText}
                </Link>
                <Link to={secondaryBtnLink} style={styles.filledPillBtn || styles.outlinedPillBtn} className="ecocraft-cta-btn">
                  {secondaryBtnText}
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Giant Curved Landscape Card */}
          <div style={styles.rightLandscapeCard} className="ecocraft-right-card">
            <img
              src="/images/wind_turbines_landscape.jpg"
              alt="Wind turbines on undulating green landscape"
              style={styles.landscapeImg}
            />

            {/* Floating Info Cards (Bottom-Right) */}
            <div style={styles.floatingCardsWrap} className="ecocraft-floating-cards">
              {/* Card 1: Carbon Projects (Lime-Mint) */}
              <div style={styles.limePowerCard}>
                <div style={styles.limeCardTopRow}>
                  <span style={styles.limeCardTitle}>{card1Title}</span>
                  <div style={styles.miniArrowCircle}>
                    <ArrowUpRight size={13} color="#FFFFFF" strokeWidth={2.4} />
                  </div>
                </div>
                <p style={styles.limeCardDesc}>
                  {card1Desc}
                </p>
              </div>

              {/* Card 2: Environmental Assessment (White) */}
              <div style={styles.whiteTalkCard}>
                <h4 style={styles.talkCardTitle}>{card2Title}</h4>
                <p style={styles.talkCardDesc}>
                  {card2Desc}
                </p>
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
    padding: '70px 4% 80px 4%',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, sans-serif',
    color: '#111827',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
  },

  /* Split Grid */
  splitGrid: {
    display: 'grid',
    gridTemplateColumns: '1.05fr 1.35fr',
    gap: '48px',
    alignItems: 'center',
  },

  /* Left Column */
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    paddingRight: '16px',
  },
  eyebrow: {
    fontSize: '13.5px',
    color: '#5D6B62',
    marginBottom: '16px',
    fontWeight: '500',
    letterSpacing: '0.02em',
  },
  mainTitle: {
    fontFamily: '"Newsreader", "Playfair Display", Georgia, serif',
    fontSize: 'clamp(40px, 4.4vw, 64px)',
    fontWeight: '400',
    lineHeight: '1.08',
    color: '#111827',
    margin: '0 0 20px 0',
    letterSpacing: '-0.02em',
  },
  description: {
    fontSize: '16px',
    lineHeight: '1.65',
    color: '#55645A',
    margin: '0 0 32px 0',
    maxWidth: '520px',
  },
  buttonsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    flexWrap: 'wrap',
  },
  outlinedPillBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    border: '1.5px solid #111827',
    borderRadius: '999px',
    padding: '10px 22px',
    fontSize: '13px',
    fontWeight: '500',
    color: '#111827',
    textDecoration: 'none',
    transition: 'background-color 0.15s ease',
  },

  /* Right Landscape Card */
  rightLandscapeCard: {
    position: 'relative',
    borderRadius: '36px',
    overflow: 'hidden',
    minHeight: '520px',
    boxShadow: '0 16px 40px rgba(0,0,0,0.08)',
  },
  landscapeImg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 40%',
  },
  floatingCardsWrap: {
    position: 'absolute',
    bottom: '24px',
    right: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    maxWidth: '220px',
    zIndex: 10,
  },
  limePowerCard: {
    backgroundColor: '#CEE8A8',
    borderRadius: '18px',
    padding: '14px 16px',
    boxShadow: '0 10px 24px rgba(0,0,0,0.1)',
  },
  limeCardTopRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '8px',
  },
  limeCardTitle: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#142E1B',
    lineHeight: '1.25',
  },
  miniArrowCircle: {
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    backgroundColor: 'rgba(20, 46, 27, 0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  limeCardDesc: {
    fontSize: '10.5px',
    lineHeight: '1.4',
    color: '#344C3B',
    margin: 0,
  },
  whiteTalkCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    padding: '14px 16px',
    boxShadow: '0 10px 24px rgba(0,0,0,0.12)',
  },
  talkCardTitle: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 6px 0',
  },
  talkCardDesc: {
    fontSize: '10.5px',
    lineHeight: '1.4',
    color: '#55645A',
    margin: 0,
  },
};
