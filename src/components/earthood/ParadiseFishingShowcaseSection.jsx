import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Search, ArrowRight } from 'lucide-react';
import PageBreadcrumb from '../common/PageBreadcrumb';

const TRENDING_TAGS = [
  'ClimateAction',
  'CarbonCredits',
  'SustainableAgriculture',
  'CleanEnergy',
];

/**
 * ClimateInsightsShowcaseSection (Section 01)
 * Climate Knowledge & Insights Showcase Header
 */

const HERO_SLIDES = [
  {
    id: 1,
    image: '/images/forest_aerial_road.jpg',
    title: 'Carbon Markets & Ecosystem Restoration',
    tags: ['CARBON', 'CLIMATE', 'ESG', 'SUSTAINABILITY'],
  },
  {
    id: 2,
    image: '/images/wind_turbines_landscape.jpg',
    title: 'Renewable Energy & Clean Decarbonization',
    tags: ['CLEANENERGY', 'NETZERO', 'EMISSIONS', 'CLIMATE'],
  },
  {
    id: 3,
    image: '/images/nature_terrace.jpg',
    title: 'Nature-Based Solutions & Biodiversity',
    tags: ['NATUREBASED', 'BIODIVERSITY', 'FORESTRY', 'SOIL'],
  },
];

const THUMBNAILS = [
  {
    id: 1,
    src: '/images/forest_aerial_road.jpg',
    alt: 'Forest carbon project canopy',
  },
  {
    id: 2,
    src: '/images/wind_turbines_landscape.jpg',
    alt: 'Renewable wind energy installation',
  },
  {
    id: 3,
    src: '/images/nature_terrace.jpg',
    alt: 'Ecosystem restoration landscape',
  },
];

const EMPOWER_STEPS = [
  {
    id: 1,
    subtitle: 'Understanding carbon\nmarkets and credits',
    desc: 'Explore methodologies, registry requirements, and project validation frameworks that ensure high-integrity carbon credits and verifiable additionality.',
    image: '/images/solar_wind_island.jpg',
    alt: 'Renewable energy infrastructure',
  },
  {
    id: 2,
    subtitle: 'Strengthening corporate\nESG & GHG accounting',
    desc: 'Learn how accurate Scope 1, Scope 2, and Scope 3 greenhouse gas accounting and transparent disclosure build lasting stakeholder and regulator confidence.',
    image: '/showcase/s1-laptop-data.jpg',
    alt: 'Emissions data reporting analysis',
  },
  {
    id: 3,
    subtitle: 'Scaling nature-based\nclimate solutions',
    desc: 'Discover how forest conservation, agroforestry, and biodiversity corridors drive durable atmospheric carbon removals alongside vital community benefits.',
    image: '/images/nature_terrace.jpg',
    alt: 'Nature restoration landscape',
  },
];

const FLIP_CARDS = [
  {
    id: 1,
    avatar: '/showcase/avatar-1.jpg',
    text: (
      <>
        <strong>Rigorous carbon assessment ↑</strong> and verifiable data form the bedrock of{' '}
        <strong>credible</strong> global climate action
      </>
    ),
  },
  {
    id: 2,
    avatar: '/showcase/avatar-2.jpg',
    text: (
      <>
        <strong>Integrating scientific frameworks ↑</strong> with practical sustainability{' '}
        <strong>accelerates</strong> genuine net-zero transitions
      </>
    ),
  },
  {
    id: 3,
    avatar: '/showcase/avatar-3.jpg',
    text: (
      <>
        <strong>Transparent GHG accounting ↑</strong> empowers organizations to turn{' '}
        <strong>environmental goals</strong> into measurable progress
      </>
    ),
  },
];

