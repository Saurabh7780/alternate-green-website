import React from 'react';
import { ArrowUpRight, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * AtacamaClimateSection — PART B & PART C
 *
 * PART B: Large Asymmetric Environmental Campaign Hero
 * - Left Panel: Large lime-green panel (#D1E9B6), "Saving ↗ Nature & Fighting Climate Change Together",
 *   horizontal email subscription form, social proof avatars, scroll mouse pill.
 * - Right Panel: Full-bleed Atacama landscape (/images/atacama_landscape.jpg), floating "We & Our Volunteers" card,
 *   floating radar tags (Ocean Pollution, GHG Emissions, Deforestation), bottom volunteer badge, social links,
 *   sculpted bottom contour with caption.
 *
 * PART C: Centered Environmental Call to Action
 * - Headline: "Let's Make Our World Cleaner & Greener!"
 * - Description: "We work with partners & communities to ensure nature thrives and climate change is reversed"
 * - Action buttons: "View Projects →" and "• Learn More"
 * - 4 floating circular environmental vignettes with lime/green rings and subtle floating motion.
 */

export default function AtacamaClimateSection({
  brandText = 'Atacama Group',
  headline = null,
  description = null,
  extraDescription = null,
  radarTag1 = 'Ocean Pollution',
  radarTag2 = 'GHG Emissions',
  radarTag3 = 'Deforestation',
  radarTag4 = null,
  captionText = 'We are an organization dedicated to protecting the environment & nature.',
  ctaHeading = null,
  ctaSubtext = null,
  viewProjectsText = 'View Projects',
  learnMoreText = 'Learn More',
} = {}) {

  return (
    <section style={styles.section} id="atacama-climate">
      <style>{`
        .atacama-hero-grid {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 16px;
          align-items: stretch;
          margin-bottom: 70px;
        }

        @keyframes radarPing {
          0% { transform: scale(1); opacity: 0.9; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        .radar-pulse-ring {
          animation: radarPing 2.2s cubic-bezier(0, 0.2, 0.8, 1) infinite;
        }

        @keyframes floatGentle1 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes floatGentle2 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(7px); }
        }

        .float-vignette-1 { animation: floatGentle1 4s ease-in-out infinite; }
        .float-vignette-2 { animation: floatGentle2 4.6s ease-in-out infinite 0.5s; }
        .float-vignette-3 { animation: floatGentle1 4.2s ease-in-out infinite 1s; }
        .float-vignette-4 { animation: floatGentle2 4.8s ease-in-out infinite 1.5s; }

        .atacama-vignette {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }
        .atacama-vignette:hover {
          transform: scale(1.15) !important;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.2);
        }

        .atacama-sub-btn {
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .atacama-sub-btn:hover {
          transform: translateY(-2px);
          background-color: #F9FAFB !important;
        }

        @media (max-width: 1040px) {
          .atacama-hero-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .atacama-landscape-panel {
            min-height: 500px !important;
          }
        }

        @media (max-width: 768px) {
          .cleaner-vignettes-wrapper {
            flex-direction: column !important;
            gap: 24px !important;
          }
          .vignettes-side {
            display: none !important;
          }
        }

        @media (max-width: 640px) {
          .atacama-lime-panel {
            padding: 28px 18px !important;
            border-radius: 22px !important;
          }
          .atacama-lime-headline {
            font-size: 28px !important;
            line-height: 1.15 !important;
          }
          .atacama-social-row {
            display: none !important;
          }
          .atacama-bottom-join {
            bottom: 58px !important;
            left: 12px !important;
          }
          .atacama-sculpted-caption {
            left: 0 !important;
            right: 0 !important;
            border-top-left-radius: 0 !important;
            text-align: center !important;
            padding: 10px 14px !important;
          }
          .atacama-cta-btn {
            white-space: nowrap !important;
            padding: 12px 20px !important;
          }
        }
        @media (max-width: 500px) {
          .atacama-subscribe-form {
            flex-direction: column !important;
            border-radius: 18px !important;
            padding: 10px !important;
            gap: 10px !important;
          }
          .atacama-sub-btn {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* ================= PART B: TWO-PANEL CAMPAIGN HERO ================= */}
        <div className="atacama-hero-grid">
          {/* ---------------- LEFT PANEL: LIME GREEN MESSAGE CARD ---------------- */}
          <div style={styles.limePanel} className="atacama-lime-panel">
            {/* Top Brand Label */}
            <div style={styles.limeBrandRow}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                <line x1="4.93" y1="19.07" x2="19.07" y2="4.93" />
              </svg>
              <span style={styles.limeBrandText}>{brandText}</span>
            </div>

            {/* Main Bold Headline */}
            <h2 style={styles.limeHeadline} className="atacama-lime-headline">{headline || (<>Saving{' '}<span style={styles.titleArrowCircle}><ArrowUpRight size={13} color="#111827" strokeWidth={2.2} /></span>{' '}Nature &amp;<br />Fighting{' '}<span style={styles.underlinedClimate}>Climate</span><br /><span style={styles.underlinedClimate}>Change</span> Together.</>)}</h2>

            {/* Description & Technical Overview (replaces email subscription bar) */}
            {description && <p style={{ fontSize: '14.5px', lineHeight: '1.65', color: '#111827', margin: '0 0 16px 0', fontWeight: '500' }}>{description}</p>}
            <div style={styles.extraDescBox}>
              <p style={styles.extraDescText}>
                {extraDescription ||
                  'Our multidisciplinary team evaluates project boundaries, baseline methodologies, monitoring systems, and reporting documentation to deliver transparent, standards-aligned assurance across every stage.'}
              </p>
            </div>

            {/* Social Proof Avatars & Membership Text */}
            <div style={styles.socialProofRow}>
              <div style={styles.avatarStack}>
                <img
                  src="/showcase/avatar-1.jpg"
                  alt="Member 1"
                  style={{ ...styles.avatarImg, zIndex: 3 }}
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80'; }}
                />
                <img
                  src="/showcase/avatar-2.jpg"
                  alt="Member 2"
                  style={{ ...styles.avatarImg, marginLeft: '-9px', zIndex: 2 }}
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80'; }}
                />
                <img
                  src="/showcase/avatar-3.jpg"
                  alt="Member 3"
                  style={{ ...styles.avatarImg, marginLeft: '-9px', zIndex: 1 }}
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80'; }}
                />
              </div>
              <span style={styles.membersCount}>
                1,7M+ members of our<br />charity organization
              </span>
            </div>
          </div>

          {/* ---------------- RIGHT PANEL: LANDSCAPE PHOTOGRAPHY ---------------- */}
          <div className="atacama-landscape-panel" style={styles.landscapePanel}>
            {/* Full-bleed Valle de la Luna landscape background */}
            <img
              src="/images/atacama_valle_luna.jpg"
              alt="Atacama desert landscape"
              style={styles.landscapeImg}
            />

            {/* Subtle Gradient Overlays */}
            <div style={styles.landscapeTopOverlay} />
            <div style={styles.landscapeBottomOverlay} />

            {/* Top-Left Floating White Card: "We & Our Volunteers" */}
            <div style={styles.volunteersCard}>
              <div style={styles.volunteerAvatarWrap}>
                <img
                  src="/images/volunteer_portrait.jpg"
                  alt="Volunteer"
                  style={styles.volunteerAvatar}
                  onError={(e) => { e.currentTarget.src = '/showcase/avatar-2.jpg'; }}
                />
              </div>
              <div style={styles.volunteerInfo}>
                <span style={styles.volunteerGreenDot} />
                <span style={styles.volunteerLabel}>
                  We &amp; Our<br />Volunteers
                </span>
              </div>
              {/* Attached Lime Arrow Badge */}
              <div style={styles.volunteerArrowBadge}>
                <ArrowUpRight size={13} color="#111827" strokeWidth={2.4} />
              </div>
            </div>

            {/* Top-Right Circular Button */}
            <div style={styles.topRightIconBtn}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
            </div>

            {/* Floating Radar Tag 1: Ocean Pollution */}
            <div style={{ ...styles.radarPill, top: '44%', left: '16%' }}>
              <div style={styles.radarDotBox}>
                <span className="radar-pulse-ring" style={styles.radarPingRing} />
                <span style={styles.radarCenterCore} />
              </div>
              <span style={styles.radarText}>{radarTag1}</span>
            </div>

            {/* Floating Radar Tag 2: GHG Emissions */}
            <div style={{ ...styles.radarPill, top: '34%', right: '14%' }}>
              <div style={styles.radarDotBox}>
                <span className="radar-pulse-ring" style={styles.radarPingRing} />
                <span style={styles.radarCenterCore} />
              </div>
              <span style={styles.radarText}>{radarTag2}</span>
            </div>

            {/* Floating Radar Tag 3: Deforestation */}
            <div style={{ ...styles.radarPill, top: '56%', left: '50%' }}>
              <div style={styles.radarDotBox}>
                <span className="radar-pulse-ring" style={styles.radarPingRing} />
                <span style={styles.radarCenterCore} />
              </div>
              <span style={styles.radarText}>{radarTag3}</span>
            </div>

            {/* Floating Bottom Card: "Join us in fighting environmental problems" */}
            <div style={styles.bottomJoinCard} className="atacama-bottom-join">
              <img
                src="/showcase/avatar-1.jpg"
                alt="Community Avatar"
                style={styles.bottomJoinAvatar}
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&auto=format&fit=crop&q=80'; }}
              />
              <span style={styles.bottomJoinText}>
                Join us in fighting<br />environmental problems
              </span>
            </div>

            {/* Social Links Row (Bottom Right) */}
            <div style={styles.socialRow} className="atacama-social-row">
              <div style={styles.socialCircle}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </div>
              <div style={styles.socialCircle}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </div>
              <span style={styles.socialLabel}>Find us on social networks</span>
            </div>

            {/* Sculpted Bottom Edge Caption Bar */}
            <div style={styles.sculptedBottomCaption} className="atacama-sculpted-caption">
              <span>{captionText}</span>
            </div>
          </div>
        </div>

        {/* ================= PART C: CENTERED ENVIRONMENTAL CTA ================= */}
        <div style={styles.ctaSection}>
          <div className="cleaner-vignettes-wrapper" style={styles.ctaWrapper}>
            {/* Left Vignettes (Ocean & Mountain Mist) */}
            <div className="vignettes-side" style={styles.vignettesLeftCol}>
              {/* Bubble 1: Ocean reflection */}
              <div
                className="atacama-vignette float-vignette-1"
                style={{ ...styles.vignetteCircle, width: '56px', height: '56px', borderColor: '#D1E9B6' }}
              >
                <img
                  src="/images/eco_ocean_pollution.jpg"
                  alt="Ocean reflection vignette"
                  style={styles.vignetteImg}
                />
              </div>

              {/* Bubble 2: Dark mountain mist */}
              <div
                className="atacama-vignette float-vignette-2"
                style={{ ...styles.vignetteCircle, width: '48px', height: '48px', borderColor: '#185C43', marginTop: '18px', marginLeft: '22px' }}
              >
                <img
                  src="/images/eco_ghg_emissions.jpg"
                  alt="Mountain mist vignette"
                  style={styles.vignetteImg}
                />
              </div>
            </div>

            {/* Center Content */}
            <div style={styles.ctaCenterContent}>
              <h3 style={styles.ctaHeading}>{ctaHeading || (<>Let's Make Our World<br />Cleaner &amp; Greener!</>)}</h3>
              <p style={styles.ctaSubtext}>{ctaSubtext || (<>We work with partners &amp; communities to ensure<br />nature thrives and climate change is reversed</>)}</p>
              <div style={styles.ctaButtonsRow}>
                <Link to="/projects" style={styles.viewProjectsBtn} className="atacama-cta-btn">
                  <span>{viewProjectsText}</span>
                  <ArrowRight size={14} strokeWidth={2.4} />
                </Link>
                <Link to="/about" style={styles.learnMoreBtn} className="atacama-cta-btn">
                  <span style={styles.limeBulletDot}>•</span>
                  <span>{learnMoreText}</span>
                </Link>
              </div>
            </div>

            {/* Right Vignettes (Glacier Ice & Rocky Terrain) */}
            <div className="vignettes-side" style={styles.vignettesRightCol}>
              {/* Bubble 3: Glacier ice */}
              <div
                className="atacama-vignette float-vignette-3"
                style={{ ...styles.vignetteCircle, width: '52px', height: '52px', borderColor: '#D1E9B6', marginLeft: 'auto' }}
              >
                <img
                  src="/images/eco_glacier_melting.jpg"
                  alt="Glacier ice vignette"
                  style={styles.vignetteImg}
                />
              </div>

              {/* Bubble 4: Rocky terrain */}
              <div
                className="atacama-vignette float-vignette-4"
                style={{ ...styles.vignetteCircle, width: '46px', height: '46px', borderColor: '#185C43', marginTop: '16px', marginRight: '24px' }}
              >
                <img
                  src="/images/eco_forest_clearance.jpg"
                  alt="Rocky mountain terrain vignette"
                  style={styles.vignetteImg}
                />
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
    padding: '60px 6% 80px 6%',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    color: '#111827',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
  },

  /* PART B: Left Lime Panel */
  limePanel: {
    backgroundColor: '#D1E9B6',
    borderRadius: '28px',
    padding: '48px 42px 42px 42px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '590px',
    position: 'relative',
    boxShadow: '0 16px 40px rgba(230, 248, 106, 0.28)',
  },
  limeBrandRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '28px',
  },
  limeBrandText: {
    fontSize: '13.5px',
    fontWeight: '700',
    color: '#111827',
    letterSpacing: '0.02em',
  },
  limeHeadline: {
    fontSize: 'clamp(38px, 4.2vw, 54px)',
    fontWeight: '600',
    lineHeight: '1.08',
    color: '#111827',
    letterSpacing: '-0.025em',
    margin: '0 0 36px 0',
  },
  titleArrowCircle: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    border: '1.5px solid #111827',
    verticalAlign: 'middle',
    margin: '0 2px',
  },
  underlinedClimate: {
    textDecoration: 'underline',
    textDecorationThickness: '2px',
    textUnderlineOffset: '6px',
  },
  extraDescBox: {
    backgroundColor: 'rgba(18, 61, 43, 0.08)',
    border: '1px solid rgba(18, 61, 43, 0.14)',
    borderRadius: '16px',
    padding: '14px 16px',
    marginBottom: '28px',
  },
  extraDescText: {
    fontSize: '13.5px',
    lineHeight: '1.6',
    color: '#172E22',
    margin: 0,
    fontWeight: '500',
  },
  subscribeForm: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'rgba(215, 235, 75, 0.65)',
    borderRadius: '999px',
    padding: '4px 6px',
    maxWidth: '380px',
    marginBottom: '38px',
    border: '1px solid rgba(17, 24, 39, 0.08)',
  },
  emailInput: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    outline: 'none',
    padding: '10px 16px',
    fontSize: '13px',
    color: '#111827',
    fontFamily: 'inherit',
  },
  subscribeBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#FFFFFF',
    color: '#111827',
    border: 'none',
    borderRadius: '999px',
    padding: '10px 20px',
    fontSize: '12.5px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  },
  socialProofRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    marginTop: 'auto',
  },
  avatarStack: {
    display: 'flex',
    alignItems: 'center',
  },
  avatarImg: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #D1E9B6',
  },
  membersCount: {
    fontSize: '11.5px',
    fontWeight: '600',
    color: '#111827',
    lineHeight: '1.35',
  },
  scrollMousePill: {
    position: 'absolute',
    bottom: '-12px',
    right: '-14px',
    width: '24px',
    height: '38px',
    borderRadius: '999px',
    border: '2px solid #111827',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingTop: '6px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    zIndex: 10,
  },
  mouseWheelDot: {
    width: '3px',
    height: '7px',
    borderRadius: '999px',
    backgroundColor: '#111827',
  },

  /* PART B: Right Landscape Panel */
  landscapePanel: {
    position: 'relative',
    borderRadius: '28px',
    overflow: 'hidden',
    minHeight: '590px',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.1)',
    backgroundColor: '#2C3529',
  },
  landscapeImg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 45%',
  },
  landscapeTopOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '120px',
    background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 100%)',
    pointerEvents: 'none',
  },
  landscapeBottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '150px',
    background: 'linear-gradient(0deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 100%)',
    pointerEvents: 'none',
  },

  /* Floating Profile Card: "We & Our Volunteers" */
  volunteersCard: {
    position: 'absolute',
    top: '24px',
    left: '24px',
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    padding: '10px 18px 10px 10px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.18)',
    zIndex: 6,
  },
  volunteerAvatarWrap: {
    width: '48px',
    height: '48px',
    borderRadius: '14px',
    overflow: 'hidden',
  },
  volunteerAvatar: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  volunteerInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  volunteerGreenDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#D1E9B6',
  },
  volunteerLabel: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.25',
  },
  volunteerArrowBadge: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    backgroundColor: '#D1E9B6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.16)',
  },

  topRightIconBtn: {
    position: 'absolute',
    top: '24px',
    right: '24px',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'rgba(20, 30, 20, 0.45)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 6,
  },

  /* Floating Radar Tags */
  radarPill: {
    position: 'absolute',
    backgroundColor: 'rgba(20, 30, 20, 0.5)',
    backdropFilter: 'blur(8px)',
    border: '1px solid #D1E9B6',
    borderRadius: '999px',
    padding: '4px 12px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    zIndex: 6,
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
  },
  radarDotBox: {
    position: 'relative',
    width: '10px',
    height: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radarPingRing: {
    position: 'absolute',
    inset: '-2px',
    borderRadius: '50%',
    border: '1.5px solid #D1E9B6',
    pointerEvents: 'none',
  },
  radarCenterCore: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#D1E9B6',
  },
  radarText: {
    fontSize: '10.5px',
    fontWeight: '600',
    color: '#D1E9B6',
    letterSpacing: '0.02em',
  },

  /* Bottom Join Volunteer Pill */
  bottomJoinCard: {
    position: 'absolute',
    bottom: '24px',
    left: '32px',
    backgroundColor: '#FFFFFF',
    borderRadius: '999px',
    padding: '6px 16px 6px 6px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    zIndex: 6,
  },
  bottomJoinAvatar: {
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  bottomJoinText: {
    fontSize: '10.5px',
    fontWeight: '600',
    color: '#111827',
    lineHeight: '1.25',
  },

  /* Social Icons */
  socialRow: {
    position: 'absolute',
    bottom: '48px',
    right: '28px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    zIndex: 6,
  },
  socialCircle: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: '#D1E9B6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)',
  },
  socialLabel: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#D1E9B6',
    textShadow: '0 1px 4px rgba(0, 0, 0, 0.6)',
  },

  /* Sculpted bottom edge caption */
  sculptedBottomCaption: {
    position: 'absolute',
    bottom: '0',
    right: '0',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: '24px',
    padding: '10px 22px',
    fontSize: '11px',
    color: '#111827',
    fontWeight: '550',
    lineHeight: '1.3',
    zIndex: 5,
    boxShadow: '-4px -4px 16px rgba(0, 0, 0, 0.06)',
  },

  /* PART C: Centered Call To Action */
  ctaSection: {
    textAlign: 'center',
    paddingTop: '20px',
  },
  ctaWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '980px',
    margin: '0 auto',
    position: 'relative',
  },
  vignettesLeftCol: {
    display: 'flex',
    flexDirection: 'column',
    width: '120px',
  },
  vignettesRightCol: {
    display: 'flex',
    flexDirection: 'column',
    width: '120px',
  },
  vignetteCircle: {
    borderRadius: '50%',
    overflow: 'hidden',
    border: '2.5px solid #D1E9B6',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.12)',
  },
  vignetteImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  ctaCenterContent: {
    flex: 1,
    padding: '0 24px',
  },
  ctaHeading: {
    fontFamily: '"Outfit", "Inter", sans-serif',
    fontSize: 'clamp(32px, 3.8vw, 48px)',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.14',
    letterSpacing: '-0.025em',
    margin: '0 0 16px 0',
  },
  ctaSubtext: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#4B5563',
    margin: '0 0 28px 0',
  },
  ctaButtonsRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '24px',
  },
  viewProjectsBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    color: '#111827',
    border: '1.5px solid #D1D5DB',
    borderRadius: '999px',
    padding: '11px 24px',
    fontSize: '12.5px',
    fontWeight: '700',
    textDecoration: 'none',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.06)',
    transition: 'all 0.2s ease',
  },
  learnMoreBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: '#111827',
    fontSize: '12.5px',
    fontWeight: '600',
    textDecoration: 'none',
  },
  limeBulletDot: {
    color: '#D1E9B6',
    fontSize: '18px',
    lineHeight: 1,
  },
};
