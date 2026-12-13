import React from 'react';
import { ArrowRight, Box, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import usePageContent from '../../hooks/usePageContent';

/**
 * CompanyServiceBenefitsSection
 * Recreates Reference Screenshot 1:
 * - Left column: Asymmetrical 4-photo editorial collage
 * - Right column:
 *     * Headline: "A World Leading & Trusted Environmental Solutions Provider."
 *     * Supporting paragraph
 *     * Two benefit items: "Independent Expertise" & "Trusted Verification"
 *     * Primary CTA button: "Contact Us →"
 */
export default function CompanyServiceBenefitsSection() {
  const { getBlockContent } = usePageContent('home');
  const benefitsContent = getBlockContent('benefits', {
    heading: 'An Independent Perspective on Climate & Sustainability.',
    subheading: 'We help organizations navigate carbon project assessments, greenhouse gas accounting, and sustainability requirements through structured analysis and practical environmental expertise.',
    cta_text: 'Contact Us',
    cta_url: '/contact',
  });
  return (
    <section style={styles.section} id="company-benefits">
      <div style={styles.container}>
        <div style={styles.grid}>
          {/* ================= LEFT COLUMN: ASYMMETRIC COLLAGE ================= */}
          <div style={styles.collageWrapper}>
            {/* Sub-column 1 (Left side of collage) */}
            <div style={styles.collageColLeft}>
              {/* Upper-left image: Professional working on laptop */}
              <div style={styles.imageCardTopLeft}>
                <img
                  src="/showcase/s1-laptop-solo.jpg"
                  alt="Sustainability professional working on laptop"
                  style={styles.collageImg}
                />
              </div>

              {/* Lower-left image: Professional reviewing information on tablet */}
              <div style={styles.imageCardBottomLeft}>
                <img
                  src="/showcase/s1-tablet-review.jpg"
                  alt="Environmental consultant reviewing climate assessments on tablet"
                  style={styles.collageImg}
                />
              </div>
            </div>

            {/* Sub-column 2 (Right side of collage) */}
            <div style={styles.collageColRight}>
              {/* Upper-right image: Professionals collaborating over documents */}
              <div style={styles.imageCardTopRight}>
                <img
                  src="/showcase/s1-collab-docs.jpg"
                  alt="Environmental consultants collaborating over project validation"
                  style={styles.collageImg}
                />
              </div>

              {/* Lower-right image: Professional reviewing environmental data on laptop */}
              <div style={styles.imageCardBottomRight}>
                <img
                  src="/showcase/s1-laptop-data.jpg"
                  alt="Team analyzing environmental metrics and sustainability data"
                  style={styles.collageImg}
                />
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: HEADLINE, BENEFITS & CTA ================= */}
          <div style={styles.contentColumn}>
            {/* Headline */}
            <h2 style={styles.headline}>
              {benefitsContent.heading || 'An Independent Perspective on Climate & Sustainability.'}
            </h2>

            {/* Supporting Description */}
            <p style={styles.description}>
              {benefitsContent.subheading || 'We help organizations navigate carbon project assessments, greenhouse gas accounting, and sustainability requirements through structured analysis and practical environmental expertise.'}
            </p>

            {/* Two Feature-Benefit Items Side-by-Side */}
            <div style={styles.benefitsRow}>
              {/* Benefit 1 */}
              <div style={styles.benefitItem}>
                <div style={styles.iconWrap}>
                  <Box size={22} color="#17221B" strokeWidth={1.8} />
                </div>
                <div>
                  <h4 style={styles.benefitTitle}>
                    {benefitsContent.items?.[0]?.title || 'Technical Expertise'}
                  </h4>
                  <p style={styles.benefitDesc}>
                    {benefitsContent.items?.[0]?.desc || 'Structured analysis that supports informed climate decisions.'}
                  </p>
                </div>
              </div>

              {/* Benefit 2 */}
              <div style={styles.benefitItem}>
                <div style={styles.iconWrap}>
                  <ShieldCheck size={22} color="#17221B" strokeWidth={1.8} />
                </div>
                <div>
                  <h4 style={styles.benefitTitle}>
                    {benefitsContent.items?.[1]?.title || 'Transparent Assessment'}
                  </h4>
                  <p style={styles.benefitDesc}>
                    {benefitsContent.items?.[1]?.desc || 'Clear findings and documented methods aligned with agreed criteria.'}
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div style={styles.ctaWrap}>
              <Link to={benefitsContent.cta_url || '/contact'} style={styles.ctaButton}>
                <span>{benefitsContent.cta_text || 'Contact Us'}</span>
                <ArrowRight size={15} style={styles.ctaIcon} />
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
    padding: '90px 5%',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
    gap: '56px',
    alignItems: 'center',
  },

  /* Left Collage */
  collageWrapper: {
    display: 'flex',
    gap: '16px',
    width: '100%',
    alignItems: 'flex-start',
  },
  collageColLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    flex: '0.85',
  },
  collageColRight: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    flex: '1.15',
  },
  imageCardTopLeft: {
    width: '100%',
    height: '210px',
    borderRadius: '18px',
    overflow: 'hidden',
    backgroundColor: '#F0F4F1',
  },
  imageCardBottomLeft: {
    width: '100%',
    height: '170px',
    borderRadius: '18px',
    overflow: 'hidden',
    backgroundColor: '#F0F4F1',
  },
  imageCardTopRight: {
    width: '100%',
    height: '250px',
    borderRadius: '18px',
    overflow: 'hidden',
    backgroundColor: '#F0F4F1',
  },
  imageCardBottomRight: {
    width: '100%',
    height: '210px',
    borderRadius: '18px',
    overflow: 'hidden',
    backgroundColor: '#F0F4F1',
  },
  collageImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.3s ease',
  },

  /* Right Content Column */
  contentColumn: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    paddingLeft: '8px',
  },
  headline: {
    fontSize: 'clamp(30px, 3.4vw, 42px)',
    fontWeight: '700',
    color: '#17221B',
    lineHeight: '1.22',
    letterSpacing: '-0.025em',
    margin: '0 0 20px 0',
  },
  description: {
    fontSize: '15px',
    lineHeight: '1.65',
    color: '#66736A',
    margin: '0 0 32px 0',
    maxWidth: '520px',
  },

  /* Two Benefit Items */
  benefitsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '24px',
    marginBottom: '36px',
  },
  benefitItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
  },
  iconWrap: {
    width: '38px',
    height: '38px',
    borderRadius: '10px',
    backgroundColor: '#F3F6F4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: '2px',
  },
  benefitTitle: {
    fontSize: '16.5px',
    fontWeight: '700',
    color: '#17221B',
    margin: '0 0 5px 0',
    letterSpacing: '-0.01em',
  },
  benefitDesc: {
    fontSize: '13.5px',
    lineHeight: '1.45',
    color: '#66736A',
    margin: 0,
  },

  /* CTA Button */
  ctaWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#123D2B',
    color: '#FFFFFF',
    padding: '13px 28px',
    borderRadius: '999px',
    fontSize: '15px',
    fontWeight: '600',
    textDecoration: 'none',
    boxShadow: '0 4px 14px rgba(18, 61, 43, 0.2)',
    transition: 'background-color 0.2s ease, transform 0.2s ease',
  },
  ctaIcon: {
    transition: 'transform 0.2s ease',
  },
};
