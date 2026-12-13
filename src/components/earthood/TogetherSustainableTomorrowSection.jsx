import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import usePageContent from '../../hooks/usePageContent';

/**
 * TogetherSustainableTomorrowSection
 * Standalone showcase section matching the user's reference screenshot:
 * - Title: "Together for a Sustainable Tomorrow"
 * - Subtitle: "Join us in building a future where waste is minimized, resources are valued, and communities thrive through responsible action."
 * - Top-right circular arrow buttons (<, >)
 * - 3-Card Grid:
 *    1. "Waste Solutions" with circular thumbnail of hands holding seedling
 *    2. "Greener Living" (rich forest green card) with circular thumbnail of scoop & seeds
 *    3. "Natural Balance" with circular thumbnail of bear in nature
 * - 1240px boxed container with standard responsive behavior and Inter font.
 */
export default function TogetherSustainableTomorrowSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const { getBlockContent } = usePageContent('home');

  const tstContent = getBlockContent('sustainable_tomorrow', {
    heading: 'Together for a Sustainable Tomorrow',
    subheading: 'Join us in building a future where waste is minimized, resources are valued, and communities thrive through responsible action.',
  });

  const cards = [
    {
      title: 'Carbon Projects',
      desc: 'Assess project documentation, methodology requirements, monitoring plans, and evidence of reported climate outcomes.',
      img: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=300&auto=format&fit=crop&q=80',
      alt: 'Carbon project assessment',
      isDark: false,
      link: '/services/climate-change-carbon',
    },
    {
      title: 'GHG & Emissions',
      desc: 'Support reliable emissions data, organizational inventories, reporting boundaries, and transparent calculations.',
      img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&auto=format&fit=crop&q=80',
      alt: 'Greenhouse gas emissions reporting',
      isDark: true,
      link: '/services/carbon-credits',
    },
    {
      title: 'ESG & Sustainability',
      desc: 'Strengthen reporting readiness through structured data review, documentation, and environmental performance assessment.',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&auto=format&fit=crop&q=80',
      alt: 'ESG and sustainability disclosures',
      isDark: false,
      link: '/services/esg-sustainability',
    },
  ];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev > 0 ? prev - 1 : cards.length - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev < cards.length - 1 ? prev + 1 : 0));
  };

  return (
    <section style={styles.section} id="sustainable-tomorrow">
      <style>{`
        .tst-hover-card {
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }
        .tst-hover-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.08);
        }
        .tst-carousel-btn {
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .tst-carousel-btn:hover {
          background-color: #185C43 !important;
          transform: scale(1.05);
        }
        @media (max-width: 960px) {
          .tst-grid {
            grid-template-columns: 1fr !important;
          }
          .tst-title {
            font-size: 28px !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Header Row: Title & Subtitle on Left, Carousel Controls on Right */}
        <div style={styles.headerRow}>
          <div style={styles.headerLeft}>
            <h2 className="tst-title" style={styles.title}>
              {tstContent.heading || 'Together for a Sustainable Tomorrow'}
            </h2>
            <p style={styles.subtitle}>
              {tstContent.subheading || 'Join us in building a future where waste is minimized, resources are valued, and communities thrive through responsible action.'}
            </p>
          </div>

          <div style={styles.carouselArrows}>
            <button
              onClick={handlePrev}
              className="tst-carousel-btn"
              style={styles.carouselBtn}
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} color="#FFFFFF" strokeWidth={2.4} />
            </button>
            <button
              onClick={handleNext}
              className="tst-carousel-btn"
              style={styles.carouselBtn}
              aria-label="Next slide"
            >
              <ChevronRight size={18} color="#FFFFFF" strokeWidth={2.4} />
            </button>
          </div>
        </div>

        {/* 3-Cards Row */}
        <div className="tst-grid" style={styles.grid}>
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="tst-hover-card"
              style={card.isDark ? styles.cardDark : styles.cardLight}
            >
              <div style={styles.cardContent}>
                <h3 style={card.isDark ? styles.cardTitleDark : styles.cardTitleLight}>
                  {card.title}
                </h3>
                <p style={card.isDark ? styles.cardDescDark : styles.cardDescLight}>
                  {card.desc}
                </p>

                <Link
                  to={card.link}
                  style={card.isDark ? styles.readMoreLinkDark : styles.readMoreLinkLight}
                >
                  <span>Explore More</span>
                  <span style={card.isDark ? styles.readMoreDotDark : styles.readMoreDotLight}>
                    <ArrowRight size={10} color={card.isDark ? '#0E422C' : '#FFFFFF'} strokeWidth={2.6} />
                  </span>
                </Link>
              </div>

              {/* Circular Inset Image */}
              <div style={styles.circleImgWrap}>
                <img
                  src={card.img}
                  alt={card.alt}
                  style={styles.circleImg}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/forest_aerial_road.jpg';
                  }}
                />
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
    padding: '85px 0 95px 0',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#111827',
    borderTop: '1px solid #EEF3EE',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  headerRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '24px',
    marginBottom: '44px',
    flexWrap: 'wrap',
  },
  headerLeft: {
    maxWidth: '780px',
  },
  title: {
    fontSize: '34px',
    fontWeight: '800',
    color: '#111827',
    letterSpacing: '-0.025em',
    lineHeight: '1.2',
    margin: '0 0 10px 0',
  },
  subtitle: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#6B7280',
    margin: 0,
  },
  carouselArrows: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    paddingTop: '6px',
  },
  carouselBtn: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#0E422C',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(14, 66, 44, 0.2)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
    gap: '24px',
  },
  cardLight: {
    backgroundColor: '#F5F7F5',
    borderRadius: '24px',
    padding: '28px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    border: '1px solid #EDF1ED',
  },
  cardDark: {
    backgroundColor: '#0E422C',
    borderRadius: '24px',
    padding: '28px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    color: '#FFFFFF',
    boxShadow: '0 8px 24px rgba(14, 66, 44, 0.16)',
  },
  cardContent: {
    flex: 1,
  },
  cardTitleLight: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 8px 0',
  },
  cardTitleDark: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#FFFFFF',
    margin: '0 0 8px 0',
  },
  cardDescLight: {
    fontSize: '11.5px',
    lineHeight: '1.55',
    color: '#6B7280',
    margin: '0 0 18px 0',
  },
  cardDescDark: {
    fontSize: '11.5px',
    lineHeight: '1.55',
    color: '#CBE2D4',
    margin: '0 0 18px 0',
  },
  readMoreLinkLight: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    fontWeight: '700',
    color: '#111827',
    textDecoration: 'none',
  },
  readMoreLinkDark: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    fontWeight: '700',
    color: '#FFFFFF',
    textDecoration: 'none',
  },
  readMoreDotLight: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    backgroundColor: '#0E422C',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  readMoreDotDark: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleImgWrap: {
    width: '90px',
    height: '90px',
    borderRadius: '50%',
    overflow: 'hidden',
    flexShrink: 0,
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.1)',
  },
  circleImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
};

