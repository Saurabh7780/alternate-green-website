import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X } from 'lucide-react';
import usePageContent from '../../hooks/usePageContent';

export default function HomeFAQSection({
  eyebrow = null,
  mainHeading = null,
  callCardTitle = null,
  callCardSub = null,
  callCardBtnText = null,
  callCardBtnLink = null,
  faqs: customFaqs = null,
} = {}) {
  const [openFaq, setOpenFaq] = useState(0); // 1st FAQ open by default
  const { getBlockContent } = usePageContent('home');
  const faqContent = getBlockContent('faq', {
    badge: 'FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Tell us about your climate or sustainability objectives. Our team can help clarify the relevant scope, information needs, and potential next steps.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_url: '/contact',
  });

  const displayEyebrow = eyebrow || faqContent.badge || 'FAQS';
  const displayHeading = mainHeading || faqContent.heading || null;
  const displayCardTitle = callCardTitle || faqContent.call_card_title || 'Discuss Your Project';
  const displayCardSub = callCardSub || faqContent.call_card_sub || 'Tell us about your climate or sustainability objectives. Our team can help clarify the relevant scope, information needs, and potential next steps.';
  const displayCardBtnText = callCardBtnText || faqContent.call_card_btn_text || 'Contact Our Team';
  const displayCardBtnLink = callCardBtnLink || faqContent.call_card_btn_url || '/contact';

  const faqs = [
    {
      q: 'What does Alternate Green specialize in?',
      a: 'Alternate Green focuses on climate and environmental consultancy, including carbon project assessment, greenhouse gas accounting, and ESG or sustainability support within its actual service scope. Engagements are defined according to client needs and applicable requirements.',
    },
    {
      q: 'Who can work with Alternate Green?',
      a: 'Project developers, businesses, and organizations seeking support with climate initiatives, emissions data, project documentation, or sustainability reporting can contact our team to discuss their requirements.',
    },
    {
      q: 'How long does a typical engagement take?',
      a: 'Timelines depend on project complexity, scope, documentation quality, and review requirements. We establish the expected schedule after understanding the engagement and information available.',
    },
    {
      q: 'Which standards and frameworks do you work with?',
      a: 'The applicable standards and frameworks depend on the service, project type, and agreed scope. We identify relevant requirements during initial discussions and confirm the appropriate approach before work begins.',
    },
    {
      q: 'What information is needed to get started?',
      a: 'An initial discussion typically covers the project objectives, location, applicable methodology or reporting framework, available documentation, emissions or monitoring data, and desired timeline.',
    },
    {
      q: 'How do you support quality and transparency?',
      a: 'Quality is supported through clearly defined scope, systematic document review, traceable evidence, documented findings, and communication of relevant limitations. Formal assurance work follows the applicable requirements and authorized scope.',
    },
  ];

  return (
    <section style={styles.section} id="home-faq" className="home-faq-section">
      <style>{`
        .home-faq-grid {
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: 48px;
          align-items: stretch;
        }
        .home-faq-btn-hover {
          transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease, background-color 0.2s ease;
        }
        .home-faq-btn-hover:hover {
          transform: translateY(-2px);
          background-color: #264A37 !important;
          box-shadow: 0 10px 24px rgba(49, 94, 70, 0.35) !important;
        }
        .home-faq-card-interactive {
          transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
        }
        .home-faq-card-interactive:hover {
          border-color: #D1D5DB !important;
        }

        @media (max-width: 960px) {
          .home-faq-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
        @media (max-width: 640px) {
          .home-faq-section {
            padding: 48px 12px !important;
          }
          .home-faq-container {
            padding: 0 !important;
          }
          .home-faq-badge-wrap {
            text-align: center !important;
          }
          .home-faq-main-title {
            text-align: center !important;
            font-size: 30px !important;
          }
          .home-faq-call-card {
            padding: 22px 18px !important;
            width: 100% !important;
            box-sizing: border-box !important;
          }
          .home-faq-card-interactive {
            padding: 18px 16px !important;
          }
        }
      `}</style>

      {/* ========================================================================= */}
      {/* CENTER GREENISH AMBIENT GLOW (MATCHING USER SCREENSHOT)                    */}
      {/* ========================================================================= */}
      <div style={styles.centerGreenishGlow} />
      <div style={styles.centerGreenishImageGlow} />

      <div style={styles.container} className="home-faq-container">
        <div className="home-faq-grid">
          {/* ============================================================= */}
          {/* LEFT COLUMN: Eyebrow, Title & "Book a 15 min call" Card       */}
          {/* ============================================================= */}
          <div style={styles.leftCol}>
            {/* Category Pill with Red/Coral Dot */}
            <div style={styles.badgeWrap} className="home-faq-badge-wrap">
              <span style={styles.faqBadge}>
                <span style={styles.redDot} />
                {displayEyebrow}
              </span>
            </div>

            {/* Main Headline with exact Hero Section Typography */}
            <h2 style={styles.mainTitle} className="home-faq-main-title">{displayHeading || (<>Frequently<br />Asked<br />Questions</>)}</h2>

            {/* "Discuss Your Project" Card */}
            <div style={styles.callCard}>
              {/* Title & Subtitle */}
              <h3 style={styles.callCardTitle}>{displayCardTitle}</h3>
              <p style={styles.callCardSub}>{displayCardSub}</p>

              {/* Action Button */}
              <Link
                to={displayCardBtnLink}
                className="home-faq-btn-hover"
                style={styles.callCardBtn}
              >
                <span>{displayCardBtnText}</span>
              </Link>
            </div>
          </div>

          {/* ============================================================= */}
          {/* RIGHT COLUMN: 6 Sleek Accordion Cards (+ and × toggles)       */}
          {/* ============================================================= */}
          <div style={styles.rightCol}>
            {(customFaqs || faqs).map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="home-faq-card-interactive"
                  style={isOpen ? styles.faqCardOpen : styles.faqCardClosed}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <div style={styles.faqQuestionRow}>
                    <h4 style={styles.faqQuestionText}>{faq.q}</h4>
                    <button
                      type="button"
                      style={styles.toggleBtn}
                      aria-label={isOpen ? 'Close FAQ' : 'Open FAQ'}
                    >
                      {isOpen ? (
                        <X size={16} color="#374151" strokeWidth={2.4} />
                      ) : (
                        <Plus size={16} color="#374151" strokeWidth={2.4} />
                      )}
                    </button>
                  </div>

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
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '96px 0',
    backgroundColor: '#FAFBF8',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },

  /* Center Greenish Ambient Glow (matching user screenshot media_1793680545394_74a38418.jpg) */
  centerGreenishGlow: {
    position: 'absolute',
    top: '50%',
    left: '42%',
    transform: 'translate(-50%, -50%)',
    width: '680px',
    height: '560px',
    borderRadius: '50%',
    background: 'radial-gradient(ellipse at center, rgba(195, 236, 218, 0.65) 0%, rgba(220, 246, 233, 0.40) 45%, rgba(250, 251, 248, 0) 75%)',
    filter: 'blur(55px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  centerGreenishImageGlow: {
    position: 'absolute',
    top: '50%',
    left: '44%',
    transform: 'translate(-50%, -50%)',
    width: '640px',
    height: '500px',
    backgroundImage: 'url(/images/faq-green-glow.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    mixBlendMode: 'multiply',
    opacity: 0.60,
    filter: 'blur(28px)',
    pointerEvents: 'none',
    zIndex: 0,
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

  /* Left Column */
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '100%',
  },
  badgeWrap: {
    marginBottom: '18px',
  },
  faqBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E3EAE4',
    padding: '7px 16px',
    borderRadius: '9999px',
    boxShadow: '0 2px 8px rgba(18, 61, 43, 0.04)',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '11.5px',
    fontWeight: '700',
    color: '#185C43',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  redDot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    backgroundColor: '#315E46',
  },
  mainTitle: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: 'clamp(36px, 4.2vw, 54px)',
    lineHeight: 1.14,
    fontWeight: '600',
    letterSpacing: '-0.035em',
    color: '#17221B',
    margin: '0 0 32px 0',
  },

  /* "Book a 15 min call" Card */
  callCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    padding: '28px 28px',
    border: '1px solid #ECEEEA',
    boxShadow: '0 12px 32px -8px rgba(16, 24, 40, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    marginTop: 'auto',
  },
  callCardTitle: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '20px',
    fontWeight: '600',
    lineHeight: 1.25,
    color: '#17221B',
    margin: '0 0 10px 0',
    letterSpacing: '-0.02em',
  },
  callCardSub: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '14px',
    lineHeight: 1.55,
    color: '#556359',
    margin: '0 0 24px 0',
    fontWeight: '450',
  },
  callCardBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#315E46',
    color: '#FFFFFF',
    borderRadius: '9999px',
    padding: '13px 26px',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '15px',
    fontWeight: '600',
    lineHeight: 1.2,
    textDecoration: 'none',
    boxShadow: '0 6px 20px rgba(49, 94, 70, 0.28)',
    textAlign: 'center',
    letterSpacing: '-0.01em',
  },

  /* Right Accordion Column */
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  faqCardClosed: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    border: '1px solid #ECEEEA',
    padding: '20px 24px',
    cursor: 'pointer',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)',
  },
  faqCardOpen: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    border: '1px solid #E5E7EB',
    padding: '22px 24px',
    cursor: 'pointer',
    boxShadow: '0 8px 24px -4px rgba(16, 24, 40, 0.05)',
  },
  faqQuestionRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
  },
  faqQuestionText: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '16.5px',
    fontWeight: '600',
    color: '#17221B',
    margin: 0,
    lineHeight: 1.38,
    letterSpacing: '-0.02em',
  },
  toggleBtn: {
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  faqAnswerWrap: {
    marginTop: '14px',
    paddingTop: '12px',
  },
  faqAnswerText: {
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '15px',
    lineHeight: 1.62,
    color: '#556359',
    margin: 0,
    fontWeight: '450',
    letterSpacing: 'normal',
  },
};
