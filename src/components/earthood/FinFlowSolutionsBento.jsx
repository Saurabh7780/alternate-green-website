import React from 'react';
import { Rocket, Cpu, Network, ChevronRight, FileCheck, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * FinFlowSolutionsBento
 * Alternate Green Capabilities & Solutions Showcase:
 * - Headline: "Practical Expertise for a Changing Climate Landscape"
 * - Row 1: Carbon Project Assessment & Assurance
 * - Row 2: Digital GHG Data & Reporting Support
 * - Row 3: Standards & Methodology Alignment
 */
export default function FinFlowSolutionsBento({
  eyebrow = 'OUR CAPABILITIES',
  heading = (
    <>
      Practical Expertise for a Changing<br />
      Climate Landscape.
    </>
  ),
  description = 'Climate and carbon-related work requires a combination of technical understanding, reliable information, and structured assessment. Alternate Green aims to support organizations through services that address these requirements at different stages of their sustainability journey.',
  row1Title = (
    <>
      Carbon Project Assessment &amp;<br />
      Assurance
    </>
  ),
  row1Desc = 'Support for assessing climate project documentation, methodologies, baseline assumptions, monitoring information, and applicable requirements. The objective is to promote reliable project information and credible assessment outcomes.',
  row2Title = (
    <>
      Digital GHG Data &amp;<br />
      Reporting Support
    </>
  ),
  row2Desc = 'Support organizations in organizing greenhouse gas activity data, understanding emissions sources, and preparing structured information for carbon accounting and sustainability reporting.',
  row3Title = (
    <>
      Standards &amp; Methodology<br />
      Alignment
    </>
  ),
  row3Desc = 'Guidance on understanding applicable environmental standards, carbon methodologies, reporting frameworks, and documentation requirements relevant to a particular project or engagement.',
  items = null,
} = {}) {
  const activeRow1Title = (items && items[0]?.title) || row1Title;
  const activeRow1Desc = (items && (items[0]?.desc || items[0]?.description)) || row1Desc;
  const activeRow2Title = (items && items[1]?.title) || row2Title;
  const activeRow2Desc = (items && (items[1]?.desc || items[1]?.description)) || row2Desc;
  const activeRow3Title = (items && items[2]?.title) || row3Title;
  const activeRow3Desc = (items && (items[2]?.desc || items[2]?.description)) || row3Desc;
  return (
    <section style={styles.section} id="finflow-solutions">
      <style>{`
        .bento-row-card {
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }
        .bento-row-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.08) !important;
        }
        .bento-discover-link {
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .bento-discover-link:hover {
          color: #185C43 !important;
          transform: translateX(3px);
        }
        @media (max-width: 960px) {
          .bento-alternating-row {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
          .bento-order-reverse {
            direction: ltr !important;
          }
          .bento-order-reverse > :first-child {
            order: 2;
          }
          .bento-order-reverse > :last-child {
            order: 1;
          }
          .bento-integrations-capsule {
            gap: 8px !important;
            padding: 12px 14px !important;
          }
        }
        @media (max-width: 640px) {
          .bento-row-card {
            padding: 20px 16px !important;
          }
          .bento-content-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .bento-photo-wrap {
            height: 180px !important;
          }
          .bento-flowchart-card {
            padding: 24px 16px !important;
          }
          .bento-card-integrations {
            padding: 18px 14px !important;
          }
          .bento-integrations-capsule {
            border-radius: 20px !important;
            flex-wrap: wrap !important;
            justify-content: center !important;
            gap: 8px !important;
            padding: 12px 10px !important;
          }
          .bento-integrations-capsule > div {
            width: 36px !important;
            height: 36px !important;
            font-size: 11px !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* ========================================================================= */}
        {/* SECTION HEADER                                                            */}
        {/* ========================================================================= */}
        <div style={styles.headerBlock}>
          <div style={{ marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', color: '#185C43', backgroundColor: '#F0F8F2', padding: '6px 14px', borderRadius: '999px', textTransform: 'uppercase', display: 'inline-block' }}>
              {eyebrow}
            </span>
          </div>
          <h2 style={styles.mainHeading}>{heading}</h2>
          <p style={styles.subHeading}>{description}</p>
        </div>

        {/* ========================================================================= */}
        {/* 3 ALTERNATING FEATURE ROWS                                                */}
        {/* ========================================================================= */}
        <div style={styles.rowsList}>

          {/* ----------------- ROW 1: CARBON SOLUTIONS ----------------- */}
          <div className="bento-alternating-row" style={styles.featureRow}>
            {/* Left Visual Card: Soft Green Background + Lead Assessor + Floating Cards */}
            <div className="bento-row-card" style={styles.cardSageAdam}>
              <div style={styles.adamContentGrid} className="bento-content-grid">
                {/* Lead Assessor Photo */}
                <div style={styles.adamPhotoWrap} className="bento-photo-wrap">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80"
                    alt="Professional climate consultant reviewing project documentation"
                    style={styles.adamPhoto}
                  />
                </div>

                {/* Right Stacked White Cards */}
                <div style={styles.adamMetaCol}>
                  {/* Top Card */}
                  <div style={styles.balanceBadge}>
                    <div style={styles.balanceSquareIcon}>
                      <ShieldCheck size={18} color="#FFFFFF" strokeWidth={2.4} />
                    </div>
                    <div>
                      <div style={styles.balanceAmount}>Methodology-Led</div>
                      <div style={styles.balanceLabel}>Structured Assessment</div>
                    </div>
                  </div>

                  {/* Bottom Card */}
                  <div style={styles.adamNameBox}>
                    <div style={styles.adamName}>Technical Review Team</div>
                    <div style={styles.adamRole}>Carbon &amp; Environmental Specialists</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Narrative */}
            <div style={styles.narrativeCol}>
              <div style={styles.iconCircle}>
                <Rocket size={20} color="#185C43" strokeWidth={2.2} />
              </div>
              <h3 style={styles.narrativeTitle}>{activeRow1Title}</h3>
              <p style={styles.narrativeDesc}>{activeRow1Desc}</p>
              <Link to="/contact" className="bento-discover-link" style={styles.discoverLink}>
                <span>Discover More</span>
                <ChevronRight size={15} strokeWidth={2.6} style={{ marginTop: '1px' }} />
              </Link>
            </div>
          </div>

          {/* ----------------- ROW 2: DIGITAL GHG DATA & REPORTING SUPPORT ----------------- */}
          <div className="bento-alternating-row bento-order-reverse" style={styles.featureRowReverse}>
            {/* Left Narrative */}
            <div style={styles.narrativeCol}>
              <div style={styles.iconCircle}>
                <Cpu size={20} color="#185C43" strokeWidth={2.2} />
              </div>
              <h3 style={styles.narrativeTitle}>{activeRow2Title}</h3>
              <p style={styles.narrativeDesc}>{activeRow2Desc}</p>
              <Link to="/contact" className="bento-discover-link" style={styles.discoverLink}>
                <span>Discover More</span>
                <ChevronRight size={15} strokeWidth={2.6} style={{ marginTop: '1px' }} />
              </Link>
            </div>

            {/* Right Visual Card: Soft Yellow Flowchart */}
            <div className="bento-row-card bento-flowchart-card" style={styles.cardFlowchart}>
              <div style={styles.flowchartInnerContainer}>
                {/* Top Row: Scope 1 & 2 Data and Scope 3 Emissions */}
                <div style={styles.flowRow}>
                  <div style={styles.flowPill}>Scope 1 &amp; 2 Data</div>
                  <div style={styles.flowPill}>Scope 3 Emissions</div>
                </div>

                {/* Center Connecting Dashed Cross & PDF Badge */}
                <div style={styles.flowCenterSection}>
                  {/* Horizontal Dashed Line Behind */}
                  <div style={styles.flowDashLineHorizontal} />
                  {/* Vertical Dashed Line Behind */}
                  <div style={styles.flowDashLineVertical} />

                  {/* Center PDF White Card */}
                  <div style={styles.pdfCenterBadge}>
                    <div style={styles.pdfIconGreen}>
                      <FileCheck size={20} color="#FFFFFF" strokeWidth={2.4} />
                      <span style={styles.pdfTextSmall}>VERIFIED</span>
                    </div>
                    <div style={styles.pdfLabel}>GHG_Inventory.pdf</div>
                  </div>
                </div>

                {/* Bottom Row: Activity Data & Reporting Indicators */}
                <div style={styles.flowRow}>
                  <div style={styles.flowPill}>Activity Data</div>
                  <div style={styles.flowPill}>Reporting Indicators</div>
                </div>
              </div>
            </div>
          </div>

          {/* ----------------- ROW 3: STANDARDS & METHODOLOGY ALIGNMENT ----------------- */}
          <div className="bento-alternating-row" style={styles.featureRow}>
            {/* Left Visual Card: Deep Green Container + Single White Pill Capsule with 6 Frameworks */}
            <div className="bento-row-card bento-card-integrations" style={styles.cardIntegrations}>
              <div className="bento-integrations-capsule" style={styles.integrationsCapsule}>
                {/* 1. GHG Protocol */}
                <div style={styles.logoItemUnfccc} title="GHG Protocol Standards">GHG</div>
                {/* 2. ISO */}
                <div style={styles.logoItemIso} title="ISO 14064 Framework">ISO</div>
                {/* 3. Carbon Markets */}
                <div style={styles.logoItemVerra} title="Carbon Markets Methodologies">CM</div>
                {/* 4. Sustainability */}
                <div style={styles.logoItemGold} title="Sustainability Standards">SUS</div>
                {/* 5. Environmental */}
                <div style={styles.logoItemGcc} title="Environmental Criteria">ENV</div>
                {/* 6. ESG */}
                <div style={styles.logoItemGri} title="ESG Reporting Disclosures">ESG</div>
              </div>
            </div>

            {/* Right Narrative */}
            <div style={styles.narrativeCol}>
              <div style={styles.iconCircle}>
                <Network size={20} color="#185C43" strokeWidth={2.2} />
              </div>
              <h3 style={styles.narrativeTitle}>{activeRow3Title}</h3>
              <p style={styles.narrativeDesc}>{activeRow3Desc}</p>
              <Link to="/contact" className="bento-discover-link" style={styles.discoverLink}>
                <span>Discover More</span>
                <ChevronRight size={15} strokeWidth={2.6} style={{ marginTop: '1px' }} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '90px 24px 105px 24px',
    backgroundColor: '#FAFBF8',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#17221B',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1180px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
  headerBlock: {
    textAlign: 'center',
    marginBottom: '72px',
  },
  mainHeading: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: 'clamp(34px, 4.2vw, 48px)',
    fontWeight: '700',
    color: '#17221B',
    lineHeight: '1.16',
    letterSpacing: '-0.03em',
    margin: '0 0 16px 0',
  },
  subHeading: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '14.5px',
    lineHeight: '1.6',
    color: '#556359',
    margin: 0,
    fontWeight: '450',
    maxWidth: '680px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  rowsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '64px',
  },
  featureRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '56px',
    alignItems: 'center',
  },
  featureRowReverse: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '56px',
    alignItems: 'center',
  },
  narrativeCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    backgroundColor: '#F0F8F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '22px',
    boxShadow: '0 2px 6px rgba(18, 61, 43, 0.04)',
    border: '1px solid #E3EAE4',
  },
  narrativeTitle: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: 'clamp(24px, 2.5vw, 30px)',
    fontWeight: '700',
    color: '#17221B',
    lineHeight: '1.24',
    letterSpacing: '-0.025em',
    margin: '0 0 16px 0',
  },
  narrativeDesc: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '14px',
    lineHeight: '1.62',
    color: '#556359',
    margin: '0 0 24px 0',
    maxWidth: '460px',
    fontWeight: '450',
  },
  discoverLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '13.5px',
    fontWeight: '700',
    color: '#185C43',
    textDecoration: 'none',
  },

  /* ========================================================================= */
  /* CARD 1: SAGE GREEN AUDITOR + FLOATING WHITE CARDS                         */
  /* ========================================================================= */
  cardSageAdam: {
    backgroundColor: '#E5F4E3',
    borderRadius: '28px',
    padding: '28px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
  },
  adamContentGrid: {
    display: 'grid',
    gridTemplateColumns: '160px 1fr',
    gap: '20px',
    alignItems: 'center',
    width: '100%',
  },
  adamPhotoWrap: {
    borderRadius: '20px',
    overflow: 'hidden',
    height: '200px',
    backgroundColor: '#D1E6CF',
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.06)',
  },
  adamPhoto: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  adamMetaCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  balanceBadge: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '14px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.04)',
  },
  balanceSquareIcon: {
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    width: '34px',
    height: '34px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 6px rgba(24, 92, 67, 0.3)',
  },
  balanceAmount: {
    fontSize: '17px',
    fontWeight: '800',
    color: '#17221B',
    lineHeight: 1.15,
    letterSpacing: '-0.02em',
  },
  balanceLabel: {
    fontSize: '11px',
    color: '#185C43',
    marginTop: '2px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  adamNameBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '14px 20px',
    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.04)',
  },
  adamName: {
    fontSize: '15.5px',
    fontWeight: '700',
    color: '#17221B',
    letterSpacing: '-0.01em',
  },
  adamRole: {
    fontSize: '11px',
    color: '#556359',
    marginTop: '3px',
    fontWeight: '500',
  },

  /* ========================================================================= */
  /* CARD 2: SOFT YELLOW FLOWCHART CARD                                        */
  /* ========================================================================= */
  cardFlowchart: {
    backgroundColor: '#FFF8D9',
    borderRadius: '28px',
    padding: '36px 32px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '260px',
  },
  flowchartInnerContainer: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  flowRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    position: 'relative',
    zIndex: 2,
  },
  flowPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    padding: '10px 22px',
    fontSize: '12.5px',
    fontWeight: '700',
    color: '#17221B',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
    border: '1px solid rgba(0, 0, 0, 0.03)',
  },
  flowCenterSection: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    height: '110px',
  },
  flowDashLineHorizontal: {
    position: 'absolute',
    top: '50%',
    left: '10%',
    right: '10%',
    borderBottom: '2px dashed #E5D588',
    zIndex: 0,
  },
  flowDashLineVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    borderLeft: '2px dashed #E5D588',
    zIndex: 0,
  },
  pdfCenterBadge: {
    position: 'relative',
    zIndex: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '14px 18px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.06)',
  },
  pdfIconGreen: {
    backgroundColor: '#185C43',
    borderRadius: '8px',
    padding: '6px 10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 2px 6px rgba(24, 92, 67, 0.3)',
  },
  pdfTextSmall: {
    color: '#FFFFFF',
    fontSize: '8px',
    fontWeight: '800',
    marginTop: '1px',
    letterSpacing: '0.04em',
  },
  pdfLabel: {
    fontSize: '10.5px',
    fontWeight: '600',
    color: '#185C43',
    marginTop: '6px',
  },

  /* ========================================================================= */
  /* CARD 3: DEEP FOREST GREEN VESSEL + 7 GLOBAL REGISTRY BADGES               */
  /* ========================================================================= */
  cardIntegrations: {
    backgroundColor: '#123D2B',
    borderRadius: '28px',
    padding: '24px 28px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '260px',
  },
  integrationsCapsule: {
    backgroundColor: '#FFFFFF',
    borderRadius: '9999px',
    padding: '16px 24px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    boxSizing: 'border-box',
    gap: '12px',
  },
  logoItemUnfccc: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#0284C7',
    color: '#FFFFFF',
    fontSize: '13px',
    fontWeight: '800',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 2px 6px rgba(2, 132, 199, 0.25)',
  },
  logoItemVerra: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: '800',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 2px 6px rgba(24, 92, 67, 0.25)',
  },
  logoItemGold: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#D97706',
    color: '#FFFFFF',
    fontSize: '13px',
    fontWeight: '800',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 2px 6px rgba(217, 119, 6, 0.25)',
  },
  logoItemGcc: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#059669',
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: '800',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 2px 6px rgba(5, 150, 105, 0.25)',
  },
  logoItemIso: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#1E3A8A',
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: '800',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 2px 6px rgba(30, 58, 138, 0.25)',
  },
  logoItemCdp: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#0D9488',
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: '800',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 2px 6px rgba(13, 148, 136, 0.25)',
  },
  logoItemGri: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#14532D',
    color: '#FFFFFF',
    fontSize: '13px',
    fontWeight: '800',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 2px 6px rgba(20, 83, 45, 0.25)',
  },
};
