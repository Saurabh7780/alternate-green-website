import React from 'react';
import usePageContent from '../../hooks/usePageContent';

export default function MilestonesSection({
  eyebrow = null,
  heading = null,
  subheading = null,
  milestones: customMilestones,
} = {}) {
  const { getBlockContent } = usePageContent('about');
  const milestonesContent = getBlockContent('milestones', {
    badge: 'OUR JOURNEY',
    heading: 'A Vision Focused on Environmental Progress.',
    subheading: "Alternate Green's journey is shaped by the growing need for credible environmental assessment, responsible carbon management, and practical sustainability solutions. Our focus is on developing the knowledge, processes, and capabilities needed to contribute meaningfully to climate action.",
  });

  const displayEyebrow = eyebrow || milestonesContent.badge || 'OUR JOURNEY';
  const displayHeading = heading || milestonesContent.heading || 'A Vision Focused on Environmental Progress.';
  const displaySubheading = subheading || milestonesContent.subheading || "Alternate Green's journey is shaped by the growing need for credible environmental assessment, responsible carbon management, and practical sustainability solutions. Our focus is on developing the knowledge, processes, and capabilities needed to contribute meaningfully to climate action.";
  const defaultMilestones = [
    {
      year: 'Milestone 01',
      title: 'Our Foundation',
      desc: 'A commitment to supporting environmental responsibility through technical expertise and a practical understanding of climate challenges.',
    },
    {
      title: 'Developing Expertise',
      year: 'Milestone 02',
      desc: 'Expanding knowledge across environmental assessment, carbon management, and sustainability-related requirements.',
    },
    {
      year: 'Milestone 03',
      title: 'Strengthening Our Approach',
      desc: 'Building structured processes that emphasize technical accuracy, transparency, and responsible assessment.',
    },
    {
      year: 'Milestone 04',
      title: 'Supporting Climate Initiatives',
      desc: 'Working toward supporting organizations and project developers in addressing environmental and carbon-related challenges.',
    },
    {
      year: 'Milestone 05',
      title: 'Expanding Capabilities',
      desc: 'Continuously developing our understanding of evolving environmental standards, carbon markets, and sustainability frameworks.',
    },
    {
      year: 'Milestone 06',
      title: 'Looking Ahead',
      desc: 'Continuing our commitment to responsible climate action through knowledge, collaboration, and technical excellence.',
    },
  ];

  const milestonesList = customMilestones || milestonesContent.items || defaultMilestones;

  return (
    <section style={styles.section} id="milestones">
      <style>{`
        .ag-milestones-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .ag-milestones-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }
        @media (max-width: 640px) {
          .ag-milestones-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `}</style>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.eyebrowWrap}>
            <span style={styles.eyebrow}>{displayEyebrow}</span>
          </div>
          <h2 style={styles.heading}>{displayHeading}</h2>
          <p style={styles.subheading}>
            {displaySubheading}
          </p>
        </div>

        {/* Milestones Grid */}
        <div className="ag-milestones-grid">
          {milestonesList.map((m, idx) => (
            <div key={idx} style={styles.milestoneCard}>
              <div style={styles.yearBadge}>{m.year || m.num || `Milestone ${String(idx + 1).padStart(2, '0')}`}</div>
              <h3 style={styles.milestoneTitle}>{m.title}</h3>
              <p style={styles.milestoneDesc}>{m.desc}</p>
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
    backgroundColor: '#ffffff',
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
  timelineGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
  },
  milestoneCard: {
    backgroundColor: '#FAFBF8',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.02)',
  },
  yearBadge: {
    backgroundColor: '#185C43',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: '700',
    padding: '4px 12px',
    borderRadius: '999px',
    display: 'inline-block',
    alignSelf: 'flex-start',
    marginBottom: '16px',
  },
  milestoneTitle: {
    fontSize: '17px',
    fontWeight: '600',
    color: '#123D2B',
    marginBottom: '10px',
    lineHeight: '1.35',
  },
  milestoneDesc: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#66736A',
  },
};
