import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Settings,
  Leaf,
  FileText,
  Search,
  TrendingUp,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Quote,
} from 'lucide-react';

/**
 * AlternateGreenShowcase (exact replica of user's uploaded reference screenshot):
 * SECTION 1:
 * - Eyebrow: BEYOND CARBON COMPLIANCE —
 * - Heading: TURN CLIMATE DATA INTO MEASURABLE IMPACT (with green second line)
 * - Subtitle: We help organizations measure, analyze and reduce their carbon footprint...
 * - Top-right: 3 avatars + badge, CARBON INTELLIGENCE — DATA-DRIVEN SUSTAINABILITY
 * - Central Arena: Panoramic landscape with 3D Earth globe, glowing telemetry nodes, CLEANER TOMORROW
 * - Left Card: CARBON INTELLIGENCE
 * - Right Top Card: 4 services list (Carbon Assessment, Emissions Analysis, Sustainability Strategy, ESG Advisory)
 * - Right Bottom Card: CLIMATE INSIGHTS
 * - Bottom Left Card: OUR APPROACH / MEASURE. VERIFY. IMPROVE. / green arrow
 * - CTA Button: EXPLORE OUR SERVICES →
 *
 * SECTION 2:
 * - Heading: A CLEARER WAY TO // BUILD A SUSTAINABLE FUTURE
 * - Top-right: ALTERNATE GREEN STORY —
 * - Left Card: CLIENT TESTIMONIAL with Ritika Sharma, quote & photo, pagination 01 / 05
 * - Right Card: Misty mountain river bridge panorama with CO2 emissions badge & ASSESS / ANALYZE / IMPROVE pills
 */
