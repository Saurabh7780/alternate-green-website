import React from 'react';
import { Link } from 'react-router-dom';

/**
 * SuperfoodFeaturesShowcaseSection
 * Pixel-accurate recreation of Screenshot 5:
 * - Top Hero:
 *     * Headline: "The finest super food"
 *     * Paragraph description
 *     * Address input + "Get started" green pill button
 *     * Organic sculpted dish visual: bowl of gourmet superfood salad with poached egg,
 *       center play button, and satellite circular preview
 * - Bottom Section:
 *     * Coral Eyebrow: "Features"
 *     * Heading: "Why we are the best"
 *     * Subtext description
 *     * 3 White Feature Cards:
 *         1. "Eat Good Food" with peach balloon icon & "Explore" pill
 *         2. "Get Solution" with golden noodle bowl icon & solid green "Explore" pill
 *         3. "Big Savings" with teal mobile location icon & "Explore" pill
 */
export default function SuperfoodFeaturesShowcaseSection() {
  return (
    <section style={styles.section} id="superfood-features">
      <div style={styles.container}>
        {/* ================= TOP HERO ROW ================= */}
        <div style={styles.topHeroRow}>
          {/* Left Text & Input */}
          <div style={styles.heroLeftCol}>
            <h2 style={styles.heroTitle}>
              The finest<br />super food
            </h2>

            <p style={styles.heroDesc}>
              This minimalist and eclectic composed of several recycled, raw and reworked elements invites scratch to share a passion for cooking
            </p>

            <form style={styles.addressForm} onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Enter your address"
                style={styles.addressInput}
              />
              <button type="submit" style={styles.getStartedGreenBtn}>
                Get started
              </button>
            </form>
          </div>

          {/* Right Sculpted Salad Visual */}
          <div style={styles.heroRightCol}>
            <div style={styles.sculptedDishContainer}>
              {/* Outer green circular border accent */}
              <div style={styles.organicGreenRing} />

              {/* Main Dish Image */}
              <div style={styles.dishMaskWrap}>
                <img
                  src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80"
                  alt="Gourmet healthy superfood salad"
                  style={styles.dishImg}
                  onError={(e) => {
                    e.currentTarget.src = '/green-apples.jpg';
                  }}
                />

                {/* Center Play Button Circle */}
                <div style={styles.dishCenterPlayBtn}>
                  <div style={styles.greenDownArrowIcon}>▼</div>
                </div>
              </div>

              {/* Satellite Mini Preview Circle */}
              <div style={styles.satelliteMiniCircle}>
                <img
                  src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&auto=format&fit=crop&q=80"
                  alt="Healthy dish"
                  style={styles.satelliteImg}
                  onError={(e) => {
                    e.currentTarget.src = '/asparagus.jpg';
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM FEATURES SECTION ================= */}
        <div style={styles.bottomFeaturesBlock}>
          <div style={styles.featuresHeader}>
            <span style={styles.featuresEyebrow}>Features</span>
            <h3 style={styles.featuresTitle}>Why we are the best</h3>
            <p style={styles.featuresSubtitle}>
              This minimalist Made to enjoy the art of grilling. Every Montvel barbecue is reinforced with a double
            </p>
          </div>

          {/* 3 Feature Cards Grid */}
          <div style={styles.cardsGrid}>
            {/* Card 1: Eat Good Food */}
            <div style={styles.featureCard}>
              <div style={{ ...styles.iconCircle, backgroundColor: '#FFF0EC' }}>
                {/* Parachute / Box Icon */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF7A59" strokeWidth="1.8">
                  <path d="M12 3c-4.5 0-8 3-8 6.5 0 2.5 2 4.5 4 5l4 6.5 4-6.5c2-.5 4-2.5 4-5 0-3.5-3.5-6.5-8-6.5z" />
                  <path d="M12 3v15M4 9.5c3 1 5 3.5 8 6M20 9.5c-3 1-5 3.5-8 6" />
                </svg>
              </div>

              <h4 style={styles.cardHeading}>Eat Good Food</h4>
              <p style={styles.cardText}>
                Let's make something good together up with and get the great tasting meal breath into your business.
              </p>

              <Link to="/services" style={styles.exploreOutlineBtn}>
                Explore
              </Link>
            </div>

            {/* Card 2: Get Solution (Elevated with Solid Green Button) */}
            <div style={{ ...styles.featureCard, ...styles.featureCardActive }}>
              <div style={{ ...styles.iconCircle, backgroundColor: '#FFF9E6' }}>
                {/* Noodle Bowl / Food Icon */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E5A118" strokeWidth="1.8">
                  <path d="M4 11h16a8 8 0 0 1-16 0z" />
                  <path d="M12 3v8M8 5v6M16 4v7" />
                </svg>
              </div>

              <h4 style={styles.cardHeading}>Get Solution</h4>
              <p style={styles.cardText}>
                Something good barbecue combines tradition and modernity for an unrivaled exceptional performance.
              </p>

              <Link to="/services" style={styles.exploreSolidBtn}>
                Explore
              </Link>
            </div>

            {/* Card 3: Big Savings */}
            <div style={styles.featureCard}>
              <div style={{ ...styles.iconCircle, backgroundColor: '#EBFBFA' }}>
                {/* Smartphone Location Pin Icon */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00C9A7" strokeWidth="1.8">
                  <rect x="5" y="2" width="14" height="20" rx="3" />
                  <circle cx="12" cy="10" r="2" />
                  <path d="M12 18h.01" />
                </svg>
              </div>

              <h4 style={styles.cardHeading}>Big Savings</h4>
              <p style={styles.cardText}>
                Let's make something good together up with and get the great tasting meal breath into your business.
              </p>

              <Link to="/services" style={styles.exploreOutlineBtn}>
                Explore
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '90px 4% 100px 4%',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, sans-serif',
    color: '#111827',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
  },

  /* Top Hero Row */
  topHeroRow: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 1.2fr',
    gap: '48px',
    alignItems: 'center',
    marginBottom: '110px',
  },
  heroLeftCol: {
    maxWidth: '520px',
  },
  heroTitle: {
    fontSize: 'clamp(44px, 5.2vw, 70px)',
    fontWeight: '800',
    color: '#111827',
    lineHeight: '1.02',
    letterSpacing: '-0.035em',
    margin: '0 0 22px 0',
  },
  heroDesc: {
    fontSize: '13px',
    lineHeight: '1.6',
    color: '#6B7280',
    marginBottom: '32px',
  },
  addressForm: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    border: '1px solid #E5E7EB',
    borderRadius: '999px',
    padding: '6px 6px 6px 20px',
    maxWidth: '380px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
  },
  addressInput: {
    flex: 1,
    border: 'none',
    backgroundColor: 'transparent',
    fontSize: '13px',
    color: '#111827',
    outline: 'none',
  },
  getStartedGreenBtn: {
    backgroundColor: '#00D09C',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '999px',
    padding: '11px 24px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(0, 208, 156, 0.35)',
  },

  /* Sculpted Dish */
  heroRightCol: {
    display: 'flex',
    justifyContent: 'center',
  },
  sculptedDishContainer: {
    position: 'relative',
    width: '420px',
    height: '420px',
  },
  organicGreenRing: {
    position: 'absolute',
    inset: '-8px',
    borderRadius: '50%',
    border: '2px solid #00D09C',
    opacity: 0.6,
  },
  dishMaskWrap: {
    position: 'relative',
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    overflow: 'hidden',
    boxShadow: '0 20px 48px rgba(0,0,0,0.1)',
  },
  dishImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  dishCenterPlayBtn: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  greenDownArrowIcon: {
    fontSize: '14px',
    color: '#00D09C',
    transform: 'translateY(1px)',
  },
  satelliteMiniCircle: {
    position: 'absolute',
    top: '16px',
    right: '-16px',
    width: '82px',
    height: '82px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '4px solid #FFFFFF',
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
  },
  satelliteImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },

  /* Bottom Features Block */
  bottomFeaturesBlock: {
    textAlign: 'center',
  },
  featuresHeader: {
    marginBottom: '50px',
  },
  featuresEyebrow: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#FF6B4A',
    display: 'block',
    marginBottom: '8px',
  },
  featuresTitle: {
    fontSize: 'clamp(32px, 3.8vw, 48px)',
    fontWeight: '800',
    color: '#111827',
    margin: '0 0 14px 0',
    letterSpacing: '-0.02em',
  },
  featuresSubtitle: {
    fontSize: '13px',
    color: '#6B7280',
    maxWidth: '520px',
    margin: '0 auto',
    lineHeight: '1.5',
  },

  /* 3 Cards Grid */
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
    alignItems: 'stretch',
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '28px',
    padding: '36px 28px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    boxShadow: '0 12px 32px rgba(0,0,0,0.04)',
    border: '1px solid #F3F4F6',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  featureCardActive: {
    transform: 'translateY(-6px)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
  },
  iconCircle: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '22px',
  },
  cardHeading: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 10px 0',
  },
  cardText: {
    fontSize: '12px',
    lineHeight: '1.55',
    color: '#6B7280',
    margin: '0 0 24px 0',
  },
  exploreOutlineBtn: {
    marginTop: 'auto',
    border: '1.5px solid #00D09C',
    color: '#00D09C',
    borderRadius: '999px',
    padding: '8px 30px',
    fontSize: '12.5px',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'background-color 0.15s ease',
  },
  exploreSolidBtn: {
    marginTop: 'auto',
    backgroundColor: '#00D09C',
    color: '#FFFFFF',
    borderRadius: '999px',
    padding: '9px 32px',
    fontSize: '12.5px',
    fontWeight: '600',
    textDecoration: 'none',
    boxShadow: '0 4px 14px rgba(0, 208, 156, 0.35)',
  },
};
