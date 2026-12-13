import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PhoneCall, CheckCircle2, AlertCircle, Minus } from 'lucide-react';
import { apiClient } from '../../api/client';

const SERVICE_TITLES = {
  '/services': 'Services Overview',
  '/services/climate-change-carbon': 'Carbon Validation & Verification',
  '/services/carbon-validation-verification': 'Carbon Validation & Verification',
  '/services/esg-sustainability': 'ESG & Sustainability Advisory',
  '/services/esg-sustainability-advisory': 'ESG & Sustainability Advisory',
  '/services/net-zero-decarbonization': 'Net Zero & Decarbonization',
  '/services/agriculture-fpo': 'Agriculture & FPO Advisory',
  '/services/agriculture-fpo-advisory': 'Agriculture & FPO Advisory',
  '/services/carbon-credits': 'Carbon Credits & Climate Projects',
  '/services/carbon-credits-climate-projects': 'Carbon Credits & Climate Projects',
  '/services/environmental-due-diligence': 'Environmental Due Diligence',
  '/services/environmental-services-due-diligence': 'Environmental Due Diligence',
  '/services/energy-audits': 'Energy & Resource Audits',
  '/services/energy-resource-audits': 'Energy & Resource Audits',
};

/**
 * ServiceFloatingInquiry
 * Bottom-left floating callback enquiry card shown on desktop /services/* pages
 * only after the user scrolls down. Hidden on mobile viewports.
 */
