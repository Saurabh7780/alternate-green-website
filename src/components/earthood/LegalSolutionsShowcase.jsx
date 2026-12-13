import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * LegalSolutionsShowcase
 * Alternate Green About Us & Leadership Showcase strictly matching the brand theme:
 * 1. Overview Section: "Accredited environmental & carbon assurance delivered expertly."
 *    - "ACCREDITED ASSURANCE" pill
 *    - Empirical rigor copy, "Explore Our Services ↗" CTA
 *    - Right image duo with clean rounded 22px cards and border #E3EAE4
 * 2. Leadership & Technical Committee Section: "Meet Our Technical Committee"
 *    - "OUR LEADERSHIP" pill
 *    - 4 auditor & director profile cards matching the clean white card theme
 */
export default function LegalSolutionsShowcase({ showLeadership = true, showOverview = true }) {
  const leaders = [
    {
      name: 'Kaviraj Singh',
      role: 'Managing Director & Founder',
      specialization: 'Lead GHG Auditor • Environmental Consultant',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80',
    },
    {
      name: 'Dr. Ashok Kumar',
      role: 'Technical Director',
      specialization: 'Ph.D. Environmental Sciences • AFOLU Lead',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=80',
    },
    {
      name: 'Priyanka Sharma',
      role: 'Head of ESG Assurance',
      specialization: 'GRI & BRSR Certified Lead Assessor',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
    },
    {
      name: 'Marcus Vance',
      role: 'Head of International Operations',
      specialization: 'Article 6 & Global Registries Lead',
      image:
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80',
    },
  ];

  return (
    <div style={styles.wrapper}>
      {/* Embedded CSS for responsive design */}
      <style>{`
        .legal-solutions-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          width: 100%;
        }
        .legal-overview-split {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 48px;
          align-items: center;
        }
        .legal-images-duo {
          display: flex;
          align-items: flex-end;
          gap: 20px;
          justify-content: flex-end;
        }
        .leader-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 28px rgba(18, 61, 43, 0.08) !important;
        }
        @media (max-width: 1024px) {
          .legal-solutions-grid-4 {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .legal-overview-split {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .legal-images-duo {
            justify-content: center;
          }
        }
        @media (max-width: 640px) {
          .legal-solutions-grid-4 {
            grid-template-columns: 1fr;
          }
          .legal-images-duo {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>

      {/* ========================================================================= */}
      {/* SECTION 1: ABOUT US — ACCREDITED ASSURANCE OVERVIEW                       */}
      {/* ========================================================================= */}
      {showOverview && (
        <section style={styles.section}>
          <div style={styles.container}>
            <div className="legal-overview-split">
              {/* Left Content */}
              <div style={styles.overviewLeft}>
                <div style={styles.pillBadgeWrap}>
                  <span style={styles.pillBadge}>WHO WE ARE</span>
                </div>
                <h2 style={styles.mainHeading}>
                  Building a More Accountable<br />
                  Approach to Climate Action.
                </h2>
                <p style={styles.bodyParagraph}>
                  Alternate Green is focused on helping organizations navigate the evolving landscape of carbon markets, environmental responsibility, and sustainability.
                  <br /><br />
                  Our work brings together environmental understanding, technical assessment, and a structured approach to evaluating climate-related initiatives. We aim to make complex environmental requirements easier to understand while supporting organizations in building credible, measurable, and responsible climate strategies.
                  <br /><br />
                  From carbon project assessment to greenhouse gas accounting and sustainability advisory, our approach emphasizes accuracy, transparency, and practical outcomes.
                </p>
                <div style={styles.ctaRow}>
                  <Link to="/services" style={styles.ctaPillBtn}>
                    <span>Explore Our Services</span>
                    <div style={styles.ctaIconCircle}>
                      <ArrowUpRight size={14} color="#FFFFFF" strokeWidth={2.4} />
                    </div>
                  </Link>
                </div>
              </div>

              {/* Right Images Duo */}
              <div className="legal-images-duo">
                {/* Image 1: Solar & Wind Power Island */}
                <div style={styles.duoImageCard1}>
                  <img
                    src="/images/solar_wind_island.jpg"
                    alt="Renewable energy infrastructure and clean environmental projects"
                    style={styles.cardImage}
                    onError={(e) => {
                      e.currentTarget.src = '/images/alternate-green/aerial_clean_renewable.jpg';
                    }}
                  />
                </div>

                {/* Image 2: Clean Renewable Landscape & Caption */}
                <div style={styles.duoCol2}>
                  <div style={styles.duoImageCard2}>
                    <img
                      src="/images/alternate-green/aerial_clean_renewable.jpg"
                      alt="Aerial view of sustainable landscape and climate initiatives"
                      style={styles.cardImage}
                      onError={(e) => {
                        e.currentTarget.src = '/images/solar_wind_island.jpg';
                      }}
                    />
                  </div>
                  <div style={styles.reputationCaption}>
                    <h4 style={styles.reputationTitle}>A Commitment to Technical Excellence</h4>
                    <p style={styles.reputationDesc}>
                      Combining environmental knowledge, structured assessment, and responsible decision-making to support credible climate initiatives.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SECTION 2: OUR LEADERSHIP — MEET OUR TECHNICAL COMMITTEE                  */}
      {/* ========================================================================= */}
      {showLeadership && (
        <section style={styles.sectionAlt}>
          <div style={styles.container}>
            {/* Header Row */}
            <div style={styles.sectionHeaderRow}>
              <div style={styles.headerLeft}>
                <div style={styles.pillBadgeWrap}>
                  <span style={styles.pillBadge}>OUR LEADERSHIP</span>
                </div>
                <h2 style={styles.sectionHeaderTitle}>Meet Our Technical Committee.</h2>
              </div>
              <p style={styles.sectionHeaderDesc}>
                Our multidisciplinary team of senior GHG auditors, carbon market economists,
                and ESG specialists brings decades of accredited verification experience.
              </p>
            </div>

            {/* 4 Clean Leader Profile Cards */}
            <div className="legal-solutions-grid-4">
              {leaders.map((leader, idx) => (
                <div key={idx} style={styles.leaderCard} className="leader-card">
                  <div style={styles.leaderImageWrap}>
                    <img
                      src={leader.image}
                      alt={leader.name}
                      style={styles.leaderImg}
                    />
                  </div>

                  <div style={styles.leaderInfo}>
                    <div style={styles.leaderRoleBadge}>{leader.role}</div>
                    <h4 style={styles.leaderName}>{leader.name}</h4>
                    <p style={styles.leaderSpec}>{leader.specialization}</p>

                    <div style={styles.leaderCardFooter}>
                      <Link to="/team" style={styles.viewProfileLink}>
                        <span>View Profile</span>
                        <ArrowUpRight size={14} color="#185C43" strokeWidth={2.4} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    width: '100%',
    backgroundColor: '#FAFBF8',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
    boxSizing: 'border-box',
  },
  section: {
    padding: '80px 0',
    backgroundColor: '#FAFBF8',
    borderTop: '1px solid #E3EAE4',
  },
  sectionAlt: {
    padding: '80px 0',
    backgroundColor: '#FAFBF8',
    borderTop: '1px solid #E3EAE4',
  },
  pillBadgeWrap: {
    marginBottom: '16px',
  },
  pillBadge: {
    display: 'inline-block',
    padding: '6px 14px',
    borderRadius: '999px',
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  overviewLeft: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  mainHeading: {
    margin: '0 0 20px 0',
    fontSize: 'clamp(30px, 3.4vw, 42px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
  },
  bodyParagraph: {
    margin: '0 0 28px 0',
    fontSize: '16px',
    lineHeight: '1.65',
    color: '#55645A',
  },
  ctaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  ctaPillBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '12px',
    backgroundColor: '#123D2B',
    color: '#FFFFFF',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
    padding: '12px 24px',
    borderRadius: '999px',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.15)',
    transition: 'all 0.2s ease',
  },
  ctaIconCircle: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  duoImageCard1: {
    width: '240px',
    height: '320px',
    borderRadius: '22px',
    overflow: 'hidden',
    backgroundColor: '#EDF3EE',
    border: '1px solid #E3EAE4',
    boxShadow: '0 4px 18px rgba(18, 61, 43, 0.04)',
    flexShrink: 0,
  },
  duoCol2: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    width: '240px',
    flexShrink: 0,
  },
  duoImageCard2: {
    width: '100%',
    height: '180px',
    borderRadius: '20px',
    overflow: 'hidden',
    backgroundColor: '#EDF3EE',
    border: '1px solid #E3EAE4',
    boxShadow: '0 4px 18px rgba(18, 61, 43, 0.04)',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  reputationCaption: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    border: '1px solid #E3EAE4',
    padding: '16px',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.03)',
  },
  reputationTitle: {
    margin: '0 0 6px 0',
    fontSize: '14px',
    fontWeight: '700',
    color: '#123D2B',
  },
  reputationDesc: {
    margin: 0,
    fontSize: '12.5px',
    lineHeight: '1.5',
    color: '#55645A',
  },
  sectionHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '44px',
    gap: '30px',
    flexWrap: 'wrap',
  },
  headerLeft: {
    maxWidth: '600px',
  },
  sectionHeaderTitle: {
    margin: 0,
    fontSize: 'clamp(30px, 3.4vw, 42px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
  },
  sectionHeaderDesc: {
    margin: 0,
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#55645A',
    maxWidth: '480px',
  },
  leaderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '22px',
    border: '1px solid #E3EAE4',
    overflow: 'hidden',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.03)',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
  },
  leaderImageWrap: {
    width: '100%',
    height: '240px',
    backgroundColor: '#EDF3EE',
    overflow: 'hidden',
  },
  leaderImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  leaderInfo: {
    padding: '24px 20px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  leaderRoleBadge: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#185C43',
    backgroundColor: '#F0F8F2',
    padding: '4px 10px',
    borderRadius: '6px',
    alignSelf: 'flex-start',
    marginBottom: '10px',
    letterSpacing: '0.04em',
  },
  leaderName: {
    margin: '0 0 6px 0',
    fontSize: '18px',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.3',
  },
  leaderSpec: {
    margin: '0 0 16px 0',
    fontSize: '13px',
    lineHeight: '1.5',
    color: '#55645A',
  },
  leaderCardFooter: {
    marginTop: 'auto',
    paddingTop: '14px',
    borderTop: '1px solid #EDF3EE',
  },
  viewProfileLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#185C43',
    textDecoration: 'none',
  },
};
