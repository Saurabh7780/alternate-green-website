import React from 'react';
import { ShieldCheck, FileSearch, CheckCircle2 } from 'lucide-react';
import WorkflowCard from './WorkflowCard';
import usePageContent from '../hooks/usePageContent';

/**
 * OurApproachSection
 * Adapted for Alternate Green:
 * - Deep navy-forest panel (#0B1118) with generous 36px rounded corners
 * - Left column: "02 Our Approach", stacked headline "A rigorous science-based approach."
 *   and environmental assurance copy
 * - Right column: Solar PV & clean energy field assessment photo +
 *   three audit process cards (01 Scope & Baseline, 02 Audit & Telemetry, 03 Assurance & Issuance)
 */
export default function OurApproachSection() {
  const { getBlockContent } = usePageContent('home');
  const approachContent = getBlockContent('approach', {
    badge: 'Evidence-Led Technical Assessment',
    heading: 'A rigorous,\nevidence-based\napproach.',
    subheading: 'Alternate Green supports credible climate action through structured assessment, technical review, and transparent evaluation of environmental data and project documentation.',
  });
  const steps = [
    {
      number: '01',
      icon: ShieldCheck,
      title: 'Project Scope & Baseline',
      description: 'Define project boundaries, review baseline assumptions, and identify applicable methodologies and data requirements.',
      variant: 'mint',
      bgImage: '/images/solar_wind_island.jpg',
    },
    {
      number: '02',
      icon: FileSearch,
      title: 'Technical Review',
      description: 'Examine project documents, emissions data, monitoring records, and supporting evidence against applicable criteria.',
      variant: 'dark',
      bgImage: '/images/forest_aerial_road.jpg',
    },
    {
      number: '03',
      icon: CheckCircle2,
      title: 'Findings & Reporting',
      description: 'Document findings, clarify outstanding issues, and prepare clear technical conclusions in line with the agreed scope.',
      variant: 'emerald',
      bgImage: '/images/wind_turbines_landscape.jpg',
    },
  ];

  return (
    <section className="our-approach-section" id="how-speak-ai-works">
      <div className="section-container">
        {/* Deep Navy-Black Rounded Editorial Panel */}
        <div className="editorial-panel-dark">
          <div className="approach-grid">
            {/* Left Content Column (approx 34-38%) */}
            <div className="approach-left-col">
              <div>
                {/* Main Headline */}
                <h2 className="approach-headline" style={{ whiteSpace: 'pre-line' }}>
                  {approachContent.heading || (
                    <>
                      A rigorous,<br />
                      evidence-based<br />
                      approach.
                    </>
                  )}
                </h2>

                {/* Supporting Description */}
                <p className="approach-subtext">
                  {approachContent.subheading || 'Alternate Green supports credible climate action through structured assessment, technical review, and transparent evaluation of environmental data and project documentation.'}
                </p>
              </div>

              {/* Bottom Feature Pill */}
              <div className="approach-meta-badge">
                <span className="meta-dot" />
                <span>{approachContent.badge || 'Evidence-Led Technical Assessment'}</span>
              </div>
            </div>

            {/* Right Side: Portrait Image + 3 Process Cards */}
            <div className="approach-right-col">
              {/* Supporting Photography Card */}
              <div className="portrait-image-card">
                <img
                  src="/images/technical_rigor_clean_energy.jpg"
                  alt="Renewable Energy & Environmental Assurance Field Assessment"
                  className="portrait-img"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&h=900&auto=format&fit=crop&crop=entropy&q=85';
                  }}
                />
                <div className="portrait-overlay-gradient" />
                <div className="portrait-caption">
                  <span className="caption-tag">Technical Rigor</span>
                  <p className="caption-text">From project documentation to evidence-based assessment and clear technical findings.</p>
                </div>
              </div>

              {/* Process Cards Stack */}
              <div className="process-cards-stack">
                <div className="process-row-top">
                  <WorkflowCard {...steps[0]} />
                  <WorkflowCard {...steps[1]} />
                </div>
                <div className="process-row-bottom">
                  <WorkflowCard {...steps[2]} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .our-approach-section {
          padding-top: 52px;
          padding-bottom: 60px;
          position: relative;
          font-family: "Outfit", "Inter", -apple-system, sans-serif;
        }

        .section-container {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .editorial-panel-dark {
          background: linear-gradient(145deg, #E2F3CB 0%, #D8EDBE 52%, #CCE6B0 100%);
          border-radius: 32px;
          padding: clamp(38px, 4.2vw, 56px) clamp(32px, 3.8vw, 52px);
          width: 100%;
          margin: 0 auto;
          box-sizing: border-box;
          color: #0E2E1F;
          position: relative;
          overflow: hidden;
          box-shadow: 0 24px 64px rgba(49, 94, 70, 0.14);
          border: 1px solid rgba(49, 94, 70, 0.18);
        }

        .editorial-panel-dark::before {
          content: '';
          position: absolute;
          top: -25%;
          right: -10%;
          width: 650px;
          height: 650px;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.5) 0%, rgba(216, 237, 190, 0) 70%);
          pointer-events: none;
        }

        .approach-grid {
          display: grid;
          grid-template-columns: 1fr 1.65fr;
          gap: clamp(28px, 3.2vw, 48px);
          align-items: stretch;
        }

        .approach-left-col {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          min-height: 460px;
          padding: 6px 0;
        }

        .section-id-badge-dark {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .num-pill-dark {
          background-color: #123D28;
          border: 1px solid #0D2E1F;
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 999px;
        }

        .id-label-dark {
          font-size: 12.5px;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: #1E4D36;
        }

        .approach-headline {
          font-size: clamp(36px, 4vw, 54px);
          line-height: 1.08;
          font-weight: 800;
          letter-spacing: -0.035em;
          color: #0E2E1F;
          margin: 0 0 18px 0;
        }

        .approach-subtext {
          font-size: 16px;
          line-height: 1.62;
          color: #244633;
          max-width: 440px;
          margin: 0;
          font-weight: 450;
        }

        .approach-meta-badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background-color: rgba(22, 64, 46, 0.08);
          border: 1px solid rgba(22, 64, 46, 0.18);
          padding: 9px 18px;
          border-radius: 9999px;
          font-size: 13px;
          color: #123D2B;
          font-weight: 600;
          width: fit-content;
          margin-top: 28px;
        }

        .meta-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #21865A;
          box-shadow: 0 0 8px #21865A;
        }

        .approach-right-col {
          display: grid;
          grid-template-columns: 1fr 1.65fr;
          gap: 16px;
          align-items: stretch;
        }

        .portrait-image-card {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          min-height: 460px;
          height: 100%;
          background: #0E2E1F;
          border: 1px solid rgba(66, 184, 131, 0.25);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.18);
        }

        .portrait-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .portrait-image-card:hover .portrait-img {
          transform: scale(1.04);
        }

        .portrait-overlay-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(14, 46, 31, 0) 0%,
            rgba(14, 46, 31, 0.05) 45%,
            rgba(14, 46, 31, 0.72) 80%,
            rgba(14, 46, 31, 0.94) 100%
          );
          pointer-events: none;
        }

        .portrait-caption {
          position: absolute;
          bottom: 24px;
          left: 22px;
          right: 22px;
          z-index: 2;
        }

        .caption-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #D1E9B6;
          background: rgba(209, 233, 182, 0.18);
          border: 1px solid rgba(209, 233, 182, 0.35);
          padding: 4px 11px;
          border-radius: 999px;
          margin-bottom: 8px;
          backdrop-filter: blur(6px);
        }

        .caption-text {
          font-size: 14.5px;
          font-weight: 550;
          color: #FFFFFF;
          margin: 0;
          line-height: 1.45;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
        }

        .process-cards-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
          height: 100%;
          justify-content: space-between;
        }

        .process-row-top {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          flex: 1;
        }

        .process-row-bottom {
          display: grid;
          grid-template-columns: 1fr;
          flex: 1;
        }

        @media (max-width: 1140px) {
          .approach-grid {
            grid-template-columns: 1fr;
          }

          .approach-left-col {
            min-height: auto;
            margin-bottom: 28px;
          }
        }

        @media (max-width: 860px) {
          .our-approach-section {
            padding-top: 32px;
            padding-bottom: 40px;
          }

          .editorial-panel-dark {
            padding: 30px 22px;
            border-radius: 26px;
          }

          .approach-headline {
            font-size: clamp(30px, 6.5vw, 40px);
          }

          .approach-right-col {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .portrait-image-card {
            min-height: 320px;
          }

          .process-row-top {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .process-cards-stack {
            gap: 14px;
          }
        }
      `}</style>
    </section>
  );
}
