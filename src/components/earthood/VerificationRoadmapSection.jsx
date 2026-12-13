import React, { useState } from 'react';
import usePageContent from '../../hooks/usePageContent';
import {
  FileSignature,
  FileUp,
  FileSearch,
  CalendarClock,
  FolderCheck,
  FilePieChart,
  ClipboardCheck,
  Award,
} from 'lucide-react';

/**
 * VerificationRoadmapSection
 * Exact recreation of the 8-milestone winding road process workflow:
 * - Winding 3D asphalt road with white dashed center lane lines
 * - 8 Milestones with double concentric colored rings, number badges (01-08), icons, titles & descriptions:
 *     01: Contract Signed (Green)
 *     02: Contract Uploaded (Teal)
 *     03: Desk Review Findings (Amber)
 *     04: Site Visit Planning & Execution (Rose)
 *     05: Finding Uploaded (Emerald)
 *     06: Report Generated (Forest Green)
 *     07: Technical Review (Deep Teal)
 *     08: Request for Issuance / Registry (Gold)
 * - Vertical dotted guide stems connecting floating milestone circles to embedded circular road markers
 * - Fully responsive with interactive hover glow effects
 */
export default function VerificationRoadmapSection() {
  const [activeStep, setActiveStep] = useState(null);
  const { getBlockContent } = usePageContent('home');

  const roadmapContent = getBlockContent('roadmap', {
    badge: 'ASSURANCE ROADMAP',
    heading: 'Validation & Verification Journey',
    subheading: 'Our step-by-step accredited methodology ensuring technical integrity, permanence, and compliance at every phase.',
  });

  const milestones = [
    {
      id: '01',
      title: 'Contract Signed',
      desc: 'We finalize the agreement and project scope.',
      icon: FileSignature,
      color: '#1E824C',
      lightColor: '#D1F2D9',
      ringColor: '#68D391',
      x: 90,
      circleY: 105,
      roadY: 265,
      textPosition: 'below-circle',
    },
    {
      id: '02',
      title: 'Contract Uploaded',
      desc: 'Project details and documents are securely uploaded.',
      icon: FileUp,
      color: '#0D9488',
      lightColor: '#CCFBF1',
      ringColor: '#5EEAD4',
      x: 235,
      circleY: 205,
      roadY: 355,
      textPosition: 'below-road',
    },
    {
      id: '03',
      title: 'Desk Review Findings',
      desc: 'Our team reviews and analyzes the information.',
      icon: FileSearch,
      color: '#D97706',
      lightColor: '#FEF3C7',
      ringColor: '#FCD34D',
      x: 385,
      circleY: 110,
      roadY: 280,
      textPosition: 'below-circle',
    },
    {
      id: '04',
      title: 'Site Visit Planning & Execution',
      desc: 'We plan and conduct the on-site assessment.',
      icon: CalendarClock,
      color: '#E11D48',
      lightColor: '#FFE4E6',
      ringColor: '#FDA4AF',
      x: 535,
      circleY: 215,
      roadY: 330,
      textPosition: 'below-road',
    },
    {
      id: '05',
      title: 'Finding Uploaded',
      desc: 'All observations and data are documented.',
      icon: FolderCheck,
      color: '#059669',
      lightColor: '#D1FAE5',
      ringColor: '#6EE7B7',
      x: 680,
      circleY: 100,
      roadY: 265,
      textPosition: 'below-circle',
    },
    {
      id: '06',
      title: 'Report Generated',
      desc: 'Comprehensive report with key findings.',
      icon: FilePieChart,
      color: '#16A34A',
      lightColor: '#DCFCE7',
      ringColor: '#86EFAC',
      x: 825,
      circleY: 235,
      roadY: 350,
      textPosition: 'below-road',
    },
    {
      id: '07',
      title: 'Technical Review',
      desc: 'Detailed technical analysis and validation.',
      icon: ClipboardCheck,
      color: '#0284C7',
      lightColor: '#E0F2FE',
      ringColor: '#7DD3FC',
      x: 965,
      circleY: 115,
      roadY: 270,
      textPosition: 'below-circle',
    },
    {
      id: '08',
      title: 'Request for Issuance / Registry',
      desc: 'Final approval and registry process initiated.',
      icon: Award,
      color: '#D97706',
      lightColor: '#FEF3C7',
      ringColor: '#FCD34D',
      x: 1110,
      circleY: 165,
      roadY: 340,
      textPosition: 'below-road',
    },
  ];

  // Continuous smooth Bezier curve defining the road centerline across the 8 milestones
  const roadPathD = `
    M -10,255
    C 40,258 60,265 90,265
    C 145,265 175,355 235,355
    C 295,355 325,280 385,280
    C 445,280 475,330 535,330
    C 595,330 620,265 680,265
    C 740,265 765,350 825,350
    C 885,350 915,270 965,270
    C 1015,270 1050,340 1110,340
    L 1210,340
  `;

  // Helper to render minimalist concentric circular ripples matching user reference
  const renderRippleCluster = ({ cx, cy, count = 10, startRadius = 15, step = 10, stroke, baseOpacity = 1 }) => (
    <g key={`cluster-${cx}-${cy}`} opacity={baseOpacity}>
      {Array.from({ length: count }, (_, i) => {
        const r = startRadius + i * step;
        const fade = 1 - (i / count) * 0.55;
        const strokeWidth = (1.4 - (i / count) * 0.45).toFixed(2);
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth}
            opacity={fade.toFixed(2)}
          />
        );
      })}
    </g>
  );

  return (
    <section style={styles.section} id="verification-roadmap">
      <style>{`
        @media (max-width: 860px) {
          .desktop-roadmap-canvas {
            display: none !important;
          }
          .mobile-roadmap-list {
            display: flex !important;
            flex-direction: column !important;
            gap: 16px !important;
            width: 100% !important;
          }
        }
      `}</style>

      {/* Ambient Minimalist Concentric Ripple Rings Background (Matching Reference Design) */}
      <svg
        style={styles.bgRippleCanvas}
        viewBox="0 0 1440 680"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rippleGradEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.30" />
            <stop offset="60%" stopColor="#34D399" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#42B883" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="rippleGradMint" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#42B883" stopOpacity="0.26" />
            <stop offset="50%" stopColor="#6EE7B7" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#D1E9B6" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="rippleGradForest" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#315E46" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#2BB673" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        {/* Cluster 1: Upper Left (Medium Ripple Wave) */}
        {renderRippleCluster({ cx: 160, cy: 110, count: 12, startRadius: 18, step: 10, stroke: 'url(#rippleGradEmerald)', baseOpacity: 0.85 })}

        {/* Cluster 2: Bottom Left (Medium-Small Ripple Wave) */}
        {renderRippleCluster({ cx: 80, cy: 530, count: 10, startRadius: 16, step: 9, stroke: 'url(#rippleGradMint)', baseOpacity: 0.75 })}

        {/* Cluster 3: Upper Center (Subtle Ambient Ring behind header) */}
        {renderRippleCluster({ cx: 720, cy: 60, count: 8, startRadius: 14, step: 9, stroke: 'url(#rippleGradForest)', baseOpacity: 0.55 })}

        {/* Cluster 4: Lower Center (In trough below road step 04/06) */}
        {renderRippleCluster({ cx: 620, cy: 560, count: 11, startRadius: 16, step: 10, stroke: 'url(#rippleGradEmerald)', baseOpacity: 0.70 })}

        {/* Cluster 5: Upper Right (Medium-Small Ripple Wave) */}
        {renderRippleCluster({ cx: 1260, cy: 120, count: 13, startRadius: 18, step: 11, stroke: 'url(#rippleGradEmerald)', baseOpacity: 0.80 })}

        {/* Cluster 6: Lower Right (Small Ripple Wave) */}
        {renderRippleCluster({ cx: 1380, cy: 500, count: 9, startRadius: 14, step: 9, stroke: 'url(#rippleGradMint)', baseOpacity: 0.65 })}

        {/* Cluster 7: Mid-Left Floating Satellite Ripple */}
        {renderRippleCluster({ cx: 380, cy: 460, count: 7, startRadius: 12, step: 8, stroke: 'url(#rippleGradForest)', baseOpacity: 0.50 })}

        {/* Cluster 8: Mid-Right Floating Satellite Ripple */}
        {renderRippleCluster({ cx: 1010, cy: 470, count: 7, startRadius: 14, step: 8, stroke: 'url(#rippleGradMint)', baseOpacity: 0.55 })}
      </svg>

      <div style={styles.container}>
        {/* Subtle Background Header */}
        <div style={styles.header}>
          <span style={styles.eyebrow}>{roadmapContent.badge || 'ASSURANCE ROADMAP'}</span>
          <h2 style={styles.heading}>{roadmapContent.heading || 'Validation & Verification Journey'}</h2>
          <p style={styles.subheading}>
            {roadmapContent.subheading || 'Our step-by-step accredited methodology ensuring technical integrity, permanence, and compliance at every phase.'}
          </p>
        </div>

        {/* Desktop Interactive Road Canvas */}
        <div style={styles.canvasWrapper} className="desktop-roadmap-canvas">
          <svg
            viewBox="0 0 1200 520"
            style={styles.svgCanvas}
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Defs for gradients and shadow filters */}
            <defs>
              <filter id="roadShadow" x="-5%" y="-10%" width="110%" height="130%">
                <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.08" />
              </filter>
              <filter id="circleGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.07" />
              </filter>
              <linearGradient id="roadSurfaceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ABB6B1" />
                <stop offset="50%" stopColor="#98A49F" />
                <stop offset="100%" stopColor="#87948F" />
              </linearGradient>
            </defs>

            {/* 1. Road Outer Shadow */}
            <path
              d={roadPathD}
              stroke="#000000"
              strokeWidth="42"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity="0.05"
              transform="translate(0, 5)"
            />

            {/* 2. Road Pavement Main Band */}
            <path
              d={roadPathD}
              stroke="url(#roadSurfaceGrad)"
              strokeWidth="40"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />

            {/* 3. Road Borders (Top & Bottom White Curb Lines) */}
            <path
              d={roadPathD}
              stroke="#CBD5D1"
              strokeWidth="40"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity="0.4"
            />
            <path
              d={roadPathD}
              stroke="url(#roadSurfaceGrad)"
              strokeWidth="36"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />

            {/* 4. Road Center Dashed Divider Line */}
            <path
              d={roadPathD}
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />

            {/* 5. Stems & Road Embedded Markers for each milestone */}
            {milestones.map((m) => {
              const isHovered = activeStep === m.id;
              // Determine vertical stem endpoints
              const stemStartY = m.textPosition === 'below-circle' ? m.circleY + 95 : m.circleY + 45;
              const stemEndY = m.roadY;

              return (
                <g key={`stem-${m.id}`}>
                  {/* Vertical Dotted Guide Line (Upper) */}
                  <line
                    x1={m.x}
                    y1={stemStartY}
                    x2={m.x}
                    y2={stemEndY}
                    stroke={m.color}
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    opacity={isHovered ? 1 : 0.85}
                  />

                  {/* Vertical Dotted Guide Line (Lower: Connecting road marker down to text below) */}
                  {m.textPosition === 'below-road' && (
                    <line
                      x1={m.x}
                      y1={m.roadY + 9}
                      x2={m.x}
                      y2={m.roadY + 38}
                      stroke={m.color}
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                      opacity={isHovered ? 1 : 0.85}
                    />
                  )}

                  {/* Road Marker: Outer White Disc */}
                  <circle
                    cx={m.x}
                    cy={m.roadY}
                    r={isHovered ? 11 : 9}
                    fill="#FFFFFF"
                    stroke="#DDE5E1"
                    strokeWidth="1.5"
                    style={{ transition: 'r 0.2s ease' }}
                  />

                  {/* Road Marker: Inner Colored Pin Dot */}
                  <circle
                    cx={m.x}
                    cy={m.roadY}
                    r={isHovered ? 7 : 5.5}
                    fill={m.color}
                    style={{ transition: 'r 0.2s ease' }}
                  />
                </g>
              );
            })}

            {/* 6. Floating Milestone Circles & Labels */}
            {milestones.map((m) => {
              const IconComp = m.icon;
              const isHovered = activeStep === m.id;

              return (
                <g
                  key={`card-${m.id}`}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setActiveStep(m.id)}
                  onMouseLeave={() => setActiveStep(null)}
                >
                  {/* Floating Circle Group */}
                  <g transform={`translate(${m.x}, ${m.circleY})`}>
                    {/* Outer Glow / Shadow */}
                    <circle
                      cx="0"
                      cy="0"
                      r={isHovered ? 45 : 42}
                      fill="#FFFFFF"
                      filter="url(#circleGlow)"
                      style={{ transition: 'all 0.25s ease' }}
                    />

                    {/* Outer Colored Ring */}
                    <circle
                      cx="0"
                      cy="0"
                      r="40"
                      fill="none"
                      stroke={m.color}
                      strokeWidth="2.5"
                      opacity="0.8"
                    />

                    {/* Middle Pale Accent Ring */}
                    <circle
                      cx="0"
                      cy="0"
                      r="35"
                      fill="none"
                      stroke={m.ringColor}
                      strokeWidth="1.5"
                      opacity="0.6"
                    />

                    {/* Inner White Center Fill */}
                    <circle
                      cx="0"
                      cy="0"
                      r="33"
                      fill="#FFFFFF"
                    />

                    {/* Milestone Number Badge (Small pill circle at top-left of the icon circle) */}
                    <circle
                      cx="-26"
                      cy="-26"
                      r="12"
                      fill={m.color}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x="-26"
                      y="-22"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="Inter, sans-serif"
                    >
                      {m.id}
                    </text>

                    {/* Central Icon */}
                    <foreignObject x="-16" y="-16" width="32" height="32">
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <IconComp size={22} color={m.color} strokeWidth={1.8} />
                      </div>
                    </foreignObject>
                  </g>

                  {/* Typography: Title & Description */}
                  {m.textPosition === 'below-circle' ? (
                    /* Position text right underneath the circle */
                    <foreignObject
                      x={m.x - 70}
                      y={m.circleY + 48}
                      width="140"
                      height="85"
                    >
                      <div
                        style={{
                          textAlign: 'center',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          padding: '0 2px',
                        }}
                      >
                        <div
                          style={{
                            fontSize: '12.5px',
                            fontWeight: '700',
                            color: isHovered ? m.color : '#17221B',
                            lineHeight: '1.25',
                            marginBottom: '4px',
                            transition: 'color 0.2s ease',
                          }}
                        >
                          {m.title}
                        </div>
                        <div
                          style={{
                            fontSize: '10.5px',
                            color: '#66736A',
                            lineHeight: '1.35',
                            fontWeight: '450',
                          }}
                        >
                          {m.desc}
                        </div>
                      </div>
                    </foreignObject>
                  ) : (
                    /* Position text safely below the road curb with clean clearance */
                    <foreignObject
                      x={m.x - 75}
                      y={m.roadY + 42}
                      width="150"
                      height="90"
                    >
                      <div
                        style={{
                          textAlign: 'center',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          padding: '0 2px',
                        }}
                      >
                        <div
                          style={{
                            fontSize: '12.5px',
                            fontWeight: '700',
                            color: isHovered ? m.color : '#17221B',
                            lineHeight: '1.25',
                            marginBottom: '4px',
                            transition: 'color 0.2s ease',
                          }}
                        >
                          {m.title}
                        </div>
                        <div
                          style={{
                            fontSize: '10.5px',
                            color: '#66736A',
                            lineHeight: '1.35',
                            fontWeight: '450',
                          }}
                        >
                          {m.desc}
                        </div>
                      </div>
                    </foreignObject>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile/Responsive View (Stacked Cards with Timeline Track) */}
        <div style={styles.mobileList} className="mobile-roadmap-list">
          {milestones.map((m, idx) => {
            const IconComp = m.icon;
            const isLast = idx === milestones.length - 1;
            return (
              <div key={`mob-${m.id}`} style={styles.mobileCard}>
                <div style={styles.mobileIconWrap}>
                  <div
                    style={{
                      ...styles.mobileCircle,
                      borderColor: m.color,
                      backgroundColor: m.lightColor,
                    }}
                  >
                    <IconComp size={22} color={m.color} strokeWidth={1.8} />
                    <span style={{ ...styles.mobileBadge, backgroundColor: m.color }}>
                      {m.id}
                    </span>
                  </div>
                  {!isLast && <div style={{ ...styles.mobileTrackLine, backgroundColor: m.color }} />}
                </div>
                <div style={styles.mobileTextWrap}>
                  <h4 style={{ ...styles.mobileTitle, color: '#17221B' }}>{m.title}</h4>
                  <p style={styles.mobileDesc}>{m.desc}</p>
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
    padding: '36px 0 75px 0',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    overflow: 'hidden',
    position: 'relative',
  },
  bgRippleCanvas: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 0,
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    zIndex: 1,
  },
  header: {
    textAlign: 'center',
    marginBottom: '35px',
    maxWidth: '650px',
  },
  eyebrow: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#21865A',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    display: 'inline-block',
    marginBottom: '10px',
  },
  heading: {
    fontSize: 'clamp(28px, 3.4vw, 40px)',
    fontWeight: '700',
    color: '#17221B',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    margin: '0 0 12px 0',
  },
  subheading: {
    fontSize: '14.5px',
    lineHeight: '1.55',
    color: '#66736A',
    margin: 0,
  },

  /* Desktop Road Canvas */
  canvasWrapper: {
    width: '100%',
    maxWidth: '1200px',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  svgCanvas: {
    width: '100%',
    height: 'auto',
    overflow: 'visible',
  },

  /* Mobile Responsive Timeline */
  mobileList: {
    display: 'none',
    width: '100%',
    maxWidth: '520px',
    flexDirection: 'column',
    gap: '20px',
    marginTop: '20px',
  },
  mobileCard: {
    display: 'flex',
    gap: '18px',
    alignItems: 'flex-start',
  },
  mobileIconWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  mobileCircle: {
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    border: '3px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    flexShrink: 0,
  },
  mobileBadge: {
    position: 'absolute',
    top: '-6px',
    right: '-6px',
    color: '#FFFFFF',
    fontSize: '9px',
    fontWeight: '700',
    padding: '2px 5px',
    borderRadius: '999px',
    border: '2px solid #FFFFFF',
  },
  mobileTrackLine: {
    width: '2px',
    height: '40px',
    opacity: 0.35,
    marginTop: '4px',
  },
  mobileTextWrap: {
    paddingTop: '6px',
  },
  mobileTitle: {
    fontSize: '15.5px',
    fontWeight: '700',
    margin: '0 0 4px 0',
  },
  mobileDesc: {
    fontSize: '13px',
    lineHeight: '1.45',
    color: '#66736A',
    margin: 0,
  },
};
