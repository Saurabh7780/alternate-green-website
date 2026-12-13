import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * EcologicalChallengesSection — PART A: INTERACTIVE ENVIRONMENTAL PROBLEMS GALLERY
 *
 * Implements the exact 4-card hover-to-expand editorial image strip:
 * - 4 Tall Cards: Ocean Pollution, Glacier Melting, Forest Clearance, GHG Emissions
 * - Default State: Card 1 (Ocean Pollution) is active and wide (~35% width), others narrow (~21.6% width)
 * - Hover State: Hovering any card smoothly expands it while others contract without altering gallery width
 * - Leaving Gallery: Smoothly restores Card 1 as active
 * - Circular arrow buttons, outlined tags, full-bleed imagery, smooth transitions
 */

const GALLERY_CARDS = [
  {
    id: 'carbon-emissions',
    title: 'Carbon\nEmissions',
    desc: 'Understanding greenhouse gas emissions and their environmental impact.',
    img: '/images/eco_ghg_emissions.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1000&auto=format&fit=crop&q=80',
    tags: ['Emissions Scope', 'Carbon Management'],
    arrowBg: '#E6F86A',
    arrowColor: '#111827',
    arrowIcon: <ArrowRight size={17} color="#111827" strokeWidth={2.4} />,
    link: '/services/climate-change-carbon',
  },
  {
    id: 'climate-change',
    title: 'Climate\nChange',
    desc: 'Addressing the environmental and operational challenges associated with a changing climate.',
    img: '/images/eco_glacier_melting.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=1000&auto=format&fit=crop&q=80',
    tags: ['Climate Impact', 'Decarbonization'],
    arrowBg: '#FFFFFF',
    arrowColor: '#111827',
    arrowIcon: <ArrowUpRight size={17} color="#111827" strokeWidth={2.4} />,
    link: '/services/net-zero-decarbonization',
  },
  {
    id: 'biodiversity-loss',
    title: 'Biodiversity\nLoss',
    desc: 'Recognizing the importance of ecosystem conservation and biodiversity protection.',
    img: '/images/eco_forest_clearance.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&auto=format&fit=crop&q=80',
    tags: ['Nature-Based', 'Conservation'],
    arrowBg: '#FFFFFF',
    arrowColor: '#111827',
    arrowIcon: <ArrowUpRight size={17} color="#111827" strokeWidth={2.4} />,
    link: '/services/agriculture-fpo',
  },
  {
    id: 'resource-inefficiency',
    title: 'Resource\nInefficiency',
    desc: 'Understanding energy, material, and resource consumption across industries.',
    img: '/images/eco_ocean_pollution.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&auto=format&fit=crop&q=80',
    tags: ['Energy Efficiency', 'Resource Stewardship'],
    arrowBg: '#FFFFFF',
    arrowColor: '#111827',
    arrowIcon: <ArrowUpRight size={17} color="#111827" strokeWidth={2.4} />,
    link: '/services/carbon-credits',
  },
];