export default function ParadiseFishingShowcaseSection({
  searchQuery,
  setSearchQuery,
  onTrendingClick,
  onSearchSubmit,
  badge,
  eyebrow,
  heading,
  subheading,
  subtext,
  ratingCount,
  ratingLabel,
  score,
  reviewsLabel,
  trendingTags,
  inspirationTitle,
  inspirationDesc,
  inspirationText,
}) {
  const [activeSlide, setActiveSlide] = useState(1);
  const [empowerStep, setEmpowerStep] = useState(1);
  const [flipIndex, setFlipIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [internalSearch, setInternalSearch] = useState('');

  const searchValue = searchQuery !== undefined ? searchQuery : internalSearch;

  const handleSearchChange = (val) => {
    setInternalSearch(val);
    if (setSearchQuery) setSearchQuery(val);
  };

  const handleTagClick = (tag) => {
    if (onTrendingClick) {
      onTrendingClick(tag);
    } else {
      setInternalSearch(tag);
      if (setSearchQuery) setSearchQuery(tag);
      const el = document.getElementById('latest-insights-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Continuous forward card-flip timer (cycles every 3.8 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => {
        setFlipIndex(prev => (prev + 1) % FLIP_CARDS.length);
        setIsFlipping(false);
      }, 500);
    }, 3800);

    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = () => {
    setActiveSlide(prev => (prev === 1 ? HERO_SLIDES.length : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide(prev => (prev === HERO_SLIDES.length ? 1 : prev + 1));
  };

  const handlePrevEmpower = () => {
    setEmpowerStep(prev => (prev === 1 ? EMPOWER_STEPS.length : prev - 1));
  };

  const handleNextEmpower = () => {
    setEmpowerStep(prev => (prev === EMPOWER_STEPS.length ? 1 : prev + 1));
  };

  const currentHero = HERO_SLIDES.find(s => s.id === activeSlide) || HERO_SLIDES[0];
  const currentEmpower = EMPOWER_STEPS.find(s => s.id === empowerStep) || EMPOWER_STEPS[0];
  const currentFlipCard = FLIP_CARDS[flipIndex];
  const nextFlipCard = FLIP_CARDS[(flipIndex + 1) % FLIP_CARDS.length];

  return (
    <section style={styles.section} id="climate-insights-hero" className="paradise-section">
      {/* Keyframe styles injected inline for continuous 60fps orbit and 3D card flip */}
      <style>{`
        @keyframes orbitContinuous {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes orbitPulseDot {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(17, 24, 39, 0.4);
          }
          50% {
            transform: scale(1.3);
            box-shadow: 0 0 0 6px rgba(17, 24, 39, 0.12);
          }
        }
        @keyframes cardFlipForward {
          0% {
            transform: perspective(700px) rotateX(0deg) translateY(0);
            opacity: 1;
          }
          45% {
            transform: perspective(700px) rotateX(75deg) translateY(-14px) scale(0.96);
            opacity: 0.3;
          }
          55% {
            transform: perspective(700px) rotateX(-75deg) translateY(14px) scale(0.96);
            opacity: 0.3;
          }
          100% {
            transform: perspective(700px) rotateX(0deg) translateY(0);
            opacity: 1;
          }
        }
        .paradise-orbit-ring {
          animation: orbitContinuous 12s linear infinite;
        }
        .paradise-orbit-satellite {
          animation: orbitPulseDot 2.4s ease-in-out infinite;
        }
        .paradise-flip-card-active {
          animation: cardFlipForward 0.52s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .paradise-thumb-card {
          transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
        }
        .paradise-thumb-card:hover {
          transform: translateY(-3px) scale(1.04);
        }
        .paradise-search-btn:hover {
          background-color: #185C43 !important;
          transform: scale(1.05);
        }
        .paradise-trending-chip:hover {
          background-color: #E2F3E9 !important;
          border-color: #BDE8D0 !important;
          transform: translateY(-1px);
        }

        @keyframes waveFloatMotion {
          0% {
            transform: translate3d(0, 0, 0) scale(1) rotate(0deg);
          }
          33% {
            transform: translate3d(14px, -12px, 0) scale(1.04) rotate(1deg);
          }
          66% {
            transform: translate3d(-10px, 8px, 0) scale(0.98) rotate(-0.8deg);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1) rotate(0deg);
          }
        }
        .paradise-dot-wave-motion {
          animation: waveFloatMotion 10s ease-in-out infinite alternate;
          will-change: transform;
          transform-origin: 25% 25%;
        }

        @media (max-width: 1024px) {
          .paradise-section {
            padding: 20px 20px 44px 20px !important;
            min-height: auto !important;
            display: block !important;
          }
          .paradise-main-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 640px) {
          .paradise-section {
            padding: 16px 14px 36px 14px !important;
          }
          .paradise-center-card {
            min-height: 380px !important;
          }
          .paradise-title-wrap {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 6px !important;
          }
          .paradise-vertical-eyebrow {
            writing-mode: horizontal-tb !important;
            transform: none !important;
            font-size: 11.5px !important;
            letter-spacing: 0.14em !important;
            color: #185C43 !important;
            margin-top: 0 !important;
          }
          .paradise-fishing-title {
            font-size: 36px !important;
            line-height: 1.08 !important;
            letter-spacing: -0.025em !important;
          }
          .paradise-title-br {
            display: none !important;
          }
          .paradise-title-wrap {
            margin-bottom: 14px !important;
          }
          .paradise-portal-intro {
            margin-bottom: 14px !important;
            line-height: 1.62 !important;
          }
          .paradise-client-note {
            margin-bottom: 18px !important;
            line-height: 1.55 !important;
          }
          .paradise-rating-row {
            margin-bottom: 14px !important;
          }
          .paradise-radial-dial-wrap {
            display: none !important;
          }
          .paradise-hero-thumbs {
            bottom: 12px !important;
            left: 12px !important;
            gap: 6px !important;
          }
          .paradise-thumb-btn {
            width: 44px !important;
            height: 44px !important;
          }
          .paradise-stack-cards {
            bottom: 12px !important;
            right: 12px !important;
            width: 160px !important;
          }
          .paradise-radial-dial-wrap {
            flex-direction: column !important;
            align-items: center !important;
            gap: 20px !important;
          }
          .paradise-radial-labels {
            width: 100% !important;
            align-items: center !important;
          }
          .paradise-radial-item {
            justify-content: center !important;
          }
        }
      `}</style>

      {/* Upper-Left Moving Green Dot Wave Mesh Graphic */}
      <div
        className="paradise-dot-wave-motion"
        style={styles.bgWaveOverlay}
        aria-hidden="true"
      />

      <div style={styles.container}>
        {/* Top Breadcrumb shifted into Section 1 */}
        <PageBreadcrumb items={[{ label: 'Blog' }]} style={{ marginBottom: '18px' }} />

        <div style={styles.mainGrid} className="paradise-main-grid">
          {/* ================= LEFT COLUMN ================= */}
          <div style={styles.leftCol}>
            {/* Title Block with Vertical Rotated Word */}
            <div style={styles.titleWrap} className="paradise-title-wrap">
              <div style={styles.verticalParadise} className="paradise-vertical-eyebrow">{eyebrow || (badge && badge.includes(' ') ? badge.split(' ')[0] : 'CLIMATE')}</div>
              <h2 style={styles.fishingTitle} className="paradise-fishing-title">
                {heading && heading !== 'Climate Insights & Perspectives' ? heading : <>IN<span className="paradise-title-br"><br /></span>SIGHTS</>}
              </h2>
            </div>

            <p style={styles.portalIntro} className="paradise-portal-intro">
              {subheading || 'Explore expert perspectives, industry developments, and practical knowledge shaping the future of carbon markets, environmental assessment, and sustainable development.'}
            </p>

            <p style={styles.clientNote} className="paradise-client-note">
              {subtext || 'Insights from the world of climate action, carbon management, and environmental sustainability.'}
            </p>

            {/* Rating / Review Row with Avatar Mini-Stack (matching user screenshot) */}
            <div style={styles.ratingRow} className="paradise-rating-row">
              <div style={styles.avatarMiniStack}>
                <img src="/showcase/avatar-1.jpg" alt="Reader" style={styles.revAvatar1} />
                <img src="/showcase/avatar-2.jpg" alt="Reader" style={styles.revAvatar2} />
                <img src="/showcase/avatar-3.jpg" alt="Reader" style={styles.revAvatar3} />
              </div>
              <div style={styles.reviewStats}>
                <span style={styles.metricNumber}>{ratingCount || '300K+'}</span>
                <span style={styles.metricLabel}>{ratingLabel || 'Best reading'}</span>
              </div>
            </div>

            {/* Star Rating & Reviews Badge Row */}
            <div style={styles.reviewBadgeRow}>
              <div style={styles.ratingStarsBox}>
                <span style={styles.ratingVal}>{score || '4.5'}</span>
                <Star size={11} fill="#F59E0B" color="#F59E0B" />
              </div>
              <span style={styles.fishingReviewPill}>
                {reviewsLabel || 'Reviews'}
              </span>
            </div>

            {/* Search Input Bar & Trending Tags directly below review badge */}
            <div style={styles.searchBlockWrap}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (onSearchSubmit) onSearchSubmit(searchValue);
                  const el = document.getElementById('latest-insights-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                style={styles.searchForm}
              >
                <div style={styles.searchWrapper}>
                  <Search size={16} color="#66736A" style={styles.searchIcon} />
                  <input
                    type="text"
                    placeholder="Search articles, topics, or keywords..."
                    value={searchValue}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    style={styles.searchInput}
                  />
                  <button
                    type="submit"
                    className="paradise-search-btn"
                    style={styles.searchSubmitBtn}
                    aria-label="Search articles"
                  >
                    <ArrowRight size={15} color="#FFFFFF" strokeWidth={2.4} />
                  </button>
                </div>
              </form>

              {/* Trending Tags Row */}
              <div style={styles.trendingBlock}>
                <div style={styles.trendingLabel}>Trending:</div>
                <div style={styles.trendingList}>
                  {(Array.isArray(trendingTags) && trendingTags.length > 0 ? trendingTags : TRENDING_TAGS).map((rawTag) => {
                    const tag = String(rawTag).replace(/^#/, '');
                    return (
                      <button
                        key={tag}
                        type="button"
                        className="paradise-trending-chip"
                        onClick={() => handleTagClick(tag)}
                        style={styles.trendingChip}
                      >
                        #{tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Carousel Controls (Slider for Left Column) */}
            <div style={styles.bottomThumbnailsRow}>
              <div style={styles.carouselControls}>
                <button
                  type="button"
                  style={styles.arrowCircleBtn}
                  onClick={handlePrevSlide}
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={16} color="#111827" />
                </button>
                <button
                  type="button"
                  style={styles.arrowCircleBtn}
                  onClick={handleNextSlide}
                  aria-label="Next slide"
                >
                  <ChevronRight size={16} color="#111827" />
                </button>
                <span style={styles.slideCounter}>{activeSlide} | {HERO_SLIDES.length}</span>
              </div>
            </div>
          </div>

          {/* ================= CENTER COLUMN: MAIN FISHERMAN HERO ================= */}
          <div style={styles.centerCol}>
            <div style={styles.centerHeroCard} className="paradise-center-card">
              {/* Dynamic Main Hero Background */}
              <img
                key={currentHero.id}
                src={currentHero.image}
                alt={currentHero.title}
                style={styles.fishermanHeroImg}
                onError={(e) => {
                  e.currentTarget.src = '/images/wind_turbines_landscape.jpg';
                }}
              />

              {/* Subtle Gradient Overlays for readability */}
              <div style={styles.heroTopGradient} />
              <div style={styles.heroBottomGradient} />

              {/* Top Floating Pill Tags */}
              <div style={styles.centerTopTags}>
                {currentHero.tags.map((tag) => (
                  <span key={tag} style={styles.tagPill}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* 3 SMALL THUMBNAIL IMAGES: Positioned INSIDE the main image at bottom-left, NOT merged */}
              <div style={styles.heroBottomThumbnails} className="paradise-hero-thumbs">
                {THUMBNAILS.map((thumb) => {
                  const isActive = activeSlide === thumb.id;
                  return (
                    <button
                      key={thumb.id}
                      type="button"
                      className="paradise-thumb-card paradise-thumb-btn"
                      onClick={() => setActiveSlide(thumb.id)}
                      style={{
                        ...styles.heroThumbBtn,
                        borderColor: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.45)',
                        boxShadow: isActive
                          ? '0 6px 18px rgba(0,0,0,0.45), 0 0 0 2px #FFFFFF'
                          : '0 4px 14px rgba(0,0,0,0.3)',
                        opacity: isActive ? 1 : 0.85,
                      }}
                      aria-label={`Select climate perspective ${thumb.id}`}
                    >
                      <img
                        src={thumb.src}
                        alt={thumb.alt}
                        style={styles.heroThumbImg}
                        onError={(e) => {
                          e.currentTarget.src = '/showcase/s1-collab-docs.jpg';
                        }}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Layered Floating Stack Cards (Bottom Right) with CONTINUOUS FORWARD FLIP */}
              <div
                style={styles.stackCardsContainer}
                className="paradise-stack-cards"
                onClick={() => {
                  setIsFlipping(true);
                  setTimeout(() => {
                    setFlipIndex(prev => (prev + 1) % FLIP_CARDS.length);
                    setIsFlipping(false);
                  }, 400);
                }}
                role="button"
                tabIndex={0}
                aria-label="Click to flip reflection note"
                title="Continuous auto-flipping reflection card (Click to flip)"
              >
                {/* Layer 2: Deepest Stacked Card */}
                <div style={styles.stackedCardBack2} />

                {/* Layer 1: Intermediate Stacked Card */}
                <div style={styles.stackedCardBack1}>
                  <div style={styles.cardBackAvatarPeek}>
                    <img src={nextFlipCard.avatar} alt="Author Preview" style={styles.miniPeekAvatar} />
                  </div>
                </div>

                {/* Front Active Card: Flips continuously to the front */}
                <div
                  className={`stackedCardFront ${isFlipping ? 'paradise-flip-card-active' : ''}`}
                  style={styles.stackedCardFront}
                >
                  <div style={styles.cardFrontHeader}>
                    <div style={styles.avatarGroup}>
                      <img src={currentFlipCard.avatar} alt="Author" style={styles.cardAuthorAvatar} />
                      <img src="/showcase/avatar-2.jpg" alt="Co-author" style={styles.cardAuthorAvatarOverlap} />
                    </div>
                    <span style={styles.cardIndicatorDot} />
                  </div>
                  <p style={styles.cardFrontText}>
                    {currentFlipCard.text}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: INSPIRATION & RADIAL WITH ORBIT ================= */}
          <div style={styles.rightCol}>
            {/* Top Photo (Linked to Empower Slider) */}
            <div style={styles.rightTopImgWrap}>
              <img
                key={currentEmpower.id}
                src={currentEmpower.image}
                alt={currentEmpower.alt}
                style={styles.rightTopImg}
                onError={(e) => {
                  e.currentTarget.src = '/showcase/bento-col3-tall.jpg';
                }}
              />
            </div>

            {/* Inspiration Block matching user screenshot */}
            <div style={styles.inspirationHeader}>
              <h3 style={styles.inspirationTitle}>{inspirationTitle || 'Inspiration'}</h3>
              <p style={styles.inspirationSubtitle}>
                {inspirationDesc ? inspirationDesc : <>Discover new climate<br />perspectives and tips</>}
              </p>
            </div>

            {/* Empower Slider (Fully Working Interactive Slider) */}
            <div style={styles.sliderRow}>
              <span style={styles.empowerLabel}>Empower</span>
              <div
                style={styles.sliderTrack}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const ratio = clickX / rect.width;
                  if (ratio < 0.35) setEmpowerStep(1);
                  else if (ratio < 0.7) setEmpowerStep(2);
                  else setEmpowerStep(3);
                }}
                role="slider"
                aria-valuenow={empowerStep}
                aria-valuemin={1}
                aria-valuemax={3}
                tabIndex={0}
              >
                <div
                  style={{
                    ...styles.sliderFill,
                    width: `${(empowerStep / EMPOWER_STEPS.length) * 100}%`,
                  }}
                />
              </div>
              <span style={styles.sliderVal}>{empowerStep}/{EMPOWER_STEPS.length}</span>
              <div style={styles.sliderBtns}>
                <button
                  type="button"
                  style={styles.miniNavBtn}
                  onClick={handlePrevEmpower}
                  aria-label="Previous insight"
                >
                  <ChevronLeft size={13} color="#111827" />
                </button>
                <button
                  type="button"
                  style={styles.miniNavBtn}
                  onClick={handleNextEmpower}
                  aria-label="Next insight"
                >
                  <ChevronRight size={13} color="#111827" />
                </button>
              </div>
            </div>

            {/* Dynamic Step Description filling the vertical whitespace */}
            <div style={styles.empowerDescWrap}>
              <p style={styles.empowerDescText}>
                {currentEmpower.desc}
              </p>
            </div>

            {/* Circular Radial Diagram with Continuous Moving Orbit */}
            <div style={styles.radialDialWrap} className="paradise-radial-dial-wrap">
              {/* 3 Short Sentences with dashes & dots matching screenshot */}
              <div style={styles.radialLabels} className="paradise-radial-labels">
                <div style={styles.radialItem} className="paradise-radial-item">
                  <span style={styles.radialSentenceText}>Knowledge and Experience</span>
                  <span style={styles.radialDashLine} />
                  <span style={styles.radialDot} />
                </div>
                <div style={styles.radialItem} className="paradise-radial-item">
                  <span style={styles.radialSentenceText}>Scientific Rigor</span>
                  <span style={styles.radialDashLine} />
                  <span style={styles.radialDot} />
                </div>
                <div style={styles.radialItem} className="paradise-radial-item">
                  <span style={styles.radialSentenceText}>Measurable Impact</span>
                  <span style={styles.radialDashLine} />
                  <span style={styles.radialDot} />
                </div>
              </div>

              {/* Dial Circle with Center Leaf Image & Continuous Moving Orbit */}
              <div style={styles.dialCircleOuterContainer}>
                {/* Continuous Moving Orbit Track & Satellite */}
                <div className="paradise-orbit-ring" style={styles.continuousOrbitTrack}>
                  <div style={styles.orbitSatelliteWrapper}>
                    <div className="paradise-orbit-satellite" style={styles.orbitSatelliteDot} />
                  </div>
                </div>

                {/* Inner Static Guide Ring */}
                <div style={styles.innerGuideRing} />

                {/* Center Photo */}
                <div style={styles.dialCenterCircle}>
                  <img
                    src="/images/sage_leaves_circle.jpg"
                    alt="Sustainable environmental symbol"
                    style={styles.dialReelImg}
                    onError={(e) => {
                      e.currentTarget.src = '/showcase/avatar-2.jpg';
                    }}
                  />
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
    padding: '14px 4% 24px 4%',
    minHeight: 'calc(100vh - 68px)',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: '"Outfit", "Inter", -apple-system, sans-serif',
    color: '#111827',
    boxSizing: 'border-box',
  },
  bgWaveOverlay: {
    position: 'absolute',
    top: '-30px',
    left: '-30px',
    width: 'min(680px, 55vw)',
    height: 'min(520px, 46vw)',
    backgroundImage: "url('/images/green_dot_wave_bg.jpg')",
    backgroundSize: 'cover',
    backgroundPosition: 'left top',
    backgroundRepeat: 'no-repeat',
    opacity: 0.9,
    pointerEvents: 'none',
    zIndex: 1,
    maskImage: 'radial-gradient(ellipse at 35% 35%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.65) 50%, transparent 75%)',
    WebkitMaskImage: 'radial-gradient(ellipse at 35% 35%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.65) 50%, transparent 75%)',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    position: 'relative',
    zIndex: 2,
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.35fr 1fr',
    gap: '28px',
    alignItems: 'stretch',
  },

  /* Left Column */
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  titleWrap: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    marginBottom: '8px',
  },
  verticalParadise: {
    writingMode: 'vertical-rl',
    transform: 'rotate(180deg)',
    fontSize: '18px',
    fontWeight: '800',
    letterSpacing: '0.12em',
    color: '#111827',
    lineHeight: 1,
    marginTop: '4px',
  },
  fishingTitle: {
    fontSize: 'clamp(40px, 4.2vw, 56px)',
    fontWeight: '800',
    lineHeight: '0.9',
    letterSpacing: '-0.04em',
    color: '#111827',
    margin: 0,
  },
  portalIntro: {
    fontSize: '12.5px',
    lineHeight: '1.4',
    color: '#4B5563',
    marginBottom: '8px',
  },
  clientNote: {
    fontSize: '11px',
    lineHeight: '1.4',
    color: '#71717A',
    marginBottom: '10px',
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    marginBottom: '6px',
  },
  avatarMiniStack: {
    display: 'flex',
    alignItems: 'center',
  },
  revAvatar1: { width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #FFFFFF', zIndex: 3 },
  revAvatar2: { width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #FFFFFF', marginLeft: '-8px', zIndex: 2 },
  revAvatar3: { width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #FFFFFF', marginLeft: '-8px', zIndex: 1 },
  reviewStats: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: '1.15',
  },
  metricNumber: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#111827',
  },
  metricLabel: {
    fontSize: '11px',
    color: '#71717A',
  },
  reviewBadgeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
  },
  ratingStarsBox: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '3px',
    border: '1px solid #E5E7EB',
    borderRadius: '999px',
    padding: '3px 9px',
    fontSize: '11px',
    fontWeight: '600',
  },
  ratingVal: {
    fontSize: '11px',
    color: '#111827',
  },
  fishingReviewPill: {
    border: '1px solid #E5E7EB',
    borderRadius: '999px',
    padding: '3px 10px',
    fontSize: '11px',
    color: '#4B5563',
  },

  /* Search & Trending matching user screenshot */
  searchBlockWrap: {
    margin: '8px 0 12px 0',
    width: '100%',
    maxWidth: '440px',
  },
  searchForm: {
    width: '100%',
    marginBottom: '8px',
  },
  searchWrapper: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    border: '1.5px solid #D5E2D8',
    borderRadius: '9999px',
    padding: '4px 6px 4px 16px',
    boxShadow: '0 2px 8px rgba(18, 61, 43, 0.04)',
    transition: 'border-color 0.18s ease, box-shadow 0.18s ease',
  },
  searchIcon: {
    marginRight: '8px',
    flexShrink: 0,
    color: '#66736A',
  },
  searchInput: {
    flex: 1,
    border: 'none',
    background: 'none',
    outline: 'none',
    fontSize: '13px',
    color: '#17221B',
    fontFamily: 'inherit',
    minWidth: 0,
  },
  searchSubmitBtn: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    backgroundColor: '#123D2B',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    transition: 'background-color 0.18s ease, transform 0.15s ease',
  },
  trendingBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  trendingLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#66736A',
    letterSpacing: '0.01em',
  },
  trendingList: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  trendingChip: {
    fontSize: '11.5px',
    fontWeight: '600',
    color: '#185C43',
    backgroundColor: '#F0F8F2',
    border: '1px solid #E3EAE4',
    padding: '4px 12px',
    borderRadius: '9999px',
    cursor: 'pointer',
    transition: 'background-color 0.15s ease, border-color 0.15s ease, transform 0.15s ease',
  },
  bottomThumbnailsRow: {
    marginTop: 'auto',
  },
  carouselControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  arrowCircleBtn: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: '1px solid #D1D5DB',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'background-color 0.18s ease, transform 0.15s ease',
  },
  slideCounter: {
    fontSize: '12.5px',
    color: '#111827',
    fontWeight: '600',
    marginLeft: '6px',
  },

  /* Center Hero Card */
  centerCol: {
    position: 'relative',
  },
  centerHeroCard: {
    position: 'relative',
    borderRadius: '34px',
    overflow: 'hidden',
    height: '100%',
    minHeight: '470px',
    boxShadow: '0 18px 40px rgba(0,0,0,0.1)',
    backgroundColor: '#1E293B',
  },
  fishermanHeroImg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 35%',
    transition: 'opacity 0.4s ease, transform 0.6s ease',
  },
  heroTopGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '120px',
    background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 100%)',
    pointerEvents: 'none',
  },
  heroBottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '140px',
    background: 'linear-gradient(0deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 100%)',
    pointerEvents: 'none',
  },
  centerTopTags: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    zIndex: 10,
  },
  tagPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(255, 255, 255, 0.6)',
    borderRadius: '999px',
    padding: '4px 14px',
    fontSize: '11px',
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: '0.04em',
    width: 'fit-content',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },

  /* 3 Small Thumbnails inside the main hero at bottom-left (NOT merged) */
  heroBottomThumbnails: {
    position: 'absolute',
    bottom: '22px',
    left: '22px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    zIndex: 15,
  },
  heroThumbBtn: {
    width: '64px',
    height: '64px',
    borderRadius: '12px',
    overflow: 'hidden',
    border: '2px solid rgba(255, 255, 255, 0.6)',
    padding: 0,
    cursor: 'pointer',
    backgroundColor: '#000000',
    display: 'block',
  },
  heroThumbImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },

  /* Stacked Cards with Continuous 3D Flip */
  stackCardsContainer: {
    position: 'absolute',
    bottom: '22px',
    right: '22px',
    width: '215px',
    zIndex: 15,
    cursor: 'pointer',
    userSelect: 'none',
  },
  stackedCardBack2: {
    position: 'absolute',
    top: '-16px',
    left: '14px',
    right: '14px',
    height: '42px',
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
    backdropFilter: 'blur(8px)',
    borderRadius: '18px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
  },
  stackedCardBack1: {
    position: 'absolute',
    top: '-8px',
    left: '8px',
    right: '8px',
    height: '42px',
    backgroundColor: 'rgba(255, 255, 255, 0.68)',
    backdropFilter: 'blur(8px)',
    borderRadius: '18px',
    boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
    overflow: 'hidden',
  },
  cardBackAvatarPeek: {
    position: 'absolute',
    top: '6px',
    left: '12px',
  },
  miniPeekAvatar: {
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    objectFit: 'cover',
    opacity: 0.7,
  },
  stackedCardFront: {
    position: 'relative',
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    padding: '16px',
    boxShadow: '0 12px 28px rgba(0,0,0,0.18)',
    transformStyle: 'preserve-3d',
    backfaceVisibility: 'hidden',
  },
  cardFrontHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  avatarGroup: {
    display: 'flex',
    alignItems: 'center',
  },
  cardAuthorAvatar: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1.5px solid #FFFFFF',
  },
  cardAuthorAvatarOverlap: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginLeft: '-7px',
    border: '1.5px solid #FFFFFF',
  },
  cardIndicatorDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#10B981',
  },
  cardFrontText: {
    fontSize: '11px',
    lineHeight: '1.45',
    color: '#4B5563',
    margin: 0,
  },

  /* Right Column */
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  rightTopImgWrap: {
    width: '100%',
    height: '150px',
    borderRadius: '22px',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
    marginBottom: '10px',
    backgroundColor: '#F3F4F6',
  },
  rightTopImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'opacity 0.3s ease',
  },
  inspirationHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '10px',
  },
  inspirationTitle: {
    fontSize: '21px',
    fontWeight: '700',
    color: '#111827',
    margin: 0,
  },
  inspirationSubtitle: {
    fontSize: '11.5px',
    color: '#6B7280',
    lineHeight: '1.35',
    margin: 0,
    textAlign: 'right',
  },
  sliderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px',
  },
  empowerLabel: {
    fontSize: '11px',
    color: '#374151',
    fontWeight: '500',
  },
  sliderTrack: {
    flex: 1,
    height: '4px',
    backgroundColor: '#E5E7EB',
    borderRadius: '999px',
    position: 'relative',
    cursor: 'pointer',
    overflow: 'hidden',
  },
  sliderFill: {
    height: '100%',
    backgroundColor: '#111827',
    borderRadius: '999px',
    transition: 'width 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  sliderVal: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#111827',
    minWidth: '22px',
  },
  sliderBtns: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  empowerDescWrap: {
    margin: '8px 0 12px 0',
    padding: '10px 14px',
    backgroundColor: '#F8FAF8',
    borderRadius: '14px',
    border: '1px solid #EAEFEA',
    boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
  },
  empowerDescText: {
    fontSize: '12.5px',
    lineHeight: '1.45',
    color: '#55645A',
    margin: 0,
    fontWeight: '400',
  },
  miniNavBtn: {
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    border: '1px solid #D1D5DB',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'background-color 0.15s ease',
  },

  /* Radial Section with 3 Short Sentences & Continuous Moving Orbit */
  radialDialWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    marginTop: 'auto',
  },
  radialLabels: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  radialItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  radialSentenceText: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#374151',
    lineHeight: '1.25',
    textAlign: 'left',
    whiteSpace: 'nowrap',
  },
  radialDashLine: {
    width: '24px',
    height: '1px',
    backgroundColor: '#CBD5E1',
  },
  radialDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#111827',
  },

  /* Concentric Orbit Assembly */
  dialCircleOuterContainer: {
    position: 'relative',
    width: '116px',
    height: '116px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continuousOrbitTrack: {
    position: 'absolute',
    inset: '2px',
    borderRadius: '50%',
    border: '1.5px dashed rgba(156, 163, 175, 0.7)',
    pointerEvents: 'none',
  },
  orbitSatelliteWrapper: {
    position: 'absolute',
    top: '-5px',
    left: '50%',
    transform: 'translateX(-50%)',
  },
  orbitSatelliteDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: '#111827',
    border: '2px solid #FFFFFF',
    boxShadow: '0 2px 6px rgba(0,0,0,0.35)',
  },
  innerGuideRing: {
    position: 'absolute',
    inset: '10px',
    borderRadius: '50%',
    border: '1px solid rgba(229, 231, 235, 0.9)',
    pointerEvents: 'none',
  },
  dialCenterCircle: {
    position: 'relative',
    width: '84px',
    height: '84px',
    borderRadius: '50%',
    overflow: 'hidden',
    boxShadow: '0 8px 20px rgba(0,0,0,0.14)',
    border: '2px solid #FFFFFF',
  },
  dialReelImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
};

