import React, { useState } from 'react';
import { Plus, X, MessageSquare, ArrowRight } from 'lucide-react';

export default function ContactFAQSection({ onContactClick }) {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'What information should I include in my enquiry?',
      a: 'Share your organization details, project location, objectives, service requirements, and any relevant background information. If you already have project documentation, mention it so our team can better understand your needs.',
    },
    {
      q: 'Which services can I contact Alternate Green about?',
      a: 'You can contact us regarding carbon project assessment, GHG accounting, environmental due diligence, ESG and sustainability advisory, energy audits, and other relevant climate-related requirements within our service scope.',
    },
    {
      q: 'Can project developers and organizations contact your team?',
      a: 'Yes. Project developers, businesses, organizations, and other stakeholders can contact us to discuss potential engagements and relevant environmental or sustainability requirements.',
    },
    {
      q: 'Do I need to share technical documents during the first enquiry?',
      a: 'No. You can begin by sharing a brief overview of your project. Our team can explain which additional documents or technical information may be required during the discussion.',
    },
    {
      q: 'How does Alternate Green determine project requirements?',
      a: 'Requirements are assessed according to the project type, applicable standards, methodology, objectives, available documentation, and the agreed engagement scope.',
    },
    {
      q: 'How can I request a consultation?',
      a: 'Complete the contact form with your details and project requirements. Our team will review your enquiry and communicate the appropriate next steps using the contact information provided.',
    },
  ];

  const handleContactAction = (e) => {
    if (onContactClick) {
      e.preventDefault();
      onContactClick();
    } else {
      const el = document.getElementById('contact-form');
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section style={styles.section} id="contact-faq" className="contact-faq-section">
      <style>{`
        .contact-faq-grid {
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: 48px;
          align-items: stretch;
        }
        .contact-faq-btn-hover {
          transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .contact-faq-btn-hover:hover {
          transform: translateY(-2px);
          background-color: #264A37 !important;
          box-shadow: 0 10px 24px rgba(49, 94, 70, 0.35) !important;
        }
        .contact-faq-item-interactive {
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .contact-faq-item-interactive:hover {
          border-color: #DDE2DC !important;
        }
        @media (max-width: 991px) {
          .contact-faq-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        <div className="contact-faq-grid">
          {/* Left Column: Heading and Contact Card */}
          <div style={styles.leftCol}>
            <div style={styles.headerWrap}>
              <span style={styles.eyebrow}>COMMON QUESTIONS</span>
              <h2 style={styles.heading}>Frequently Asked Questions</h2>
              <p style={styles.subheading}>
                Find clear answers to common questions about contacting Alternate Green, our consultation process, and engagement requirements.
              </p>
            </div>

            {/* Have a Project in Mind Card */}
            <div style={styles.supportCard}>
              <div style={styles.supportIconWrap}>
                <MessageSquare size={22} color="#FFFFFF" />
              </div>
              <h3 style={styles.supportTitle}>Have a Project in Mind?</h3>
              <p style={styles.supportText}>
                Tell us about your environmental or sustainability objectives. Our team can help clarify your requirements and identify suitable next steps.
              </p>
              <a
                href="#contact-form"
                onClick={handleContactAction}
                style={styles.supportBtn}
                className="contact-faq-btn-hover"
              >
                <span>Contact Our Team</span>
                <ArrowRight size={15} style={{ marginLeft: 6 }} />
              </a>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div style={styles.rightCol}>
            <div style={styles.accordionList}>
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      ...styles.faqItem,
                      ...(isOpen ? styles.faqItemOpen : {}),
                    }}
                    className="contact-faq-item-interactive"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={styles.questionBtn}
                      aria-expanded={isOpen}
                    >
                      <span style={{ ...styles.questionText, color: isOpen ? '#185C43' : '#111827' }}>
                        {faq.q}
                      </span>
                      <div
                        style={{
                          ...styles.iconToggle,
                          backgroundColor: isOpen ? '#185C43' : '#F1F4F0',
                          color: isOpen ? '#FFFFFF' : '#185C43',
                        }}
                      >
                        {isOpen ? <X size={15} /> : <Plus size={15} />}
                      </div>
                    </button>

                    {isOpen && (
                      <div style={styles.answerWrap}>
                        <p style={styles.answerText}>{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '72px 0 96px 0',
    backgroundColor: '#FAFBF8',
    position: 'relative',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '32px',
  },
  headerWrap: {
    display: 'flex',
    flexDirection: 'column',
  },
  eyebrow: {
    fontSize: '11.5px',
    fontWeight: '800',
    letterSpacing: '0.08em',
    color: '#21865A',
    textTransform: 'uppercase',
    marginBottom: '8px',
  },
  heading: {
    fontSize: 'clamp(28px, 3.2vw, 38px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    margin: '0 0 12px 0',
  },
  subheading: {
    fontSize: '14.5px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: 0,
  },
  supportCard: {
    backgroundColor: '#FFFFFF',
    border: '1px solid #E8ECE6',
    borderRadius: '24px',
    padding: '30px 28px',
    boxShadow: '0 8px 30px rgba(18, 61, 43, 0.04)',
    display: 'flex',
    flexDirection: 'column',
  },
  supportIconWrap: {
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    backgroundColor: '#185C43',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
    boxShadow: '0 4px 12px rgba(24, 92, 67, 0.2)',
  },
  supportTitle: {
    fontSize: '19px',
    fontWeight: '700',
    color: '#123D2B',
    margin: '0 0 8px 0',
  },
  supportText: {
    fontSize: '13.5px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: '0 0 20px 0',
  },
  supportBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    textDecoration: 'none',
    fontSize: '13.5px',
    fontWeight: '600',
    padding: '11px 20px',
    borderRadius: '999px',
    width: 'fit-content',
    cursor: 'pointer',
    border: 'none',
  },
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  accordionList: {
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
  questionBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 22px',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
    gap: '16px',
  },
  questionText: {
    fontSize: '15px',
    fontWeight: '700',
    lineHeight: '1.35',
  },
  iconToggle: {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'all 0.2s ease',
  },
  answerWrap: {
    padding: '0 22px 20px 22px',
  },
  answerText: {
    fontSize: '13.8px',
    lineHeight: '1.65',
    color: '#55645A',
    margin: 0,
  },
};

