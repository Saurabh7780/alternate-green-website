import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';

export default function EarthoodFooter() {
  return (
    <footer style={styles.footer} className="earthood-footer">
      <style>{`
        @keyframes agFooterWaveDrift {
          0% {
            transform: translate3d(0px, 0px, 0) scale(1.06) rotate(0deg);
          }
          25% {
            transform: translate3d(18px, -12px, 0) scale(1.09) rotate(0.7deg);
          }
          50% {
            transform: translate3d(-14px, 8px, 0) scale(1.05) rotate(-0.6deg);
          }
          75% {
            transform: translate3d(-20px, -9px, 0) scale(1.08) rotate(0.5deg);
          }
          100% {
            transform: translate3d(0px, 0px, 0) scale(1.06) rotate(0deg);
          }
        }
        .ag-footer-wave-drift {
          animation: agFooterWaveDrift 18s ease-in-out infinite;
          will-change: transform;
          transform-origin: center center;
        }
        @media (prefers-reduced-motion: reduce) {
          .ag-footer-wave-drift {
            animation: none !important;
            transform: scale(1.06) !important;
          }
        }
        @media (max-width: 768px) {
          .ag-footer-wave-drift,
          .ag-footer-contour-bg {
            display: none !important;
          }
          .earthood-footer {
            padding: 48px 16px 28px 16px !important;
          }
          .earthood-footer-bottom {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
        }
      `}</style>
      {/* ========================================================================= */}
      {/* LAYER 1: AMBIENT GRADIENT MESH GLOW ORBS                                  */}
      {/* ========================================================================= */}
      <div style={styles.glowLeft} />
      <div style={styles.glowRight} />

      {/* ========================================================================= */}
      {/* LAYER 2: TOPOGRAPHIC ELEVATION CONTOUR LINES (SUBTLE ORGANIC MAP)         */}
      {/* ========================================================================= */}
      <div
        className="ag-footer-contour-bg"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/footer-topographic-contour.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'multiply',
          opacity: 0.10,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* ========================================================================= */}
      {/* LAYER 3: FLUID TWISTED WAVE RIBBON (ORGANIC CONTINUOUS WAVE MOTION)       */}
      {/* ========================================================================= */}
      <div
        className="ag-footer-wave-drift"
        style={{
          position: 'absolute',
          inset: '-6%',
          backgroundImage: 'url(/footer-fluid-wave-brand.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
          opacity: 0.65,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* ========================================================================= */}
      {/* FOOTER CONTENT CONTAINER                                                  */}
      {/* ========================================================================= */}
      <div style={styles.container}>
        {/* Main Grid */}
        <div style={styles.grid}>
          {/* Col 1: Brand & Overview (Crisp text with protective halo, no white box) */}
          <div style={styles.colBrand}>
            <Link to="/" style={styles.brandLink}>
              <img
                src="/logo.png"
                alt="Alternate Green Project Logo"
                style={styles.brandLogoImg}
              />
              <div style={styles.brandTextWrap}>
                <span style={styles.brandText}>Alternate Green Project</span>
                <span style={styles.brandSubText}>Private Limited</span>
              </div>
            </Link>

            <p style={styles.brandDesc}>
              Accredited environmental and sustainability assurance organization.
              Providing independent verification, validation, GHG accounting, and ESG advisory
              across 40+ countries.
            </p>

            <div style={styles.accreditationPill}>
              <ShieldCheck size={14} color="#185C43" />
              <span>UNFCCC CDM • Verra • Gold Standard • GCC</span>
            </div>
          </div>

          {/* Col 2: Services */}
          <div style={styles.col}>
            <h4 style={styles.colTitle}>Our Services</h4>
            <ul style={styles.linkList}>
              <li>
                <Link to="/services/climate-change-carbon" style={styles.link}>
                  Climate Change & Carbon V&V
                </Link>
              </li>
              <li>
                <Link to="/services/esg-sustainability" style={styles.link}>
                  ESG & Sustainability
                </Link>
              </li>
              <li>
                <Link to="/services/net-zero-decarbonization" style={styles.link}>
                  Net Zero & Decarbonization
                </Link>
              </li>
              <li>
                <Link to="/services/agriculture-fpo" style={styles.link}>
                  Agriculture & FPO Advisory
                </Link>
              </li>
              <li>
                <Link to="/services/environmental-due-diligence" style={styles.link}>
                  Environmental Due Diligence
                </Link>
              </li>
              <li>
                <Link to="/services/energy-audits" style={styles.link}>
                  Energy & Environmental Audits
                </Link>
              </li>
              <li>
                <Link to="/services/carbon-credits" style={styles.link}>
                  Carbon Credits
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company & Platform */}
          <div style={styles.col}>
            <h4 style={styles.colTitle}>Company & Platform</h4>
            <ul style={styles.linkList}>
              <li>
                <Link to="/about" style={styles.link}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" style={styles.link}>
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/projects" style={styles.link}>
                  Projects & Portfolio
                </Link>
              </li>
              <li>
                <Link to="/blog" style={styles.link}>
                  Blog & Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" style={styles.link}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Global Hubs & Inquiries */}
          <div style={styles.col}>
            <h4 style={styles.colTitle}>Global Offices</h4>
            <div style={styles.contactItem}>
              <MapPin size={15} color="#185C43" style={styles.contactIcon} />
              <div>
                <strong>Global HQ (India):</strong>
                <p style={styles.contactSub}>601, 6th Floor, K Star Business Hub, Nr White Pelican, Dahegam Cross Road, Ahmedabad - 382330</p>
              </div>
            </div>

            <div style={styles.contactItem}>
              <MapPin size={15} color="#185C43" style={styles.contactIcon} />
              <div>
                <strong>Dubai Office:</strong>
                <p style={styles.contactSub}>Alternate Green Waste Management FZC, Office: C1-1F-SF5417, C-1 Building, Ajman Free Zone, UAE</p>
              </div>
            </div>

            <div style={styles.contactItem}>
              <Mail size={15} color="#185C43" style={styles.contactIcon} />
              <div>
                <a href="mailto:enquiry@alternategreenproject.com" style={styles.mailLink}>
                  enquiry@alternategreenproject.com
                </a>
              </div>
            </div>

            <div style={styles.contactItem}>
              <Phone size={15} color="#185C43" style={styles.contactIcon} />
              <div>
                <a href="tel:+919327549577" style={styles.mailLink}>
                  +91 9327549577
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={styles.bottomBar} className="earthood-footer-bottom">
          <div style={styles.copy}>
            © 2026 Alternate Green Project Private Limited. All rights reserved.
          </div>
          <div style={styles.legalLinks}>
            <a href="#privacy" style={styles.legalLink}>
              Privacy Policy
            </a>
            <span style={styles.divider}>•</span>
            <a href="#terms" style={styles.legalLink}>
              Terms of Engagement
            </a>
            <span style={styles.divider}>•</span>
            <a href="#impartiality" style={styles.legalLink}>
              Impartiality Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#FAFBF8',
    borderTop: '1px solid #E3EAE4',
    padding: '80px 6% 36px 6%',
    position: 'relative',
    overflow: 'hidden',
    zIndex: 10,
  },
  glowLeft: {
    position: 'absolute',
    top: '15%',
    left: '-100px',
    width: '520px',
    height: '520px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(24, 92, 67, 0.08) 0%, rgba(221, 251, 136, 0.10) 45%, transparent 70%)',
    filter: 'blur(80px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  glowRight: {
    position: 'absolute',
    bottom: '-60px',
    right: '-80px',
    width: '560px',
    height: '560px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(66, 184, 131, 0.08) 0%, rgba(189, 232, 208, 0.15) 50%, transparent 70%)',
    filter: 'blur(85px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 2,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
    gap: '48px',
    marginBottom: '60px',
  },
  colBrand: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    zIndex: 3,
  },
  brandLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    color: '#101828',
    marginBottom: '16px',
  },
  brandLogoImg: {
    height: '34px',
    width: 'auto',
    objectFit: 'contain',
    display: 'block',
  },
  brandTextWrap: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    lineHeight: 1.1,
  },
  brandText: {
    fontSize: '18px',
    fontWeight: '800',
    letterSpacing: '-0.02em',
    color: '#101828',
    textShadow: '0 1px 6px rgba(255, 255, 255, 0.95), 0 0 14px #FFFFFF',
    whiteSpace: 'nowrap',
    fontFamily: '"Outfit", sans-serif',
    lineHeight: 1.15,
  },
  brandSubText: {
    fontSize: '10px',
    fontWeight: '600',
    color: '#185C43',
    letterSpacing: '0.04em',
    whiteSpace: 'nowrap',
    fontFamily: '"Outfit", sans-serif',
    lineHeight: 1.1,
    marginTop: '1px',
  },
  brandDesc: {
    fontSize: '13.5px',
    lineHeight: '1.62',
    color: '#374151',
    fontWeight: '400',
    marginBottom: '20px',
    textShadow: '0 1px 4px rgba(255, 255, 255, 0.9)',
  },
  accreditationPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#FFFFFF',
    color: '#185C43',
    fontSize: '11.5px',
    fontWeight: '700',
    padding: '6px 12px',
    borderRadius: '8px',
    border: '1px solid #D1DCD3',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
    alignSelf: 'flex-start',
  },
  col: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    zIndex: 2,
  },
  colTitle: {
    fontSize: '15px',
    fontWeight: '700',
    color: '#101828',
    marginBottom: '18px',
    letterSpacing: '-0.01em',
    textShadow: '0 1px 6px rgba(255, 255, 255, 0.95), 0 0 12px #FFFFFF',
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  link: {
    fontSize: '13.5px',
    color: '#374151',
    textDecoration: 'none',
    fontWeight: '500',
    textShadow: '0 1px 6px rgba(255, 255, 255, 0.95), 0 0 12px #FFFFFF',
    transition: 'color 0.15s ease',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    marginBottom: '14px',
    fontSize: '13px',
    color: '#17221B',
    textShadow: '0 1px 6px rgba(255, 255, 255, 0.95), 0 0 12px #FFFFFF',
  },
  contactIcon: {
    flexShrink: 0,
    marginTop: '2px',
  },
  contactSub: {
    fontSize: '12px',
    color: '#4B5563',
    margin: '2px 0 0 0',
    lineHeight: '1.4',
    textShadow: '0 1px 6px rgba(255, 255, 255, 0.95), 0 0 12px #FFFFFF',
  },
  mailLink: {
    color: '#185C43',
    textDecoration: 'none',
    fontWeight: '700',
    wordBreak: 'break-word',
    overflowWrap: 'anywhere',
    textShadow: '0 1px 6px rgba(255, 255, 255, 0.95), 0 0 12px #FFFFFF',
  },
  bottomBar: {
    paddingTop: '28px',
    borderTop: '1px solid #E3EAE4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '16px',
    position: 'relative',
    zIndex: 2,
  },
  copy: {
    fontSize: '12.5px',
    color: '#4B5563',
    fontWeight: '500',
    textShadow: '0 1px 6px rgba(255, 255, 255, 0.95), 0 0 12px #FFFFFF',
  },
  legalLinks: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
  },
  legalLink: {
    fontSize: '12.5px',
    color: '#4B5563',
    textDecoration: 'none',
    fontWeight: '500',
    textShadow: '0 1px 6px rgba(255, 255, 255, 0.95), 0 0 12px #FFFFFF',
  },
  divider: {
    color: '#D1DCD3',
    fontSize: '12px',
  },
};
