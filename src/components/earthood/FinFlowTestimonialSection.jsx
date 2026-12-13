import React, { useState } from 'react';

/**
 * FinFlowTestimonialSection — Screenshot 4
 * "See What Everyone's Raving About"
 * With author list, metric cards, portrait, and testimonial narrative.
 */
export default function FinFlowTestimonialSection() {
  const [selectedIdx, setSelectedIdx] = useState(1);

  const authors = [
    { name: 'Pickford Maxtern', role: 'Founder Of AB LTD.' },
    { name: 'Pickford Maxtern', role: 'Founder Of AB LTD.' },
    { name: 'Pickford Maxtern', role: 'Founder Of AB LTD.' },
  ];

  return (
    <section style={styles.section} id="finflow-testimonials">
      <style>{`
        .finflow-author-item {
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .finflow-author-item:hover {
          opacity: 1 !important;
          transform: translateX(4px);
        }
        @media (max-width: 1040px) {
          .finflow-content-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
          .finflow-middle-cluster {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.headerBlock}>
          <h2 style={styles.mainHeading}>
            See What Everyone's<br />
            Raving About
          </h2>
          <p style={styles.subHeading}>
            Discover Why Customers Love Our Product<br />
            And Its Benefits
          </p>
        </div>

        {/* 3-Column Testimonial Layout */}
        <div className="finflow-content-grid" style={styles.contentGrid}>
          {/* LEFT: Author Selector List */}
          <div style={styles.authorListCol}>
            {authors.map((author, idx) => {
              const isActive = selectedIdx === idx;

              return (
                <div
                  key={idx}
                  className="finflow-author-item"
                  onClick={() => setSelectedIdx(idx)}
                  style={{
                    ...styles.authorItem,
                    opacity: isActive ? 1 : 0.45,
                    borderLeft: isActive ? '3px solid #111827' : '3px solid transparent',
                    paddingLeft: '14px',
                  }}
                >
                  <div style={isActive ? styles.authorNameActive : styles.authorName}>
                    {author.name}
                  </div>
                  <div style={styles.authorRole}>{author.role}</div>
                </div>
              );
            })}
          </div>

          {/* MIDDLE: Green Metric Boxes + Portrait */}
          <div className="finflow-middle-cluster" style={styles.middleCluster}>
            {/* 2 Stacked Green Cards */}
            <div style={styles.greenCardsCol}>
              {/* Card 1: Testimonial */}
              <div style={styles.greenCard}>
                <h4 style={styles.greenCardTitle}>Testimonial</h4>
                <p style={styles.greenCardDesc}>
                  An Easy To Understand Summary Of Your Finances
                </p>
              </div>

              {/* Card 2: 0.08% */}
              <div style={styles.greenCard}>
                <div style={styles.finflowBrand}>
                  <span style={styles.brandIconF}>⎾</span>
                  <span>FinFlow</span>
                </div>
                <div style={styles.metricBig}>0.08%</div>
                <p style={styles.greenCardDesc}>
                  Track Progress With Built-In Project Updates For You
                </p>
              </div>
            </div>

            {/* Man with glasses portrait */}
            <div style={styles.portraitWrap}>
              <img
                src="/images/finflow_man_glasses.jpg"
                alt="Pickford Maxtern portrait"
                style={styles.portraitImg}
              />
            </div>
          </div>

          {/* RIGHT: Testimonial Narrative Quote */}
          <div style={styles.quoteCol}>
            <h3 style={styles.quoteHeading}>“Custom Integrations”</h3>
            <p style={styles.quoteBody}>
              FinFlow Has Completely Transformed How I Manage My Business Finances The Transac -
              tion Tracking Is Seamless And The Auto Mated Savings Features Have Helped Me Save Time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '80px 6% 90px 6%',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    color: '#111827',
    borderTop: '1px solid #EEF3EE',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
  },
  headerBlock: {
    textAlign: 'center',
    marginBottom: '56px',
  },
  mainHeading: {
    fontSize: 'clamp(32px, 3.8vw, 46px)',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.16',
    letterSpacing: '-0.025em',
    margin: '0 0 14px 0',
  },
  subHeading: {
    fontSize: '14px',
    lineHeight: '1.5',
    color: '#6B7280',
    margin: 0,
    fontWeight: '450',
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: '170px 1.45fr 1fr',
    gap: '36px',
    alignItems: 'center',
  },
  authorListCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
  },
  authorItem: {
    cursor: 'pointer',
    userSelect: 'none',
  },
  authorName: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#9CA3AF',
    marginBottom: '3px',
  },
  authorNameActive: {
    fontSize: '14.5px',
    fontWeight: '700',
    color: '#111827',
    marginBottom: '3px',
  },
  authorRole: {
    fontSize: '11px',
    color: '#9CA3AF',
  },
  middleCluster: {
    display: 'grid',
    gridTemplateColumns: '190px 1fr',
    gap: '16px',
    alignItems: 'stretch',
  },
  greenCardsCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    justifyContent: 'space-between',
  },
  greenCard: {
    backgroundColor: '#38662F',
    borderRadius: '16px',
    padding: '20px 18px',
    color: '#FFFFFF',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(56, 102, 47, 0.18)',
  },
  greenCardTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#FFFFFF',
    margin: '0 0 8px 0',
  },
  greenCardDesc: {
    fontSize: '10.5px',
    lineHeight: '1.4',
    color: 'rgba(255, 255, 255, 0.88)',
    margin: 0,
  },
  finflowBrand: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    fontWeight: '700',
    color: '#B5DC8D',
    marginBottom: '6px',
  },
  brandIconF: {
    fontSize: '16px',
    fontWeight: '800',
  },
  metricBig: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: '1.1',
    marginBottom: '8px',
  },
  portraitWrap: {
    borderRadius: '20px',
    overflow: 'hidden',
    height: '100%',
    minHeight: '290px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.12)',
  },
  portraitImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  quoteCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    paddingLeft: '12px',
  },
  quoteHeading: {
    fontSize: '19px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 16px 0',
  },
  quoteBody: {
    fontSize: '13px',
    lineHeight: '1.65',
    color: '#4B5563',
    margin: 0,
    maxWidth: '320px',
  },
};