export default function ServiceFloatingInquiry() {
  const location = useLocation();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [minimized, setMinimized] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    setMinimized(false);
    const getScrollTop = () =>
      Math.max(
        window.scrollY || 0,
        window.pageYOffset || 0,
        document.documentElement?.scrollTop || 0,
        document.body?.scrollTop || 0
      );

    const handleScroll = () => {
      setHasScrolled(getScrollTop() > 80);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    return () => window.removeEventListener('scroll', handleScroll, { capture: true });
  }, [location.pathname]);

  if (!location.pathname.startsWith('/services') || !hasScrolled) {
    return null;
  }

  const serviceName = SERVICE_TITLES[location.pathname] || 'Environmental & Carbon Services';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setStatus('error');
      setStatusMsg('Please fill in your name, email, and mobile number.');
      return;
    }

    setIsSubmitting(true);
    setStatus(null);
    setStatusMsg('');

    try {
      const payload = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        service_interest: serviceName,
        message: `Free call back request from ${serviceName} page.`,
      };

      const res = await apiClient.post('/api/v1/contact', payload);
      if (res && (res.status === 200 || res.status === 201 || res.data?.success || res.data?.data)) {
        setStatus('success');
        setStatusMsg('Request received! Our expert will call you within 24 hours.');
        setName('');
        setEmail('');
        setPhone('');
      } else {
        setStatus('error');
        setStatusMsg('Unable to submit right now. Please try again.');
      }
    } catch {
      setStatus('error');
      setStatusMsg('Unable to submit right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderFormCard = () => (
    <div style={styles.card} className="ag-service-inquiry-card">
      {/* Minimize button */}
      <button
        type="button"
        onClick={() => setMinimized(true)}
        style={styles.minimizeBtn}
        title="Minimize"
        aria-label="Minimize enquiry form"
      >
        <Minus size={15} color="#FFFFFF" />
      </button>

      <h3 style={styles.title}>
        Free Call Back by our Expert
      </h3>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={styles.input}
          className="ag-service-inquiry-input"
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
          className="ag-service-inquiry-input"
        />
        <input
          type="tel"
          placeholder="Mobile Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={styles.input}
          className="ag-service-inquiry-input"
        />

        {status === 'success' && (
          <div style={styles.successBox}>
            <CheckCircle2 size={14} color="#D1E9B6" style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{statusMsg}</span>
          </div>
        )}
        {status === 'error' && (
          <div style={styles.errorBox}>
            <AlertCircle size={14} color="#FCA5A5" style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{statusMsg}</span>
          </div>
        )}

        <div style={styles.submitWrap}>
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              ...styles.submitBtn,
              opacity: isSubmitting ? 0.75 : 1,
            }}
            className="ag-service-inquiry-submit"
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>

      <div style={styles.footerText}>
        <p style={styles.footerBold}>We&apos;ll get back to you within 24 hours.</p>
        <p style={styles.footerSub}>Expert Advisory. No Spam. 100% Confidential.</p>
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        .ag-service-inquiry-input::placeholder {
          color: #8A968E;
        }
        .ag-service-inquiry-input:focus {
          outline: none;
          box-shadow: 0 0 0 2px #D1E9B6;
        }
        .ag-service-inquiry-submit {
          transition: transform 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease;
        }
        .ag-service-inquiry-submit:hover:not(:disabled) {
          transform: translateY(-1px);
          background-color: #F0F8F2 !important;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.16) !important;
        }
        @keyframes agServicePopIn {
          from {
            opacity: 0;
            transform: translateY(18px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .ag-service-bottom-left {
          display: block;
          animation: agServicePopIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media (max-width: 768px) {
          .ag-service-bottom-left {
            display: none !important;
          }
        }
      `}</style>

      {/* Desktop Only: Bottom-Left Floating Card (appears after scrolling down) */}
      <div style={styles.bottomLeftWrap} className="ag-service-bottom-left">
        {minimized ? (
          <button
            type="button"
            onClick={() => setMinimized(false)}
            style={styles.minimizedPill}
            title="Open Free Call Back Form"
          >
            <PhoneCall size={15} color="#D1E9B6" />
            <span>Free Call Back</span>
          </button>
        ) : (
          renderFormCard()
        )}
      </div>
    </>
  );
}

const styles = {
  bottomLeftWrap: {
    position: 'fixed',
    left: '24px',
    bottom: '24px',
    width: '268px',
    zIndex: 930,
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  card: {
    position: 'relative',
    background: 'linear-gradient(155deg, #123D2B 0%, #164C37 100%)',
    borderRadius: '18px',
    padding: '22px 18px 20px 18px',
    boxShadow: '0 20px 44px rgba(18, 61, 43, 0.26), 0 4px 12px rgba(18, 61, 43, 0.12)',
    border: '1px solid rgba(209, 233, 182, 0.25)',
    color: '#FFFFFF',
    boxSizing: 'border-box',
  },
  minimizeBtn: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    padding: 0,
  },
  title: {
    fontSize: '19px',
    fontWeight: '700',
    lineHeight: '1.25',
    color: '#FFFFFF',
    margin: '0 24px 16px 0',
    letterSpacing: '-0.015em',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '11px',
  },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    backgroundColor: '#FFFFFF',
    border: 'none',
    borderRadius: '9px',
    padding: '10px 13px',
    fontSize: '13px',
    color: '#17221B',
    fontFamily: 'inherit',
  },
  submitWrap: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '6px',
  },
  submitBtn: {
    backgroundColor: '#FFFFFF',
    color: '#123D2B',
    border: 'none',
    borderRadius: '9px',
    padding: '10px 30px',
    fontSize: '13.5px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
  },
  footerText: {
    marginTop: '14px',
    textAlign: 'center',
  },
  footerBold: {
    fontSize: '11.5px',
    fontWeight: '700',
    color: '#FFFFFF',
    margin: '0 0 4px 0',
    lineHeight: 1.35,
  },
  footerSub: {
    fontSize: '11px',
    color: 'rgba(255, 255, 255, 0.82)',
    margin: 0,
    lineHeight: 1.35,
  },
  successBox: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '7px',
    backgroundColor: 'rgba(209, 233, 182, 0.14)',
    border: '1px solid rgba(209, 233, 182, 0.35)',
    borderRadius: '8px',
    padding: '8px 10px',
    fontSize: '11.5px',
    color: '#E8F5EE',
    lineHeight: 1.35,
  },
  errorBox: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '7px',
    backgroundColor: 'rgba(239, 68, 68, 0.16)',
    border: '1px solid rgba(252, 165, 165, 0.4)',
    borderRadius: '8px',
    padding: '8px 10px',
    fontSize: '11.5px',
    color: '#FEE2E2',
    lineHeight: 1.35,
  },
  minimizedPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    borderRadius: '9999px',
    backgroundColor: '#123D2B',
    color: '#FFFFFF',
    border: '1.5px solid rgba(209, 233, 182, 0.4)',
    boxShadow: '0 10px 26px rgba(18, 61, 43, 0.25)',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
  },
};
