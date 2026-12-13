import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * PracticeAreasExpertiseSection
 * Standalone showcase section matching the user's reference screenshot:
 * - Pill badge: "Practice Areas"
 * - Title: "Our Expertise"
 * - Description: "Our team at Lwyer is dedicated to offering comprehensive legal solutions across multiple practice areas."
 * - 4 portrait cards with floating frosted glass badges:
 *    1. Corporate Law ↗ (bottom-left)
 *    2. Family Law ↗ (top-right)
 *    3. Criminal Defense ↗ (bottom-left)
 *    4. Estate Planning ↗ (top-right)
 */
export default function PracticeAreasExpertiseSection() {
  const practiceAreas = [
    {
      title: 'Corporate Law',
      badgePosition: 'bottom-left',
      image:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&auto=format&fit=crop&q=80',
    },
    {
      title: 'Family Law',
      badgePosition: 'top-right',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80',
    },
    {
      title: 'Criminal Defense',
      badgePosition: 'bottom-center',
      image:
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80',
    },
    {
      title: 'Estate Planning',
      badgePosition: 'top-right',
      image:
        'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&auto=format&fit=crop&q=80',
    },
  ];

  return (
    <section style={styles.section} id="practice-areas-expertise">
      <style>{`
        .practice-areas-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          width: 100%;
        }
        @media (max-width: 1024px) {
          .practice-areas-grid-4 {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
        }
        @media (max-width: 640px) {
          .practice-areas-grid-4 {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Header Row */}
        <div style={styles.sectionHeaderRow}>
          <div>
            <div style={styles.pillBadgeWrap}>
              <span style={styles.pillBadge}>Practice Areas</span>
            </div>
            <h2 style={styles.sectionHeaderTitle}>Our Expertise</h2>
          </div>
          <p style={styles.sectionHeaderDesc}>
            Our team at Lwyer is dedicated to offering comprehensive legal
            solutions across multiple practice areas.
          </p>
        </div>

        {/* 4 Cards Grid with Floating Frosted Badges */}
        <div className="practice-areas-grid-4">
          {practiceAreas.map((item, idx) => (
            <div key={idx} style={styles.portraitCard}>
              <img src={item.image} alt={item.title} style={styles.cardImage} />

              {/* Alternating floating frosted glass badge */}
              {item.badgePosition === 'bottom-left' && (
                <div style={styles.badgeBottomLeft}>
                  <span style={styles.badgeText}>{item.title}</span>
                  <div style={styles.badgeArrowCircle}>
                    <ArrowUpRight size={13} color="#FFFFFF" strokeWidth={2.5} />
                  </div>
                </div>
              )}

              {item.badgePosition === 'top-right' && (
                <div style={styles.badgeTopRight}>
                  <span style={styles.badgeText}>{item.title}</span>
                  <div style={styles.badgeArrowCircle}>
                    <ArrowUpRight size={13} color="#FFFFFF" strokeWidth={2.5} />
                  </div>
                </div>
              )}

              {item.badgePosition === 'bottom-center' && (
                <div style={styles.badgeBottomLeft}>
                  <div style={styles.badgeArrowCircle}>
                    <ArrowUpRight size={13} color="#FFFFFF" strokeWidth={2.5} />
                  </div>
                  <span style={styles.badgeText}>{item.title}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '80px 0 90px 0',
    backgroundColor: '#FAFBFB',
    borderTop: '1px solid #F2F4F7',
    borderBottom: '1px solid #F2F4F7',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
    boxSizing: 'border-box',
  },
  pillBadgeWrap: {
    marginBottom: '14px',
  },
  pillBadge: {
    display: 'inline-block',
    padding: '5px 14px',
    borderRadius: '999px',
    backgroundColor: '#F2F4F7',
    color: '#344054',
    fontSize: '12.5px',
    fontWeight: '600',
    border: '1px solid #E4E7EC',
  },
  sectionHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '36px',
    flexWrap: 'wrap',
    gap: '20px',
  },
  sectionHeaderTitle: {
    fontSize: 'clamp(30px, 3.2vw, 38px)',
    fontWeight: '700',
    color: '#101828',
    letterSpacing: '-0.02em',
    lineHeight: '1.2',
    margin: 0,
  },
  sectionHeaderDesc: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#475467',
    maxWidth: '440px',
    margin: 0,
  },
  portraitCard: {
    position: 'relative',
    height: '420px',
    borderRadius: '28px',
    overflow: 'hidden',
    backgroundColor: '#EAECF0',
    boxShadow: '0 8px 24px rgba(16, 24, 40, 0.06)',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  badgeBottomLeft: {
    position: 'absolute',
    bottom: '20px',
    left: '20px',
    backgroundColor: 'rgba(255, 255, 255, 0.38)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(255, 255, 255, 0.55)',
    borderRadius: '999px',
    padding: '7px 14px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
  },
  badgeTopRight: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    backgroundColor: 'rgba(255, 255, 255, 0.38)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(255, 255, 255, 0.55)',
    borderRadius: '999px',
    padding: '7px 14px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
  },
  badgeText: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#FFFFFF',
    textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
  },
  badgeArrowCircle: {
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};

