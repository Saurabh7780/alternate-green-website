import React from 'react';

/**
 * EnvironmentalEventsSection -> Service Delivery Approach
 * - Left column: Environmental consultants reviewing project documentation
 * - Right column: Structured approach card, environmental assessment photo, and 3 process steps
 */
export default function EnvironmentalEventsSection() {
  const processSteps = [
    {
      num: '01',
      title: 'Understand the Requirements',
      desc: 'Identify project objectives, assessment boundaries, information needs, and relevant requirements.',
    },
    {
      num: '02',
      title: 'Evaluate the Evidence',
      desc: 'Review available documentation, data, methodologies, and other relevant technical information.',
    },
    {
      num: '03',
      title: 'Communicate the Findings',
      desc: 'Present assessment observations, relevant findings, and potential next steps in a clear and structured manner.',
    },
  ];

  return (
    <section style={styles.section} id="eco-events">
      <style>{`
        .events-main-grid {
          display: grid;
          grid-template-columns: 400px 1fr;
          gap: 40px;
          align-items: stretch;
        }

        .events-cards-subgrid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          align-items: stretch;
          margin-top: 16px;
          margin-bottom: 28px;
        }

        .project-item-row {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 20px;
          align-items: center;
          padding: 18px 0;
          border-top: 1px solid #E5EBE6;
        }

        .project-item-row:last-child {
          border-bottom: 1px solid #E5EBE6;
        }

        @media (max-width: 1040px) {
          .events-main-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .forest-card-wrap {
            height: 420px !important;
          }
        }

        @media (max-width: 680px) {
          .events-cards-subgrid {
            grid-template-columns: 1fr;
          }
          .project-item-row {
            grid-template-columns: 1fr;
            gap: 6px;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Section Header */}
        <div style={{ marginBottom: '32px' }}>
          <span style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', color: '#185C43', textTransform: 'uppercase', display: 'inline-block', marginBottom: '8px' }}>
            HOW WE WORK
          </span>
          <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 40px)', fontWeight: '700', color: '#123D2B', lineHeight: '1.2', letterSpacing: '-0.025em', margin: '0 0 12px 0' }}>
            From Understanding Requirements to Meaningful Outcomes.
          </h2>
          <p style={{ fontSize: '15.5px', lineHeight: '1.6', color: '#55645A', margin: 0, maxWidth: '720px' }}>
            Every engagement begins with understanding the client's objectives and the specific environmental or carbon-related requirements involved. We focus on a clear scope, structured evaluation, and transparent communication throughout the process.
          </p>
        </div>

        <div className="events-main-grid">
          {/* LEFT COLUMN - Team Documentation Photo */}
          <div style={styles.leftCol}>
            <div className="forest-card-wrap" style={styles.forestCard}>
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80"
                alt="Environmental consultants and technical experts reviewing project documentation"
                style={styles.forestImg}
              />

              {/* Floating Clear Project Understanding Card */}
              <div style={styles.trailsCard}>
                <h3 style={styles.trailsTitle}>Clear Project Understanding</h3>
                <p style={styles.trailsDesc}>
                  Every engagement begins with a clear understanding of the project context, objectives, and applicable requirements.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div style={styles.rightCol}>
            {/* Subgrid: Structured Approach Card + Environmental Site Photo */}
            <div className="events-cards-subgrid">
              {/* Structured Approach Card */}
              <div style={styles.oceanDayCard}>
                <h3 style={styles.oceanTitle}>A Structured Approach to Every Engagement.</h3>
                <p style={styles.oceanDesc}>
                  We emphasize technical understanding, reliable information, and transparent communication to support responsible environmental decisions.
                </p>
              </div>

              {/* Climate Field Assessment Photo */}
              <div style={styles.childCard}>
                <img
                  src="/images/solar_wind_island.jpg"
                  alt="Climate professional conducting environmental site assessment"
                  style={styles.childImg}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/alternate-green/aerial_clean_renewable.jpg';
                  }}
                />
              </div>
            </div>

            {/* 3-Row Process Steps List */}
            <div style={styles.projectsContainer}>
              {processSteps.map((step, idx) => (
                <div key={idx} className="project-item-row">
                  <div style={styles.projectLeft}>
                    <div style={styles.numberBadge}>{step.num}</div>
                    <span style={styles.projectHeading}>{step.title}</span>
                  </div>
                  <p style={styles.projectDescription}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '70px 4%',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#101828',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  forestCard: {
    position: 'relative',
    height: '100%',
    minHeight: '540px',
    borderRadius: '28px',
    overflow: 'hidden',
    boxShadow: '0 14px 36px rgba(0, 0, 0, 0.08)',
    border: '1px solid #EBF1ED',
  },
  forestImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  trailsCard: {
    position: 'absolute',
    right: '20px',
    top: '100px',
    maxWidth: '190px',
    backgroundColor: 'rgba(235, 246, 237, 0.94)',
    backdropFilter: 'blur(12px)',
    borderRadius: '20px',
    padding: '20px 18px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.8)',
  },
  trailsTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.25',
    margin: '0 0 8px 0',
    letterSpacing: '-0.01em',
  },
  trailsDesc: {
    fontSize: '12px',
    lineHeight: '1.5',
    color: '#415247',
    margin: 0,
  },
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  introHeading: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#4B5A51',
    margin: '0 0 4px 0',
    maxWidth: '540px',
    fontWeight: '400',
  },
  oceanDayCard: {
    backgroundColor: '#124B38',
    borderRadius: '24px',
    padding: '28px 24px',
    color: '#FFFFFF',
    boxShadow: '0 10px 28px rgba(18, 75, 56, 0.2)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    minHeight: '210px',
  },
  oceanTitle: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#FFFFFF',
    margin: '0 0 10px 0',
    letterSpacing: '-0.02em',
  },
  oceanDesc: {
    fontSize: '13px',
    lineHeight: '1.55',
    color: 'rgba(255, 255, 255, 0.85)',
    margin: 0,
  },
  childCard: {
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.08)',
    minHeight: '210px',
  },
  childImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  projectsContainer: {
    marginTop: 'auto',
  },
  projectLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  numberBadge: {
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    border: '1.5px solid #101828',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    fontWeight: '600',
    color: '#101828',
    flexShrink: 0,
  },
  projectHeading: {
    fontSize: '12.5px',
    fontWeight: '700',
    color: '#101828',
    letterSpacing: '0.04em',
  },
  projectDescription: {
    fontSize: '13px',
    lineHeight: '1.55',
    color: '#55655B',
    margin: 0,
  },
};
