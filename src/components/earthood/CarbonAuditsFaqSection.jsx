import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * CarbonAuditsFaqSection
 * "Questions regarding carbon audits."
 * Pixel-accurate standalone component moved from Carbon Validation & Verification page to Section page.
 */
export default function CarbonAuditsFaqSection() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'What is the exact difference between Validation and Verification?',
      a: 'Validation is an ex-ante evaluation conducted before or during project setup to confirm that the project design conforms to standard methodology, additionality, and baseline requirements. Verification is an ex-post periodic audit confirming that the project actually monitored and achieved the declared GHG reductions or removals during a specific monitoring period.',
    },
    {
      q: 'How long does a carbon validation or verification audit typically take?',
      a: 'Timelines vary by project scale and sectoral complexity. Generally, desk reviews take 2–3 weeks, followed by on-site audits, clarification rounds, and independent technical reviews. A standard cycle averages 8 to 14 weeks from full documentation submission to final statement.',
    },
    {
      q: 'Can Alternate Green assist with both compliance and voluntary carbon market projects?',
      a: 'Yes. Alternate Green is accredited as a DOE under UNFCCC for compliance frameworks and as a leading VVB across major voluntary registries including Verra, Gold Standard, and GCC.',
    },
  ];

  return (
    <section style={styles.section} id="carbon-audit-faqs">
      <style>{`
        .carbon-audit-faq-item {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .carbon-audit-faq-item:hover {
          border-color: #C7D8CC !important;
          box-shadow: 0 4px 16px rgba(18, 61, 43, 0.04);
        }
      `}</style>
      <div style={styles.container}>
        <div style={styles.centerHeader}>
          <span style={styles.eyebrow}>TECHNICAL FAQS</span>
          <h2 style={styles.sectionHeading}>Questions regarding carbon audits.</h2>
        </div>

        <div style={styles.faqList}>
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="carbon-audit-faq-item"
                style={{
                  ...styles.faqItem,
                  borderColor: isOpen ? '#A8D5BA' : '#E3EAE4',
                  boxShadow: isOpen ? '0 6px 20px rgba(18, 61, 43, 0.05)' : 'none',
                }}
                onClick={() => setOpenFaq(isOpen ? null : idx)}
              >
                <div style={styles.faqQuestion}>
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                      color: isOpen ? '#21865A' : '#66736A',
                    }}
                  />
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
    padding: '80px 0',
    backgroundColor: '#FAFBF8',
    fontFamily: '"Outfit", "Inter", -apple-system, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  centerHeader: {
    textAlign: 'center',
    maxWidth: '720px',
    margin: '0 auto 44px auto',
  },
  eyebrow: {
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.12em',
    color: '#21865A',
    textTransform: 'uppercase',
    display: 'inline-block',
    marginBottom: '10px',
  },
  sectionHeading: {
    fontSize: 'clamp(28px, 3.4vw, 42px)',
    fontWeight: '600',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
    margin: 0,
  },
  faqList: {
    maxWidth: '820px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  faqItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    border: '1px solid #E3EAE4',
    padding: '20px 24px',
    cursor: 'pointer',
  },
  faqQuestion: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '15.5px',
    fontWeight: '600',
    color: '#123D2B',
    gap: '16px',
  },
  faqAnswer: {
    marginTop: '14px',
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#66736A',
    borderTop: '1px solid #EDF3EE',
    paddingTop: '14px',
  },
};

