import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Award } from 'lucide-react';

/**
 * SustainableFutureTestimonialSection
 * Refined 2-column layout:
 * - Left: Eyebrow, Main Heading ("A CLEARER WAY TO // BUILD A SUSTAINABLE FUTURE"),
 *         in-depth narrative description, and key accreditation trust points.
 * - Right: Interactive Client Testimonial carousel card with author credentials,
 *          quote, author photo, and pagination navigation.
 */
export default function SustainableFutureTestimonialSection() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'RITIKA SHARMA',
      role: 'Sustainability Manager',
      industry: 'Manufacturing Industry',
      quote:
        'Alternate Green has been a valuable partner in our sustainability journey. Their data-driven approach and expert guidance helped us better understand our emissions and develop a clear roadmap for improvement.',
      image: '/images/alternate-green/ritika_sharma.jpg',
    },
    {
      id: 2,
      name: 'DR. ARIS THORNE',
      role: 'VP Climate Governance',
      industry: 'Energy & Infrastructure',
      quote:
        'Their independent validation gave our international investors total confidence. The emissions models and baseline calculations meet the highest global disclosure standards.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 3,
      name: 'ELENA ROSTOVA',
      role: 'Head of ESG & MRV',
      industry: 'Global Technology',
      quote:
        'The technical depth and precision across Scope 1, 2, and 3 accounting were outstanding. Every finding was evidence-backed, transparent, and audit-ready.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 4,
      name: 'MARCUS VANCE',
      role: 'Chief Sustainability Officer',
      industry: 'Retail & Supply Chain',
      quote:
        'From supply chain carbon footprinting to credible decarbonization roadmaps, Alternate Green brought rigorous methodology without compromising operational momentum.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 5,
      name: 'PRIYA NAIR',
      role: 'Director of Environmental Auditing',
      industry: 'Cleantech Ventures',
      quote:
        'Their structured Measure, Verify, Improve framework transformed how we report environmental impact to regulators, ensuring complete peace of mind.',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80',
    },
  ];

  const currentTestimonial = testimonials[testimonialIdx];

  return (
    <section className="alternate-green-future-testimonial" style={styles.section}>
      <style>{`
        .ag-future-grid {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 40px;
          align-items: center;
        }

        @media (max-width: 991px) {
          .ag-future-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }

        @media (max-width: 640px) {
          .ag-future-body-row {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .ag-future-photo-wrap {
            height: 190px !important;
            width: 100% !important;
          }
          .ag-future-card-top {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 10px !important;
          }
          .ag-future-author-hdr {
            text-align: left !important;
          }
        }

        .ag-pag-btn:hover {
          background-color: #165C3B !important;
          color: #FFFFFF !important;
          transform: translateY(-1px);
        }

        .ag-pag-btn:active {
          transform: translateY(0);
        }
      `}</style>

      <div style={styles.container}>
        <div className="ag-future-grid">
          {/* LEFT COLUMN: Eyebrow, Heading, Narrative Description, Trust Badges */}
          <div style={styles.leftCol}>
            {/* Eyebrow */}
            <div style={styles.eyebrowWrap}>
              <span style={styles.eyebrowText}>ALTERNATE GREEN STORY</span>
              <span style={styles.redDoubleSlash}>//</span>
            </div>

            {/* Main Headline */}
            <h2 style={styles.headline}>
              A CLEARER WAY TO <span style={styles.redDoubleSlash}>//</span><br />
              <span style={styles.headlineGreen}>BUILD A SUSTAINABLE FUTURE</span>
            </h2>

            {/* Descriptive Narrative */}
            <div style={styles.descWrap}>
              <p style={styles.descParagraph}>
                We partner with pioneering organizations worldwide to transform complex decarbonization goals into verified, audit-grade climate impact. By combining deep scientific rigor with modern digital MRV telemetry, we eliminate ambiguity and build lasting trust.
              </p>
              <p style={styles.descParagraph}>
                From Scope 1, 2, and 3 GHG accounting to Article 6 readiness and accredited registry certification, our designated operational entity methodologies ensure complete environmental integrity and stakeholder confidence.
              </p>
            </div>

            {/* Trust Highlights */}
            <div style={styles.trustBadgesRow}>
              <div style={styles.trustBadge}>
                <ShieldCheck size={16} color="#165C3B" style={{ flexShrink: 0 }} />
                <span>UNFCCC DOE &amp; ISO 14065 Standards</span>
              </div>
              <div style={styles.trustBadge}>
                <Award size={16} color="#165C3B" style={{ flexShrink: 0 }} />
                <span>1,200+ Audited Climate Initiatives</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Client Testimonial Carousel Card */}
          <div style={styles.rightCol}>
            <div style={styles.testimonialCard}>
              {/* Top Row: Pill Tag & Author Credentials */}
              <div className="ag-future-card-top" style={styles.cardTopRow}>
                <span style={styles.pillTag}>
                  CLIENT TESTIMONIAL
                </span>
                <div className="ag-future-author-hdr" style={styles.authorHeader}>
                  <span style={styles.authorName}>
                    {currentTestimonial.name}
                  </span>
                  <span style={styles.authorRole}>
                    {currentTestimonial.role}
                  </span>
                  {currentTestimonial.industry && (
                    <span style={styles.authorIndustry}>
                      {currentTestimonial.industry}
                    </span>
                  )}
                </div>
              </div>

              {/* Body: Quote & Rounded Author Photo */}
              <div className="ag-future-body-row" style={styles.cardBodyRow}>
                <div style={styles.quoteWrap}>
                  <div style={styles.quoteIconBox}>
                    <Quote size={24} color="#94A39A" style={{ transform: 'scaleX(-1)' }} />
                  </div>
                  <p style={styles.quoteText}>
                    “{currentTestimonial.quote}”
                  </p>
                </div>

                <div className="ag-future-photo-wrap" style={styles.authorPhotoWrap}>
                  <img
                    src={currentTestimonial.image}
                    alt={currentTestimonial.name}
                    style={styles.authorPhoto}
                  />
                </div>
              </div>

              {/* Bottom Pagination Controls */}
              <div style={styles.paginationRow}>
                <button
                  type="button"
                  className="ag-pag-btn"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      prev === 0 ? testimonials.length - 1 : prev - 1
                    )
                  }
                  style={styles.pagBtn}
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft size={16} />
                </button>
                <span style={styles.pagCounter}>
                  0{currentTestimonial.id} / 0{testimonials.length}
                </span>
                <button
                  type="button"
                  className="ag-pag-btn"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      (prev + 1) % testimonials.length
                    )
                  }
                  style={styles.pagBtn}
                  aria-label="Next Testimonial"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FONT_HEADING = "'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const FONT_BODY = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const styles = {
  section: {
    padding: '64px 0 72px 0',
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

  /* Left Column Styles */
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '18px',
  },
  eyebrowWrap: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  eyebrowText: {
    fontFamily: FONT_HEADING,
    fontSize: '12px',
    fontWeight: '700',
    color: '#155E3E',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  headline: {
    fontFamily: FONT_HEADING,
    fontSize: 'clamp(28px, 3.4vw, 42px)',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.18',
    margin: 0,
    letterSpacing: '-0.025em',
    textTransform: 'uppercase',
  },
  redDoubleSlash: {
    color: '#E52E2E',
    fontWeight: '800',
  },
  headlineGreen: {
    color: '#155E3E',
  },
  descWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    maxWidth: '560px',
  },
  descParagraph: {
    fontFamily: FONT_BODY,
    fontSize: '15px',
    lineHeight: '1.65',
    color: '#4B5563',
    margin: 0,
    fontWeight: '400',
  },
  trustBadgesRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginTop: '6px',
  },
  trustBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '7px 14px',
    borderRadius: '999px',
    backgroundColor: '#EAF4EE',
    border: '1px solid #D5E8DC',
    fontFamily: FONT_HEADING,
    fontSize: '12px',
    fontWeight: '600',
    color: '#165C3B',
  },

  /* Right Column: Testimonial Card */
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  testimonialCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '28px',
    padding: '28px 30px',
    border: '1px solid #E3EAE4',
    boxShadow: '0 8px 24px rgba(18, 61, 43, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '360px',
    boxSizing: 'border-box',
    overflow: 'hidden',
  },
  cardTopRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: '18px',
    gap: '12px',
  },
  pillTag: {
    fontFamily: FONT_HEADING,
    fontSize: '11px',
    fontWeight: '700',
    color: '#165C3B',
    backgroundColor: '#EAF4EE',
    border: '1px solid #D5E8DC',
    padding: '5px 12px',
    borderRadius: '999px',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  authorHeader: {
    textAlign: 'right',
  },
  authorName: {
    fontFamily: FONT_HEADING,
    fontSize: '14px',
    fontWeight: '700',
    color: '#111827',
    display: 'block',
    letterSpacing: '-0.01em',
  },
  authorRole: {
    fontFamily: FONT_BODY,
    fontSize: '11.5px',
    fontWeight: '600',
    color: '#526359',
    display: 'block',
    marginTop: '2px',
  },
  authorIndustry: {
    fontFamily: FONT_BODY,
    fontSize: '11px',
    fontWeight: '500',
    color: '#7B8B82',
    display: 'block',
  },
  cardBodyRow: {
    display: 'grid',
    gridTemplateColumns: '1.25fr 1fr',
    gap: '20px',
    alignItems: 'center',
    flex: '1 1 auto',
    margin: '6px 0 18px 0',
  },
  quoteWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    justifyContent: 'center',
  },
  quoteIconBox: {
    marginBottom: '2px',
  },
  quoteText: {
    fontFamily: FONT_BODY,
    fontSize: '13px',
    lineHeight: '1.6',
    color: '#2C3A33',
    margin: 0,
    fontStyle: 'normal',
    fontWeight: '500',
  },
  authorPhotoWrap: {
    width: '100%',
    height: '190px',
    borderRadius: '20px',
    overflow: 'hidden',
    backgroundColor: '#EAEFE9',
    flexShrink: 0,
    border: '1px solid #DFE8E2',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
  },
  authorPhoto: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  paginationRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    paddingTop: '6px',
  },
  pagBtn: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    border: '1px solid #DCE6DF',
    backgroundColor: '#F3F7F4',
    color: '#17221B',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    padding: 0,
  },
  pagCounter: {
    fontFamily: FONT_HEADING,
    fontSize: '12.5px',
    fontWeight: '700',
    color: '#17221B',
    letterSpacing: '0.04em',
  },
};
