import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * TechnicalFaqSection
 * "Frequently asked technical questions."
 * Moved from Services page to Section page per user request.
 */
export default function TechnicalFaqSection() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'What is the distinction between validation and verification in carbon projects?',
      a: 'Validation occurs before project implementation or registration to evaluate whether the project design document (PDD) meets all registry methodology criteria and additionality rules. Verification occurs periodically during project operation to audit and quantify the actual GHG reductions or removals achieved on site.',
    },
    {
      q: 'Which international carbon registries is Alternate Green approved to audit under?',
      a: 'Alternate Green is accredited under the United Nations Framework Convention on Climate Change (UNFCCC CDM), Verra Verified Carbon Standard (VCS), Gold Standard for the Global Goals (GS4GG), Global Carbon Council (GCC), Social Carbon, and Plan Vivo.',
    },
    {
      q: 'How does Alternate Green ensure impartiality during auditing?',
      a: 'As an accredited certification and verification body, Alternate Green maintains strict firewalls separating technical auditing from consulting. We conduct formal conflict-of-interest assessments prior to every engagement and subject all audit findings to an independent Technical Review Committee.',
    },
    {
      q: 'What sectors are covered under Alternate Green’s environmental due diligence services?',
      a: 'We evaluate manufacturing plants, industrial estates, logistics hubs, infrastructure corridors, and commercial properties, assessing contamination risks, air/water permits, hazardous waste management, and environmental regulatory liabilities.',
    },
  ];

  return (
    <section style={styles.section} id="technical-faqs">
      <style>{`
        .technical-faq-item {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .technical-faq-item:hover {
          border-color: #C7D8CC !important;
          box-shadow: 0 4px 16px rgba(18, 61, 43, 0.04);
        }
      `}</style>
      <div style={styles.container}>
        <div style={styles.centerHeader}>
          <span style={styles.eyebrow}>COMMON QUESTIONS</span>
          <h2 style={styles.sectionHeading}>Frequently asked technical questions.</h2>
        </div>

        <div style={styles.faqList}>
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="technical-faq-item"
                style={{
                  ...styles.faqItem,
                  borderColor: isOpen ? '#A8D5BA' : '#E3EAE4',
                  boxShadow: isOpen ? '0 6px 20px rgba(18, 61, 43, 0.05)' : 'none',
                }}
                onClick={() => setOpenFaq(isOpen ? null : idx)}
              >
                <div style={styles.faqQuestion}>
                  <span style={{ color: isOpen ? '#155E3E' : '#123D2B' }}>{faq.q}</span>
                  <div
                    style={{
                      ...styles.iconWrapper,
                      backgroundColor: isOpen ? '#EAF4EE' : '#F4F7F4',
                    }}
                  >
                    <ChevronDown
                      size={18}
                      color={isOpen ? '#155E3E' : '#526359'}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                      }}
                    />
                  </div>
                </div>
                {isOpen && <div style={styles.faqAnswer}>{faq.a}</div>}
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
    padding: '80px 24px',
    backgroundColor: '#FAFBF8',
    width: '100%',
    boxSizing: 'border-box',
    borderTop: '1px solid #EAEFEA',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
  centerHeader: {
    textAlign: 'center',
    maxWidth: '680px',
    margin: '0 auto 44px auto',
  },
  eyebrow: {
    fontSize: '12.5px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#21865A',
    textTransform: 'uppercase',
    display: 'inline-block',
    marginBottom: '10px',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  sectionHeading: {
    fontSize: 'clamp(28px, 3.2vw, 42px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    margin: 0,
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  faqList: {
    maxWidth: '860px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  faqItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    border: '1px solid #E3EAE4',
    padding: '20px 24px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  faqQuestion: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '16px',
    fontWeight: '600',
    color: '#123D2B',
    gap: '16px',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  iconWrapper: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'background-color 0.2s ease',
  },
  faqAnswer: {
    marginTop: '14px',
    fontSize: '14.5px',
    lineHeight: '1.65',
    color: '#4B5563',
    borderTop: '1px solid #EDF3EE',
    paddingTop: '14px',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
};

