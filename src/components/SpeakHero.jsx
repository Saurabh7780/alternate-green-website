import React from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  ArrowRight,
  ShieldCheck,
  Package,
  ArrowUpRight,
} from 'lucide-react';
import EarthoodHeader from './earthood/EarthoodHeader';
import usePageContent from '../hooks/usePageContent';

/**
 * Alternate Green Hero Section
 *
 * Upgraded with the 4-Card Bento Composition matching the exact reference:
 * - Rich deep-forest green container background vessel with large rounded corners
 * - Top-left tall portrait card: Trusted specialist in white coat consulting with patient
 * - Top-right card: Gentle clinical hands holding patient arm with IV precision care
 * - Bottom-left floating lime card: "Fast & Reliable Delivery" with package icon, diagonal arrow, and avatar stack
 * - Bottom-right card: Precision lab testing devices with "Lab-Trusted. Doorstep Delivered."
 * - Fully responsive, crisp typography, 100% production-ready
 */
export default function SpeakHero({ hideHeader = true }) {
  const { getBlockContent } = usePageContent('home');
  const heroContent = getBlockContent('hero', {
    badge: 'CLIMATE & ENVIRONMENTAL CONSULTANCY',
    heading: 'Advancing Climate Action Through Trusted Carbon & Sustainability Expertise.',
    subheading: 'Supporting organizations with carbon assessment, climate project verification, and sustainability assurance through rigorous analysis and practical expertise.',
    cta_text: 'Explore Our Services',
    cta_url: '/services',
  });
  return (
    <div style={styles.heroWrapper} id="home">
      {/* Scoped CSS for Breakpoints & Floating Animation */}
      <style>{`
        @keyframes agFloatLime {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .ag-lime-card-float {
          animation: agFloatLime 4.5s ease-in-out infinite;
        }
        @media (max-width: 1080px) {
          .ag-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
            padding-top: 20px !important;
          }
          .ag-hero-right-col {
            min-height: auto !important;
            overflow: hidden !important;
            padding: 16px 0 !important;
            display: flex !important;
            justify-content: center !important;
            align-items: flex-start !important;
          }
          .ag-bento-wrap {
            transform: scale(0.92);
            transform-origin: top center;
            margin: 0 auto !important;
          }
        }
        @media (max-width: 640px) {
          .ag-hero-grid {
            padding-left: 16px !important;
            padding-right: 16px !important;
            padding-bottom: 36px !important;
          }
          .ag-trust-row {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 8px !important;
          }
          .ag-trust-text-col {
            align-items: center !important;
            text-align: center !important;
          }
          .ag-trust-text {
            font-size: 13px !important;
            line-height: 1.45 !important;
            text-align: center !important;
          }
          .ag-trust-meta {
            font-size: 11.5px !important;
            line-height: 1.4 !important;
            justify-content: center !important;
            text-align: center !important;
          }
          .ag-trust-shield,
          .ag-trust-avatars {
            display: none !important;
          }
          .ag-integrations-row {
            justify-content: center !important;
            gap: 6px !important;
          }
          .ag-integration-pill {
            padding: 5px 10px !important;
          }
          .ag-integration-tag {
            font-size: 11px !important;
            white-space: nowrap !important;
          }
          .ag-hero-cta-row {
            flex-direction: column !important;
            align-items: stretch !important;
            width: 100% !important;
          }
          .ag-hero-cta-btn {
            width: 100% !important;
            justify-content: center !important;
            box-sizing: border-box !important;
          }
          .ag-bento-wrap {
            transform: scale(0.62);
            transform-origin: top center;
            margin-bottom: -175px !important;
          }
        }
        @media (max-width: 440px) {
          .ag-bento-wrap {
            transform: scale(0.56);
            transform-origin: top center;
            margin-bottom: -205px !important;
          }
        }
        @media (max-width: 360px) {
          .ag-bento-wrap {
            transform: scale(0.48);
            transform-origin: top center;
            margin-bottom: -245px !important;
          }
        }
      `}</style>

      {/* Ambient background glows in pale mint and soft forest tones */}
      <div style={styles.bgGlowTopLeft} />
      <div style={styles.bgGlowCenter} />
      <div style={styles.bgGlowRight} />
      <div style={styles.bgGlowBottom} />

      {/* ---------------- 1. HEADER NAVIGATION (Integrated Alternate Green Navbar) ---------------- */}
      {!hideHeader && <EarthoodHeader />}

      {/* ---------------- 2. HERO CONTENT GRID ---------------- */}
      <div style={styles.heroContainer} className="ag-hero-grid">
        {/* Left Column (Editorial Content & Trust Accreditations) */}
        <div style={styles.leftCol}>
          {/* Eyebrow Pill */}
          {heroContent.badge && (
            <div style={styles.badgeWrap}>
              <div style={styles.badgePill}>
                <Leaf size={14} strokeWidth={2.4} color="#185C43" />
                <span style={styles.badgeText}>{heroContent.badge}</span>
              </div>
            </div>
          )}

          {/* Main 3-Line Headline */}
          <h1 style={styles.headline}>
            {heroContent.heading || 'Advancing Climate Action Through Trusted Carbon & Sustainability Expertise.'}
          </h1>

          {/* Supporting Description */}
          {heroContent.subheading && (
            <p style={styles.description}>
              {heroContent.subheading}
            </p>
          )}

          {/* Action Buttons Row */}
          <div style={styles.ctaRow} className="ag-hero-cta-row">
            {heroContent.cta_text && (
              <Link to={heroContent.cta_url || '/services'} style={styles.primaryCta} className="ag-hero-cta-btn">
                <span>{heroContent.cta_text}</span>
                <ArrowRight size={17} style={styles.arrowIcon} />
              </Link>
            )}

            <Link to="/contact" style={styles.secondaryCta} className="ag-hero-cta-btn">
              <div style={styles.leafIconCircle}>
                <Leaf size={14} color="#185C43" />
              </div>
              <span>Talk to Our Team</span>
            </Link>
          </div>

          {/* Trust Indicator & Environmental Credibility Badges */}
          <div style={styles.trustRow} className="ag-trust-row">
            <div style={styles.avatarStack} className="ag-trust-avatars">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="Lead Auditor"
                style={styles.avatarImg}
              />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                alt="Technical Reviewer"
                style={{ ...styles.avatarImg, marginLeft: '-10px' }}
              />
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80"
                alt="GHG Assessor"
                style={{ ...styles.avatarImg, marginLeft: '-10px' }}
              />
            </div>
            <div style={styles.trustTextCol} className="ag-trust-text-col">
              <span style={styles.trustText} className="ag-trust-text">
                Supporting project developers and organizations with credible climate action.
              </span>
              <div style={styles.trustMetaBadge} className="ag-trust-meta">
                <ShieldCheck size={13} color="#21865A" className="ag-trust-shield" style={{ flexShrink: 0 }} />
                <span>Evidence-Based Assessments. Transparent Processes.</span>
              </div>
            </div>
          </div>

          {/* Registry Accreditation / Framework Pills */}
          <div style={styles.integrationsRow} className="ag-integrations-row">
            <div style={styles.integrationBadge} className="ag-integration-pill" title="Greenhouse Gas Protocol">
              <span style={styles.integrationTag} className="ag-integration-tag">GHG Protocol</span>
            </div>
            <div style={styles.integrationBadge} className="ag-integration-pill" title="ISO 14064 GHG Standards">
              <span style={styles.integrationTag} className="ag-integration-tag">ISO 14064</span>
            </div>
            <div style={styles.integrationBadge} className="ag-integration-pill" title="Compliance & Voluntary Carbon Markets">
              <span style={styles.integrationTag} className="ag-integration-tag">Carbon Markets</span>
            </div>
            <div style={styles.integrationBadge} className="ag-integration-pill" title="ESG & Sustainability Disclosures">
              <span style={styles.integrationTag} className="ag-integration-tag">ESG Reporting</span>
            </div>
            <div style={styles.integrationBadge} className="ag-integration-pill" title="Measurable Climate Action">
              <span style={styles.integrationTag} className="ag-integration-tag">Climate Action</span>
            </div>
          </div>
        </div>

        {/* ---------------- RIGHT COLUMN: 4-CARD BENTO COMPOSITION ---------------- */}
        <div style={styles.rightCol} className="ag-hero-right-col">
          <div style={styles.bentoContainer} className="ag-bento-wrap">
            {/* 1. Dark Forest Green Backdrop Vessel */}
            <div style={styles.darkGreenVessel} />

            {/* 2. Top-Left Tall Portrait Card (Environmental Auditor & Field Verification) */}
            <div style={styles.topLeftCard}>
              <img
                src="/images/hero-seedling-hands.jpg"
                alt="Sustainable Climate Growth and Environmental Stewardship"
                style={styles.cardImg}
              />
            </div>

            {/* 3. Top-Right Card (Renewable Clean Wind & Solar Landscape) */}
            <div style={styles.topRightCard}>
              <img
                src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&auto=format&fit=crop&q=80"
                alt="Renewable Wind Energy Project"
                style={styles.cardImg}
              />
            </div>

            {/* 4. Bottom-Left Floating Lime-Green Card */}
            <div style={styles.bottomLeftLimeCard} className="ag-lime-card-float">
              {/* Header: ShieldCheck icon badge and top-right arrow */}
              <div style={styles.limeCardHeader}>
                <div style={styles.limeIconBadge}>
                  <ShieldCheck size={19} color="#0D2A1D" strokeWidth={2.4} />
                </div>
                <ArrowUpRight size={19} color="#0D2A1D" strokeWidth={2.4} />
              </div>

              {/* Bold Title & Avatars Row */}
              <div style={styles.limeCardBottomRow}>
                <h4 style={styles.limeCardTitle}>
                  Evidence-Led<br />
                  Climate Assessments
                </h4>

                {/* Avatar Stack */}
                <div style={styles.limeAvatarStack}>
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80"
                    alt="Lead Assessor"
                    style={styles.limeAvatarImg}
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80"
                    alt="Technical Reviewer"
                    style={{ ...styles.limeAvatarImg, marginLeft: '-10px' }}
                  />
                </div>
              </div>
            </div>

            {/* 5. Bottom-Right Card (Methodology-Led. Evidence-Based.) */}
            <div style={styles.bottomRightCard}>
              <div style={styles.deviceImgWrap}>
                <img
                  src="/images/nature_holding_seedling.jpg"
                  alt="Environmental Evidence Assessment"
                  style={styles.deviceImg}
                  onError={(e) => {
                    e.currentTarget.src = '/images/eco_tree_planting.jpg';
                  }}
                />
              </div>
              <div style={styles.deviceTextWrap}>
                <span style={styles.deviceBoldText}>
                  Methodology-Led.<br />
                  Evidence-Based.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- INLINE STYLES MATCHING THE REFERENCE IMAGE ----------------
const styles = {
  heroWrapper: {
    width: '100%',
    minHeight: 'auto',
    backgroundColor: '#FAFBF8',
    position: 'relative',
    overflow: 'hidden',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    fontFamily:
      '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },

  /* Atmospheric Radial Gradients */
  bgGlowTopLeft: {
    position: 'absolute',
    top: '-5%',
    left: '-5%',
    width: '650px',
    height: '650px',
    background:
      'radial-gradient(circle, rgba(189, 232, 208, 0.45) 0%, rgba(250, 251, 248, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  bgGlowCenter: {
    position: 'absolute',
    top: '12%',
    right: '6%',
    width: '800px',
    height: '800px',
    background:
      'radial-gradient(circle, rgba(240, 248, 242, 0.85) 0%, rgba(189, 232, 208, 0.3) 45%, rgba(250, 251, 248, 0) 75%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  bgGlowRight: {
    position: 'absolute',
    top: '30%',
    right: '-10%',
    width: '600px',
    height: '600px',
    background:
      'radial-gradient(circle, rgba(189, 232, 208, 0.35) 0%, rgba(250, 251, 248, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  bgGlowBottom: {
    position: 'absolute',
    bottom: '-10%',
    left: '20%',
    width: '700px',
    height: '500px',
    background:
      'radial-gradient(circle, rgba(240, 248, 242, 0.6) 0%, rgba(250, 251, 248, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },

  /* HERO CONTENT GRID */
  heroContainer: {
    width: '100%',
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '24px 24px 55px 24px',
    display: 'grid',
    gridTemplateColumns: '1.02fr 1fr',
    alignItems: 'center',
    gap: '36px',
    position: 'relative',
    zIndex: 10,
    boxSizing: 'border-box',
    flex: 1,
  },

  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    zIndex: 15,
    minWidth: 0,
    width: '100%',
    maxWidth: '100%',
  },

  badgeWrap: {
    marginBottom: '18px',
    maxWidth: '100%',
  },
  badgePill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E3EAE4',
    padding: '7px 14px',
    borderRadius: '9999px',
    boxShadow: '0 2px 8px rgba(18, 61, 43, 0.04)',
    maxWidth: '100%',
    boxSizing: 'border-box',
  },
  badgeText: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.07em',
    color: '#185C43',
    textTransform: 'uppercase',
    whiteSpace: 'normal',
    lineHeight: 1.3,
  },

  headline: {
    fontSize: 'clamp(28px, 4.2vw, 54px)',
    lineHeight: 1.14,
    fontWeight: '600',
    letterSpacing: '-0.035em',
    color: '#17221B',
    marginBottom: '18px',
    width: '100%',
    maxWidth: '100%',
  },
  headlineAccent: {
    color: '#315E46',
  },

  description: {
    fontSize: '16px',
    lineHeight: 1.62,
    color: '#556359',
    maxWidth: '520px',
    marginBottom: '28px',
  },

  ctaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  primaryCta: {
    backgroundColor: '#315E46',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '9999px',
    padding: '13px 26px',
    fontSize: '15px',
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    textDecoration: 'none',
    boxShadow: '0 4px 18px rgba(49, 94, 70, 0.28)',
    transition: 'transform 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease',
  },
  arrowIcon: {
    transition: 'transform 0.15s ease',
  },
  secondaryCta: {
    backgroundColor: '#FFFFFF',
    color: '#17221B',
    border: '1px solid #E3EAE4',
    borderRadius: '9999px',
    padding: '10px 22px 10px 14px',
    fontSize: '14.5px',
    fontWeight: '550',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    textDecoration: 'none',
    boxShadow: '0 2px 10px rgba(18, 61, 43, 0.04)',
    transition: 'background-color 0.15s ease',
  },
  leafIconCircle: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: '#F0F8F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  trustRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '26px',
  },
  avatarStack: {
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
  },
  avatarImg: {
    width: '38px',
    height: '38px',
    minWidth: '38px',
    minHeight: '38px',
    flexShrink: 0,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #FFFFFF',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
  },
  trustTextCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    minWidth: 0,
  },
  trustText: {
    fontSize: '13px',
    lineHeight: 1.4,
    color: '#66736A',
    fontWeight: '450',
  },
  trustMetaBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#185C43',
  },

  integrationsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  integrationBadge: {
    backgroundColor: '#FFFFFF',
    border: '1px solid #E3EAE4',
    padding: '6px 14px',
    borderRadius: '9999px',
    boxShadow: '0 2px 6px rgba(18, 61, 43, 0.03)',
  },
  integrationTag: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#185C43',
  },

  /* ---------------- RIGHT COLUMN: 4-CARD BENTO ---------------- */
  rightCol: {
    position: 'relative',
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    minHeight: '510px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  bentoContainer: {
    position: 'relative',
    width: '530px',
    height: '495px',
    flexShrink: 0,
  },

  /* 1. Deep Forest Green Vessel - touches top and edges */
  darkGreenVessel: {
    position: 'absolute',
    top: '-15px',
    left: '115px',
    right: '0px',
    bottom: '-15px',
    backgroundColor: '#315E46',
    borderRadius: '38px',
    zIndex: 1,
  },

  /* 2. Top-Left Tall Portrait Card (Doctor in White Coat) */
  topLeftCard: {
    position: 'absolute',
    top: '15px',
    left: '12px',
    width: '215px',
    height: '270px',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 20px 48px rgba(0, 0, 0, 0.16)',
    backgroundColor: '#FFFFFF',
    zIndex: 5,
  },
  cardImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },

  /* 3. Top-Right Card (Hands Care with IV Line) */
  topRightCard: {
    position: 'absolute',
    top: '18px',
    right: '22px',
    width: '235px',
    height: '270px',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.22)',
    backgroundColor: '#FFFFFF',
    zIndex: 3,
  },

  /* 4. Bottom-Left Floating Lime-Green Card */
  bottomLeftLimeCard: {
    position: 'absolute',
    bottom: '20px',
    left: '-6px',
    width: '245px',
    backgroundColor: '#D1E9B6',
    borderRadius: '22px',
    padding: '16px 18px',
    boxSizing: 'border-box',
    zIndex: 10,
    boxShadow: '0 20px 48px rgba(209, 233, 182, 0.45), 0 8px 24px rgba(0, 0, 0, 0.10)',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  limeCardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  limeIconBadge: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  limeCardBottomRow: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  limeCardTitle: {
    margin: 0,
    fontSize: '17px',
    fontWeight: '550',
    color: '#0D2A1D',
    lineHeight: 1.22,
    letterSpacing: '-0.01em',
  },
  limeAvatarStack: {
    display: 'flex',
    alignItems: 'center',
  },
  limeAvatarImg: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #D1E9B6',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.12)',
  },

  /* 5. Bottom-Right Card (Testing Kits + Lab-Trusted Typography) */
  bottomRightCard: {
    position: 'absolute',
    bottom: '18px',
    right: '22px',
    width: '235px',
    height: '135px',
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    overflow: 'hidden',
    zIndex: 4,
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.22)',
  },
  deviceImgWrap: {
    width: '110px',
    height: '100%',
    flexShrink: 0,
    overflow: 'hidden',
  },
  deviceImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    display: 'block',
  },
  deviceTextWrap: {
    flex: 1,
    padding: '10px 14px',
    display: 'flex',
    alignItems: 'center',
  },
  deviceBoldText: {
    fontSize: '13px',
    fontWeight: '750',
    color: '#17221B',
    lineHeight: 1.35,
    letterSpacing: '-0.01em',
  },
};
