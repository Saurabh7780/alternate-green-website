import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Award, ArrowUpRight, Plus, Minus } from 'lucide-react';

export default function ContactKnowledgeBaseFaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'What differentiates Alternate Green from other auditing and assurance bodies?',
      a: 'Alternate Green combines accredited Designated Operational Entity (DOE) designation under UNFCCC with multi-registry Validation and Verification Body (VVB) status across Verra VCS, Gold Standard, and GCC. Our deep scientific protocols, prompt internal technical committee reviews, and conflict-of-interest-free governance guarantee investor-grade verification statements with industry-leading turnaround times.',
    },
    {
      q: 'What carbon registries, standards, and reporting frameworks do you support?',
      a: 'We are accredited to validate and verify projects under UNFCCC CDM, Verra VCS, Gold Standard for the Global Goals (GS4GG), Global Carbon Council (GCC), Social Carbon, Plan Vivo, Article 6.2/6.4 sovereign partnerships, and corporate ESG standards including SEBI BRSR Core, GRI, and ISSB IFRS S1/S2.',
    },
    {
      q: 'Why should we choose independent accredited assurance over internal estimations?',
      a: 'Self-reported carbon numbers lack market credibility, leaving organizations vulnerable to greenwashing penalties, regulatory scrutiny, and rejected carbon credit issuances. Independent third-party assurance provides empirical validation that withstands registry scrutiny, ratings agencies, institutional capital audits, and carbon border adjustments (CBAM).',
    },
    {
      q: 'What is the typical turnaround timeline for an audit engagement?',
      a: 'Timeline varies by project scale and sectoral methodology. Typical desk assessment and pre-audit feedback are completed within 48 to 72 hours. Standard Validation or Verification audits spanning initial desk review, on-site telemetry/stakeholder consultation, CAR/CL resolution, and final Technical Committee sign-off generally take 4 to 8 weeks.',
    },
    {
      q: 'Do you execute Non-Disclosure Agreements (NDAs) prior to project review?',
      a: 'Yes, absolutely. We execute mutual non-disclosure and confidentiality agreements before any proprietary baseline data, technical PDDs, engineering telemetry, or corporate financial documents are submitted to our audit portal.',
    },
  ];

  return (
    <section style={styles.faqSection}>
      <style>{`
        .contact-faq-grid {
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: 64px;
          align-items: start;
          position: relative;
        }

        @media (max-width: 1024px) {
          .contact-faq-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }

        .contact-faq-card:hover {
          border-color: #185C43 !important;
          box-shadow: 0 8px 24px -4px rgba(24, 92, 67, 0.08) !important;
        }

        .contact-btn-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(24, 92, 67, 0.3) !important;
        }
      `}</style>

      {/* Ambient Blur Glow behind FAQ */}
      <div style={styles.faqGlowRight} />
      <div style={styles.faqGlowLeft} />

      {/* Concentric Circles Background Left */}
      <svg
        style={styles.faqConcentricSvg}
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="250" cy="250" r="60" stroke="#185C43" strokeWidth="1.2" strokeOpacity="0.12" strokeDasharray="4 4" />
        <circle cx="250" cy="250" r="120" stroke="#185C43" strokeWidth="1.2" strokeOpacity="0.10" />
        <circle cx="250" cy="250" r="180" stroke="#185C43" strokeWidth="1.2" strokeOpacity="0.08" strokeDasharray="6 6" />
        <circle cx="250" cy="250" r="240" stroke="#185C43" strokeWidth="1.2" strokeOpacity="0.06" />
      </svg>

      <div style={styles.container}>
        <div className="contact-faq-grid">
          {/* Left Column: Title, Subtitle & Support Action Card */}
          <div style={styles.faqLeftCol}>
            <div style={styles.badgeWrapper}>
              <span style={styles.contactBadge}>
                <Sparkles size={12} color="#185C43" style={{ marginRight: 6 }} />
                Knowledge Base
              </span>
            </div>

            <h2 style={styles.faqMainTitle}>
              Frequently asked
              <br />
              questions (FAQ)
            </h2>

            <p style={styles.faqSubtitle}>
              Got questions about registry accreditation, sectoral scopes, additionality audits, or timelines? We have answers.
            </p>

            {/* Support consultation mini-card */}
            <div style={styles.faqSupportCard}>
              <div style={styles.faqSupportHeader}>
                <Award size={18} color="#185C43" />
                <span style={styles.faqSupportTitle}>Need bespoke methodology guidance?</span>
              </div>
              <p style={styles.faqSupportText}>
                Our senior lead auditors are available for direct 15-minute preliminary discovery calls.
              </p>
              <Link to="/services" className="contact-btn-hover" style={styles.faqSupportBtn}>
                <span>Explore Practice Areas</span>
                <ArrowUpRight size={14} color="#FFFFFF" />
              </Link>
            </div>
          </div>

          {/* Right Column: Sleek Accordion Cards */}
          <div style={styles.faqRightCol}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="contact-faq-card"
                  style={isOpen ? styles.faqCardOpen : styles.faqCard}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <div style={styles.faqQuestionRow}>
                    <h4 style={isOpen ? styles.faqQuestionActive : styles.faqQuestionText}>
                      {faq.q}
                    </h4>
                    <div style={isOpen ? styles.faqToggleBtnActive : styles.faqToggleBtn}>
                      {isOpen ? (
                        <Minus size={15} color="#FFFFFF" strokeWidth={2.4} />
                      ) : (
                        <Plus size={15} color="#185C43" strokeWidth={2.4} />
                      )}
                    </div>
                  </div>

                  {isOpen && (
                    <div style={styles.faqAnswerWrapper}>
                      <p style={styles.faqAnswerText}>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  faqSection: {
    padding: '70px 0 94px 0',
    backgroundColor: '#F7FAF7',
    background: 'linear-gradient(180deg, #FAFBF8 0%, #F1F6F2 100%)',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 2,
  },
  faqGlowRight: {
    position: 'absolute',
    top: '20%',
    right: '-70px',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(24, 92, 67, 0.12) 0%, rgba(221, 251, 136, 0.15) 50%, transparent 70%)',
    filter: 'blur(80px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  faqGlowLeft: {
    position: 'absolute',
    bottom: '-50px',
    left: '-80px',
    width: '450px',
    height: '450px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(66, 184, 131, 0.14) 0%, transparent 70%)',
    filter: 'blur(85px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  faqConcentricSvg: {
    position: 'absolute',
    top: '10%',
    left: '-40px',
    width: '460px',
    height: '460px',
    pointerEvents: 'none',
    zIndex: 1,
  },
  faqLeftCol: {
    paddingRight: '16px',
    position: 'relative',
    zIndex: 2,
  },
  badgeWrapper: {
    marginBottom: '16px',
  },
  contactBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#EBF4EE',
    color: '#185C43',
    padding: '6px 14px',
    borderRadius: '999px',
    fontSize: '12.5px',
    fontWeight: '700',
    letterSpacing: '0.04em',
    border: '1px solid #D6E7DC',
  },
  faqMainTitle: {
    fontSize: 'clamp(32px, 3.8vw, 46px)',
    fontWeight: '800',
    color: '#101828',
    lineHeight: '1.16',
    letterSpacing: '-0.03em',
    margin: '0 0 16px 0',
  },
  faqSubtitle: {
    fontSize: '15px',
    lineHeight: '1.65',
    color: '#55625B',
    margin: '0 0 32px 0',
    maxWidth: '420px',
  },
  faqSupportCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid #DFE7E1',
    boxShadow: '0 8px 20px rgba(18, 61, 43, 0.05)',
  },
  faqSupportHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '8px',
  },
  faqSupportTitle: {
    fontSize: '14.5px',
    fontWeight: '700',
    color: '#101828',
  },
  faqSupportText: {
    fontSize: '13px',
    lineHeight: '1.5',
    color: '#6B7280',
    margin: '0 0 16px 0',
  },
  faqSupportBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    borderRadius: '10px',
    padding: '10px 18px',
    fontSize: '13px',
    fontWeight: '700',
    textDecoration: 'none',
    boxShadow: '0 4px 12px rgba(24, 92, 67, 0.2)',
    transition: 'all 0.15s ease',
  },

  /* FAQ Right Accordion */
  faqRightCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    position: 'relative',
    zIndex: 2,
  },
  faqCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    border: '1px solid #DFE7E1',
    padding: '22px 24px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.02)',
  },
  faqCardOpen: {
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    border: '1.8px solid #185C43',
    padding: '22px 24px',
    cursor: 'pointer',
    boxShadow: '0 10px 28px -4px rgba(24, 92, 67, 0.1)',
  },
  faqQuestionRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
  },
  faqQuestionText: {
    fontSize: '15px',
    fontWeight: '700',
    color: '#101828',
    margin: 0,
    lineHeight: '1.4',
  },
  faqQuestionActive: {
    fontSize: '15.5px',
    fontWeight: '800',
    color: '#185C43',
    margin: 0,
    lineHeight: '1.4',
  },
  faqToggleBtn: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#F3F4F6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  faqToggleBtnActive: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#185C43',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  faqAnswerWrapper: {
    marginTop: '14px',
    paddingTop: '14px',
    borderTop: '1px solid #F3F4F6',
  },
  faqAnswerText: {
    fontSize: '14px',
    lineHeight: '1.7',
    color: '#4B5563',
    margin: 0,
  },
};

