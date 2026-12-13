import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronUp, ChevronDown, ArrowDown, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * AgriculturalSuccessSection
 * Precision recreation matching reference screenshot (media_1791730071800.png):
 * - Top Row: Large centered title "What Is Our Success?" with editorial italic "Learn More →"
 * - Left Card:
 *     * Hand holding fresh bunch of carrots with lush feathery tops (/carrots-harvest.jpg)
 *     * Vertical grey pill accent on the left behind foliage
 *     * Organic sculpted white headline backing hugging multi-line typography & lime-outlined "Agricultural" pill
 *     * Floating pill badges top-right: "alw/ Fresh food" with honey icon & "2023/ New harvest"
 *     * Lower-left white stat card: "120 tons", segmented green-yellow-red capsule bar with "%", and description:
 *       "of green crops per month thanks to the vertical farms"
 *     * Controls: Salmon circular plus button, dark green chevron capsule (^ v), white circular down arrow button
 * - Right Lime Panel:
 *     * Vibrant electric lime background (#D2F824) with scattered pale decorative dots
 *     * Sculpted white smartphone silhouette with symmetrical ears and concave top notch
 *     * Title: "Innovations In Vertical Farming!" + 4-segment interactive slider with animated lime marker
 *     * Functional 4-slide carousel with auto-play, pause on hover, chevron controls, and direct tab clicking
 */
export default function AgriculturalSuccessSection() {
  const [activeSlide, setActiveSlide] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  // 4 Slides for Vertical Farming Innovations
  const slides = [
    {
      id: 'sustainable-yield',
      cardA: {
        header: ['Zero Chemical', 'Runoff Controls'],
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80',
        fallback: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80',
        alt: 'Crisp organic leafy greens',
        btnText: 'Explore',
        btnLink: '/services/agriculture-fpo',
        footer: ['100% Bio-Secure', 'Cultivation'],
        bg: '#6E94F8',
        shadow: '0 8px 22px rgba(110, 148, 248, 0.35)',
      },
      cardB: {
        header: ['Precision Nutrient', 'Dosing Pumps'],
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&auto=format&fit=crop&q=80',
        fallback: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&auto=format&fit=crop&q=80',
        alt: 'Agricultural telemetry and sensors',
        btnText: 'More',
        btnLink: '/services/agriculture-fpo',
        footer: ['90% Fertilizer', 'Efficiency Rate'],
        bg: '#0E3B29',
        shadow: '0 8px 22px rgba(14, 59, 41, 0.35)',
      },
    },
    {
      id: 'default-apples-asparagus',
      cardA: {
        header: ['Less Water', 'And Pesticides'],
        image: '/green-apples.jpg',
        fallback: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop&q=80',
        alt: 'Fresh yellow-green apples in crate',
        btnText: 'Explore',
        btnLink: '/services/agriculture-fpo',
        footer: ['More Yield', 'All Year Around'],
        bg: '#82A2FF',
        shadow: '0 8px 22px rgba(130, 162, 255, 0.35)',
      },
      cardB: {
        header: ['Minimum', 'Space Usage'],
        image: '/asparagus.jpg',
        fallback: 'https://images.unsplash.com/photo-1515471204530-d16b74431cb3?w=600&auto=format&fit=crop&q=80',
        alt: 'Fresh green asparagus shoots in dish',
        btnText: 'More',
        btnLink: '/services/agriculture-fpo',
        footer: ['Maximum', 'Harvest In 2023'],
        bg: '#0F442F',
        shadow: '0 8px 22px rgba(15, 68, 47, 0.35)',
      },
    },
    {
      id: 'climate-led',
      cardA: {
        header: ['Dynamic LED', 'Light Recipes'],
        image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&auto=format&fit=crop&q=80',
        fallback: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&auto=format&fit=crop&q=80',
        alt: 'Controlled agricultural LED lighting',
        btnText: 'Explore',
        btnLink: '/services/agriculture-fpo',
        footer: ['Accelerated', 'Growth Cycles'],
        bg: '#5A86F5',
        shadow: '0 8px 22px rgba(90, 134, 245, 0.35)',
      },
      cardB: {
        header: ['Closed-Loop', 'Water Recirculation'],
        image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&auto=format&fit=crop&q=80',
        fallback: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&auto=format&fit=crop&q=80',
        alt: 'Hydroponic crop troughs',
        btnText: 'More',
        btnLink: '/services/agriculture-fpo',
        footer: ['95% Recycled', 'Water Footprint'],
        bg: '#145239',
        shadow: '0 8px 22px rgba(20, 82, 57, 0.35)',
      },
    },
    {
      id: 'urban-distribution',
      cardA: {
        header: ['Hyper-Local', 'Urban Hubs'],
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=600&auto=format&fit=crop&q=80',
        fallback: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=600&auto=format&fit=crop&q=80',
        alt: 'Fresh harvest produce display',
        btnText: 'Explore',
        btnLink: '/services/agriculture-fpo',
        footer: ['Zero Food', 'Transport Miles'],
        bg: '#799CF8',
        shadow: '0 8px 22px rgba(121, 156, 248, 0.35)',
      },
      cardB: {
        header: ['365-Day', 'Harvest Supply'],
        image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=600&auto=format&fit=crop&q=80',
        fallback: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=600&auto=format&fit=crop&q=80',
        alt: 'Greenhouse vegetable cultivation',
        btnText: 'More',
        btnLink: '/services/agriculture-fpo',
        footer: ['Climate Resilient', 'Yield Security'],
        bg: '#16573E',
        shadow: '0 8px 22px rgba(22, 87, 62, 0.35)',
      },
    },
  ];

  // Auto-advance slider every 4.8s unless hovered
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [isHovered, slides.length]);

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Precise triangle pointer pixel offsets under the 4 segments: -66px, -22px, +22px, +66px
  const arrowOffsets = [-66, -22, 22, 66];
  const currentSlide = slides[activeSlide];
  return (
    <section style={styles.section} id="agricultural-success">
      {/* Scoped CSS for Slide Fade In */}
      <style>{`
        @keyframes agSuccessSlideFade {
          from {
            opacity: 0.35;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .ag-slide-fade {
          animation: agSuccessSlideFade 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media (max-width: 960px) {
          .ag-agri-showcase-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .ag-agri-heading-row {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 14px !important;
          }
          .ag-agri-heading-row h2 {
            font-size: 28px !important;
          }
          .ag-agri-left-card, .ag-agri-right-card {
            min-height: auto !important;
            padding: 16px !important;
            border-radius: 24px !important;
          }
        }
      `}</style>
      <div style={styles.container}>
        {/* Top Centered Heading Row */}
        <div style={styles.headingRow} className="ag-agri-heading-row">
          <div style={styles.headingSpacer} />
          <h2 style={styles.mainHeading}>What Is Our Success?</h2>
          <div style={styles.learnMoreWrap}>
            <Link to="/services/agriculture-fpo" style={styles.learnMoreLink}>
              <span>Learn More</span>
              <ArrowRight size={15} style={styles.learnMoreIcon} />
            </Link>
          </div>
        </div>

        {/* 2-Column Showcase Grid */}
        <div style={styles.showcaseGrid} className="ag-agri-showcase-grid">
          {/* ================= LEFT CARD: AGRICULTURAL PRODUCTION ================= */}
          <div style={styles.leftCard} className="ag-agri-left-card">
            {/* Background Photographic Image (Hand holding fresh carrots with leafy greens) */}
            <img
              src="/carrots-harvest.jpg"
              alt="Freshly harvested carrots held in hand"
              style={styles.bgImage}
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=1000&auto=format&fit=crop&q=80';
              }}
            />

            {/* Left Vertical Grey Pill Accent (visible behind the foliage on the left) */}
            <div style={styles.leftGreyAccentPill} />

            {/* Upper-Left Organic Sculpted Cutout Card */}
            <div style={styles.headlineWrapper}>
              <svg
                viewBox="0 0 350 200"
                preserveAspectRatio="none"
                style={styles.headlineSvgBg}
              >
                <path
                  d="M 0,0 
                     L 294,0 
                     C 318,0 334,14 334,36 
                     L 334,54 
                     C 334,74 318,84 296,88 
                     C 278,91 268,102 268,120 
                     L 268,142 
                     C 268,164 252,178 228,182 
                     C 216,184 208,192 208,200 
                     L 0,200 
                     Z"
                  fill="#FFFFFF"
                />
              </svg>

              {/* Headline Typography */}
              <div style={styles.headlineTextContent}>
                <h3 style={styles.cardHeadline}>
                  <span style={styles.headlineLine1}>New Opportunities</span>
                  <span style={styles.headlineLine2}>
                    For <span style={styles.pillHighlight}>Agricultural</span>
                  </span>
                  <span style={styles.headlineLine3}>Production</span>
                </h3>
              </div>
            </div>

            {/* Upper-Right Floating Pill Badges */}
            <div style={styles.topRightBadges}>
              <div style={styles.floatingBadge}>
                <span style={styles.produceIconCircle}>🍯</span>
                <span style={styles.badgeText}>alw/ Fresh food</span>
              </div>
              <div style={styles.floatingBadge}>
                <span style={styles.badgeText}>2023/ New harvest</span>
              </div>
            </div>

            {/* Bottom Floating Area */}
            <div style={styles.bottomControlsRow}>
              {/* Lower-Left White Statistic Card */}
              <div style={styles.statCard}>
                <div style={styles.statValue}>
                  120 <span style={styles.statUnit}>tons</span>
                </div>

                {/* Segmented Progress Indicator (capsule dots transitioning from green to orange to red) */}
                <div style={styles.segmentedProgress}>
                  {[...Array(14)].map((_, i) => {
                    let dotColor = '#AADB32';
                    if (i === 11 || i === 12) dotColor = '#F2B850';
                    if (i === 13) dotColor = '#E85D45';
                    return (
                      <span
                        key={i}
                        style={{
                          ...styles.progressDot,
                          backgroundColor: dotColor,
                        }}
                      />
                    );
                  })}
                  <span style={styles.progressPct}>%</span>
                </div>

                <p style={styles.statDescription}>
                  of green crops per month<br />
                  thanks to the vertical farms
                </p>
              </div>

              {/* Action Buttons Cluster (Plus button + Vertical capsule control for previous/next slide) */}
              <div style={styles.buttonCluster}>
                <button
                  type="button"
                  style={styles.coralPlusBtn}
                  onClick={handleNext}
                  title="Next innovation slide"
                  aria-label="Next innovation slide"
                >
                  <Plus size={16} color="#ffffff" strokeWidth={2.5} />
                </button>

                <div style={styles.capsuleBtn}>
                  <button
                    type="button"
                    onClick={handlePrev}
                    style={styles.capsuleNavBtn}
                    title="Previous innovation slide"
                    aria-label="Previous slide"
                  >
                    <ChevronUp size={14} color="#C4EBD5" strokeWidth={2.5} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    style={styles.capsuleNavBtn}
                    title="Next innovation slide"
                    aria-label="Next slide"
                  >
                    <ChevronDown size={14} color="#C4EBD5" strokeWidth={2.5} />
                  </button>
                </div>
              </div>

              {/* Lower-Right Down-Arrow Pill Button */}
              <button
                type="button"
                style={styles.downBtn}
                title="Scroll down"
                aria-label="Scroll down"
              >
                <ArrowDown size={17} color="#222222" strokeWidth={2.2} />
              </button>
            </div>
          </div>

          {/* ================= RIGHT PANEL: LIME INNOVATION PANEL ================= */}
          <div
            className="ag-agri-right-card"
            style={styles.rightPanel}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Subtle decorative background floating polka dots matching reference */}
            <div style={{ ...styles.bgBubble, top: '9%', left: '33%', width: 10, height: 10 }} />
            <div style={{ ...styles.bgBubble, top: '23%', right: '10%', width: 14, height: 14 }} />
            <div style={{ ...styles.bgBubble, top: '44%', left: '8%', width: 14, height: 14 }} />
            <div style={{ ...styles.bgBubble, bottom: '20%', left: '4%', width: 9, height: 9 }} />
            <div style={{ ...styles.bgBubble, top: '65%', right: '8%', width: 14, height: 14 }} />
            <div style={{ ...styles.bgBubble, bottom: '8%', left: '8%', width: 9, height: 9 }} />

            {/* Centered Sculpted White Smartphone Silhouette Panel */}
            <div style={styles.sculptedPhoneWrap}>
              {/* Scalable SVG Silhouette with smooth ears and top concave notch */}
              <svg
                viewBox="0 0 390 510"
                preserveAspectRatio="none"
                style={styles.sculptedSvgBg}
              >
                <path
                  d="M 0,60 
                     C 0,26 24,0 60,0 
                     L 92,0 
                     C 118,0 132,30 156,30 
                     L 234,30 
                     C 258,30 272,0 298,0 
                     L 330,0 
                     C 366,0 390,26 390,60 
                     L 390,455 
                     C 390,488 366,510 330,510 
                     L 60,510 
                     C 24,510 0,488 0,455 
                     Z"
                  fill="#FFFFFF"
                />
              </svg>

              {/* Inner Content */}
              <div style={styles.sculptedPhoneContent}>
                {/* Title */}
                <h3 style={styles.insetHeading}>
                  Innovations In<br />
                  Vertical Farming!
                </h3>

                {/* Segmented Horizontal Progress Indicator with Lime Triangle Marker */}
                <div style={styles.tabProgressWrap}>
                  <div style={styles.tabProgressSegments}>
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveSlide(i)}
                        title={`Slide ${i + 1}`}
                        aria-label={`Slide ${i + 1}`}
                        style={{
                          ...styles.segmentBar,
                          backgroundColor: i === activeSlide ? '#17221B' : '#E0E5E1',
                        }}
                      />
                    ))}
                  </div>

                  {/* Downward pointing lime marker smoothly tracking active segment */}
                  <div
                    style={{
                      ...styles.playArrowWrap,
                      transform: `translateX(${arrowOffsets[activeSlide]}px)`,
                    }}
                  >
                    <div style={styles.playArrow} />
                  </div>
                </div>

                {/* Two Overlapping Cards in the Foreground */}
                <div
                  key={activeSlide}
                  style={styles.cardsOverlapContainer}
                  className="ag-slide-fade"
                >
                  {/* ---------------- CARD A ---------------- */}
                  <div
                    style={{
                      ...styles.cardBlue,
                      backgroundColor: currentSlide.cardA.bg,
                      boxShadow: currentSlide.cardA.shadow,
                    }}
                  >
                    <div style={styles.cardHeaderBlue}>
                      <span>{currentSlide.cardA.header[0]}</span>
                      <span>{currentSlide.cardA.header[1]}</span>
                    </div>

                    <div style={styles.produceImageWrapBlue}>
                      <img
                        src={currentSlide.cardA.image}
                        alt={currentSlide.cardA.alt}
                        style={styles.produceImage}
                        onError={(e) => {
                          e.currentTarget.src = currentSlide.cardA.fallback;
                        }}
                      />
                    </div>

                    <div style={styles.cardFooterRow}>
                      <Link to={currentSlide.cardA.btnLink} style={styles.pillActionBtn}>
                        <span>{currentSlide.cardA.btnText}</span>
                        <span style={styles.bulletDot}>•</span>
                      </Link>
                    </div>

                    <div style={styles.cardBottomCaptionBlue}>
                      <span>{currentSlide.cardA.footer[0]}</span>
                      <span>{currentSlide.cardA.footer[1]}</span>
                    </div>
                  </div>

                  {/* ---------------- CARD B ---------------- */}
                  <div
                    style={{
                      ...styles.cardForest,
                      backgroundColor: currentSlide.cardB.bg,
                      boxShadow: currentSlide.cardB.shadow,
                    }}
                  >
                    <div style={styles.cardHeaderForest}>
                      <span>{currentSlide.cardB.header[0]}</span>
                      <span>{currentSlide.cardB.header[1]}</span>
                    </div>

                    <div style={styles.moreBtnRow}>
                      <Link to={currentSlide.cardB.btnLink} style={styles.moreActionBtn}>
                        <span>{currentSlide.cardB.btnText}</span>
                        <span style={styles.bulletDotDark}>•</span>
                      </Link>
                    </div>

                    <div style={styles.produceImageWrapForest}>
                      <img
                        src={currentSlide.cardB.image}
                        alt={currentSlide.cardB.alt}
                        style={styles.produceImage}
                        onError={(e) => {
                          e.currentTarget.src = currentSlide.cardB.fallback;
                        }}
                      />
                    </div>

                    <div style={styles.cardBottomCaptionForest}>
                      <span>{currentSlide.cardB.footer[0]}</span>
                      <span>{currentSlide.cardB.footer[1]}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '80px 5%',
    backgroundColor: '#FAFBF8',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },

  /* Top Heading Row */
  headingRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '38px',
    position: 'relative',
    flexWrap: 'wrap',
    gap: '16px',
  },
  headingSpacer: {
    width: '110px',
    display: 'none',
  },
  mainHeading: {
    fontSize: 'clamp(32px, 3.8vw, 44px)',
    fontWeight: '700',
    color: '#17221B',
    letterSpacing: '-0.025em',
    margin: '0 auto',
    textAlign: 'center',
  },
  learnMoreWrap: {
    marginLeft: 'auto',
  },
  learnMoreLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '15px',
    fontStyle: 'italic',
    fontWeight: '500',
    color: '#17221B',
    textDecoration: 'none',
    transition: 'transform 0.2s ease, color 0.2s ease',
  },
  learnMoreIcon: {
    transition: 'transform 0.2s ease',
    fontStyle: 'normal',
  },

  /* Showcase 2-Column Grid */
  showcaseGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
    gap: '30px',
    alignItems: 'stretch',
  },

  /* ================= LEFT CARD STYLING ================= */
  leftCard: {
    position: 'relative',
    borderRadius: '36px',
    overflow: 'hidden',
    minHeight: '580px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '24px',
    boxShadow: '0 12px 36px rgba(18, 61, 43, 0.05)',
    backgroundColor: '#E6ECE7',
  },
  bgImage: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 35%', // Perfectly frames hand holding carrot stems with feathery greens above and carrots below
    zIndex: 1,
  },
  leftGreyAccentPill: {
    position: 'absolute',
    top: '150px',
    left: '14px',
    width: '26px',
    height: '240px',
    borderRadius: '999px',
    backgroundColor: 'rgba(202, 210, 203, 0.85)',
    zIndex: 2,
    pointerEvents: 'none',
  },

  /* Organic sculpted cutout headline container */
  headlineWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 10,
    width: '335px',
    height: '200px',
    filter: 'drop-shadow(0 6px 20px rgba(0, 0, 0, 0.04))',
  },
  headlineSvgBg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
  headlineTextContent: {
    position: 'relative',
    zIndex: 2,
    padding: '24px 22px 18px 24px',
  },
  cardHeadline: {
    margin: 0,
    color: '#17221B',
    lineHeight: '1.24',
    letterSpacing: '-0.02em',
    display: 'flex',
    flexDirection: 'column',
  },
  headlineLine1: {
    fontSize: '25px',
    fontWeight: '600',
    color: '#17221B',
  },
  headlineLine2: {
    fontSize: '25px',
    fontWeight: '600',
    color: '#17221B',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginTop: '3px',
  },
  headlineLine3: {
    fontSize: '25px',
    fontWeight: '600',
    color: '#17221B',
    marginTop: '3px',
  },
  pillHighlight: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1px 12px',
    borderRadius: '999px',
    border: '1.5px solid #C5EE46',
    backgroundColor: 'transparent',
    fontSize: '23px',
    fontWeight: '600',
    color: '#17221B',
  },

  /* Floating pill badges */
  topRightBadges: {
    position: 'absolute',
    top: '24px',
    right: '24px',
    zIndex: 10,
    display: 'flex',
    flexDirection: 'column',
    gap: '9px',
    alignItems: 'flex-end',
  },
  floatingBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(8px)',
    padding: '6px 14px 6px 12px',
    borderRadius: '999px',
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
  },
  produceIconCircle: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    backgroundColor: '#F8D88A',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    lineHeight: 1,
  },
  badgeText: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#222222',
    letterSpacing: '-0.01em',
  },

  /* Bottom Controls Row */
  bottomControlsRow: {
    position: 'relative',
    zIndex: 10,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    width: '100%',
    gap: '12px',
    marginTop: 'auto',
  },

  /* White Stat Card */
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    padding: '18px 22px',
    maxWidth: '245px',
    boxShadow: '0 12px 28px rgba(0,0,0,0.08)',
  },
  statValue: {
    fontSize: '34px',
    fontWeight: '700',
    color: '#17221B',
    lineHeight: '1',
    marginBottom: '8px',
  },
  statUnit: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#222222',
  },
  segmentedProgress: {
    display: 'flex',
    alignItems: 'center',
    gap: '3px',
    marginBottom: '10px',
  },
  progressDot: {
    width: '7px',
    height: '4px',
    borderRadius: '2px',
    display: 'inline-block',
  },
  progressPct: {
    fontSize: '10px',
    fontWeight: '700',
    color: '#E85D45',
    marginLeft: '3px',
  },
  statDescription: {
    fontSize: '11px',
    lineHeight: '1.35',
    color: '#555555',
    margin: 0,
    fontWeight: '500',
  },

  /* Button Cluster */
  buttonCluster: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    alignItems: 'center',
    marginLeft: '6px',
    marginRight: 'auto',
  },
  coralPlusBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#EEA18E',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(238, 161, 142, 0.4)',
    transition: 'transform 0.15s ease',
  },
  capsuleBtn: {
    width: '36px',
    height: '64px',
    borderRadius: '999px',
    backgroundColor: '#0E4933',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 14px rgba(14, 73, 51, 0.3)',
  },
  capsuleNavBtn: {
    background: 'none',
    border: 'none',
    padding: '4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'transform 0.15s ease',
  },
  downBtn: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
    transition: 'transform 0.15s ease',
  },

  /* ================= RIGHT PANEL STYLING ================= */
  rightPanel: {
    position: 'relative',
    backgroundColor: '#D2F824', // Exact electric lime matching reference
    borderRadius: '36px',
    padding: '28px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    boxShadow: '0 12px 36px rgba(18, 61, 43, 0.05)',
    minHeight: '580px',
  },
  bgBubble: {
    position: 'absolute',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.65)',
    pointerEvents: 'none',
  },

  /* Sculpted Smartphone Wrap */
  sculptedPhoneWrap: {
    position: 'relative',
    width: '100%',
    maxWidth: '430px',
    height: '525px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    filter: 'drop-shadow(0 14px 34px rgba(0, 0, 0, 0.06))',
  },
  sculptedSvgBg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
  sculptedPhoneContent: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '30px 18px 20px 18px',
  },
  insetHeading: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#17221B',
    textAlign: 'center',
    lineHeight: '1.25',
    margin: '0 0 14px 0',
    letterSpacing: '-0.015em',
  },

  /* Tab Progress Indicator */
  tabProgressWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '18px',
    width: '170px',
  },
  tabProgressSegments: {
    display: 'flex',
    gap: '6px',
    width: '100%',
  },
  segmentBar: {
    height: '3px',
    flex: 1,
    borderRadius: '999px',
    backgroundColor: '#E0E5E1',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    transition: 'background-color 0.25s ease',
  },
  playArrowWrap: {
    marginTop: '3px',
    display: 'flex',
    justifyContent: 'center',
    transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  playArrow: {
    width: 0,
    height: 0,
    borderLeft: '4.5px solid transparent',
    borderRight: '4.5px solid transparent',
    borderTop: '6px solid #D2F824', // Downward pointing lime triangle marker matching reference
  },

  /* Overlapping Cards Container */
  cardsOverlapContainer: {
    display: 'flex',
    gap: '14px',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'stretch',
    marginTop: 'auto',
  },

  /* Card A: Soft Blue (Water & Pesticides) */
  cardBlue: {
    backgroundColor: '#82A2FF',
    borderRadius: '22px',
    padding: '16px 14px 14px 14px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    color: '#FFFFFF',
    minHeight: '290px',
    boxShadow: '0 8px 22px rgba(130, 162, 255, 0.35)',
  },
  cardHeaderBlue: {
    display: 'flex',
    flexDirection: 'column',
    fontSize: '13.5px',
    fontWeight: '600',
    lineHeight: '1.2',
    color: '#FFFFFF',
    marginBottom: '8px',
  },
  produceImageWrapBlue: {
    width: '100%',
    height: '112px',
    borderRadius: '14px',
    overflow: 'hidden',
    marginBottom: '8px',
  },
  produceImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  cardFooterRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: '4px',
  },
  pillActionBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    backgroundColor: '#FFFFFF',
    color: '#17221B',
    padding: '3px 11px',
    borderRadius: '999px',
    fontSize: '11px',
    fontWeight: '600',
    textDecoration: 'none',
  },
  bulletDot: {
    fontSize: '13px',
    color: '#17221B',
  },
  cardBottomCaptionBlue: {
    display: 'flex',
    flexDirection: 'column',
    fontSize: '12.5px',
    fontWeight: '550',
    lineHeight: '1.2',
    color: '#FFFFFF',
  },

  /* Card B: Deep Forest (Minimum Space Usage) */
  cardForest: {
    backgroundColor: '#0C4E33',
    borderRadius: '22px',
    padding: '16px 14px 14px 14px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    color: '#FFFFFF',
    minHeight: '290px',
    boxShadow: '0 8px 22px rgba(12, 78, 51, 0.35)',
  },
  cardHeaderForest: {
    display: 'flex',
    flexDirection: 'column',
    fontSize: '13.5px',
    fontWeight: '600',
    lineHeight: '1.2',
    color: '#FFFFFF',
    marginBottom: '6px',
  },
  moreBtnRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: '8px',
  },
  moreActionBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    backgroundColor: '#FFFFFF',
    color: '#0C4E33',
    padding: '3px 11px',
    borderRadius: '999px',
    fontSize: '11px',
    fontWeight: '600',
    textDecoration: 'none',
  },
  bulletDotDark: {
    fontSize: '13px',
    color: '#0C4E33',
  },
  produceImageWrapForest: {
    width: '100%',
    height: '102px',
    borderRadius: '14px',
    overflow: 'hidden',
    marginBottom: '6px',
  },
  cardBottomCaptionForest: {
    display: 'flex',
    flexDirection: 'column',
    fontSize: '12.5px',
    fontWeight: '550',
    lineHeight: '1.2',
    color: '#FFFFFF',
  },
};
