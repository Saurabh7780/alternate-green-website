import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, CheckCircle2 } from 'lucide-react';

export default function FeaturedProjectsSection() {
  const projects = [
    {
      title: '250 MW Grid-Connected Solar PV Park',
      category: 'Renewable Energy',
      country: 'India (Rajasthan)',
      standard: 'Verra VCS (VMR0006)',
      reduction: '420,000 tCO2e / year',
      description:
        'Independent validation and annual verification of clean electricity generation displacing coal-heavy regional grid power.',
      image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=700&auto=format&fit=crop&q=80',
    },
    {
      title: 'Coastal Mangrove Restoration & Blue Carbon',
      category: 'AFOLU / Nature-Based',
      country: 'Southeast Asia',
      standard: 'Plan Vivo & Verra ARR',
      reduction: '180,000 tCO2e / year',
      description:
        'Rigorous biomass field sampling, tidal hydrological assessment, and community benefit validation across 4,500 hectares.',
      image: 'https://images.unsplash.com/photo-1544979590-37e9b47eb705?w=700&auto=format&fit=crop&q=80',
    },
    {
      title: 'Agricultural Biomass Cogeneration Facility',
      category: 'Energy Efficiency',
      country: 'Turkey',
      standard: 'Gold Standard for the Global Goals',
      reduction: '125,000 tCO2e / year',
      description:
        'Validation of agricultural residue fuel utilization replacing fossil fuel boilers in industrial processing plants.',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700&auto=format&fit=crop&q=80',
    },
    {
      title: 'Regenerative Agriculture & Soil Carbon Protocol',
      category: 'Sustainable Agriculture',
      country: 'India (Madhya Pradesh)',
      standard: 'Verra VM0042 Methodology',
      reduction: '95,000 tCO2e / year',
      description:
        'Verification of reduced tillage, cover cropping, and biological input regimes across 12,000 smallholder farmers.',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=700&auto=format&fit=crop&q=80',
    },
  ];

  return (
    <section style={styles.section} id="portfolio">
      <div style={styles.container}>
        <div style={styles.headerRow}>
          <div>
            <div style={styles.eyebrowWrap}>
              <span style={styles.eyebrow}>OUR PROJECTS</span>
            </div>
            <h2 style={styles.heading}>
              Practical Work. Meaningful Environmental Progress.
            </h2>
          </div>
          <Link to="/projects" style={styles.viewAllBtn}>
            <span>View Full Portfolio</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Project Grid */}
        <div style={styles.grid}>
          {projects.map((proj, idx) => (
            <div key={idx} style={styles.card}>
              <div style={styles.imageWrap}>
                <img src={proj.image} alt={proj.title} style={styles.image} />
                <div style={styles.tagBadge}>{proj.category}</div>
              </div>

              <div style={styles.cardContent}>
                <div style={styles.metaRow}>
                  <div style={styles.metaItem}>
                    <MapPin size={13} color="#21865A" />
                    <span>{proj.country}</span>
                  </div>
                  <span style={styles.standardTag}>{proj.standard}</span>
                </div>

                <h3 style={styles.projectTitle}>{proj.title}</h3>
                <p style={styles.projectDesc}>{proj.description}</p>

                <div style={styles.cardFooter}>
                  <div style={styles.reductionBadge}>
                    <CheckCircle2 size={13} color="#185C43" />
                    <span>{proj.reduction}</span>
                  </div>
                  <Link to="/projects" style={styles.detailsLink}>
                    <span>Details</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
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
  headerRow: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: '48px',
    flexWrap: 'wrap',
    gap: '24px',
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
    margin: 0,
    maxWidth: '650px',
  },
  viewAllBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    color: '#123D2B',
    backgroundColor: '#F0F8F2',
    border: '1px solid #D1DCD3',
    padding: '12px 22px',
    borderRadius: '999px',
    fontSize: '13.5px',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'all 0.15s ease',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '28px',
  },
  card: {
    backgroundColor: '#FAFBF8',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
    overflow: 'hidden',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.02)',
    display: 'flex',
    flexDirection: 'column',
  },
  imageWrap: {
    width: '100%',
    height: '200px',
    position: 'relative',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  tagBadge: {
    position: 'absolute',
    top: '14px',
    left: '14px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    color: '#123D2B',
    fontSize: '11px',
    fontWeight: '600',
    padding: '4px 10px',
    borderRadius: '6px',
    backdropFilter: 'blur(8px)',
  },
  cardContent: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '12px',
    gap: '10px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '12px',
    color: '#66736A',
  },
  standardTag: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#185C43',
    backgroundColor: '#F0F8F2',
    padding: '3px 8px',
    borderRadius: '4px',
  },
  projectTitle: {
    fontSize: '17px',
    fontWeight: '600',
    color: '#123D2B',
    marginBottom: '10px',
    lineHeight: '1.35',
  },
  projectDesc: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#66736A',
    marginBottom: '20px',
  },
  cardFooter: {
    marginTop: 'auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: '16px',
    borderTop: '1px solid #EDF3EE',
  },
  reductionBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#185C43',
  },
  detailsLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#21865A',
    textDecoration: 'none',
  },
};
