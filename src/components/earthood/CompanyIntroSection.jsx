import React from 'react';
import { ShieldCheck, Award, Globe } from 'lucide-react';

export default function CompanyIntroSection() {
  return (
    <section style={styles.section} id="company-intro" className="ag-company-intro-section">
      <style>{`
        @media (max-width: 768px) {
          .ag-company-intro-section {
            padding: 56px 16px !important;
          }
          .ag-company-intro-card {
            padding: 28px 20px !important;
          }
          .ag-company-metrics-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 14px !important;
          }
        }
        @media (max-width: 480px) {
          .ag-company-metrics-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
      <div style={styles.container}>
        {/* Eyebrow */}
        <div style={styles.eyebrowWrap}>
          <span style={styles.eyebrow}>ABOUT US</span>
        </div>

        {/* Heading */}
        <h2 style={styles.heading}>
          Turning Environmental Ambition Into Credible Action.
        </h2>

        {/* Split Grid */}
        <div style={styles.grid}>
          {/* Left Text Column */}
          <div style={styles.leftCol}>
            <p style={styles.leadText}>
              Alternate Green is an accredited environmental and sustainability services
              organization dedicated to bringing technical rigor, transparency, and
              accountability to climate action.
            </p>
            <p style={styles.bodyText}>
              Operating across carbon validation and verification, greenhouse gas accounting,
              ESG advisory, agricultural sustainability, and environmental due diligence,
              our multidisciplinary experts assist organizations, project developers, and
              governments worldwide in meeting stringent international climate standards.
            </p>

            {/* Core Pillars */}
            <div style={styles.pillarList}>
              <div style={styles.pillarItem}>
                <div style={styles.pillarIcon}>
                  <ShieldCheck size={18} color="#21865A" />
                </div>
                <div>
                  <h4 style={styles.pillarTitle}>Accredited Assurance</h4>
                  <p style={styles.pillarDesc}>
                    Designated Operational Entity under UNFCCC and leading greenhouse gas registries.
                  </p>
                </div>
              </div>

              <div style={styles.pillarItem}>
                <div style={styles.pillarIcon}>
                  <Globe size={18} color="#21865A" />
                </div>
                <div>
                  <h4 style={styles.pillarTitle}>Global Reach & Multi-Sector Coverage</h4>
                  <p style={styles.pillarDesc}>
                    Over 3,000 project assessments conducted in more than 40 countries across 6 continents.
                  </p>
                </div>
              </div>

              <div style={styles.pillarItem}>
                <div style={styles.pillarIcon}>
                  <Award size={18} color="#21865A" />
                </div>
                <div>
                  <h4 style={styles.pillarTitle}>Integrity-First Methodology</h4>
                  <p style={styles.pillarDesc}>
                    Evidence-based evaluation ensuring real, measurable, and permanent climate impact.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual Card */}
          <div style={styles.rightCard} className="ag-company-intro-card">
            <div style={styles.cardHeader}>
              <span style={styles.badge}>Global Benchmark</span>
              <span style={styles.year}>Est. 2012</span>
            </div>

            <div style={styles.statBox}>
              <div style={styles.statNum}>3,000+</div>
              <div style={styles.statLabel}>Validated & Verified Climate Projects Worldwide</div>
            </div>

            <div style={styles.metricsGrid} className="ag-company-metrics-grid">
              <div style={styles.metricItem}>
                <div style={styles.metricVal}>40+</div>
                <div style={styles.metricSub}>Countries Served</div>
              </div>
              <div style={styles.metricItem}>
                <div style={styles.metricVal}>15+</div>
                <div style={styles.metricSub}>Years Technical Rigor</div>
              </div>
              <div style={styles.metricItem}>
                <div style={styles.metricVal}>100%</div>
                <div style={styles.metricSub}>Independent Audits</div>
              </div>
            </div>

            <div style={styles.quoteBox}>
              <p style={styles.quoteText}>
                “Credibility is the currency of carbon markets and corporate ESG. Every metric must stand up to international scrutiny.”
              </p>
              <span style={styles.quoteAuthor}>— Alternate Green Technical Directorate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '90px 6%',
    backgroundColor: '#FAFBF8',
    position: 'relative',
    borderTop: '1px solid #E3EAE4',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
  },
  eyebrowWrap: {
    marginBottom: '12px',
  },
  eyebrow: {
    fontSize: '12.5px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#21865A',
    textTransform: 'uppercase',
  },
  heading: {
    fontSize: 'clamp(32px, 3.6vw, 48px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.15',
    letterSpacing: '-0.025em',
    marginBottom: '48px',
    maxWidth: '780px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
    gap: '56px',
    alignItems: 'center',
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  leadText: {
    fontSize: '18px',
    lineHeight: '1.6',
    color: '#17221B',
    fontWeight: '500',
  },
  bodyText: {
    fontSize: '15.5px',
    lineHeight: '1.65',
    color: '#66736A',
  },
  pillarList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginTop: '16px',
  },
  pillarItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
  },
  pillarIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    backgroundColor: '#F0F8F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: '2px',
  },
  pillarTitle: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#123D2B',
    marginBottom: '4px',
  },
  pillarDesc: {
    fontSize: '13.5px',
    color: '#66736A',
    lineHeight: '1.45',
  },
  rightCard: {
    backgroundColor: '#ffffff',
    borderRadius: '24px',
    border: '1px solid #E3EAE4',
    padding: '36px',
    boxShadow: '0 20px 45px rgba(18, 61, 43, 0.05)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '28px',
  },
  badge: {
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    padding: '6px 14px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.02em',
  },
  year: {
    fontSize: '13px',
    color: '#66736A',
    fontWeight: '500',
  },
  statBox: {
    marginBottom: '28px',
  },
  statNum: {
    fontSize: '52px',
    fontWeight: '800',
    color: '#123D2B',
    lineHeight: '1',
    letterSpacing: '-0.03em',
    marginBottom: '8px',
  },
  statLabel: {
    fontSize: '15px',
    color: '#66736A',
    fontWeight: '500',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    padding: '20px 0',
    borderTop: '1px solid #EDF3EE',
    borderBottom: '1px solid #EDF3EE',
    marginBottom: '24px',
  },
  metricItem: {
    textAlign: 'left',
  },
  metricVal: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#21865A',
    marginBottom: '4px',
  },
  metricSub: {
    fontSize: '12px',
    color: '#66736A',
    lineHeight: '1.3',
  },
  quoteBox: {
    backgroundColor: '#FAFBF8',
    borderRadius: '14px',
    padding: '18px',
    border: '1px solid #EDF3EE',
  },
  quoteText: {
    fontSize: '13.5px',
    fontStyle: 'italic',
    color: '#17221B',
    lineHeight: '1.5',
    marginBottom: '8px',
  },
  quoteAuthor: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#21865A',
  },
};
