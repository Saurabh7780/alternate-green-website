import React from 'react';
import { Award, Shield, Target, Globe } from 'lucide-react';

export default function CorePrinciplesSection({
  missionBadge = 'OUR MISSION',
  missionTitle = 'To Support Responsible, Evidence-Based Climate Action.',
  missionDesc = 'We aim to support organizations and project developers through technical environmental assessment, carbon management expertise, and practical sustainability guidance.',
  visionBadge = 'OUR VISION',
  visionTitle = 'A Future Where Environmental Progress Is Measurable and Meaningful.',
  visionDesc = 'To contribute to a world where credible environmental information, responsible climate initiatives, and sustainable development guide better decisions.',
  principlesBadge = 'OUR CORE PRINCIPLES',
  principlesTitle = 'The Principles Behind Every Engagement.',
  values: customValues = null,
} = {}) {
  const defaultValues = [
    {
      title: '01 — Technical Excellence',
      desc: 'A commitment to relevant methodologies, careful analysis, and technical quality.',
      icon: <Award size={20} color="#185C43" strokeWidth={2.2} />,
    },
    {
      title: '02 — Independence & Integrity',
      desc: 'Responsible assessment practices and clear communication without unsupported claims.',
      icon: <Shield size={20} color="#185C43" strokeWidth={2.2} />,
    },
    {
      title: '03 — Accountability & Evidence',
      desc: 'Emphasizing documented information, transparent processes, and evidence-based conclusions.',
      icon: <Target size={20} color="#185C43" strokeWidth={2.2} />,
    },
    {
      title: '04 — Global Perspective',
      desc: 'Understanding the broader environmental and climate context across industries and project types.',
      icon: <Globe size={20} color="#185C43" strokeWidth={2.2} />,
    },
  ];

  const values = Array.isArray(customValues) && customValues.length > 0
    ? customValues.map((v, i) => ({
        ...defaultValues[i % defaultValues.length],
        ...v,
        icon: v.icon || defaultValues[i % defaultValues.length].icon,
      }))
    : defaultValues;

  return (
    <section style={styles.section} id="core-principles" className="core-principles-section">
      <style>{`
        @media (max-width: 640px) {
          .core-principles-section {
            padding: 52px 12px !important;
          }
          .core-principles-container {
            padding: 0 !important;
          }
          .core-principles-mv-grid {
            gap: 16px !important;
            margin-bottom: 48px !important;
          }
          .core-principles-mv-card {
            padding: 26px 20px !important;
          }
        }
      `}</style>
      <div style={styles.container} className="core-principles-container">
        {/* Mission & Vision Dual Cards */}
        <div style={styles.missionVisionGrid} className="core-principles-mv-grid">
          {/* Mission Card */}
          <div style={styles.missionCard} className="core-principles-mv-card">
            <div style={styles.missionBadge}>{missionBadge}</div>
            <h3 style={styles.missionTitle}>
              {missionTitle}
            </h3>
            <p style={styles.missionDesc}>
              {missionDesc}
            </p>
          </div>

          {/* Vision Card */}
          <div style={styles.visionCard} className="core-principles-mv-card">
            <div style={styles.visionBadge}>{visionBadge}</div>
            <h3 style={styles.visionTitle}>
              {visionTitle}
            </h3>
            <p style={styles.visionDesc}>
              {visionDesc}
            </p>
          </div>
        </div>

        {/* Core Principles Header & 4 Cards */}
        <div style={styles.header}>
          <div style={styles.eyebrowWrap}>
            <span style={styles.eyebrow}>{principlesBadge}</span>
          </div>
          <h2 style={styles.heading}>{principlesTitle}</h2>
        </div>

        <div style={styles.grid}>
          {values.map((v, idx) => (
            <div key={idx} style={styles.card}>
              <div style={styles.iconWrap}>{v.icon}</div>
              <h3 style={styles.title}>{v.title}</h3>
              <p style={styles.desc}>{v.desc}</p>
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
    borderTop: '1px solid #E3EAE4',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  missionVisionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
    gap: '24px',
    marginBottom: '80px',
  },
  missionCard: {
    backgroundColor: '#FFFFFF',
    border: '1px solid #E3EAE4',
    borderRadius: '24px',
    padding: '40px 36px',
    boxShadow: '0 4px 20px rgba(18, 61, 43, 0.03)',
    display: 'flex',
    flexDirection: 'column',
  },
  missionBadge: {
    display: 'inline-block',
    alignSelf: 'flex-start',
    padding: '6px 14px',
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: '700',
    marginBottom: '20px',
    letterSpacing: '0.04em',
  },
  missionTitle: {
    fontSize: 'clamp(20px, 2.2vw, 24px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.3',
    letterSpacing: '-0.02em',
    marginBottom: '16px',
  },
  missionDesc: {
    fontSize: '15px',
    lineHeight: '1.65',
    color: '#55645A',
  },
  visionCard: {
    backgroundColor: '#123D2B',
    borderRadius: '24px',
    padding: '40px 36px',
    boxShadow: '0 8px 30px rgba(18, 61, 43, 0.12)',
    display: 'flex',
    flexDirection: 'column',
  },
  visionBadge: {
    display: 'inline-block',
    alignSelf: 'flex-start',
    padding: '6px 14px',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    color: '#BDE8D0',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: '700',
    marginBottom: '20px',
    letterSpacing: '0.04em',
  },
  visionTitle: {
    fontSize: 'clamp(20px, 2.2vw, 24px)',
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: '1.3',
    letterSpacing: '-0.02em',
    marginBottom: '16px',
  },
  visionDesc: {
    fontSize: '15px',
    lineHeight: '1.65',
    color: '#BDE8D0',
  },
  header: {
    textAlign: 'center',
    marginBottom: '50px',
  },
  eyebrowWrap: {
    marginBottom: '16px',
  },
  eyebrow: {
    display: 'inline-block',
    padding: '6px 14px',
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  heading: {
    fontSize: 'clamp(32px, 3.6vw, 44px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
    gap: '24px',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
    padding: '32px 26px',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.03)',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  iconWrap: {
    width: '42px',
    height: '42px',
    borderRadius: '10px',
    backgroundColor: '#F0F8F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  title: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#123D2B',
    marginBottom: '12px',
    lineHeight: '1.3',
  },
  desc: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#55645A',
  },
};
