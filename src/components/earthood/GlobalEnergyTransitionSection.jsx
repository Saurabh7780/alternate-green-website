import React from 'react';

/**
 * GlobalEnergyTransitionSection
 * Pixel-accurate recreation of Screenshot 3:
 * - Centered Heading: "Global Efforts in Sustainable Energy Transition: Discoveries and Achievements"
 * - 3 Rounded Cards Grid:
 *     1. Left Card: Forest moss & mushrooms with vertical soundwave/bar graph & "Recycled/renewable/organic fibers."
 *     2. Center Card: Dark green panel with "Join us in sculpting green and sustainable world"
 *        and floating organic badges (EcoWave, EcoPulse, EcoCrafted, Green, EcoSphere, Sustainify, GreenShift)
 *     3. Right Card: Lush green fern leaves with white geometric square mark
 */
export default function GlobalEnergyTransitionSection({
  heading = (
    <>
      Understanding the Environmental<br />
      Challenges Shaping Our Future.
    </>
  ),
  description = 'Explore key environmental challenges and the importance of credible climate assessment, responsible carbon management, and sustainable development.',
  items = null,
} = {}) {
  const card1Title = items && items[0]?.title ? items[0].title : 'Climate Research & Assessment';
  const card1Desc = items && (items[0]?.desc || items[0]?.description) ? (items[0].desc || items[0].description) : 'Understanding environmental changes through data, analysis, and scientific assessment.';
  const card2Title = items && items[1]?.title ? items[1].title : 'Responsible Carbon Management';
  const card2Desc = items && (items[1]?.desc || items[1]?.description) ? (items[1].desc || items[1].description) : 'Supporting organizations in understanding emissions and identifying opportunities for climate action.';
  const card3Title = items && items[2]?.title ? items[2].title : 'Nature & Ecosystem Protection';
  const card3Desc = items && (items[2]?.desc || items[2]?.description) ? (items[2].desc || items[2].description) : 'Highlighting the importance of biodiversity, ecosystem restoration, and nature-based climate solutions.';

  return (
    <section style={styles.section} id="global-energy-transition">
      <style>{`
        @media (max-width: 640px) {
          .global-energy-heading {
            font-size: 26px !important;
            line-height: 1.18 !important;
          }
        }
      `}</style>
      <div style={styles.container}>
        {/* Main Centered Heading */}
        <div style={{ textAlign: 'center', maxWidth: '860px', margin: '0 auto 48px auto' }}>
          <h2 style={styles.heading} className="global-energy-heading">
            {heading}
          </h2>
          <p style={{ fontSize: '16.5px', lineHeight: '1.6', color: '#55645A', margin: '14px auto 0 auto', maxWidth: '720px' }}>
            {description}
          </p>
        </div>

        {/* 3-Cards Grid */}
        <div style={styles.grid}>
          {/* Card 1: Climate Research & Assessment */}
          <div style={styles.cardLeft}>
            <img
              src="/images/forest_aerial_road.jpg"
              alt="Climate research and environmental analysis"
              style={styles.cardImg}
              onError={(e) => {
                e.currentTarget.src = '/images/nature_terrace.jpg';
              }}
            />
            <div style={styles.cardOverlayLeft}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#FFFFFF', margin: '0 0 6px 0', lineHeight: '1.2' }}>
                {card1Title}
              </h3>
              <p style={{ ...styles.cardLeftCaption, fontSize: '13px', lineHeight: '1.45', opacity: 0.9 }}>
                {card1Desc}
              </p>

              {/* Vertical Soundwave / Bar Chart Indicator */}
              <div style={styles.soundwaveWrap}>
                <div style={{ ...styles.waveBar, height: '40px' }} />
                <div style={{ ...styles.waveBar, height: '62px' }} />
                <div style={{ ...styles.waveBar, height: '82px' }} />
                <div style={{ ...styles.waveBar, height: '48px' }} />
                <div style={{ ...styles.waveBar, height: '68px' }} />
                <div style={{ ...styles.waveBar, height: '90px' }} />
              </div>
            </div>
          </div>

          {/* Card 2: Center Green Panel - Responsible Carbon Management */}
          <div style={styles.cardCenter}>
            <div style={{ textAlign: 'center', marginBottom: '12px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#FFFFFF', margin: '0 0 8px 0', lineHeight: '1.25' }}>
                {card2Title}
              </h3>
              <p style={{ color: '#D4EBD8', fontSize: '12.5px', lineHeight: '1.45', margin: 0, maxWidth: '280px' }}>
                {card2Desc}
              </p>
            </div>

            {/* Floating Organic Badges Cluster */}
            <div style={styles.badgesField}>
              {/* GHG Accounting (vertical) */}
              <div style={{ ...styles.pillBadge, ...styles.badgeEcoWave }}>
                <span>GHG Accounting</span>
              </div>

              {/* Net-Zero (angled) */}
              <div style={{ ...styles.pillBadge, ...styles.badgeGreenShift }}>
                <span>Net-Zero</span>
              </div>

              {/* Decarbonization (diagonal) */}
              <div style={{ ...styles.pillBadge, ...styles.badgeSustainify }}>
                <span>Decarbonization</span>
              </div>

              {/* Carbon Baseline (angled) */}
              <div style={{ ...styles.pillBadge, ...styles.badgeEcoPulse }}>
                <span>Carbon Baseline</span>
              </div>

              {/* MRV Verification (angled) */}
              <div style={{ ...styles.pillBadge, ...styles.badgeEcoCrafted }}>
                <span>MRV Verification</span>
              </div>

              {/* Climate (small) */}
              <div style={{ ...styles.pillBadge, ...styles.badgeGreen }}>
                <span>Climate</span>
              </div>

              {/* Environmental Resilience (horizontal) */}
              <div style={{ ...styles.pillBadge, ...styles.badgeEcoSphere }}>
                <span>Resilience</span>
              </div>
            </div>
          </div>

          {/* Card 3: Nature & Ecosystem Protection */}
          <div style={styles.cardRight}>
            <img
              src="/images/nature_terrace.jpg"
              alt="Nature and ecosystem protection"
              style={styles.cardImg}
              onError={(e) => {
                e.currentTarget.src = '/images/forest_aerial_road.jpg';
              }}
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(7, 51, 32, 0.92) 0%, rgba(7, 51, 32, 0.4) 45%, rgba(0,0,0,0) 70%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '30px 24px',
              boxSizing: 'border-box',
            }}>
              <div style={{ ...styles.geometricLogo, marginBottom: '16px' }}>
                <div style={styles.geoSquare1} />
                <div style={styles.geoSquare2} />
                <div style={styles.geoSquare3} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#FFFFFF', margin: '0 0 6px 0', lineHeight: '1.2' }}>
                {card3Title}
              </h3>
              <p style={{ color: '#E8F5E9', fontSize: '13px', lineHeight: '1.45', margin: 0, opacity: 0.95 }}>
                {card3Desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '80px 4% 90px 4%',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, sans-serif',
    color: '#111827',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
  },
  heading: {
    fontFamily: '"Newsreader", "Playfair Display", Georgia, serif',
    fontSize: 'clamp(36px, 4.2vw, 56px)',
    fontWeight: '400',
    lineHeight: '1.14',
    textAlign: 'center',
    color: '#111827',
    margin: '0 auto 50px auto',
    letterSpacing: '-0.02em',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
    gap: '24px',
    alignItems: 'stretch',
  },

  /* Card 1: Left */
  cardLeft: {
    position: 'relative',
    borderRadius: '34px',
    overflow: 'hidden',
    minHeight: '440px',
    boxShadow: '0 12px 32px rgba(0,0,0,0.06)',
    backgroundColor: '#1E2B22',
  },
  cardImg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  cardOverlayLeft: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.6) 100%)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '30px 24px',
  },
  cardLeftCaption: {
    color: '#FFFFFF',
    fontSize: '13px',
    lineHeight: '1.4',
    fontWeight: '400',
    margin: 0,
    textShadow: '0 2px 8px rgba(0,0,0,0.4)',
  },
  soundwaveWrap: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '7px',
  },
  waveBar: {
    width: '9px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '999px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },

  /* Card 2: Center */
  cardCenter: {
    backgroundColor: '#073320',
    borderRadius: '34px',
    padding: '36px 24px 30px 24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: '440px',
    boxShadow: '0 12px 32px rgba(7, 51, 32, 0.2)',
    position: 'relative',
    overflow: 'hidden',
  },
  centerTitle: {
    color: '#FFFFFF',
    fontSize: '15px',
    lineHeight: '1.45',
    fontWeight: '400',
    textAlign: 'center',
    margin: '0 0 20px 0',
  },
  badgesField: {
    position: 'relative',
    width: '100%',
    height: '280px',
  },
  pillBadge: {
    position: 'absolute',
    backgroundColor: '#CEE8A8',
    color: '#0D3823',
    borderRadius: '999px',
    padding: '6px 16px',
    fontSize: '11.5px',
    fontWeight: '600',
    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
    whiteSpace: 'nowrap',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeEcoWave: {
    top: '20px',
    left: '32%',
    transform: 'rotate(-90deg)',
    padding: '6px 14px',
  },
  badgeGreenShift: {
    bottom: '24px',
    left: '8px',
    transform: 'rotate(-12deg)',
  },
  badgeSustainify: {
    bottom: '36px',
    left: '36%',
    transform: 'rotate(-40deg)',
  },
  badgeEcoPulse: {
    top: '16px',
    right: '30%',
    transform: 'rotate(-18deg)',
  },
  badgeEcoCrafted: {
    top: '32px',
    right: '8px',
    transform: 'rotate(-24deg)',
  },
  badgeGreen: {
    top: '110px',
    right: '24px',
    backgroundColor: '#EAF7D5',
    padding: '5px 18px',
  },
  badgeEcoSphere: {
    bottom: '20px',
    right: '16px',
  },

  /* Card 3: Right */
  cardRight: {
    position: 'relative',
    borderRadius: '34px',
    overflow: 'hidden',
    minHeight: '440px',
    boxShadow: '0 12px 32px rgba(0,0,0,0.06)',
    backgroundColor: '#1E2B22',
  },
  cardRightOverlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  geometricLogo: {
    position: 'relative',
    width: '84px',
    height: '84px',
  },
  geoSquare1: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '46px',
    height: '46px',
    backgroundColor: '#FFFFFF',
    boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
  },
  geoSquare2: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '26px',
    height: '26px',
    backgroundColor: '#FFFFFF',
    boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
  },
  geoSquare3: {
    position: 'absolute',
    bottom: 0,
    right: '16px',
    width: '26px',
    height: '26px',
    backgroundColor: '#FFFFFF',
    boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
  },
};
