import React, { useState } from 'react';
import usePageContent from '../../hooks/usePageContent';
import {
  FileSearch,
  FileText,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Award,
} from 'lucide-react';

/**
 * VerificationAuditLifecycleSection
 * "How our verification process works."
 * Full interactive 6-card audit pathway matching the reference theme:
 * - Soft cream/off-white background (#FAFBF8)
 * - 3x2 grid of rounded cards
 * - Phase 03 highlighted in lime green (#D1E9B6) by default
 * - Interactive hover states across all 6 phases
 */
export default function VerificationAuditLifecycleSection({
  eyebrow = null,
  heading = null,
  description = null,
  steps: customSteps = null,
}) {
  const { getBlockContent } = usePageContent('about');
  const auditContent = getBlockContent('audit_lifecycle', {
    badge: 'OUR APPROACH',
    heading: 'A Structured Approach to Environmental Assessment.',
    subheading: 'Every climate-related engagement requires a clear understanding of its objectives, applicable requirements, supporting evidence, and expected outcomes. Our approach focuses on a systematic process that encourages transparency, technical accuracy, and informed decisions.',
  });

  const displayEyebrow = eyebrow || auditContent.badge || 'OUR APPROACH';
  const displayHeading = heading || auditContent.heading || 'A Structured Approach to Environmental Assessment.';
  const displayDescription = description || auditContent.subheading || 'Every climate-related engagement requires a clear understanding of its objectives, applicable requirements, supporting evidence, and expected outcomes. Our approach focuses on a systematic process that encourages transparency, technical accuracy, and informed decisions.';

  // Phase 03 is selected by default to match the reference screenshot
  const [activeStep, setActiveStep] = useState(2);

  const defaultSteps = [
    {
      num: '01',
      badge: 'Phase 01',
      title: 'Understanding the Project',
      desc: "We begin by understanding the project's objectives, boundaries, activities, applicable requirements, and available documentation.",
      icon: (color) => <FileSearch size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '02',
      badge: 'Phase 02',
      title: 'Scope & Methodology Review',
      desc: 'We identify relevant assessment criteria, methodologies, reporting requirements, and the information needed to evaluate the project.',
      icon: (color) => <FileText size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '03',
      badge: 'Phase 03',
      title: 'Technical Assessment',
      desc: 'We examine project information, supporting evidence, baseline assumptions, and relevant environmental or greenhouse gas data.',
      icon: (color) => <MapPin size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '04',
      badge: 'Phase 04',
      title: 'Evidence & Clarifications',
      desc: 'We identify information gaps, seek necessary clarifications, and review additional evidence required to support the assessment.',
      icon: (color) => <RotateCcw size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '05',
      badge: 'Phase 05',
      title: 'Quality & Technical Review',
      desc: 'We focus on consistency, technical accuracy, documentation quality, and alignment with the applicable assessment requirements.',
      icon: (color) => <ShieldCheck size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '06',
      badge: 'Phase 06',
      title: 'Reporting & Outcomes',
      desc: 'We communicate the assessment findings, observations, and relevant recommendations through clear and structured reporting.',
      icon: (color) => <Award size={20} color={color} strokeWidth={2.2} />,
    },
  ];

  const rawSteps = (Array.isArray(customSteps) && customSteps.length > 0)
    ? customSteps
    : (Array.isArray(auditContent.steps) && auditContent.steps.length > 0 ? auditContent.steps : defaultSteps);

  const steps = rawSteps.map((st, i) => ({
    ...defaultSteps[i % defaultSteps.length],
    ...st,
    icon: typeof st.icon === 'function' ? st.icon : defaultSteps[i % defaultSteps.length].icon,
  }));

  return (
    <section style={styles.processSection} id="verification-audit-lifecycle" className="process-audit-section">
      {/* Responsive Grid Styles */}
      <style>{`
        .process-steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          width: 100%;
        }

        .process-step-card {
          border-radius: 22px;
          padding: 30px 28px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          min-height: 220px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;
          cursor: pointer;
          box-sizing: border-box;
        }

        .process-step-card:hover {
          transform: translateY(-4px);
        }

        @media (max-width: 1024px) {
          .process-steps-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 640px) {
          .process-audit-section {
            padding: 52px 12px !important;
          }
          .process-audit-container {
            padding: 0 !important;
          }
          .process-steps-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .process-step-card {
            padding: 22px 18px !important;
            min-height: auto !important;
          }
        }
      `}</style>

      <div style={styles.container} className="process-audit-container">
        <div style={styles.centerHeader}>
          <div style={styles.eyebrowWrap}>
            <span style={styles.eyebrow}>{displayEyebrow}</span>
          </div>
          <h2 style={styles.sectionHeading}>{displayHeading}</h2>
          <p style={styles.processSub}>
            {displayDescription}
          </p>
        </div>

        <div className="process-steps-grid">
          {steps.map((st, idx) => {
            const isHighlight = activeStep === idx;
            const iconColor = isHighlight ? '#123D2B' : '#185C43';

            return (
              <div
                key={idx}
                className="process-step-card"
                onMouseEnter={() => setActiveStep(idx)}
                style={{
                  backgroundColor: isHighlight ? '#D1E9B6' : '#FFFFFF',
                  boxShadow: isHighlight
                    ? '0 12px 32px rgba(180, 220, 60, 0.28)'
                    : '0 4px 18px rgba(18, 61, 43, 0.03)',
                  border: isHighlight
                    ? '1px solid rgba(18, 61, 43, 0.1)'
                    : '1px solid #E3EAE4',
                }}
              >
                {/* Top Row: Icon Badge & Phase Pill */}
                <div style={styles.cardTopRow}>
                  <div
                    style={{
                      ...styles.iconBadge,
                      backgroundColor: isHighlight ? '#FFFFFF' : '#F0F8F2',
                    }}
                  >
                    {st.icon(iconColor)}
                  </div>
                  <span
                    style={{
                      ...styles.badgePill,
                      backgroundColor: isHighlight ? 'rgba(18, 61, 43, 0.08)' : '#F0F8F2',
                      color: isHighlight ? '#123D2B' : '#185C43',
                    }}
                  >
                    {st.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3
                  style={{
                    ...styles.stepCardTitle,
                    color: '#123D2B',
                  }}
                >
                  {st.title}
                </h3>
                <p
                  style={{
                    ...styles.stepCardDesc,
                    color: isHighlight ? '#204633' : '#55645A',
                  }}
                >
                  {st.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const styles = {
  processSection: {
    padding: '90px 6%',
    backgroundColor: '#FAFBF8',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  centerHeader: {
    textAlign: 'center',
    maxWidth: '740px',
    margin: '0 auto 56px auto',
  },
  eyebrowWrap: {
    marginBottom: '16px',
  },
  eyebrow: {
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    color: '#185C43',
    backgroundColor: '#F0F8F2',
    padding: '6px 14px',
    borderRadius: '999px',
    textTransform: 'uppercase',
    display: 'inline-block',
  },
  sectionHeading: {
    fontSize: 'clamp(32px, 3.6vw, 44px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    marginBottom: '16px',
  },
  processSub: {
    fontSize: '16.5px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: '0 auto',
  },
  cardTopRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
  },
  iconBadge: {
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
    transition: 'background-color 0.2s ease',
  },
  badgePill: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.04em',
    padding: '5px 12px',
    borderRadius: '999px',
    transition: 'all 0.2s ease',
  },
  stepCardTitle: {
    fontSize: '17px',
    fontWeight: '700',
    lineHeight: '1.35',
    marginBottom: '12px',
    letterSpacing: '-0.01em',
  },
  stepCardDesc: {
    fontSize: '14px',
    lineHeight: '1.6',
    margin: 0,
  },
};
