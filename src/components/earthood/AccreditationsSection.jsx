import React from 'react';
import { Layers } from 'lucide-react';
import usePageContent from '../../hooks/usePageContent';

export default function AccreditationsSection({
  eyebrow = null,
  heading = null,
  subheading = null,
  frameworks: customFrameworks,
} = {}) {
  const { getBlockContent } = usePageContent('about');
  const standardsContent = getBlockContent('standards', {
    badge: 'TECHNICAL FRAMEWORKS',
    heading: 'Guided by Recognized Environmental Standards.',
    subheading: 'Environmental and carbon-related assessments require consistency, reliable methodologies, and a clear understanding of applicable standards. Alternate Green recognizes the importance of internationally established frameworks in supporting credible environmental work.',
  });

  const displayEyebrow = eyebrow || standardsContent.badge || 'TECHNICAL FRAMEWORKS';
  const displayHeading = heading || standardsContent.heading || 'Guided by Recognized Environmental Standards.';
  const displaySubheading = subheading || standardsContent.subheading || 'Environmental and carbon-related assessments require consistency, reliable methodologies, and a clear understanding of applicable standards. Alternate Green recognizes the importance of internationally established frameworks in supporting credible environmental work.';
  const defaultFrameworks = [
    {
      name: 'GHG Protocol',
      title: 'Emissions Accounting Standard',
      desc: 'A widely recognized framework for understanding, measuring, and reporting greenhouse gas emissions.',
    },
    {
      name: 'ISO 14064',
      title: 'Quantification & Verification',
      desc: 'International standards addressing the quantification, monitoring, reporting, and verification of greenhouse gas emissions and removals.',
    },
    {
      name: 'UNFCCC Framework',
      title: 'Global Climate Cooperation',
      desc: 'An international framework that supports global cooperation and structured approaches to addressing climate change.',
    },
    {
      name: 'Verra Standards',
      title: 'Verified Carbon Standard Program',
      desc: 'Methodologies and requirements associated with eligible projects under the Verified Carbon Standard program.',
    },
    {
      name: 'Gold Standard',
      title: 'Global Goals Framework',
      desc: 'A framework supporting high-quality climate and sustainable development initiatives.',
    },
    {
      name: 'ESG Reporting',
      title: 'Disclosures & Performance',
      desc: 'Relevant approaches for understanding environmental, social, and governance performance and disclosures.',
    },
  ];

  const frameworksList = customFrameworks || standardsContent.items || defaultFrameworks;

  return (
    <section style={styles.section} id="accreditations">
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.eyebrowWrap}>
            <span style={styles.eyebrow}>{displayEyebrow}</span>
          </div>
          <h2 style={styles.heading}>
            {displayHeading}
          </h2>
          <p style={styles.subheading}>
            {displaySubheading}
          </p>
        </div>

        {/* Frameworks Grid */}
        <div style={styles.grid}>
          {frameworksList.map((item, idx) => (
            <div key={idx} style={styles.card}>
              <div style={styles.cardHeader}>
                <div style={styles.badgeWrap}>
                  <Layers size={17} color="#185C43" />
                  <span style={styles.badgeName}>{item.name}</span>
                </div>
                <div style={styles.verifiedTag}>
                  <span>Framework</span>
                </div>
              </div>

              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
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
  header: {
    textAlign: 'center',
    maxWidth: '780px',
    margin: '0 auto 56px auto',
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
    fontSize: 'clamp(32px, 3.6vw, 46px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.16',
    letterSpacing: '-0.025em',
    marginBottom: '18px',
  },
  subheading: {
    fontSize: '16.5px',
    lineHeight: '1.55',
    color: '#66736A',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
    gap: '24px',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
    padding: '28px',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.03)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '16px',
  },
  badgeWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#F0F8F2',
    padding: '6px 12px',
    borderRadius: '8px',
  },
  badgeName: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#185C43',
  },
  verifiedTag: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '11.5px',
    fontWeight: '600',
    color: '#21865A',
  },
  cardTitle: {
    fontSize: '16.5px',
    fontWeight: '600',
    color: '#123D2B',
    marginBottom: '10px',
    lineHeight: '1.3',
  },
  scopeBox: {
    fontSize: '12.5px',
    marginBottom: '12px',
    padding: '6px 10px',
    backgroundColor: '#FAFBF8',
    borderRadius: '6px',
    border: '1px solid #EDF3EE',
  },
  scopeLabel: {
    fontWeight: '600',
    color: '#185C43',
  },
  scopeVal: {
    color: '#66736A',
  },
  cardDesc: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#66736A',
  },
};
