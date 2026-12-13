import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import EarthoodHeader from './EarthoodHeader';
import EarthoodFinalCTA from './EarthoodFinalCTA';
import EarthoodFooter from './EarthoodFooter';
import PageBreadcrumb from '../common/PageBreadcrumb';
import {
  ArrowRight,
  CheckCircle2,
  Plus,
  X,
  FileCheck2,
  Users2,
  CalendarCheck2,
  ShieldCheck,
  Award,
  Globe,
  Sparkles,
  Layers,
  Check,
} from 'lucide-react';

export default function ServiceSubpageTemplate({ data }) {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (data.seoTitle) {
      document.title = data.seoTitle;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && data.seoDescription) {
      metaDesc.setAttribute('content', data.seoDescription);
    }
    window.scrollTo(0, 0);
  }, [data]);

  const {
    name,
    hero,
    intro,
    framework,
    howWeWork,
    considerations,
    capabilities,
    reportingAlignment,
    faqs,
    cta,
  } = data;

  const breadcrumbItems = [
    { label: 'Services', path: '/services' },
    { label: name },
  ];

  return (
    <div style={styles.page}>
      <style>{`
        .service-card-interactive {
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .service-card-interactive:hover {
          transform: translateY(-3px);
          border-color: #21865A !important;
          box-shadow: 0 12px 32px rgba(18, 61, 43, 0.08) !important;
        }
        .service-primary-btn {
          transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease;
        }
        .service-primary-btn:hover {
          transform: translateY(-2px);
          background-color: #123D2B !important;
          box-shadow: 0 8px 24px rgba(18, 61, 43, 0.3) !important;
        }
        .service-secondary-btn {
          transition: transform 0.18s ease, background-color 0.18s ease, border-color 0.18s ease;
        }
        .service-secondary-btn:hover {
          transform: translateY(-2px);
          background-color: #FFFFFF !important;
          border-color: #185C43 !important;
        }
        @media (max-width: 1024px) {
          .service-hero-boxed {
            padding: 40px 28px !important;
          }
          .service-two-col {
            grid-template-columns: 1fr !important;
          }
          .service-framework-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .service-steps-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .service-hero-boxed {
            padding: 30px 20px !important;
            border-radius: 20px !important;
          }
          .service-framework-grid {
            grid-template-columns: 1fr !important;
          }
          .service-steps-grid {
            grid-template-columns: 1fr !important;
          }
          .service-pill-row {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
      `}</style>

      <EarthoodHeader />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION (Boxed, Ambient Mint Glow, High Contrast Typography)      */}
      {/* ========================================================================= */}
      <section style={styles.heroSection}>
        <div style={styles.container}>
          <PageBreadcrumb items={breadcrumbItems} style={{ marginBottom: '20px' }} />

          <div style={styles.heroBoxedCard} className="service-hero-boxed">
            {/* Ambient Ambient Glow Circles */}
            <div style={styles.heroGlowTopLeft} />
            <div style={styles.heroGlowBottomRight} />

            <div style={styles.heroContent}>
              {/* Eyebrow */}
              <div style={styles.eyebrowWrap}>
                <span style={styles.eyebrowBadge}>
                  <Sparkles size={12} color="#185C43" style={{ marginRight: 6 }} />
                  {hero.eyebrow}
                </span>
              </div>

              {/* Main Heading */}
              <h1 style={styles.heroHeading}>{hero.heading}</h1>

              {/* Description */}
              <p style={styles.heroDescription}>{hero.description}</p>

              {/* 4 Visual Highlight Pills */}
              {hero.visualLabels && (
                <div style={styles.heroPillRow} className="service-pill-row">
                  {hero.visualLabels.map((lbl, idx) => (
                    <div key={idx} style={styles.heroPill}>
                      <span style={styles.pillDot} />
                      <span>{lbl}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* CTA Buttons */}
              <div style={styles.heroBtnRow}>
                <Link to={hero.primaryCta.link} style={styles.primaryBtn} className="service-primary-btn">
                  <span>{hero.primaryCta.text}</span>
                  <ArrowRight size={15} style={{ marginLeft: 6 }} />
                </Link>

                {hero.secondaryCta && (
                  <a href={hero.secondaryCta.link} style={styles.secondaryBtn} className="service-secondary-btn">
                    <span>{hero.secondaryCta.text}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. INTRODUCTION & 2 INFORMATION CARDS                                     */}
      {/* ========================================================================= */}
      <section style={styles.section} id="overview">
        <div style={styles.container}>
          <div style={styles.headerBlock}>
            <span style={styles.sectionEyebrow}>{intro.label}</span>
            <h2 style={styles.sectionTitle}>{intro.heading}</h2>
            <p style={styles.sectionSubtitle}>{intro.description}</p>
          </div>

          <div style={styles.twoColGrid} className="service-two-col">
            {intro.cards.map((c, idx) => (
              <div key={idx} style={styles.infoCard} className="service-card-interactive">
                <div style={styles.infoCardTop}>
                  <span style={styles.infoCardTag}>{c.tag}</span>
                </div>
                <h3 style={styles.infoCardTitle}>{c.title}</h3>
                <p style={styles.infoCardDesc}>{c.desc}</p>
                {c.points && (
                  <ul style={styles.infoCardPoints}>
                    {c.points.map((pt, pIdx) => (
                      <li key={pIdx} style={styles.infoCardPoint}>
                        <Check size={14} color="#21865A" style={{ marginRight: 8, flexShrink: 0 }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. TECHNICAL FRAMEWORK (6 Cards)                                          */}
      {/* ========================================================================= */}
      <section style={styles.sectionAlt} id="framework">
        <div style={styles.container}>
          <div style={styles.headerBlock}>
            <span style={styles.sectionEyebrow}>{framework.label}</span>
            <h2 style={styles.sectionTitle}>{framework.heading}</h2>
            <p style={styles.sectionSubtitle}>{framework.description}</p>
          </div>

          <div style={styles.frameworkGrid} className="service-framework-grid">
            {framework.cards.map((c, idx) => (
              <div key={idx} style={styles.frameworkCard} className="service-card-interactive">
                <div style={styles.stepNumPill}>{c.step}</div>
                <h3 style={styles.frameworkCardTitle}>{c.title}</h3>
                <p style={styles.frameworkCardDesc}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. HOW WE WORK (Engagement Process 4 Steps)                                */}
      {/* ========================================================================= */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.headerBlock}>
            <span style={styles.sectionEyebrow}>ENGAGEMENT PROCESS</span>
            <h2 style={styles.sectionTitle}>{howWeWork.heading}</h2>
            <p style={styles.sectionSubtitle}>{howWeWork.description}</p>
          </div>

          <div style={styles.stepsGrid} className="service-steps-grid">
            {howWeWork.steps.map((s, idx) => (
              <div key={idx} style={styles.stepCard} className="service-card-interactive">
                <div style={styles.stepIndexPill}>{s.num}</div>
                <h3 style={styles.stepCardTitle}>{s.title}</h3>
                <p style={styles.stepCardDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. KEY CONSIDERATIONS / TECHNICAL PRINCIPLES                              */}
      {/* ========================================================================= */}
      {considerations && (
        <section style={styles.sectionAlt}>
          <div style={styles.container}>
            <div style={styles.headerBlock}>
              <span style={styles.sectionEyebrow}>{considerations.label}</span>
              <h2 style={styles.sectionTitle}>{considerations.heading}</h2>
            </div>

            <div style={styles.considerationsGrid}>
              {considerations.cards.map((c, idx) => (
                <div key={idx} style={styles.considerationCard} className="service-card-interactive">
                  <div style={styles.considerationIconBox}>
                    <ShieldCheck size={20} color="#185C43" />
                  </div>
                  <h3 style={styles.considerationTitle}>{c.title}</h3>
                  <p style={styles.considerationDesc}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 6. CAPABILITIES (3 Cards)                                                 */}
      {/* ========================================================================= */}
      {capabilities && (
        <section style={styles.section}>
          <div style={styles.container}>
            <div style={styles.headerBlock}>
              <span style={styles.sectionEyebrow}>APPLIED CAPABILITIES</span>
              <h2 style={styles.sectionTitle}>{capabilities.heading}</h2>
              <p style={styles.sectionSubtitle}>{capabilities.description}</p>
            </div>

            <div style={styles.capabilitiesGrid}>
              {capabilities.cards.map((c, idx) => (
                <div key={idx} style={styles.capabilityCard} className="service-card-interactive">
                  <div style={styles.capabilityIconBox}>
                    <Award size={22} color="#185C43" />
                  </div>
                  <h3 style={styles.capabilityTitle}>{c.title}</h3>
                  <p style={styles.capabilityDesc}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 7. REPORTING ALIGNMENT (For ESG & Framework Support)                      */}
      {/* ========================================================================= */}
      {reportingAlignment && (
        <section style={styles.sectionAlt}>
          <div style={styles.container}>
            <div style={styles.headerBlock}>
              <span style={styles.sectionEyebrow}>REPORTING & FRAMEWORKS</span>
              <h2 style={styles.sectionTitle}>{reportingAlignment.heading}</h2>
              <p style={styles.sectionSubtitle}>{reportingAlignment.description}</p>
            </div>

            <div style={styles.frameworkGrid} className="service-framework-grid">
              {reportingAlignment.cards.map((c, idx) => (
                <div key={idx} style={styles.frameworkCard} className="service-card-interactive">
                  <div style={styles.alignmentIconBox}>
                    <Globe size={18} color="#21865A" />
                  </div>
                  <h3 style={styles.frameworkCardTitle}>{c.title}</h3>
                  <p style={styles.frameworkCardDesc}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 8. FREQUENTLY ASKED QUESTIONS (Accordion)                                 */}
      {/* ========================================================================= */}
      {faqs && faqs.length > 0 && (
        <section style={styles.section}>
          <div style={styles.container}>
            <div style={styles.headerBlock}>
              <span style={styles.sectionEyebrow}>COMMON QUESTIONS</span>
              <h2 style={styles.sectionTitle}>Frequently Asked Questions</h2>
              <p style={styles.sectionSubtitle}>
                Key answers and guidance regarding {name.toLowerCase()} engagements with Alternate Green.
              </p>
            </div>

            <div style={styles.faqList}>
              {faqs.map((f, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      ...styles.faqItem,
                      ...(isOpen ? styles.faqItemOpen : {}),
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={styles.faqBtn}
                    >
                      <span style={{ ...styles.faqQuestion, color: isOpen ? '#185C43' : '#111827' }}>
                        {f.q}
                      </span>
                      <div
                        style={{
                          ...styles.faqIcon,
                          backgroundColor: isOpen ? '#185C43' : '#F1F4F0',
                          color: isOpen ? '#FFFFFF' : '#185C43',
                        }}
                      >
                        {isOpen ? <X size={15} /> : <Plus size={15} />}
                      </div>
                    </button>
                    {isOpen && (
                      <div style={styles.faqAnswerWrap}>
                        <p style={styles.faqAnswer}>{f.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 9. FINAL CALL TO ACTION                                                   */}
      {/* ========================================================================= */}
      <EarthoodFinalCTA
        eyebrow="LET'S WORK TOGETHER"
        heading={cta.heading}
        description={cta.description}
        primaryBtnText={cta.primaryBtn}
        primaryBtnLink="/contact"
        secondaryBtnText={cta.secondaryBtn}
        secondaryBtnLink="/services"
        supportingPoints={[
          'Clear Scope Definition',
          'Evidence-Led Assessment',
          'Transparent Communication',
        ]}
      />

      {/* ========================================================================= */}
      {/* 10. FOOTER                                                                */}
      {/* ========================================================================= */}
      <EarthoodFooter />
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: '#FAFBF8',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#101828',
    WebkitFontSmoothing: 'antialiased',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 2,
  },

  /* Hero Section */
  heroSection: {
    padding: '24px 0 40px 0',
    backgroundColor: '#FAFBF8',
    position: 'relative',
    boxSizing: 'border-box',
  },
  heroBoxedCard: {
    backgroundColor: '#F6FAF7',
    background:
      'radial-gradient(circle at 10% 25%, rgba(189, 232, 208, 0.5) 0%, transparent 45%), radial-gradient(circle at 90% 40%, rgba(206, 240, 222, 0.45) 0%, transparent 45%), linear-gradient(180deg, #F5FAF6 0%, #FFFFFF 50%, #F4F9F5 100%)',
    borderRadius: '28px',
    border: '1px solid #DFEBE1',
    boxShadow: '0 16px 40px -10px rgba(18, 61, 43, 0.06)',
    padding: '52px 48px',
    position: 'relative',
    overflow: 'hidden',
    boxSizing: 'border-box',
    textAlign: 'center',
  },
  heroGlowTopLeft: {
    position: 'absolute',
    top: '-40px',
    left: '-40px',
    width: '420px',
    height: '420px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(189, 232, 208, 0.7) 0%, rgba(220, 246, 230, 0.35) 45%, transparent 70%)',
    filter: 'blur(55px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  heroGlowBottomRight: {
    position: 'absolute',
    bottom: '-40px',
    right: '-40px',
    width: '420px',
    height: '420px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(206, 240, 222, 0.6) 0%, rgba(235, 248, 240, 0.25) 50%, transparent 70%)',
    filter: 'blur(55px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '820px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  eyebrowWrap: {
    marginBottom: '16px',
  },
  eyebrowBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#EDF5F0',
    border: '1px solid #D5E7DB',
    padding: '6px 16px',
    borderRadius: '999px',
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.08em',
    color: '#185C43',
    textTransform: 'uppercase',
  },
  heroHeading: {
    fontSize: 'clamp(32px, 4vw, 50px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.18',
    letterSpacing: '-0.025em',
    margin: '0 0 18px 0',
  },
  heroDescription: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#475569',
    maxWidth: '680px',
    margin: '0 0 28px 0',
  },
  heroPillRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '32px',
  },
  heroPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E2E8F0',
    padding: '6px 14px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#1E293B',
    boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
  },
  pillDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#21865A',
  },
  heroBtnRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '14px',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    fontSize: '14px',
    fontWeight: '600',
    padding: '12px 26px',
    borderRadius: '999px',
    textDecoration: 'none',
    boxShadow: '0 4px 14px rgba(24, 92, 67, 0.25)',
  },
  secondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#EDF5F0',
    color: '#185C43',
    fontSize: '14px',
    fontWeight: '600',
    padding: '12px 24px',
    borderRadius: '999px',
    textDecoration: 'none',
    border: '1px solid #D5E7DB',
  },

  /* Section Common Styling */
  section: {
    padding: '72px 0',
    backgroundColor: '#FAFBF8',
  },
  sectionAlt: {
    padding: '72px 0',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid #EEF2EE',
    borderBottom: '1px solid #EEF2EE',
  },
  headerBlock: {
    textAlign: 'center',
    maxWidth: '720px',
    margin: '0 auto 48px auto',
  },
  sectionEyebrow: {
    fontSize: '11.5px',
    fontWeight: '800',
    letterSpacing: '0.08em',
    color: '#21865A',
    textTransform: 'uppercase',
    display: 'inline-block',
    marginBottom: '8px',
  },
  sectionTitle: {
    fontSize: 'clamp(26px, 3.2vw, 36px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.25',
    letterSpacing: '-0.02em',
    margin: '0 0 12px 0',
  },
  sectionSubtitle: {
    fontSize: '14.5px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: 0,
  },

  /* 2-Col Info Cards */
  twoColGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E5EBE5',
    padding: '36px 32px',
    boxShadow: '0 6px 20px rgba(18, 61, 43, 0.03)',
    display: 'flex',
    flexDirection: 'column',
  },
  infoCardTop: {
    marginBottom: '16px',
  },
  infoCardTag: {
    display: 'inline-block',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.06em',
    color: '#185C43',
    backgroundColor: '#EDF5F0',
    padding: '4px 10px',
    borderRadius: '6px',
  },
  infoCardTitle: {
    fontSize: '21px',
    fontWeight: '700',
    color: '#123D2B',
    margin: '0 0 12px 0',
  },
  infoCardDesc: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: '0 0 20px 0',
  },
  infoCardPoints: {
    listStyle: 'none',
    padding: 0,
    margin: 'auto 0 0 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    borderTop: '1px solid #F1F5F1',
    paddingTop: '18px',
  },
  infoCardPoint: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '13px',
    fontWeight: '500',
    color: '#1E293B',
  },

  /* 3-Col Framework Grid */
  frameworkGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '22px',
  },
  frameworkCard: {
    backgroundColor: '#FAFBF9',
    borderRadius: '20px',
    border: '1px solid #E8ECE6',
    padding: '28px 24px',
    display: 'flex',
    flexDirection: 'column',
  },
  stepNumPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#EDF5F0',
    color: '#185C43',
    fontSize: '11px',
    fontWeight: '800',
    padding: '3px 10px',
    borderRadius: '999px',
    marginBottom: '14px',
  },
  frameworkCardTitle: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#123D2B',
    margin: '0 0 8px 0',
  },
  frameworkCardDesc: {
    fontSize: '13px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: 0,
  },

  /* 4-Col Steps Grid */
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
  },
  stepCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    border: '1px solid #E5EBE5',
    padding: '28px 22px',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 4px 14px rgba(18, 61, 43, 0.03)',
  },
  stepIndexPill: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  stepCardTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#123D2B',
    margin: '0 0 8px 0',
  },
  stepCardDesc: {
    fontSize: '12.5px',
    lineHeight: '1.55',
    color: '#55645A',
    margin: 0,
  },

  /* Considerations (4 Cards) */
  considerationsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '20px',
  },
  considerationCard: {
    backgroundColor: '#FAFBF9',
    borderRadius: '18px',
    border: '1px solid #E5EBE5',
    padding: '26px 22px',
    display: 'flex',
    flexDirection: 'column',
  },
  considerationIconBox: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    backgroundColor: '#EDF5F0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  considerationTitle: {
    fontSize: '16.5px',
    fontWeight: '700',
    color: '#123D2B',
    margin: '0 0 8px 0',
  },
  considerationDesc: {
    fontSize: '13px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: 0,
  },

  /* Capabilities (3 Cards) */
  capabilitiesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
  },
  capabilityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '22px',
    border: '1px solid #E5EBE5',
    padding: '32px 26px',
    boxShadow: '0 6px 20px rgba(18, 61, 43, 0.03)',
    display: 'flex',
    flexDirection: 'column',
  },
  capabilityIconBox: {
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    backgroundColor: '#EDF5F0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '18px',
  },
  capabilityTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#123D2B',
    margin: '0 0 10px 0',
  },
  capabilityDesc: {
    fontSize: '13.5px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: 0,
  },
  alignmentIconBox: {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    backgroundColor: '#EDF5F0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '14px',
  },

  /* FAQs */
  faqList: {
    maxWidth: '860px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  faqItem: {
    backgroundColor: '#FFFFFF',
    border: '1px solid #ECEFEA',
    borderRadius: '16px',
    overflow: 'hidden',
    transition: 'all 0.2s ease',
  },
  faqItemOpen: {
    borderColor: '#BDD9C8',
    boxShadow: '0 6px 20px rgba(24, 92, 67, 0.05)',
  },
  faqBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 24px',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
    gap: '16px',
  },
  faqQuestion: {
    fontSize: '15px',
    fontWeight: '700',
    lineHeight: '1.35',
  },
  faqIcon: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'all 0.2s ease',
  },
  faqAnswerWrap: {
    padding: '0 24px 20px 24px',
  },
  faqAnswer: {
    fontSize: '13.8px',
    lineHeight: '1.65',
    color: '#55645A',
    margin: 0,
  },
};

