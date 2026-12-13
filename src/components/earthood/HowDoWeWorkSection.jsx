import React from 'react';
import { Link } from 'react-router-dom';

/**
 * HowDoWeWorkSection
 * Fully responsive and fluid layout:
 * - Fluid desktop sizing (1024px - 1920px+): Cards and connectors flex proportionally without breaking or overflowing
 * - SVG connectors use preserveAspectRatio="none" so arrow endpoints ALWAYS stay locked to text and badges at all browser sizes
 * - Smooth curved corners (22px) on all cards
 * - Circular pill CTA button ("GET FREE QUOTE")
 * - Clean responsive 2x2 grid on tablets (<= 1024px) and 1 column on mobile (<= 640px)
 */
export default function HowDoWeWorkSection({
  heading = 'HOW DO WE WORK',
  description = null,
  steps: customSteps = null,
  buttonText = 'GET FREE QUOTE',
  buttonLink = '/contact',
}) {
  const defaultSteps = [
    {
      num: 1,
      title: 'Meet Us',
      desc: 'The programming stage is filled with excitement and experience, begins from knowing clients & then exploring their tastes',
      image: '/showcase/work-step-1.jpg',
      fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80',
      alt: 'Client meeting and initial consultation handshake',
    },
    {
      num: 2,
      title: 'Planning',
      desc: 'Our team will assist you from start to finish. Everything will be thoroughly examined and discussed to clear up any doubts',
      image: '/showcase/work-step-2.jpg',
      fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
      alt: 'Architectural planning and technical drawings',
    },
    {
      num: 3,
      title: 'Budget',
      desc: 'We consider creating within a budget a craft in itself. Rest assured that the results will be beyond your expectations!',
      image: '/showcase/work-step-3.jpg',
      fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80',
      alt: 'Budget estimation and materials calculation',
    },
    {
      num: 4,
      title: 'Execution',
      desc: 'Our designers are on time for the big reveal! We focus on meeting deadlines with preciseness and responsibility',
      image: '/showcase/work-step-4.jpg',
      fallback: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80',
      alt: 'Completed interior execution and delivery',
    },
  ];

  const steps = (Array.isArray(customSteps) && customSteps.length > 0)
    ? customSteps.map((st, i) => ({
        ...defaultSteps[i % defaultSteps.length],
        ...st,
        image: st.image || defaultSteps[i % defaultSteps.length].image,
        fallback: st.fallback || defaultSteps[i % defaultSteps.length].fallback,
      }))
    : defaultSteps;
  return (
    <section style={styles.section} id="how-we-work" className="how-we-work-section">
      <style>{`
        .how-we-work-section {
          width: 100%;
          padding: 70px 0 95px 0;
          background-color: #FFFFFF;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          box-sizing: border-box;
          overflow: hidden;
        }
        .how-we-work-container {
          max-width: 1240px !important;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }
        .how-we-work-timeline {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          width: 100%;
          margin-bottom: 45px;
          flex-wrap: nowrap;
          gap: 4px;
        }
        .how-we-work-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1 1 0px;
          min-width: 180px;
          max-width: 235px;
        }
        .how-we-work-img-box {
          position: relative;
          width: 100%;
          height: 245px;
        }
        .how-we-work-connector {
          flex: 0 1 clamp(38px, 4.5vw, 75px);
          min-width: 35px;
          max-width: 80px;
          height: 405px;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }
        .how-we-work-connector svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }
        .how-we-work-text-top {
          margin-bottom: 25px;
          width: 100%;
          padding: 0 4px;
          height: 135px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          box-sizing: border-box;
        }
        .how-we-work-text-bottom {
          margin-top: 28px;
          width: 100%;
          padding: 0 4px;
          box-sizing: border-box;
        }
        @media (max-width: 1024px) {
          .how-we-work-timeline {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 36px 24px !important;
            max-width: 640px !important;
            margin: 0 auto 40px auto !important;
          }
          .how-we-work-connector {
            display: none !important;
          }
          .how-we-work-col {
            max-width: 100% !important;
            min-width: 0 !important;
            width: 100% !important;
          }
          .how-we-work-text-top {
            height: auto !important;
            min-height: 0 !important;
            margin-bottom: 16px !important;
          }
          .how-we-work-img-box {
            height: 220px !important;
          }
        }
        @media (max-width: 640px) {
          .how-we-work-timeline {
            grid-template-columns: 1fr !important;
            max-width: 320px !important;
          }
        }
      `}</style>

      <div className="how-we-work-container">
        {/* Section Heading */}
        <h2 style={styles.heading}>{heading}</h2>
        {description && (
          <p
            style={{
              fontSize: '15.5px',
              lineHeight: '1.65',
              color: '#4B5563',
              textAlign: 'center',
              maxWidth: '720px',
              margin: '-12px auto 40px auto',
            }}
          >
            {description}
          </p>
        )}

        {/* Steps Timeline Flex Container */}
        <div className="how-we-work-timeline">
          {/* ================= STEP 1 ================= */}
          <div className="how-we-work-col">
            {/* Image on Top */}
            <div className="how-we-work-img-box">
              <div style={styles.imageBackingLayer} />
              <img
                src={steps[0].image || '/showcase/work-step-1.jpg'}
                alt={steps[0].alt || steps[0].title}
                style={styles.stepImage}
                onError={(e) => {
                  e.currentTarget.src = steps[0].fallback || 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80';
                }}
              />
              {/* Badge 1 with white separation ring */}
              <div style={styles.badgeBottom}>
                <span style={styles.badgeNumber}>{steps[0].num || 1}</span>
              </div>
            </div>

            {/* Text Below */}
            <div className="how-we-work-text-bottom">
              <h3 style={styles.stepTitle}>{steps[0].title}</h3>
              <p style={styles.stepDesc}>{steps[0].desc}</p>
            </div>
          </div>

          {/* ================= CONNECTOR 1 -> 2 ================= */}
          <div className="how-we-work-connector">
            <svg
              viewBox="0 0 100 405"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="arrowTip1"
                  viewBox="0 0 10 10"
                  refX="6"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path
                    d="M 1 1.5 L 7 5 L 1 8.5"
                    fill="none"
                    stroke="#CFE7B5"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
              </defs>
              {/* Smooth S-curve swooping up directly to Planning text (y=58) */}
              <path
                d="M 2,242 C 32,242 68,76 98,58"
                stroke="#CFE7B5"
                strokeWidth="2"
                strokeDasharray="4 4"
                fill="none"
                markerEnd="url(#arrowTip1)"
              />
            </svg>
          </div>

          {/* ================= STEP 2 ================= */}
          <div className="how-we-work-col">
            {/* Text on Top */}
            <div className="how-we-work-text-top">
              <h3 style={styles.stepTitle}>{steps[1].title}</h3>
              <p style={styles.stepDesc}>{steps[1].desc}</p>
            </div>

            {/* Image Below */}
            <div className="how-we-work-img-box">
              {/* Badge 2 with white separation ring */}
              <div style={styles.badgeTop}>
                <span style={styles.badgeNumber}>{steps[1].num || 2}</span>
              </div>
              <div style={styles.imageBackingLayer} />
              <img
                src={steps[1].image || '/showcase/work-step-2.jpg'}
                alt={steps[1].alt || steps[1].title}
                style={styles.stepImage}
                onError={(e) => {
                  e.currentTarget.src = steps[1].fallback || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80';
                }}
              />
            </div>
          </div>

          {/* ================= CONNECTOR 2 -> 3 ================= */}
          <div className="how-we-work-connector">
            <svg
              viewBox="0 0 100 405"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="arrowTip2"
                  viewBox="0 0 10 10"
                  refX="6"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path
                    d="M 1 1.5 L 7 5 L 1 8.5"
                    fill="none"
                    stroke="#CFE7B5"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
              </defs>
              {/* Smooth S-curve swooping down and reaching directly to Design text (y=282) */}
              <path
                d="M 2,98 C 26,65 68,265 98,282"
                stroke="#CFE7B5"
                strokeWidth="2"
                strokeDasharray="4 4"
                fill="none"
                markerEnd="url(#arrowTip2)"
              />
            </svg>
          </div>

          {/* ================= STEP 3 ================= */}
          <div className="how-we-work-col">
            {/* Image on Top */}
            <div className="how-we-work-img-box">
              <div style={styles.imageBackingLayer} />
              <img
                src={steps[2].image || '/showcase/work-step-3.jpg'}
                alt={steps[2].alt || steps[2].title}
                style={styles.stepImage}
                onError={(e) => {
                  e.currentTarget.src = steps[2].fallback || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80';
                }}
              />
              {/* Badge 3 with white separation ring */}
              <div style={styles.badgeBottom}>
                <span style={styles.badgeNumber}>{steps[2].num || 3}</span>
              </div>
            </div>

            {/* Text Below */}
            <div className="how-we-work-text-bottom">
              <h3 style={styles.stepTitle}>{steps[2].title}</h3>
              <p style={styles.stepDesc}>{steps[2].desc}</p>
            </div>
          </div>

          {/* ================= CONNECTOR 3 -> 4 ================= */}
          <div className="how-we-work-connector">
            <svg
              viewBox="0 0 100 405"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="arrowTip3"
                  viewBox="0 0 10 10"
                  refX="6"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path
                    d="M 1 1.5 L 7 5 L 1 8.5"
                    fill="none"
                    stroke="#CFE7B5"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
              </defs>
              {/* Smooth S-curve swooping up directly to Execution text (y=58) */}
              <path
                d="M 2,242 C 32,242 68,76 98,58"
                stroke="#CFE7B5"
                strokeWidth="2"
                strokeDasharray="4 4"
                fill="none"
                markerEnd="url(#arrowTip3)"
              />
            </svg>
          </div>

          {/* ================= STEP 4 ================= */}
          <div className="how-we-work-col">
            {/* Text on Top */}
            <div className="how-we-work-text-top">
              <h3 style={styles.stepTitle}>{steps[3].title}</h3>
              <p style={styles.stepDesc}>{steps[3].desc}</p>
            </div>

            {/* Image Below */}
            <div className="how-we-work-img-box">
              {/* Badge 4 with white separation ring */}
              <div style={styles.badgeTop}>
                <span style={styles.badgeNumber}>{steps[3].num || 4}</span>
              </div>
              <div style={styles.imageBackingLayer} />
              <img
                src={steps[3].image || '/showcase/work-step-4.jpg'}
                alt={steps[3].alt || steps[3].title}
                style={styles.stepImage}
                onError={(e) => {
                  e.currentTarget.src = steps[3].fallback || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80';
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Circular Pill CTA Button */}
        <div style={styles.btnRow}>
          <Link to={buttonLink} style={styles.pillCtaBtn}>
            <span>{buttonText}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    width: '100%',
    padding: '70px 0 95px 0',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    boxSizing: 'border-box',
    overflow: 'hidden',
  },
  heading: {
    fontFamily: '"Playfair Display", "Times New Roman", Georgia, serif',
    fontSize: 'clamp(32px, 3.5vw, 44px)',
    fontWeight: '700',
    color: '#111111',
    letterSpacing: '0.04em',
    textAlign: 'center',
    margin: '0 0 50px 0',
    textTransform: 'uppercase',
  },

  /* Image Backing and Image - Fluid with smooth curved edges */
  imageBackingLayer: {
    position: 'absolute',
    inset: '-2px',
    backgroundColor: '#E3EAE4',
    borderRadius: '24px',
    zIndex: 1,
  },
  stepImage: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    borderRadius: '22px',
    backgroundColor: '#F5F5F5',
    boxShadow: '0 8px 24px rgba(18, 61, 43, 0.08)',
  },

  /* Badges with white circular ring separating from image */
  badgeBottom: {
    position: 'absolute',
    bottom: '-22px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 10,
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    backgroundColor: '#CFE7B5',
    border: '5px solid #FFFFFF', // Thick white separation ring
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
  },
  badgeTop: {
    position: 'absolute',
    top: '-22px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 10,
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    backgroundColor: '#CFE7B5',
    border: '5px solid #FFFFFF', // Thick white separation ring
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
  },
  badgeNumber: {
    color: '#123D2E',
    fontWeight: '700',
    fontSize: '16px',
    lineHeight: 1,
  },

  stepTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#17221B',
    margin: '0 0 8px 0',
    letterSpacing: '-0.01em',
  },
  stepDesc: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#555555',
    margin: 0,
    fontWeight: '400',
  },

  /* Bottom Circular Pill CTA Button */
  btnRow: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '38px',
  },
  pillCtaBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '15px 46px',
    backgroundColor: '#123D2B',
    color: '#FFFFFF',
    fontWeight: '750',
    fontSize: '14.5px',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    textDecoration: 'none',
    borderRadius: '9999px',
    boxShadow: '0 6px 20px rgba(18, 61, 43, 0.28)',
    transition: 'transform 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease',
  },
};
