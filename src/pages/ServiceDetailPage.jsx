import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Home,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  Award,
  Layers,
  ChevronDown,
  Sparkles,
  Search,
  Scale
} from 'lucide-react';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import EarthoodFooter from '../components/earthood/EarthoodFooter';
import { apiClient } from '../api/client';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    apiClient
      .get(`/api/v1/services/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (!isMounted) return;
        const data = res?.data || res;
        if (data && data.title) {
          setService(data);
          document.title = `${data.title} | Alternate Green`;
        }
      })
      .catch((err) => {
        console.warn('[ServiceDetailPage] API fetch notice:', err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const displayTitle = service?.title || formatTitleFromSlug(slug);
  const displayBadge = service?.badge || 'ENVIRONMENTAL & CARBON ASSURANCE';
  const displaySummary =
    service?.summary ||
    'Supporting organizations and project developers with rigorous technical assessment, methodology review, baseline verification, and structured environmental assurance in line with leading international frameworks.';

  const steps = Array.isArray(service?.steps) && service.steps.length > 0
    ? service.steps
    : [
        {
          num: '01',
          badge: 'Phase 01',
          title: 'Project Scope & Baseline Assessment',
          desc: 'Establish project boundaries, review initial design documentation, baseline calculations, and applicable methodology requirements.',
        },
        {
          num: '02',
          badge: 'Phase 02',
          title: 'Methodology & Standards Alignment',
          desc: 'Examine applicability criteria, additionality considerations, emissions quantification methodologies, and regulatory baseline compliance.',
        },
        {
          num: '03',
          badge: 'Phase 03',
          title: 'Field & Documentation Review',
          desc: 'Conduct on-site or desk-based assessment of monitoring equipment, calibration records, metering logs, and operational telemetry.',
        },
        {
          num: '04',
          badge: 'Phase 04',
          title: 'Clarifications & Findings Issuance',
          desc: 'Identify outstanding queries, issue structured Clarification Requests (CLs) and Corrective Action Requests (CARs) where needed.',
        },
        {
          num: '05',
          badge: 'Phase 05',
          title: 'Independent Technical Review',
          desc: 'Independent internal audit committee scrutinizes assessment findings to ensure empirical consistency and objective impartiality.',
        },
        {
          num: '06',
          badge: 'Phase 06',
          title: 'Final Opinion & Reporting',
          desc: 'Compile comprehensive validation or verification statement and submit structured technical conclusions to applicable registries.',
        },
      ];

  const standards = Array.isArray(service?.standards) && service.standards.length > 0
    ? service.standards
    : [
        {
          name: 'ISO 14064-3 / ISO 14065',
          desc: 'Accredited international standard for greenhouse gas validation, verification, and environmental information statements.',
        },
        {
          name: 'Verified Carbon Standard (VCS)',
          desc: 'Global benchmark for voluntary greenhouse gas reduction, additionality, and permanent carbon credit issuance.',
        },
        {
          name: 'Gold Standard for Global Goals',
          desc: 'Rigorous framework ensuring climate mitigation additionality along with measurable UN Sustainable Development Goals (SDGs).',
        },
        {
          name: 'BRSR & GRI Frameworks',
          desc: 'Structured corporate ESG disclosures, Scope 1-3 carbon accounting, and technical assurance protocols.',
        },
      ];

  const faqs = Array.isArray(service?.faqs) && service.faqs.length > 0
    ? service.faqs
    : [
        {
          q: 'What is the standard timeline for this technical assessment?',
          a: 'Timelines vary based on project scale, methodology complexity, and document readiness. Standard validation cycles range from 4 to 8 weeks following receipt of complete documentation and baseline monitoring data.',
        },
        {
          q: 'What documentation is required prior to initiating the assessment?',
          a: 'Key prerequisites include the Project Design Document (PDD), baseline emissions calculations, calibration and monitoring records, ownership rights, and relevant environmental clearances.',
        },
        {
          q: 'How does Alternate Green safeguard impartiality and technical rigor?',
          a: 'All verification engagements follow strict conflict-of-interest screening, multi-tiered independent technical review committees, and ISO-aligned quality management procedures.',
        },
      ];

  return (
    <div style={styles.page}>
      <EarthoodHeader />

      {/* Hero Section */}
      <section style={styles.heroSection}>
        <style>{`
          .service-hero-cta-btn:hover {
            background-color: #185C43 !important;
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(18, 61, 43, 0.22) !important;
          }
          .service-step-card:hover {
            transform: translateY(-4px);
            border-color: #BDE0C7 !important;
            box-shadow: 0 14px 30px rgba(18, 61, 43, 0.08) !important;
          }
          .service-faq-item.is-open {
            border-color: #BDE0C7 !important;
            background: #FFFFFF !important;
          }
          @media (max-width: 1024px) {
            .service-detail-hero-grid {
              grid-template-columns: 1fr !important;
              gap: 28px !important;
            }
            .service-detail-steps-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 768px) {
            .service-detail-section {
              padding: 48px 16px !important;
            }
            .service-detail-standards-grid {
              grid-template-columns: 1fr !important;
            }
          }
          @media (max-width: 640px) {
            .service-detail-steps-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

        <div style={styles.container}>
          {/* Breadcrumb */}
          <div style={styles.breadcrumbRow}>
            <Link to="/" style={styles.breadcrumbLink}>
              <Home size={14} color="#55645A" />
              <span>Home</span>
            </Link>
            <span style={styles.breadcrumbSep}>/</span>
            <Link to="/services" style={styles.breadcrumbLink}>
              Services
            </Link>
            <span style={styles.breadcrumbSep}>/</span>
            <span style={styles.breadcrumbCurrent}>{displayTitle}</span>
          </div>

          {/* Top Hero Grid */}
          <div style={styles.heroGrid} className="service-detail-hero-grid">
            <div>
              <div style={styles.pillBadgeWrap}>
                <span style={styles.pillBadge}>{displayBadge}</span>
              </div>
              <h1 style={styles.heroHeading}>{displayTitle}</h1>
              <p style={styles.heroSubheading}>{displaySummary}</p>

              <div style={styles.ctaRow}>
                <Link to="/contact" style={styles.primaryCta} className="service-hero-cta-btn">
                  <span>Request Technical Assessment</span>
                  <ArrowRight size={16} color="#FFFFFF" strokeWidth={2.4} />
                </Link>
                <Link to="/services" style={styles.secondaryCta}>
                  <span>Explore All Services</span>
                </Link>
              </div>
            </div>

            {/* Right Meta Card */}
            <div style={styles.metaCard}>
              <div style={styles.metaBadge}>SERVICE HIGHLIGHTS</div>
              <h3 style={styles.metaHeading}>Evidence-Led Advisory &amp; Accreditation</h3>
              <p style={styles.metaDesc}>
                Conducted by certified greenhouse gas auditors, forestry modelers, and industrial energy specialists.
              </p>
              <div style={styles.metaDivider} />
              <div style={styles.metaList}>
                <div style={styles.metaItem}>
                  <CheckCircle2 size={16} color="#21865A" />
                  <span>Accredited Assessment Protocols</span>
                </div>
                <div style={styles.metaItem}>
                  <CheckCircle2 size={16} color="#21865A" />
                  <span>Transparent Finding Traceability</span>
                </div>
                <div style={styles.metaItem}>
                  <CheckCircle2 size={16} color="#21865A" />
                  <span>Multi-Tiered Technical Review</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Process Steps Roadmap */}
      <section style={styles.stepsSection} className="service-detail-section">
        <div style={styles.container}>
          <div style={styles.centerHeader}>
            <span style={styles.sectionBadge}>METHODOLOGY ROADMAP</span>
            <h2 style={styles.sectionHeading}>Structured Assessment Process</h2>
            <p style={styles.sectionSub}>
              Our step-by-step accredited workflow ensures empirical rigor, regulatory permanence, and seamless registry submission.
            </p>
          </div>

          <div style={styles.stepsGrid} className="service-detail-steps-grid">
            {steps.map((st, idx) => (
              <div key={idx} style={styles.stepCard} className="service-step-card">
                <div style={styles.stepHeaderRow}>
                  <span style={styles.stepNumBadge}>{st.num || `0${idx + 1}`}</span>
                  <span style={styles.stepPhaseTag}>{st.badge || `Phase ${idx + 1}`}</span>
                </div>
                <h3 style={styles.stepTitle}>{st.title}</h3>
                <p style={styles.stepDesc}>{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Frameworks & Standards */}
      {standards.length > 0 && (
        <section style={styles.standardsSection} className="service-detail-section">
          <div style={styles.container}>
            <div style={styles.centerHeader}>
              <span style={styles.sectionBadge}>GLOBAL RECOGNITION</span>
              <h2 style={styles.sectionHeading}>Applicable Standards &amp; Frameworks</h2>
              <p style={styles.sectionSub}>
                Assessments conducted in direct alignment with leading greenhouse gas programs and compliance registries.
              </p>
            </div>

            <div style={styles.standardsGrid} className="service-detail-standards-grid">
              {standards.map((std, idx) => (
                <div key={idx} style={styles.standardCard}>
                  <div style={styles.standardIconWrap}>
                    <Award size={22} color="#185C43" />
                  </div>
                  <div>
                    <h3 style={styles.standardName}>{std.name}</h3>
                    <p style={styles.standardDesc}>{std.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 4: FAQs */}
      {faqs.length > 0 && (
        <section style={styles.faqSection}>
          <div style={styles.container}>
            <div style={styles.centerHeader}>
              <span style={styles.sectionBadge}>TECHNICAL ADVISORY FAQ</span>
              <h2 style={styles.sectionHeading}>Frequently Asked Questions</h2>
              <p style={styles.sectionSub}>
                Key operational and technical details regarding this advisory service engagement.
              </p>
            </div>

            <div style={styles.faqListWrap}>
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      ...styles.faqItem,
                      borderColor: isOpen ? '#BDE0C7' : '#E3EAE4',
                      backgroundColor: isOpen ? '#FFFFFF' : '#FAFCF9',
                    }}
                    className={`service-faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={styles.faqQuestionBtn}
                    >
                      <span style={styles.faqQuestionText}>{faq.q}</span>
                      <ChevronDown
                        size={18}
                        color="#185C43"
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div style={styles.faqAnswerWrap}>
                        <p style={styles.faqAnswerText}>{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <EarthoodFinalCTA
        eyebrow="ENGAGE OUR TECHNICAL SPECIALISTS"
        heading={`Initiate Your ${displayTitle} Assessment.`}
        description="Connect with Alternate Green to evaluate your project scope, eligible methodologies, and verification roadmap."
        primaryBtnText="Consult Our Specialists"
        primaryBtnLink="/contact"
        secondaryBtnText="Explore All Services"
        secondaryBtnLink="/services"
        supportingPoints={[
          'Accredited Technical Evaluators',
          'Evidence-Led Empirical Integrity',
          'Structured Finding Documentation',
        ]}
      />

      <EarthoodFooter />
    </div>
  );
}

function formatTitleFromSlug(slug = '') {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

const styles = {
  page: {
    backgroundColor: '#FAFBF8',
    minHeight: '100vh',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
    boxSizing: 'border-box',
  },
  heroSection: {
    padding: '40px 6% 70px 6%',
    backgroundColor: '#FAFBF8',
    borderBottom: '1px solid #EEF3EE',
  },
  breadcrumbRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '24px',
    fontSize: '13px',
    color: '#55645A',
  },
  breadcrumbLink: {
    color: '#55645A',
    textDecoration: 'none',
    fontWeight: '500',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
  },
  breadcrumbSep: {
    color: '#CCD5CE',
  },
  breadcrumbCurrent: {
    color: '#123D2B',
    fontWeight: '600',
  },
  heroGrid: {
    display: 'grid',
    gridTemplateColumns: '1.35fr 1fr',
    gap: '48px',
    alignItems: 'center',
  },
  pillBadgeWrap: {
    marginBottom: '14px',
  },
  pillBadge: {
    display: 'inline-block',
    padding: '5px 14px',
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    borderRadius: '999px',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  heroHeading: {
    fontSize: 'clamp(32px, 3.8vw, 48px)',
    fontWeight: '800',
    color: '#123D2B',
    lineHeight: '1.16',
    letterSpacing: '-0.03em',
    margin: '0 0 18px 0',
  },
  heroSubheading: {
    fontSize: '16px',
    lineHeight: '1.65',
    color: '#4B5563',
    maxWidth: '560px',
    margin: '0 0 28px 0',
  },
  ctaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    flexWrap: 'wrap',
  },
  primaryCta: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#123D2B',
    color: '#FFFFFF',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
    padding: '12px 24px',
    borderRadius: '999px',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.16)',
    transition: 'all 0.2s ease',
  },
  secondaryCta: {
    display: 'inline-flex',
    alignItems: 'center',
    color: '#185C43',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
    padding: '11px 20px',
    borderRadius: '999px',
    border: '1px solid #D5E7DB',
    backgroundColor: '#FFFFFF',
  },
  metaCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E3EAE4',
    padding: '36px 32px',
    boxShadow: '0 10px 30px rgba(18, 61, 43, 0.05)',
  },
  metaBadge: {
    display: 'inline-block',
    fontSize: '11px',
    fontWeight: '700',
    color: '#185C43',
    backgroundColor: '#F0F8F2',
    border: '1px solid #D5E7DB',
    padding: '4px 10px',
    borderRadius: '6px',
    letterSpacing: '0.06em',
    marginBottom: '14px',
  },
  metaHeading: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.25',
    margin: '0 0 10px 0',
  },
  metaDesc: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: 0,
  },
  metaDivider: {
    height: '1px',
    backgroundColor: '#EEF3EE',
    margin: '20px 0',
  },
  metaList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13.5px',
    fontWeight: '600',
    color: '#1F2937',
  },
  stepsSection: {
    padding: '80px 6%',
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid #EEF3EE',
  },
  centerHeader: {
    textAlign: 'center',
    maxWidth: '680px',
    margin: '0 auto 52px auto',
  },
  sectionBadge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '999px',
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    marginBottom: '12px',
    border: '1px solid #D5E7DB',
  },
  sectionHeading: {
    fontSize: 'clamp(28px, 3.2vw, 38px)',
    fontWeight: '800',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
    margin: '0 0 12px 0',
  },
  sectionSub: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: 0,
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
  },
  stepCard: {
    backgroundColor: '#FAFCF9',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
    padding: '30px 26px',
    transition: 'all 0.25s ease',
    display: 'flex',
    flexDirection: 'column',
  },
  stepHeaderRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '16px',
  },
  stepNumBadge: {
    fontSize: '18px',
    fontWeight: '800',
    color: '#123D2B',
  },
  stepPhaseTag: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#185C43',
    backgroundColor: '#EBF5EF',
    padding: '3px 8px',
    borderRadius: '6px',
    letterSpacing: '0.04em',
  },
  stepTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.3',
    margin: '0 0 10px 0',
  },
  stepDesc: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: 0,
  },
  standardsSection: {
    padding: '80px 6%',
    backgroundColor: '#FAFBF8',
    borderBottom: '1px solid #EEF3EE',
  },
  standardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
  },
  standardCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    border: '1px solid #E3EAE4',
    padding: '24px 22px',
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)',
  },
  standardIconWrap: {
    width: '46px',
    height: '46px',
    borderRadius: '12px',
    backgroundColor: '#F0F8F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  standardName: {
    fontSize: '16.5px',
    fontWeight: '700',
    color: '#123D2B',
    margin: '0 0 6px 0',
  },
  standardDesc: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#55645A',
    margin: 0,
  },
  faqSection: {
    padding: '80px 6%',
    backgroundColor: '#FFFFFF',
  },
  faqListWrap: {
    maxWidth: '820px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  faqItem: {
    borderRadius: '16px',
    border: '1px solid #E3EAE4',
    overflow: 'hidden',
    transition: 'all 0.2s ease',
  },
  faqQuestionBtn: {
    width: '100%',
    padding: '18px 22px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
    gap: '16px',
  },
  faqQuestionText: {
    fontSize: '15.5px',
    fontWeight: '600',
    color: '#123D2B',
  },
  faqAnswerWrap: {
    padding: '0 22px 18px 22px',
    borderTop: '1px solid #F0F4F1',
    marginTop: '2px',
  },
  faqAnswerText: {
    fontSize: '14px',
    lineHeight: '1.65',
    color: '#55645A',
    margin: '12px 0 0 0',
  },
};
