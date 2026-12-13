import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import usePageContent from '../../hooks/usePageContent';

export default function EarthscoopHomeSection() {
  const { getBlockContent } = usePageContent('home');
  const insightsContent = getBlockContent('insights', {
    badge: 'INSIGHTS',
    heading: 'Insights for a More Credible Climate Future.',
    cta_text: 'Explore All Insights',
    cta_url: '/blog',
  });
  const articles = [
    {
      id: 'understanding-carbon-project-validation-verification',
      title: 'Understanding Carbon Project Validation and Verification',
      category: 'Carbon Markets',
      excerpt:
        'Explore how project design, baseline assumptions, monitoring plans, and evidence shape credible carbon project assessments.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 'building-reliable-greenhouse-gas-inventories',
      title: 'Building Reliable Greenhouse Gas Inventories',
      category: 'GHG Accounting',
      excerpt:
        'Understand emissions boundaries, activity data, calculation methods, and the importance of transparent reporting.',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 'preparing-for-credible-sustainability-reporting',
      title: 'Preparing for Credible Sustainability Reporting',
      category: 'ESG & Sustainability',
      excerpt:
        'Discover practical approaches to data quality, disclosure controls, evidence collection, and sustainability reporting readiness.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
    },
  ];

  return (
    <section style={styles.section} id="insights">
      <div style={styles.container}>
        <div style={styles.headerRow}>
          <div>
            <div style={styles.eyebrowWrap}>
              <span style={styles.eyebrow}>{insightsContent.badge || 'INSIGHTS'}</span>
            </div>
            <h2 style={styles.heading}>{insightsContent.heading || 'Insights for a More Credible Climate Future.'}</h2>
          </div>
          <Link to={insightsContent.cta_url || '/blog'} style={styles.viewAllBtn}>
            <span>{insightsContent.cta_text || 'Explore All Insights'}</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div style={styles.grid}>
          {articles.map((art, idx) => (
            <div key={idx} style={styles.card}>
              <div style={styles.imageWrap}>
                <img src={art.image} alt={art.title} style={styles.image} />
                <span style={styles.categoryBadge}>{art.category}</span>
              </div>
              <div style={styles.cardContent}>
                <h3 style={styles.title}>{art.title}</h3>
                <p style={styles.excerpt}>{art.excerpt}</p>
                <Link to="/blog" style={styles.readLink}>
                  <span>Read Article</span>
                  <ArrowRight size={14} />
                </Link>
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
    gap: '20px',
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
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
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
    height: '210px',
    position: 'relative',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  categoryBadge: {
    position: 'absolute',
    top: '14px',
    left: '14px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    color: '#185C43',
    fontSize: '11.5px',
    fontWeight: '600',
    padding: '4px 12px',
    borderRadius: '6px',
    backdropFilter: 'blur(8px)',
  },
  cardContent: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  dateRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    color: '#66736A',
    marginBottom: '12px',
  },
  title: {
    fontSize: '17.5px',
    fontWeight: '600',
    color: '#123D2B',
    lineHeight: '1.35',
    marginBottom: '10px',
  },
  excerpt: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#66736A',
    marginBottom: '20px',
  },
  readLink: {
    marginTop: 'auto',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13.5px',
    fontWeight: '600',
    color: '#21865A',
    textDecoration: 'none',
  },
};
