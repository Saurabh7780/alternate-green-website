import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function EnterpriseClimateAssuranceBanner() {
  return (
    <section style={styles.bannerSection}>
      <style>{`
        @media (max-width: 640px) {
          .contact-banner-card {
            padding: 44px 20px !important;
            border-radius: 24px !important;
          }
        }

        .contact-btn-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25) !important;
        }
      `}</style>

      <div style={styles.container}>
        <div className="contact-banner-card" style={styles.bannerCard}>
          {/* Ambient Background Radial Glow */}
          <div style={styles.bannerGlow} />

          {/* 3D Wireframe / Topographic Curved Lines Overlay in Banner */}
          <svg
            style={styles.bannerMeshSvg}
            viewBox="0 0 900 350"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M-50 150 C200 50 450 250 700 80 C850 -20 950 120 1000 160"
              stroke="#DDFB88"
              strokeWidth="1.2"
              strokeOpacity="0.22"
            />
            <path
              d="M-50 220 C220 120 470 320 720 150 C870 50 970 190 1000 230"
              stroke="#DDFB88"
              strokeWidth="1"
              strokeOpacity="0.16"
              strokeDasharray="4 4"
            />
            <path
              d="M-50 80 C180 -20 430 180 680 10 C830 -90 930 50 1000 90"
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeOpacity="0.12"
            />
          </svg>

          <div style={styles.bannerContent}>
            <span style={styles.bannerPill}>ENTERPRISE CLIMATE ASSURANCE</span>
            <h2 style={styles.bannerHeadline}>
              The climate assurance platform built to scale with your sustainability goals
            </h2>
            <p style={styles.bannerSubtext}>
              Partner with accredited DOEs and VVBs. Turn complex environmental disclosures into trusted, verifiable assets with complete regulatory peace of mind.
            </p>

            <div style={styles.bannerActionsRow}>
              <Link
                to="/contact"
                className="contact-btn-hover"
                style={styles.bannerPrimaryBtn}
              >
                <span>Schedule Technical Scoping</span>
                <ArrowUpRight size={15} color="#123D2B" />
              </Link>
              <Link to="/services" className="contact-btn-hover" style={styles.bannerSecondaryBtn}>
                <span>Explore All Services</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  bannerSection: {
    padding: '30px 0 90px 0',
    backgroundColor: '#FAFBF8',
    position: 'relative',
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
  bannerCard: {
    position: 'relative',
    borderRadius: '32px',
    background: 'linear-gradient(135deg, #0A2619 0%, #123D2B 45%, #185C43 100%)',
    padding: '72px 36px',
    textAlign: 'center',
    overflow: 'hidden',
    boxShadow: '0 24px 56px rgba(18, 61, 43, 0.26)',
  },
  bannerGlow: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '640px',
    height: '340px',
    background: 'radial-gradient(ellipse at center, rgba(221, 251, 136, 0.28) 0%, rgba(24, 92, 67, 0) 70%)',
    pointerEvents: 'none',
  },
  bannerMeshSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 1,
  },
  bannerContent: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '760px',
    margin: '0 auto',
  },
  bannerPill: {
    display: 'inline-block',
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.12em',
    color: '#DDFB88',
    backgroundColor: 'rgba(221, 251, 136, 0.12)',
    border: '1px solid rgba(221, 251, 136, 0.28)',
    borderRadius: '999px',
    padding: '4px 14px',
    marginBottom: '18px',
  },
  bannerHeadline: {
    fontSize: 'clamp(28px, 3.6vw, 44px)',
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: '1.22',
    letterSpacing: '-0.03em',
    margin: '0 0 16px 0',
  },
  bannerSubtext: {
    fontSize: '15px',
    lineHeight: '1.65',
    color: '#D5E6DC',
    margin: '0 auto 32px auto',
    maxWidth: '620px',
  },
  bannerActionsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    flexWrap: 'wrap',
  },
  bannerPrimaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#DDFB88',
    color: '#123D2B',
    borderRadius: '12px',
    padding: '13px 26px',
    fontSize: '14px',
    fontWeight: '800',
    textDecoration: 'none',
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
    transition: 'all 0.15s ease',
  },
  bannerSecondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    color: '#FFFFFF',
    border: '1px solid rgba(255, 255, 255, 0.35)',
    borderRadius: '12px',
    padding: '13px 26px',
    fontSize: '14px',
    fontWeight: '700',
    textDecoration: 'none',
    backdropFilter: 'blur(8px)',
    transition: 'all 0.15s ease',
  },
};