export default function SkyvantaDroneShowcase() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('assess');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'RITIKA SHARMA',
      role: 'SUSTAINABILITY MANAGER',
      industry: 'MANUFACTURING INDUSTRY',
      quote:
        'Alternate Green has been a valuable partner in our sustainability journey. Their data-driven approach and expert guidance helped us better understand our emissions and develop a clear roadmap for improvement.',
      image: '/images/alternate-green/ritika_sharma.jpg',
    },
    {
      id: 2,
      name: 'DR. ARIS THORNE',
      role: 'VP CLIMATE GOVERNANCE',
      industry: 'ENERGY & INFRASTRUCTURE',
      quote:
        'Their independent validation gave our international investors total confidence. The emissions models and baseline calculations meet the highest global disclosure standards.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 3,
      name: 'ELENA ROSTOVA',
      role: 'HEAD OF ESG & MRV',
      quote:
        'The technical depth and precision across Scope 1, 2, and 3 accounting were outstanding. Every finding was evidence-backed, transparent, and audit-ready.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 4,
      name: 'MARCUS VANCE',
      role: 'CHIEF SUSTAINABILITY OFFICER',
      industry: 'RETAIL & SUPPLY CHAIN',
      quote:
        'From supply chain carbon footprinting to credible decarbonization roadmaps, Alternate Green brought rigorous methodology without compromising operational momentum.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 5,
      name: 'PRIYA NAIR',
      role: 'DIRECTOR OF ENVIRONMENTAL AUDITING',
      industry: 'CLEANTECH VENTURES',
      quote:
        'Their structured Measure, Verify, Improve framework transformed how we report environmental impact to regulators, ensuring complete peace of mind.',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80',
    },
  ];

  const currentTestimonial = testimonials[testimonialIdx];

  return (
    <div className="alternate-green-showcase-suite" style={styles.suiteWrap}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800;900&family=Rajdhani:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');

        .ag-font-display {
          font-family: 'Orbitron', 'Rajdhani', sans-serif;
          letter-spacing: 0.04em;
        }
        .ag-font-tech {
          font-family: 'Rajdhani', sans-serif;
          letter-spacing: 0.05em;
        }
        .ag-font-body {
          font-family: 'Inter', sans-serif;
        }

        /* Pulsing Telemetry Nodes */
        @keyframes agPulseRing {
          0% { transform: scale(0.9); opacity: 0.8; }
          50% { transform: scale(1.25); opacity: 0.3; }
          100% { transform: scale(0.9); opacity: 0.8; }
        }
        .ag-telemetry-pulse {
          animation: agPulseRing 3s ease-in-out infinite;
        }

        /* Chamfer polygon clip-paths matching screenshot */
        .ag-card-approach {
          clip-path: polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%);
        }
        .ag-btn-chamfer {
          clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
          transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
        }
        .ag-btn-chamfer:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(229, 46, 46, 0.45);
        }

        /* Asymmetric chamfered arena frame */
        .ag-arena-frame {
          clip-path: polygon(0 50px, 50px 0, 100% 0, 100% 100%, 0 100%);
        }

        /* Right card chamfer */
        .ag-right-panorama-card {
          clip-path: polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%);
        }

        /* Folder tab top left */
        .ag-testimonial-tab {
          clip-path: polygon(0 0, 160px 0, 185px 22px, 100% 22px, 100% 100%, 0 100%);
        }

        /* Service row hover */
        .ag-service-row:hover {
          background-color: #F4F8F5;
          transform: translateX(3px);
        }

        /* Responsive breakpoints */
        @media (max-width: 1080px) {
          .ag-hero-arena-layout {
            height: auto !important;
            min-height: 520px !important;
          }
          .ag-float-left-card,
          .ag-float-right-top,
          .ag-float-right-bottom,
          .ag-float-approach {
            position: static !important;
            margin: 14px 0 !important;
            max-width: 100% !important;
          }
          .ag-sec2-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* ========================================================================= */}
      {/* SECTION 1: HERO FEATURE — TURN CLIMATE DATA INTO MEASURABLE IMPACT        */}
      {/* ========================================================================= */}
      <section style={styles.section1}>
        <div style={styles.container}>
          {/* Top Bar: Eyebrow + Title & Subtitle + Top-Right Carbon Intelligence Tag */}
          <div style={styles.sec1TopRow}>
            <div style={styles.titleCol}>
              <div style={styles.eyebrowRow}>
                <span className="ag-font-tech" style={styles.sec1Eyebrow}>
                  BEYOND CARBON COMPLIANCE
                </span>
                <span style={styles.eyebrowDash}>—</span>
              </div>
              <h2 className="ag-font-display" style={styles.sec1Title}>
                TURN CLIMATE DATA INTO<br />
                <span style={styles.titleGreenLine}>MEASURABLE IMPACT</span>
              </h2>
              <p className="ag-font-body" style={styles.sec1Subtitle}>
                We help organizations measure, analyze and reduce their carbon footprint through reliable data, expert advisory and practical sustainability solutions.
              </p>
            </div>

            {/* Top Right: Avatars + Carbon Intelligence Tag */}
            <div style={styles.topRightBadgeWrap}>
              <div style={styles.avatarStack}>
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="Senior Auditor 1"
                  style={{ ...styles.avatarImg, zIndex: 3 }}
                />
                <img
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80"
                  alt="Carbon Analyst 2"
                  style={{ ...styles.avatarImg, marginLeft: '-10px', zIndex: 2 }}
                />
                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80"
                  alt="Lead Verifier 3"
                  style={{ ...styles.avatarImg, marginLeft: '-10px', zIndex: 1 }}
                />
                <div style={styles.avatarMoreBadge}>
                  <Globe size={15} color="#42B883" />
                </div>
              </div>
              <div style={styles.topRightTextGroup}>
                <div style={styles.intelTitleRow}>
                  <span className="ag-font-display" style={styles.intelTitle}>
                    CARBON INTELLIGENCE
                  </span>
                  <span style={styles.intelDash}>—</span>
                </div>
                <span className="ag-font-tech" style={styles.intelSub}>
                  DATA-DRIVEN SUSTAINABILITY
                </span>
              </div>
            </div>
          </div>

          {/* Central Hero Arena with Asymmetric Frame & Futuristic Landscape + Globe */}
          <div className="ag-hero-arena-layout" style={styles.arenaContainer}>
            {/* Background Futuristic Outline Wireframe SVG */}
            <svg
              style={styles.arenaBgSvg}
              viewBox="0 0 1180 540"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M40 30 L380 30 L420 65 L760 65 L800 30 L1140 30 L1160 55 L1160 480 L1140 510 L800 510 L760 475 L420 475 L380 510 L40 510 L20 480 L20 55 Z"
                stroke="#E2E6EA"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M 270 260 L 460 260 L 460 280"
                stroke="#D3D9DE"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle cx="460" cy="280" r="3" fill="#D3D9DE" />
              <path
                d="M 910 320 L 730 320 L 730 290"
                stroke="#D3D9DE"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle cx="730" cy="290" r="3" fill="#D3D9DE" />
            </svg>

            {/* Central Panoramic Image with 3D Globe */}
            <div className="ag-arena-frame" style={styles.centralLandscapeBox}>
              <img
                src="/images/alternate-green/hero_earth_landscape.jpg"
                alt="Alternate Green Carbon Intelligence Landscape and 3D Earth Globe"
                style={styles.centralLandscapeImg}
              />

              {/* Glowing Interactive Telemetry Nodes over the Globe */}
              {/* Node 1: Leaf (Top Left) */}
              <div style={{ ...styles.globeNodeCircle, top: '27%', left: '32%' }}>
                <Leaf size={14} color="#FFFFFF" />
              </div>
              {/* Node 2: Bar Chart (Bottom Left) */}
              <div style={{ ...styles.globeNodeCircle, bottom: '28%', left: '33%' }}>
                <BarChart3 size={14} color="#FFFFFF" />
              </div>
              {/* Node 3: Cloud / Carbon (Right) */}
              <div style={{ ...styles.globeNodeCircle, top: '40%', right: '32%' }}>
                <Globe size={14} color="#FFFFFF" />
              </div>
              {/* Node 4: Seedling (Bottom Right) */}
              <div style={{ ...styles.globeNodeCircle, bottom: '25%', right: '35%' }}>
                <Leaf size={13} color="#FFFFFF" />
              </div>

              {/* Text Badge near top right of globe: CLEANER TOMORROW */}
              <div style={styles.cleanerTomorrowBadge}>
                <span className="ag-font-display" style={styles.cleanerText}>
                  CLEANER<br />TOMORROW
                </span>
                <div style={styles.cleanerGreenLine} />
              </div>
            </div>

            {/* FLOATING CARD 1 (Left): CARBON INTELLIGENCE */}
            <div className="ag-float-left-card" style={styles.leftCard}>
              <div style={styles.cardCornerFold} />
              <h4 className="ag-font-display" style={styles.cardTitle}>
                CARBON INTELLIGENCE
              </h4>
              <p className="ag-font-body" style={styles.cardDesc}>
                Evidence-based carbon assessment and emissions analysis for informed climate decisions.
              </p>
            </div>

            {/* FLOATING CARD 2 (Right Top): 4 SERVICE ITEMS */}
            <div className="ag-float-right-top" style={styles.rightTopServicesCard}>
              <div className="ag-service-row" style={styles.serviceRow} onClick={() => navigate('/services')}>
                <div style={styles.serviceIconBox}>
                  <BarChart3 size={15} color="#185C43" />
                </div>
                <span className="ag-font-tech" style={styles.serviceText}>
                  CARBON ASSESSMENT
                </span>
              </div>
              <div className="ag-service-row" style={styles.serviceRow} onClick={() => navigate('/services')}>
                <div style={styles.serviceIconBox}>
                  <Settings size={15} color="#185C43" />
                </div>
                <span className="ag-font-tech" style={styles.serviceText}>
                  EMISSIONS ANALYSIS
                </span>
              </div>
              <div className="ag-service-row" style={styles.serviceRow} onClick={() => navigate('/services')}>
                <div style={styles.serviceIconBox}>
                  <Leaf size={15} color="#185C43" />
                </div>
                <span className="ag-font-tech" style={styles.serviceText}>
                  SUSTAINABILITY STRATEGY
                </span>
              </div>
              <div className="ag-service-row" style={styles.serviceRow} onClick={() => navigate('/services')}>
                <div style={styles.serviceIconBox}>
                  <FileText size={15} color="#185C43" />
                </div>
                <span className="ag-font-tech" style={styles.serviceText}>
                  ESG ADVISORY
                </span>
              </div>
            </div>

            {/* FLOATING CARD 3 (Right Bottom): CLIMATE INSIGHTS */}
            <div className="ag-float-right-bottom" style={styles.rightBottomInsightsCard}>
              <h4 className="ag-font-display" style={styles.cardTitle}>
                CLIMATE INSIGHTS
              </h4>
              <p className="ag-font-body" style={styles.cardDesc}>
                Clear sustainability insights that help organizations understand environmental performance.
              </p>
            </div>

            {/* FLOATING CARD 4 (Bottom Left): OUR APPROACH */}
            <div className="ag-card-approach ag-float-approach" style={styles.approachCard}>
              <div className="ag-font-tech" style={styles.approachPill}>
                OUR APPROACH
              </div>
              <div className="ag-font-display" style={styles.approachHeadline}>
                MEASURE. VERIFY. IMPROVE.
              </div>
              <div style={styles.approachBottomRow}>
                <p className="ag-font-body" style={styles.approachSubtext}>
                  A structured approach to credible carbon performance.
                </p>
                <div style={styles.greenArrowCircle}>
                  <ArrowRight size={16} color="#42B883" />
                </div>
              </div>
            </div>

            {/* Bottom Center Red Chamfered Button: EXPLORE OUR SERVICES → */}
            <div style={styles.ctaBtnWrap}>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="ag-btn-chamfer ag-font-display"
                style={styles.redCtaBtn}
              >
                EXPLORE OUR SERVICES &nbsp;→
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: CLIENT TESTIMONIAL & RIVER BRIDGE PANORAMIC CARD               */}
      {/* ========================================================================= */}
      <section style={styles.section2}>
        <div style={styles.container}>
          {/* Header Row */}
          <div style={styles.sec2Header}>
            <div style={styles.sec2TitleGroup}>
              <h2 className="ag-font-display" style={styles.sec2Title}>
                A CLEARER WAY TO <span style={styles.redDoubleSlash}>//</span><br />
                <span style={styles.sec2TitleGreen}>BUILD A SUSTAINABLE FUTURE</span>
              </h2>
            </div>

            <div style={styles.sec2TagGroup}>
              <span className="ag-font-display" style={styles.sec2TagText}>
                ALTERNATE GREEN STORY
              </span>
              <span style={styles.sec2TagDash}>—</span>
            </div>
          </div>

          {/* Grid: Left Testimonial Card & Right Panoramic Landscape */}
          <div className="ag-sec2-grid" style={styles.sec2Grid}>
            {/* Left: Testimonial Card with Tab */}
            <div className="ag-testimonial-tab" style={styles.testimonialCard}>
              {/* Top Row: Tab Label & Author Header */}
              <div style={styles.testimonialTopRow}>
                <span className="ag-font-tech" style={styles.testimonialTabLabel}>
                  CLIENT TESTIMONIAL
                </span>
                <div style={styles.authorHeaderBox}>
                  <span className="ag-font-display" style={styles.authorName}>
                    {currentTestimonial.name}
                  </span>
                  <span className="ag-font-tech" style={styles.authorRole}>
                    {currentTestimonial.role}
                  </span>
                  <span className="ag-font-tech" style={styles.authorIndustry}>
                    {currentTestimonial.industry}
                  </span>
                </div>
              </div>

              {/* Body: Quote with Large Quote Mark & Author Photo */}
              <div style={styles.testimonialBodyRow}>
                <div style={styles.quoteWrap}>
                  <div style={styles.quoteIconBox}>
                    <Quote size={28} color="#A8B4AF" style={{ transform: 'scaleX(-1)' }} />
                  </div>
                  <p className="ag-font-body" style={styles.quoteText}>
                    “{currentTestimonial.quote}”
                  </p>
                </div>

                <div style={styles.authorPhotoWrap}>
                  <img
                    src={currentTestimonial.image}
                    alt={currentTestimonial.name}
                    style={styles.authorPhoto}
                  />
                </div>
              </div>

              {/* Bottom Pagination: < 01 / 05 > */}
              <div style={styles.paginationRow}>
                <button
                  type="button"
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
                <span className="ag-font-tech" style={styles.pagCounter}>
                  0{currentTestimonial.id} / 0{testimonials.length}
                </span>
                <button
                  type="button"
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

            {/* Right: Panoramic Card with Misty Mountain River Bridge & CO2 Telemetry */}
            <div className="ag-right-panorama-card" style={styles.rightPanoramaCard}>
              <img
                src="/images/alternate-green/river_bridge_landscape.jpg"
                alt="Alternate Green mountain river bridge landscape"
                style={styles.panoramaBgImg}
              />

              {/* Left Overlay: Glassmorphic CO2 Emissions Monitoring Badge */}
              <div style={styles.co2GlassBadge}>
                <div style={styles.co2Header}>
                  <span className="ag-font-display" style={styles.co2MainText}>
                    CO₂
                  </span>
                  <span className="ag-font-tech" style={styles.co2SubBadge}>
                    EMISSIONS
                  </span>
                </div>
                <div className="ag-font-tech" style={styles.co2Desc}>
                  EMISSIONS<br />MONITORING
                </div>
                {/* 3 Glowing Green Bar Chart Columns */}
                <div style={styles.barGraphRow}>
                  <div style={{ ...styles.graphBar, height: '14px', backgroundColor: '#34D399' }} />
                  <div style={{ ...styles.graphBar, height: '22px', backgroundColor: '#10B981' }} />
                  <div style={{ ...styles.graphBar, height: '30px', backgroundColor: '#059669' }} />
                </div>
              </div>

              {/* Right Overlay: 3 Pill Action Buttons (ASSESS, ANALYZE, IMPROVE) */}
              <div style={styles.actionPillsCol}>
                <button
                  type="button"
                  onClick={() => setActiveTab('assess')}
                  style={{
                    ...styles.actionPillBtn,
                    backgroundColor: activeTab === 'assess' ? 'rgba(0, 0, 0, 0.75)' : 'rgba(0, 0, 0, 0.55)',
                    borderColor: activeTab === 'assess' ? '#42B883' : 'rgba(255, 255, 255, 0.2)',
                  }}
                >
                  <Search size={14} color="#FFFFFF" style={{ marginRight: '8px' }} />
                  <span className="ag-font-tech" style={styles.actionPillText}>
                    ASSESS
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('analyze')}
                  style={{
                    ...styles.actionPillBtn,
                    backgroundColor: activeTab === 'analyze' ? 'rgba(0, 0, 0, 0.75)' : 'rgba(0, 0, 0, 0.55)',
                    borderColor: activeTab === 'analyze' ? '#42B883' : 'rgba(255, 255, 255, 0.2)',
                  }}
                >
                  <TrendingUp size={14} color="#FFFFFF" style={{ marginRight: '8px' }} />
                  <span className="ag-font-tech" style={styles.actionPillText}>
                    ANALYZE
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('improve')}
                  style={{
                    ...styles.actionPillBtn,
                    backgroundColor: activeTab === 'improve' ? 'rgba(0, 0, 0, 0.75)' : 'rgba(0, 0, 0, 0.55)',
                    borderColor: activeTab === 'improve' ? '#42B883' : 'rgba(255, 255, 255, 0.2)',
                  }}
                >
                  <Settings size={14} color="#FFFFFF" style={{ marginRight: '8px' }} />
                  <span className="ag-font-tech" style={styles.actionPillText}>
                    IMPROVE
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  suiteWrap: {
    width: '100%',
    backgroundColor: '#F8F9FA',
    color: '#0D1117',
    fontFamily: '"Rajdhani", -apple-system, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
  },

  /* ================= SECTION 1 STYLES ================= */
  section1: {
    padding: '65px 0 85px 0',
    backgroundColor: '#FAFBFB',
    position: 'relative',
    overflow: 'hidden',
  },
  sec1TopRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: '28px',
    flexWrap: 'wrap',
    gap: '24px',
  },
  titleCol: {
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '680px',
  },
  eyebrowRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px',
  },
  sec1Eyebrow: {
    fontSize: '12.5px',
    fontWeight: '700',
    color: '#1A1D20',
    letterSpacing: '0.12em',
  },
  eyebrowDash: {
    color: '#E52E2E',
    fontWeight: '700',
  },
  sec1Title: {
    fontSize: 'clamp(28px, 3.4vw, 44px)',
    fontWeight: '800',
    color: '#0D1117',
    lineHeight: '1.16',
    margin: '0 0 14px 0',
    textTransform: 'uppercase',
  },
  titleGreenLine: {
    color: '#155E3E',
  },
  sec1Subtitle: {
    fontSize: '14px',
    color: '#55606A',
    lineHeight: '1.6',
    margin: 0,
    maxWidth: '560px',
  },

  /* Top Right Credibility Badge */
  topRightBadgeWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    paddingTop: '6px',
  },
  avatarStack: {
    display: 'flex',
    alignItems: 'center',
  },
  avatarImg: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #FFFFFF',
  },
  avatarMoreBadge: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    backgroundColor: '#0D1117',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '-10px',
    border: '2px solid #FFFFFF',
    zIndex: 4,
  },
  topRightTextGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  intelTitleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '2px',
  },
  intelTitle: {
    fontSize: '14px',
    fontWeight: '800',
    color: '#0D1117',
    letterSpacing: '0.04em',
  },
  intelDash: {
    color: '#155E3E',
    fontWeight: '700',
  },
  intelSub: {
    fontSize: '10px',
    fontWeight: '700',
    color: '#64707D',
    letterSpacing: '0.08em',
  },

  /* Central Arena */
  arenaContainer: {
    position: 'relative',
    height: '560px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '20px',
  },
  arenaBgSvg: {
    position: 'absolute',
    top: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
  },
  centralLandscapeBox: {
    position: 'relative',
    width: '100%',
    maxWidth: '740px',
    height: '420px',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 16px 36px rgba(0, 0, 0, 0.08)',
    backgroundColor: '#0E1713',
  },
  centralLandscapeImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  globeNodeCircle: {
    position: 'absolute',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: 'rgba(24, 92, 67, 0.85)',
    border: '1.5px solid #42B883',
    boxShadow: '0 0 14px rgba(66, 184, 131, 0.65)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 5,
  },
  cleanerTomorrowBadge: {
    position: 'absolute',
    top: '22px',
    right: '28px',
    textAlign: 'right',
    zIndex: 4,
  },
  cleanerText: {
    fontSize: '12px',
    fontWeight: '800',
    color: '#0D1117',
    letterSpacing: '0.08em',
    lineHeight: '1.25',
    textShadow: '0 1px 4px rgba(255, 255, 255, 0.8)',
  },
  cleanerGreenLine: {
    width: '36px',
    height: '2.5px',
    backgroundColor: '#42B883',
    marginLeft: 'auto',
    marginTop: '4px',
  },

  /* Left Floating Card */
  leftCard: {
    position: 'absolute',
    left: '10px',
    top: '36%',
    zIndex: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    backdropFilter: 'blur(10px)',
    border: '1px solid #D6DCE2',
    padding: '18px 22px',
    maxWidth: '240px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.05)',
  },
  cardCornerFold: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderWidth: '0 16px 16px 0',
    borderColor: 'transparent #21865A transparent transparent',
  },
  cardTitle: {
    fontSize: '13.5px',
    fontWeight: '800',
    color: '#0D1117',
    margin: '0 0 8px 0',
    lineHeight: '1.2',
    letterSpacing: '0.04em',
  },
  cardDesc: {
    fontSize: '11.5px',
    color: '#55606A',
    lineHeight: '1.45',
    margin: 0,
  },

  /* Right Top Services Card */
  rightTopServicesCard: {
    position: 'absolute',
    right: '10px',
    top: '18%',
    zIndex: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    backdropFilter: 'blur(10px)',
    border: '1px solid #D6DCE2',
    borderRadius: '8px',
    padding: '14px 18px',
    maxWidth: '250px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.05)',
  },
  serviceRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '4px 6px',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  serviceIconBox: {
    width: '26px',
    height: '26px',
    borderRadius: '6px',
    backgroundColor: '#F0F8F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  serviceText: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#1A1D20',
    letterSpacing: '0.06em',
  },

  /* Right Bottom Insights Card */
  rightBottomInsightsCard: {
    position: 'absolute',
    right: '10px',
    bottom: '12%',
    zIndex: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    backdropFilter: 'blur(10px)',
    border: '1px solid #D6DCE2',
    padding: '18px 22px',
    maxWidth: '240px',
    borderRadius: '8px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.05)',
  },

  /* Bottom Left Approach Card */
  approachCard: {
    position: 'absolute',
    left: '10px',
    bottom: '10px',
    zIndex: 7,
    backgroundColor: '#0D1117',
    color: '#FFFFFF',
    padding: '18px 22px',
    maxWidth: '300px',
    width: '100%',
    boxShadow: '0 14px 30px rgba(0, 0, 0, 0.25)',
  },
  approachPill: {
    backgroundColor: '#FFFFFF',
    color: '#0D1117',
    fontSize: '10px',
    fontWeight: '800',
    padding: '3px 8px',
    borderRadius: '2px',
    display: 'inline-block',
    letterSpacing: '0.1em',
    marginBottom: '8px',
  },
  approachHeadline: {
    fontSize: '17px',
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 1.2,
    marginBottom: '8px',
    letterSpacing: '0.04em',
  },
  approachBottomRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
  },
  approachSubtext: {
    fontSize: '10.5px',
    color: 'rgba(255, 255, 255, 0.75)',
    lineHeight: '1.4',
    margin: 0,
    flex: 1,
  },
  greenArrowCircle: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: 'rgba(66, 184, 131, 0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  /* Bottom Center CTA Button */
  ctaBtnWrap: {
    position: 'absolute',
    bottom: '16px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 8,
  },
  redCtaBtn: {
    backgroundColor: '#E52E2E',
    color: '#FFFFFF',
    border: 'none',
    padding: '13px 36px',
    fontSize: '12.5px',
    fontWeight: '800',
    cursor: 'pointer',
    letterSpacing: '0.08em',
    boxShadow: '0 6px 18px rgba(229, 46, 46, 0.35)',
  },

  /* ================= SECTION 2 STYLES ================= */
  section2: {
    padding: '75px 0 95px 0',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid #ECEEEB',
  },
  sec2Header: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: '36px',
    flexWrap: 'wrap',
    gap: '20px',
  },
  sec2TitleGroup: {
    display: 'flex',
    alignItems: 'flex-start',
  },
  sec2Title: {
    fontSize: 'clamp(26px, 3.2vw, 38px)',
    fontWeight: '800',
    color: '#0D1117',
    lineHeight: '1.18',
    margin: 0,
    textTransform: 'uppercase',
  },
  redDoubleSlash: {
    color: '#E52E2E',
    fontWeight: '900',
  },
  sec2TitleGreen: {
    color: '#155E3E',
  },
  sec2TagGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  sec2TagText: {
    fontSize: '12.5px',
    fontWeight: '800',
    color: '#0D1117',
    letterSpacing: '0.08em',
  },
  sec2TagDash: {
    color: '#E52E2E',
    fontWeight: '800',
  },

  /* Testimonial & Panorama Grid */
  sec2Grid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '28px',
    alignItems: 'stretch',
  },
  testimonialCard: {
    backgroundColor: '#F3F5F7',
    padding: '24px 28px',
    border: '1px solid #DFE3E8',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  testimonialTopRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: '20px',
  },
  testimonialTabLabel: {
    fontSize: '11.5px',
    fontWeight: '800',
    color: '#0D1117',
    letterSpacing: '0.08em',
  },
  authorHeaderBox: {
    textAlign: 'right',
  },
  authorName: {
    fontSize: '13.5px',
    fontWeight: '800',
    color: '#0D1117',
    display: 'block',
    letterSpacing: '0.04em',
  },
  authorRole: {
    fontSize: '10.5px',
    fontWeight: '700',
    color: '#64707D',
    display: 'block',
    letterSpacing: '0.04em',
  },
  authorIndustry: {
    fontSize: '10px',
    fontWeight: '600',
    color: '#8A96A3',
    display: 'block',
    letterSpacing: '0.04em',
  },
  testimonialBodyRow: {
    display: 'grid',
    gridTemplateColumns: '1.25fr 1fr',
    gap: '20px',
    alignItems: 'center',
    marginBottom: '20px',
  },
  quoteWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  quoteIconBox: {
    marginBottom: '2px',
  },
  quoteText: {
    fontSize: '12.5px',
    lineHeight: '1.6',
    color: '#4B5563',
    margin: 0,
  },
  authorPhotoWrap: {
    width: '100%',
    height: '190px',
    borderRadius: '4px',
    overflow: 'hidden',
    backgroundColor: '#0D1117',
  },
  authorPhoto: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  paginationRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  pagBtn: {
    background: 'none',
    border: 'none',
    color: '#0D1117',
    cursor: 'pointer',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
  },
  pagCounter: {
    fontSize: '11px',
    fontWeight: '800',
    color: '#0D1117',
    letterSpacing: '0.1em',
  },

  /* Right Panoramic Card */
  rightPanoramaCard: {
    position: 'relative',
    minHeight: '300px',
    height: '100%',
    borderRadius: '4px',
    overflow: 'hidden',
    backgroundColor: '#0D1117',
    boxShadow: '0 10px 24px rgba(0, 0, 0, 0.08)',
  },
  panoramaBgImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  co2GlassBadge: {
    position: 'absolute',
    bottom: '22px',
    left: '20px',
    backgroundColor: 'rgba(10, 24, 18, 0.65)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(66, 184, 131, 0.35)',
    borderRadius: '8px',
    padding: '12px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    zIndex: 5,
  },
  co2Header: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
  },
  co2MainText: {
    fontSize: '22px',
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: 1,
  },
  co2SubBadge: {
    fontSize: '10px',
    fontWeight: '800',
    color: '#42B883',
    letterSpacing: '0.08em',
  },
  co2Desc: {
    fontSize: '9.5px',
    fontWeight: '700',
    color: '#A7F3D0',
    letterSpacing: '0.06em',
    lineHeight: '1.25',
  },
  barGraphRow: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '4px',
    marginTop: '4px',
  },
  graphBar: {
    width: '6px',
    borderRadius: '2px',
  },

  /* Right Action Pills Column (ASSESS, ANALYZE, IMPROVE) */
  actionPillsCol: {
    position: 'absolute',
    bottom: '22px',
    right: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    zIndex: 5,
  },
  actionPillBtn: {
    display: 'flex',
    alignItems: 'center',
    padding: '7px 16px',
    borderRadius: '999px',
    border: '1px solid',
    color: '#FFFFFF',
    backdropFilter: 'blur(8px)',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  actionPillText: {
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.08em',
  },
};