export default function EcologicalChallengesSection() {
  // Default state: Card 1 (index 0) is active
  const [activeCard, setActiveCard] = useState(0);

  return (
    <section style={styles.section} id="ecological-challenges">
      <style>{`
        .eco-gallery-container {
          display: flex;
          gap: 16px;
          width: 100%;
          align-items: stretch;
          height: 560px;
        }

        .eco-gallery-card {
          position: relative;
          height: 100%;
          border-radius: 22px;
          overflow: hidden;
          cursor: pointer;
          transition: flex 550ms cubic-bezier(0.25, 1, 0.5, 1), box-shadow 450ms ease, transform 450ms ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px 20px 22px 20px;
          user-select: none;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14);
          box-sizing: border-box;
        }

        /* Active card occupies ~35%, Inactive cards occupy ~21.6% */
        .eco-gallery-card.is-active {
          flex: 1.62;
          box-shadow: 0 24px 54px rgba(0, 0, 0, 0.26);
        }

        .eco-gallery-card.is-inactive {
          flex: 1;
        }

        .eco-card-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 700ms cubic-bezier(0.25, 1, 0.5, 1);
          z-index: 1;
        }

        .eco-gallery-card.is-active .eco-card-bg-img {
          transform: scale(1.04);
        }

        .eco-card-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.22) 0%,
            rgba(0, 0, 0, 0.02) 28%,
            rgba(0, 0, 0, 0.32) 58%,
            rgba(0, 0, 0, 0.88) 100%
          );
          z-index: 2;
          pointer-events: none;
        }

        .eco-arrow-btn {
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1), background-color 300ms ease;
        }
        .eco-gallery-card:hover .eco-arrow-btn {
          transform: translate(2px, -2px) scale(1.08);
        }

        .eco-card-desc-wrap {
          transition: opacity 450ms ease, max-height 500ms ease, transform 450ms ease;
          overflow: hidden;
        }

        .eco-explore-pill {
          transition: background-color 220ms ease, transform 220ms ease;
        }
        .eco-explore-pill:hover {
          background-color: #F3F4F6 !important;
          transform: translateY(-2px);
        }

        @media (max-width: 1024px) {
          .eco-gallery-container {
            height: auto;
            flex-direction: column;
            gap: 16px;
          }
          .eco-gallery-card {
            height: 520px;
            flex: none !important;
          }
        }

        @media (max-width: 640px) {
          .eco-gallery-card {
            height: 380px !important;
            padding: 20px 16px 18px 16px !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Gallery flex container: pointer leaves restores Card 1 (index 0) */}
        <div
          className="eco-gallery-container"
          onMouseLeave={() => setActiveCard(0)}
        >
          {GALLERY_CARDS.map((card, idx) => {
            const isActive = activeCard === idx;

            return (
              <div
                key={card.id}
                className={`eco-gallery-card ${isActive ? 'is-active' : 'is-inactive'}`}
                onMouseEnter={() => setActiveCard(idx)}
              >
                {/* Full-bleed Background Image */}
                <img
                  src={card.img}
                  alt={card.title}
                  className="eco-card-bg-img"
                  onError={(e) => {
                    e.currentTarget.src = card.fallbackImg;
                  }}
                />

                {/* Dark Gradient Overlay for Readability */}
                <div className="eco-card-gradient" />

                {/* Top Row: Outlined Tags & Circular Arrow Button */}
                <div style={styles.topRow}>
                  {card.tags && card.tags.length > 0 ? (
                    <div style={styles.tagsCol}>
                      {card.tags.map((tag, tIdx) => (
                        <div key={tIdx} style={styles.tagPill}>
                          <span style={tIdx === 0 ? styles.tagDotFilled : styles.tagDotRing} />
                          <span>{tag}</span>
                          {tIdx === 1 && <span style={styles.tagDotFilledRight} />}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div />
                  )}

                  {/* Circular Arrow Button */}
                  <div
                    className="eco-arrow-btn"
                    style={{
                      ...styles.arrowCircle,
                      backgroundColor: card.arrowBg,
                      color: card.arrowColor,
                    }}
                  >
                    {card.arrowIcon}
                  </div>
                </div>

                {/* Bottom Content: Title, Description & CTA */}
                <div style={styles.bottomContent}>
                  <h3 style={styles.cardTitle}>{card.title}</h3>

                  {/* Description: smoothly expands when active */}
                  <div
                    className="eco-card-desc-wrap"
                    style={{
                      maxHeight: isActive ? '90px' : '45px',
                      opacity: isActive ? 1 : 0.65,
                      transform: isActive ? 'translateY(0)' : 'translateY(2px)',
                    }}
                  >
                    <p style={styles.cardDesc}>{card.desc}</p>
                  </div>

                  {/* Pill CTA Button */}
                  <Link
                    to={card.link}
                    className="eco-explore-pill"
                    style={styles.exploreBtn}
                  >
                    <span>Explore Challenge</span>
                    <ChevronRight size={15} strokeWidth={2.4} color="#111827" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '60px 6% 80px 6%',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    color: '#111827',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
  },

  /* Top Row */
  topRow: {
    position: 'relative',
    zIndex: 5,
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: '100%',
  },
  tagsCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    alignItems: 'flex-start',
  },
  tagPill: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#E6F86A',
    backgroundColor: 'rgba(20, 30, 20, 0.45)',
    backdropFilter: 'blur(8px)',
    border: '1px solid #E6F86A',
    borderRadius: '999px',
    padding: '4px 12px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    letterSpacing: '0.02em',
  },
  tagDotFilled: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#E6F86A',
    display: 'inline-block',
  },
  tagDotRing: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    border: '1.5px solid #E6F86A',
    display: 'inline-block',
  },
  tagDotFilledRight: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#E6F86A',
    display: 'inline-block',
    marginLeft: '2px',
  },
  arrowCircle: {
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.16)',
    flexShrink: 0,
    marginLeft: 'auto',
  },

  /* Bottom Content */
  bottomContent: {
    position: 'relative',
    zIndex: 5,
    display: 'flex',
    flexDirection: 'column',
    marginTop: 'auto',
  },
  cardTitle: {
    fontSize: 'clamp(24px, 2.3vw, 32px)',
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: '1.12',
    letterSpacing: '-0.025em',
    margin: '0 0 8px 0',
    whiteSpace: 'pre-line',
    textShadow: '0 2px 12px rgba(0, 0, 0, 0.55)',
  },
  cardDesc: {
    fontSize: '11.5px',
    lineHeight: '1.42',
    color: 'rgba(255, 255, 255, 0.94)',
    margin: '0 0 14px 0',
    textShadow: '0 1px 4px rgba(0, 0, 0, 0.65)',
  },
  exploreBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    color: '#111827',
    borderRadius: '999px',
    padding: '10px 18px',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.04em',
    textDecoration: 'none',
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
    width: '100%',
    boxSizing: 'border-box',
  },
};
