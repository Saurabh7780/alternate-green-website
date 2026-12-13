import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowRight } from 'lucide-react';
import usePageContent from '../hooks/usePageContent';

/**
 * AboutExpertiseHero
 * Top hero section for About Us page strictly matching the Alternate Green design theme:
 * - Breadcrumb: Home / About Us
 * - Mint pill badge: ABOUT ALTERNATE GREEN
 * - 2-Column Header: Bold dark green headline on left, descriptive copy & primary CTA button on right
 * - 3-Card Bento Gallery:
 *    1. Left: High-res team strategy workshop photo with rounded 24px corners and subtle border
 *    2. Middle: Clean white commitment card ("Evidence-Led Climate Action")
 *    3. Right: High-res technical collaboration photo
 */
export default function AboutExpertiseHero() {
  const { getBlockContent } = usePageContent('about');
  const aboutHero = getBlockContent('hero', {
    badge: 'ABOUT ALTERNATE GREEN',
    heading: 'Defending Climate Integrity Since 2018',
    subheading: 'A team of accredited greenhouse gas verifiers, forestry modelers, and industrial energy auditors.',
    cta_text: 'Explore Our Services',
    cta_url: '/services',
    commitment_title: 'Our Auditing Principles',
    commitment_text: 'Supporting informed environmental decisions through technical knowledge, transparent assessment, and a commitment to integrity.',
  });
  return (
    <section style={styles.sectionWrapper} className="ag-about-hero-section">
      {/* Scoped CSS for Breakpoints & Responsive Stacking */}
      <style>{`
        .ag-breadcrumb-link:hover, .ag-breadcrumb-current:hover {
          color: #185C43 !important;
        }
        .ag-explore-btn:hover {
          background-color: #185C43 !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(18, 61, 43, 0.18) !important;
        }
        @media (max-width: 1024px) {
          .ag-about-top-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .ag-about-bento-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .ag-about-bento-grid > div:last-child {
            grid-column: span 2 !important;
          }
          .ag-about-card {
            height: 380px !important;
          }
        }
        @media (max-width: 640px) {
          .ag-about-hero-section {
            padding: 16px 16px 40px 16px !important;
          }
          .ag-about-bento-grid {
            grid-template-columns: 1fr !important;
          }
          .ag-about-bento-grid > div:last-child {
            grid-column: span 1 !important;
          }
          .ag-about-card {
            height: 320px !important;
          }
        }
      `}</style>

      <div style={styles.container} className="section-container">
        {/* 1. Breadcrumb navigation */}
        <div style={styles.breadcrumbRow}>
          <Link to="/" style={styles.breadcrumbLink} className="ag-breadcrumb-link">
            <Home size={14} color="#55645A" />
            <span>Home</span>
          </Link>
          <span style={styles.breadcrumbSep}>/</span>
          <Link to="/about" style={styles.breadcrumbCurrentLink} className="ag-breadcrumb-current">
            About Us
          </Link>
        </div>

        {/* 2. Top Header 2-Column Split */}
        <div style={styles.topSplitGrid} className="ag-about-top-grid">
          {/* Left Headline with Mint Pill */}
          <div>
            {aboutHero.badge && (
              <div style={styles.pillBadgeWrap}>
                <span style={styles.pillBadge}>{aboutHero.badge}</span>
              </div>
            )}
            <h1 style={styles.headline}>
              {aboutHero.heading}
            </h1>
          </div>

          {/* Right Supporting Text & Explore Services Button */}
          <div style={styles.rightHeaderCol}>
            {aboutHero.subheading && (
              <p style={styles.descriptionText}>
                {aboutHero.subheading}
              </p>
            )}
            {aboutHero.cta_text && (
              <Link to={aboutHero.cta_url || '/services'} style={styles.exploreBtn} className="ag-explore-btn">
                <span>{aboutHero.cta_text}</span>
                <ArrowRight size={15} color="#FFFFFF" strokeWidth={2.4} />
              </Link>
            )}
          </div>
        </div>

        {/* 3. Bottom 3-Card Bento Gallery Row */}
        <div style={styles.bentoGrid} className="ag-about-bento-grid">
          {/* Card 1: Team Workshop Image (Left) */}
          <div style={styles.imageCardWrap} className="ag-about-card">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80"
              alt="Environmental consultants in technical strategy review"
              style={styles.bentoImage}
            />
          </div>

          {/* Card 2: Clean Theme Commitment Card (Middle) */}
          <div style={styles.statCardWrap} className="ag-about-card">
            <div style={styles.statBadge}>{aboutHero.commitment_badge || 'OUR COMMITMENT'}</div>
            <h3 style={styles.statHeading}>
              {aboutHero.commitment_title || 'Our Auditing Principles'}
            </h3>
            <p style={styles.statDesc}>
              {aboutHero.commitment_text || 'Supporting informed environmental decisions through technical knowledge, transparent assessment, and a commitment to integrity.'}
            </p>
          </div>

          {/* Card 3: Team Working at Table Image (Right) */}
          <div style={styles.imageCardWrap} className="ag-about-card">
            <img
              src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=900&auto=format&fit=crop&q=80"
              alt="Sustainability professionals reviewing environmental assessments"
              style={styles.bentoImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  sectionWrapper: {
    width: '100%',
    backgroundColor: '#FAFBF8',
    padding: '24px 6% 64px 6%',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    boxSizing: 'border-box',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
  },
  breadcrumbRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
    fontSize: '13px',
    color: '#55645A',
  },
  breadcrumbLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: '#55645A',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.15s ease',
  },
  breadcrumbSep: {
    color: '#CCD5CE',
    fontWeight: '400',
  },
  breadcrumbCurrentLink: {
    color: '#123D2B',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'color 0.15s ease',
  },
  topSplitGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    alignItems: 'flex-start',
    gap: '36px',
    marginBottom: '28px',
  },
  pillBadgeWrap: {
    marginBottom: '10px',
  },
  pillBadge: {
    display: 'inline-block',
    padding: '5px 12px',
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    borderRadius: '999px',
    fontSize: '11.5px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  headline: {
    margin: 0,
    fontSize: 'clamp(26px, 3.1vw, 38px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
  },
  rightHeaderCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '14px',
  },
  descriptionText: {
    margin: 0,
    fontSize: '14.5px',
    lineHeight: '1.55',
    color: '#55645A',
    maxWidth: '520px',
  },
  exploreBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#123D2B',
    color: '#FFFFFF',
    textDecoration: 'none',
    fontSize: '13.5px',
    fontWeight: '600',
    padding: '10px 22px',
    borderRadius: '999px',
    boxShadow: '0 4px 14px rgba(18, 61, 43, 0.14)',
    transition: 'all 0.2s ease',
  },
  bentoGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.95fr 1.35fr',
    gap: '20px',
    alignItems: 'stretch',
  },
  imageCardWrap: {
    position: 'relative',
    height: '420px',
    borderRadius: '22px',
    overflow: 'hidden',
    backgroundColor: '#EDF3EE',
    border: '1px solid #E3EAE4',
    boxShadow: '0 4px 18px rgba(18, 61, 43, 0.04)',
  },
  bentoImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  statCardWrap: {
    backgroundColor: '#FFFFFF',
    borderRadius: '22px',
    border: '1px solid #E3EAE4',
    padding: '36px 30px',
    height: '420px',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    boxShadow: '0 4px 18px rgba(18, 61, 43, 0.04)',
  },
  statBadge: {
    display: 'inline-block',
    alignSelf: 'flex-start',
    padding: '4px 10px',
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    borderRadius: '6px',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.06em',
    marginBottom: '12px',
  },
  statHeading: {
    margin: '0 0 10px 0',
    fontSize: 'clamp(22px, 2.3vw, 28px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.22',
    letterSpacing: '-0.025em',
  },
  statDesc: {
    margin: 0,
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#55645A',
  },
};
