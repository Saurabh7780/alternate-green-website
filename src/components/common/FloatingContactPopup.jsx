import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MessageCircle, X, ArrowUpRight, Sparkles } from 'lucide-react';

/**
 * FloatingContactPopup
 * Compact sticky bottom-right circular trigger button that opens
 * an aesthetic quick-contact pop-up with WhatsApp, Phone, and Email.
 */
export default function FloatingContactPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const whatsappUrl =
    'https://wa.me/919327549577?text=Hello%20Alternate%20Green%20Project%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.';

  const actions = [
    {
      id: 'whatsapp',
      title: 'WhatsApp',
      subtitle: '+91 9327549577',
      href: whatsappUrl,
      external: true,
      iconBg: '#E7F9EE',
      iconColor: '#16A34A',
      accentBorder: '#BBF7D0',
      icon: <MessageCircle size={18} strokeWidth={2.2} />,
    },
    {
      id: 'phone',
      title: 'Call Phone',
      subtitle: '+91 9327549577',
      href: 'tel:+919327549577',
      external: false,
      iconBg: '#ECF6F0',
      iconColor: '#185C43',
      accentBorder: '#CFE3D5',
      icon: <Phone size={18} strokeWidth={2.2} />,
    },
    {
      id: 'email',
      title: 'Email Us',
      subtitle: 'enquiry@alternategreenproject.com',
      href: 'mailto:enquiry@alternategreenproject.com',
      external: false,
      iconBg: '#F0F8F2',
      iconColor: '#21865A',
      accentBorder: '#CFE3D5',
      icon: <Mail size={18} strokeWidth={2.2} />,
    },
  ];

  return (
    <div ref={wrapperRef} style={styles.wrapper} className="ag-floating-contact-wrap">
      <style>{`
        @keyframes agPopupSlideUp {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes agCirclePulse {
          0% {
            box-shadow: 0 10px 26px rgba(18, 61, 43, 0.28), 0 0 0 0 rgba(66, 184, 131, 0.55);
          }
          70% {
            box-shadow: 0 10px 26px rgba(18, 61, 43, 0.28), 0 0 0 12px rgba(66, 184, 131, 0);
          }
          100% {
            box-shadow: 0 10px 26px rgba(18, 61, 43, 0.28), 0 0 0 0 rgba(66, 184, 131, 0);
          }
        }
        .ag-popup-card {
          animation: agPopupSlideUp 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .ag-popup-item {
          transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease, background-color 0.18s ease;
        }
        .ag-popup-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(18, 61, 43, 0.08) !important;
          border-color: #21865A !important;
          background-color: #F6FBF7 !important;
        }
        .ag-circle-fab {
          animation: agCirclePulse 2.4s infinite;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .ag-circle-fab:hover {
          transform: scale(1.07);
          background-color: #185C43 !important;
        }
        @media (max-width: 640px) {
          .ag-floating-contact-wrap {
            bottom: 18px !important;
            right: 16px !important;
          }
          .ag-popup-card {
            width: calc(100vw - 32px) !important;
            max-width: 310px !important;
          }
        }
      `}</style>

      {/* Aesthetic Pop-Up Card (Shown when circle is clicked) */}
      {isOpen && (
        <div style={styles.popupCard} className="ag-popup-card" role="dialog" aria-label="Quick Contact Options">
          <div style={styles.popupHeader}>
            <div>
              <div style={styles.headerBadge}>
                <Sparkles size={11} color="#D1E9B6" />
                <span>QUICK CONNECT</span>
              </div>
              <h4 style={styles.headerTitle}>Get in Touch</h4>
              <p style={styles.headerSubtitle}>WhatsApp, Call, or Email our team</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              style={styles.closeBtn}
              aria-label="Close contact popup"
            >
              <X size={15} color="#FFFFFF" />
            </button>
          </div>

          <div style={styles.popupBody}>
            {actions.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                style={{
                  ...styles.actionItem,
                  borderColor: item.accentBorder,
                }}
                className="ag-popup-item"
              >
                <div
                  style={{
                    ...styles.actionIconWrap,
                    backgroundColor: item.iconBg,
                    color: item.iconColor,
                  }}
                >
                  {item.icon}
                </div>
                <div style={styles.actionTextCol}>
                  <span style={styles.actionTitle}>{item.title}</span>
                  <span style={styles.actionSubtitle}>{item.subtitle}</span>
                </div>
                <ArrowUpRight size={15} color="#185C43" style={{ flexShrink: 0, opacity: 0.75 }} />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Small Circular Floating Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        style={styles.circleFab}
        className="ag-circle-fab"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close contact options' : 'Open contact options'}
        title="Quick Contact"
      >
        {isOpen ? (
          <X size={22} color="#FFFFFF" strokeWidth={2.3} />
        ) : (
          <MessageCircle size={23} color="#D1E9B6" strokeWidth={2.2} />
        )}
      </button>
    </div>
  );
}

const styles = {
  wrapper: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    zIndex: 950,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '12px',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  circleFab: {
    width: '54px',
    height: '54px',
    borderRadius: '50%',
    backgroundColor: '#123D2B',
    border: '2px solid rgba(209, 233, 182, 0.45)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    padding: 0,
  },
  popupCard: {
    width: '300px',
    maxHeight: 'calc(100vh - 110px)',
    overflowY: 'auto',
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: '20px',
    border: '1px solid #DCE8DF',
    boxShadow: '0 22px 50px rgba(18, 61, 43, 0.18), 0 4px 14px rgba(18, 61, 43, 0.08)',
    overflowX: 'hidden',
  },
  popupHeader: {
    background: 'linear-gradient(135deg, #123D2B 0%, #185C43 100%)',
    padding: '15px 16px',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '10px',
  },
  headerBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: '9.5px',
    fontWeight: '700',
    letterSpacing: '0.09em',
    color: '#D1E9B6',
    marginBottom: '4px',
  },
  headerTitle: {
    margin: '0 0 2px 0',
    fontSize: '15.5px',
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 1.25,
  },
  headerSubtitle: {
    margin: 0,
    fontSize: '11.5px',
    color: 'rgba(255, 255, 255, 0.78)',
    lineHeight: 1.3,
  },
  closeBtn: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  },
  popupBody: {
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '9px',
    backgroundColor: '#FAFBF8',
  },
  actionItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '11px',
    padding: '10px 12px',
    backgroundColor: '#FFFFFF',
    borderRadius: '14px',
    border: '1px solid #E3EAE4',
    textDecoration: 'none',
    boxShadow: '0 2px 8px rgba(18, 61, 43, 0.03)',
  },
  actionIconWrap: {
    width: '38px',
    height: '38px',
    borderRadius: '11px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  actionTextCol: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
    flex: 1,
  },
  actionTitle: {
    fontSize: '13.5px',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: 1.25,
  },
  actionSubtitle: {
    fontSize: '11.5px',
    fontWeight: '500',
    color: '#55645A',
    lineHeight: 1.3,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
};
