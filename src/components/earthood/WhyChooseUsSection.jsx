import React from 'react';
import { ShieldCheck, FileCheck, Layers, Scale } from 'lucide-react';
import usePageContent from '../../hooks/usePageContent';

export default function WhyChooseUsSection({
  eyebrow = null,
  heading = null,
  subheading = null,
  items: customItems,
} = {}) {
  const { getBlockContent } = usePageContent('about');
  const whyUsContent = getBlockContent('why_us', {
    badge: 'WHY ALTERNATE GREEN',
    heading: 'Confidence Built on Knowledge, Transparency, and Integrity.',
    subheading: 'Environmental challenges require more than general commitments. They require informed decisions, credible information, and a responsible approach to assessment. Alternate Green aims to support organizations with practical environmental expertise and a clear focus on the quality of every engagement.',
  });

  const displayEyebrow = eyebrow || whyUsContent.badge || 'WHY ALTERNATE GREEN';
  const displayHeading = heading || whyUsContent.heading || 'Confidence Built on Knowledge, Transparency, and Integrity.';
  const displaySubheading = subheading || whyUsContent.subheading || 'Environmental challenges require more than general commitments. They require informed decisions, credible information, and a responsible approach to assessment. Alternate Green aims to support organizations with practical environmental expertise and a clear focus on the quality of every engagement.';
  const defaultDifferentiators = [
    {
      icon: <ShieldCheck size={22} color="#21865A" />,
      title: 'Technical Understanding',
      description:
        'We approach environmental and carbon-related challenges with structured analysis, relevant methodologies, and a focus on technical accuracy.',
    },
    {
      icon: <FileCheck size={22} color="#21865A" />,
      title: 'Evidence-Based Approach',
      description:
        'Our approach emphasizes supporting documentation, reliable information, and careful evaluation rather than unsupported environmental claims.',
    },
    {
      icon: <Layers size={22} color="#21865A" />,
      title: 'Multidisciplinary Perspective',
      description:
        'We recognize the connection between environmental performance, carbon management, sustainability, and responsible business practices.',
    },
    {
      icon: <Scale size={22} color="#21865A" />,
      title: 'Transparency & Accountability',
      description:
        'We value clear communication, well-defined scopes, and responsible reporting throughout the engagement.',
    },
  ];

  const defaultIcons = [
    <ShieldCheck size={22} color="#21865A" />,
    <FileCheck size={22} color="#21865A" />,
    <Layers size={22} color="#21865A" />,
    <Scale size={22} color="#21865A" />,
  ];

  const rawItems =
    Array.isArray(customItems) && customItems.length > 0
      ? customItems
      : Array.isArray(whyUsContent.items) && whyUsContent.items.length > 0
        ? whyUsContent.items
        : null;

  const differentiators = rawItems
    ? rawItems.map((it, idx) => ({
        icon: React.isValidElement(it.icon) ? it.icon : defaultIcons[idx % defaultIcons.length],
        title: it.title,
        description: it.description || it.desc || '',
      }))
    : defaultDifferentiators;

  return (
    <section style={styles.section} id="why-us">
      <div style={styles.container}>
        <div style={styles.eyebrowWrap}>
          <span style={styles.eyebrow}>{displayEyebrow}</span>
        </div>
        <h2 style={styles.heading}>
          {displayHeading}
        </h2>
        <p style={styles.subheading}>
          {displaySubheading}
        </p>

        <div style={styles.grid}>
          {differentiators.map((item, idx) => (
            <div key={idx} style={styles.itemCard}>
              <div style={styles.iconWrap}>{item.icon}</div>
              <h3 style={styles.itemTitle}>{item.title}</h3>
              <p style={styles.itemDesc}>{item.description}</p>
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
    maxWidth: '780px',
  },
  subheading: {
    fontSize: '16.5px',
    lineHeight: '1.55',
    color: '#66736A',
    maxWidth: '720px',
    marginBottom: '56px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
    gap: '28px',
  },
  itemCard: {
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
    padding: '32px 28px',
    boxShadow: '0 8px 24px rgba(18, 61, 43, 0.03)',
  },
  iconWrap: {
    width: '46px',
    height: '46px',
    borderRadius: '12px',
    backgroundColor: '#F0F8F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  itemTitle: {
    fontSize: '17.5px',
    fontWeight: '600',
    color: '#123D2B',
    lineHeight: '1.35',
    marginBottom: '12px',
  },
  itemDesc: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#66736A',
  },
};
