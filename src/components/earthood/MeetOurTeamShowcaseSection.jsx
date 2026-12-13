import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import usePageContent from '../../hooks/usePageContent';

/**
 * MeetOurTeamShowcaseSection
 * Exactly matches the design from the user's reference screenshot:
 * - Pill badge: "Our Team"
 * - Section headline: "Meet Our Experts" (or customizable)
 * - Subtitle description on the right
 * - 4 portrait cards with floating frosted glassmorphism overlays containing:
 *    - Name, Role
 *    - Specialization: [Field]
 *    - Circular arrow up-right button [ ↗ ]
 */
export default function MeetOurTeamShowcaseSection({
  pillBadge = null,
  heading = null,
  description = null,
  members = null,
}) {
  const { getBlockContent } = usePageContent('about');
  const teamContent = getBlockContent('team', {
    badge: 'Our Team',
    heading: 'Meet Our Experts',
    subheading: 'Meet our experienced team of climate, carbon, and sustainability specialists, dedicated to providing expert environmental solutions with personalized attention.',
  });

  const displayBadge = pillBadge || teamContent.badge || 'Our Team';
  const displayHeading = heading || teamContent.heading || 'Meet Our Experts';
  const displayDescription = description || teamContent.subheading || 'Meet our experienced team of climate, carbon, and sustainability specialists, dedicated to providing expert environmental solutions with personalized attention.';
  const defaultMembers = [
    {
      name: 'Kaviraj Singh',
      role: 'Senior Partner & Founder',
      specialization: 'Specialization: Lead GHG Audits & Carbon Governance',
      image:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&auto=format&fit=crop&q=80',
      link: '/contact',
    },
    {
      name: 'Priyanka Sharma',
      role: 'ESG & Sustainability Lead',
      specialization: 'Specialization: BRSR & GRI Assurance',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
      link: '/contact',
    },
    {
      name: 'Dr. Ashok Kumar',
      role: 'Technical Director',
      specialization: 'Specialization: AFOLU & Carbon Methodologies',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=80',
      link: '/contact',
    },
    {
      name: 'Emily Vance',
      role: 'Carbon Markets Specialist',
      specialization: 'Specialization: Article 6 & Climate Finance',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&auto=format&fit=crop&q=80',
      link: '/contact',
    },
  ];

  const teamList = members || teamContent.members || defaultMembers;

  return (
    <section style={styles.section} id="meet-our-team-section">
      <style>{`
        .team-showcase-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
          width: 100%;
        }
        .team-showcase-card {
          transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.28s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .team-showcase-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 36px rgba(18, 61, 43, 0.12) !important;
        }
        .team-showcase-card:hover .team-arrow-btn {
          background-color: rgba(255, 255, 255, 0.55) !important;
          transform: scale(1.08);
        }
        .team-showcase-card:hover .team-card-img {
          transform: scale(1.03);
        }
        @media (max-width: 1024px) {
          .team-showcase-grid-4 {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 18px !important;
          }
          .team-showcase-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 14px !important;
          }
          .team-showcase-desc {
            max-width: 100% !important;
          }
        }
        @media (max-width: 640px) {
          .team-showcase-grid-4 {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .team-showcase-section {
            padding: 56px 16px !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Header Row: Pill & Heading on left, Description on right */}
        <div style={styles.headerRow} className="team-showcase-header">
          <div>
            <div style={styles.pillBadgeWrap}>
              <span style={styles.pillBadge}>{displayBadge}</span>
            </div>
            <h2 style={styles.heading}>{displayHeading}</h2>
          </div>
          <p style={styles.description} className="team-showcase-desc">
            {displayDescription}
          </p>
        </div>

        {/* 4 Portrait Cards with Bottom Frosted Glass Overlay */}
        <div className="team-showcase-grid-4">
          {teamList.map((member, idx) => (
            <Link
              key={idx}
              to={member.link || '/team'}
              style={styles.card}
              className="team-showcase-card"
            >
              {/* Photo Image */}
              <img
                src={member.image}
                alt={`${member.name} - ${member.role}`}
                style={styles.cardImage}
                className="team-card-img"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80';
                }}
              />

              {/* Bottom Vignette for text contrast */}
              <div style={styles.vignette} />

              {/* Frosted Glass Floating Badge on Bottom */}
              <div style={styles.frostedBadge}>
                <div style={styles.badgeLeft}>
                  <h4 style={styles.memberName}>
                    {member.name}, {member.role}
                  </h4>
                  <p style={styles.memberSpec}>{member.specialization}</p>
                </div>
                <div style={styles.arrowCircle} className="team-arrow-btn">
                  <ArrowUpRight size={15} color="#FFFFFF" strokeWidth={2.4} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '80px 0 90px 0',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid #EEF3EE',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
    boxSizing: 'border-box',
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '40px',
    flexWrap: 'wrap',
    gap: '24px',
  },
  pillBadgeWrap: {
    marginBottom: '12px',
  },
  pillBadge: {
    display: 'inline-block',
    padding: '5px 14px',
    borderRadius: '999px',
    backgroundColor: '#F2F4F7',
    color: '#344054',
    fontSize: '12px',
    fontWeight: '600',
    border: '1px solid #E4E7EC',
    letterSpacing: '0.02em',
  },
  heading: {
    fontSize: 'clamp(32px, 3.6vw, 44px)',
    fontWeight: '700',
    color: '#101828',
    letterSpacing: '-0.025em',
    lineHeight: '1.18',
    margin: 0,
  },
  description: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#475467',
    maxWidth: '480px',
    margin: 0,
  },
  card: {
    position: 'relative',
    height: '430px',
    borderRadius: '26px',
    overflow: 'hidden',
    backgroundColor: '#EAECF0',
    boxShadow: '0 8px 24px rgba(16, 24, 40, 0.06)',
    textDecoration: 'none',
    display: 'block',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.4s ease',
  },
  vignette: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, rgba(16, 24, 40, 0.55) 0%, rgba(16, 24, 40, 0.15) 35%, transparent 60%)',
    pointerEvents: 'none',
  },
  frostedBadge: {
    position: 'absolute',
    bottom: '16px',
    left: '14px',
    right: '14px',
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(255, 255, 255, 0.45)',
    borderRadius: '18px',
    padding: '12px 14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.16)',
    boxSizing: 'border-box',
  },
  badgeLeft: {
    flex: 1,
    minWidth: 0,
  },
  memberName: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: '1.25',
    margin: '0 0 3px 0',
    textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  memberSpec: {
    fontSize: '11px',
    color: 'rgba(255, 255, 255, 0.92)',
    lineHeight: '1.3',
    margin: 0,
    textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  arrowCircle: {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'background-color 0.2s ease, transform 0.2s ease',
  },
};

