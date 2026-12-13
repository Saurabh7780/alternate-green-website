import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, BarChart3, FileCheck, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import usePageContent from '../../hooks/usePageContent';

/**
 * SolarSolutionsSection -> Climate & Sustainability Services
 * Rebranded for Alternate Green:
 * - Centered title: "Our Climate & Sustainability Services"
 * - Centered subtitle: "From carbon project assessment to emissions reporting, we support credible and accountable climate action."
 * - 4 Services Cards:
 *   1. Carbon Validation & Verification (highlighted in soft lime-chartreuse #DDFB88)
 *   2. GHG Accounting & Assessment (clean white card)
 *   3. ESG & Sustainability Assurance (clean white card)
 *   4. Climate Project Advisory (clean white card)
 * - Bottom centered CTA pill button: "View All Services ↗"
 */
export default function SolarSolutionsSection() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const { getBlockContent } = usePageContent('home');

  const servicesContent = getBlockContent('services', {
    heading: 'Our Climate & Sustainability Services',
    subheading: 'From carbon project assessment to emissions reporting, we support credible and accountable climate action.',
    cta_text: 'View All Services',
    cta_url: '/services',
  });

  const solutions = [
    {
      id: 0,
      title: 'Carbon Validation & Verification',
      desc: 'Technical assessment of project design, implementation evidence, and reported emission reductions.',
      link: '/services/climate-change-carbon',
      icon: <ShieldCheck size={22} color="#171E1A" strokeWidth={2} />,
    },
    {
      id: 1,
      title: 'GHG Accounting & Assessment',
      desc: 'Assess organizational emissions, reporting boundaries, activity data, and greenhouse gas inventories.',
      link: '/services/carbon-credits',
      icon: <BarChart3 size={22} color="#171E1A" strokeWidth={2} />,
    },
    {
      id: 2,
      title: 'ESG & Sustainability Assurance',
      desc: 'Support credible sustainability disclosures through structured data review and reporting assessments.',
      link: '/services/esg-sustainability',
      icon: <FileCheck size={22} color="#171E1A" strokeWidth={2} />,
    },
    {
      id: 3,
      title: 'Climate Project Advisory',
      desc: 'Clarify project requirements, applicable methodologies, documentation needs, and monitoring plans.',
      link: '/services/net-zero-decarbonization',
      icon: <Compass size={22} color="#171E1A" strokeWidth={2} />,
    },
  ];

  return (
    <section style={styles.section} id="solar-solutions">
      {/* Responsive styling */}
      <style>{`
        .solar-solutions-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          width: 100%;
          margin-bottom: 48px;
        }

        .solar-solution-card {
          border-radius: 24px;
          padding: 26px 22px 22px 22px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 275px;
          transition: transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1), background-color 0.25s ease, box-shadow 0.28s ease, border-color 0.25s ease;
          cursor: pointer;
          box-sizing: border-box;
        }

        @media (max-width: 1024px) {
          .solar-solutions-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
          }
        }

        @media (max-width: 640px) {
          .solar-solutions-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Header Section */}
        <div style={styles.header}>
          <h2 style={styles.title}>{servicesContent.heading || 'Our Climate & Sustainability Services'}</h2>
          <p style={styles.subtitle}>
            {servicesContent.subheading || 'From carbon project assessment to emissions reporting, we support credible and accountable climate action.'}
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="solar-solutions-grid">
          {solutions.map((item) => {
            const isHovered = hoveredCard === item.id;

            return (
              <div
                key={item.id}
                className="solar-solution-card"
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  backgroundColor: isHovered ? '#DDFB88' : '#FFFFFF',
                  transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
                  boxShadow: isHovered
                    ? '0 14px 36px rgba(185, 235, 75, 0.32)'
                    : '0 6px 20px rgba(0, 0, 0, 0.03)',
                  border: isHovered
                    ? '1px solid rgba(0, 0, 0, 0.04)'
                    : '1px solid #ECEEEB',
                }}
              >
                <div>
                  {/* Top-left Icon Badge */}
                  <div
                    style={{
                      ...styles.iconBadge,
                      backgroundColor: isHovered ? '#FFFFFF' : '#F4F6F1',
                      transition: 'background-color 0.25s ease',
                    }}
                  >
                    {item.icon}
                  </div>

                  {/* Title & Description */}
                  <h3 style={styles.cardTitle}>{item.title}</h3>
                  <p
                    style={{
                      ...styles.cardDesc,
                      color: isHovered ? '#26332A' : '#55625B',
                      transition: 'color 0.25s ease',
                    }}
                  >
                    {item.desc}
                  </p>
                </div>

                {/* Learn More Pill Button */}
                <div style={styles.cardBottomRow}>
                  <Link
                    to={item.link || '/services'}
                    style={styles.readMorePill}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>Learn More</span>
                    <div
                      style={{
                        ...styles.arrowCircle,
                        backgroundColor: '#DDFB88',
                      }}
                    >
                      <ArrowUpRight
                        size={13}
                        color="#171E1A"
                        strokeWidth={2.4}
                      />
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Centered "View All Services ↗" Pill Button */}
        <div style={styles.bottomCtaRow}>
          <Link to={servicesContent.cta_url || '/services'} style={styles.viewAllBtn}>
            <span>{servicesContent.cta_text || 'View All Services'}</span>
            <div style={styles.viewAllArrowCircle}>
              <ArrowUpRight size={14} color="#171E1A" strokeWidth={2.4} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '90px 4% 96px 4%',
    backgroundColor: '#F3F5ED', // Warm off-white / light ecru from reference
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
  },

  /* Header */
  header: {
    textAlign: 'center',
    maxWidth: '680px',
    margin: '0 auto 52px auto',
  },
  title: {
    fontSize: 'clamp(32px, 3.8vw, 44px)',
    fontWeight: '700',
    color: '#101412',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
    margin: '0 0 14px 0',
  },
  subtitle: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#55625B',
    margin: 0,
    maxWidth: '560px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },

  /* Card Elements */
  iconBadge: {
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '18px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#101412',
    lineHeight: '1.28',
    letterSpacing: '-0.015em',
    margin: '0 0 8px 0',
  },
  cardDesc: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    margin: 0,
  },
  cardBottomRow: {
    display: 'flex',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: '16px',
  },
  readMorePill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    border: '1px solid rgba(0, 0, 0, 0.08)',
    borderRadius: '999px',
    padding: '6px 7px 6px 16px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#171E1A',
    textDecoration: 'none',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
    transition: 'transform 0.2s ease',
  },
  arrowCircle: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Bottom CTA */
  bottomCtaRow: {
    display: 'flex',
    justifyContent: 'center',
  },
  viewAllBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#EEF3E2',
    border: '1px solid #DFE6D0',
    borderRadius: '999px',
    padding: '9px 10px 9px 24px',
    fontSize: '13.5px',
    fontWeight: '600',
    color: '#171E1A',
    textDecoration: 'none',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
    transition: 'transform 0.2s ease, background-color 0.2s ease',
  },
  viewAllArrowCircle: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: '#DDFB88',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};
