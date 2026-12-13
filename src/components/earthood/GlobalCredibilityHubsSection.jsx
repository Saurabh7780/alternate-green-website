import React from 'react';
import {
  Globe2,
  Building2,
  MapPin,
  Clock,
  Mail,
  Phone,
} from 'lucide-react';

export default function GlobalCredibilityHubsSection() {
  const partnerRegistries = [
    { name: 'UNFCCC CDM', desc: 'Accredited DOE', mark: 'DOE' },
    { name: 'VERRA VCS', desc: 'Approved VVB', mark: 'VVB' },
    { name: 'GOLD STANDARD', desc: 'GS4GG Lead Auditor', mark: 'GS' },
    { name: 'GLOBAL CARBON COUNCIL', desc: 'Approved GCC Verifier', mark: 'GCC' },
    { name: 'PLAN VIVO', desc: 'Nature-Based Solutions', mark: 'PV' },
    { name: 'BRSR / SEBI', desc: 'Reasonable Assurance', mark: 'ESG' },
  ];

  const globalHubs = [
    {
      city: 'Ahmedabad',
      country: 'India (Global HQ)',
      role: 'Central Accreditation Secretariat & UNFCCC Technical Review Board',
      address: '601, 6th Floor, K Star Business Hub, Nr White Pelican, Dahegam Cross Road, Ahmedabad - 382330',
      email: 'enquiry@alternategreenproject.com',
      phone: '+91 9327549577',
      timezone: 'IST (UTC +5:30)',
      status: 'Open Now',
      isHQ: true,
    },
    {
      city: 'Dubai (DIFC)',
      country: 'United Arab Emirates',
      role: 'MENA Regional Hub & Global Carbon Council (GCC) Registry Desk',
      address: 'Gate Precinct 4, Level 5, DIFC, PO Box 507212, Dubai',
      email: 'enquiry@alternategreenproject.com',
      phone: '+91 9327549577',
      timezone: 'GST (UTC +4:00)',
      status: 'Open Now',
      isHQ: false,
    },
    {
      city: 'London',
      country: 'United Kingdom',
      role: 'European Desk, Article 6 Advisory & EU CSRD Verification',
      address: '1 Canada Square, Level 24, Canary Wharf, London E14 5AA',
      email: 'enquiry@alternategreenproject.com',
      phone: '+91 9327549577',
      timezone: 'GMT (UTC +0:00)',
      status: 'Technical Team Active',
      isHQ: false,
    },
    {
      city: 'Singapore',
      country: 'Singapore',
      role: 'Asia-Pacific Nature-Based Solutions & Blue Carbon Center',
      address: 'Marina Bay Financial Centre, Tower 1, Level 18, Singapore 018981',
      email: 'enquiry@alternategreenproject.com',
      phone: '+91 9327549577',
      timezone: 'SGT (UTC +8:00)',
      status: 'Open Now',
      isHQ: false,
    },
  ];

  return (
    <div style={styles.wrapper}>
      <style>{`
        .gch-isometric-pattern {
          background-image: 
            radial-gradient(rgba(24, 92, 67, 0.10) 1px, transparent 1px),
            linear-gradient(to right, rgba(24, 92, 67, 0.03) 1px, transparent 1px);
          background-size: 20px 20px, 40px 40px;
        }
        .gch-dot-matrix {
          background-image: radial-gradient(rgba(24, 92, 67, 0.08) 1.2px, transparent 1.2px);
          background-size: 24px 24px;
        }
        .gch-card-interactive {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .gch-card-interactive:hover {
          transform: translateY(-2px);
          border-color: #185C43 !important;
          box-shadow: 0 12px 28px -6px rgba(24, 92, 67, 0.1) !important;
        }
        .gch-hub-card {
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(8px);
        }
        .gch-hub-card:hover {
          transform: translateY(-4px);
          border-color: #185C43 !important;
          box-shadow: 0 18px 40px -8px rgba(24, 92, 67, 0.14) !important;
        }
      `}</style>

      {/* 1. TRUSTED REGISTRIES (GLOBAL CREDIBILITY) */}
      <section style={styles.trustedSection}>
        <div className="gch-isometric-pattern" style={styles.bgGridOverlay} />

        <div style={styles.container}>
          <div style={styles.trustedHeaderWrap}>
            <span style={styles.trustedSubBadge}>GLOBAL CREDIBILITY</span>
            <p style={styles.trustedLabel}>
              Accredited and recognized by leading international carbon registries & standards
            </p>
          </div>

          <div style={styles.trustedGrid}>
            {partnerRegistries.map((r, idx) => (
              <div key={idx} className="gch-card-interactive" style={styles.trustedItem}>
                <div style={styles.trustedMarkPill}>{r.mark}</div>
                <div style={styles.trustedTextCol}>
                  <span style={styles.trustedLogoText}>{r.name}</span>
                  <span style={styles.trustedSub}>{r.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. GLOBAL REGIONAL HUBS & TECHNICAL DESKS */}
      <section style={styles.hubsSection}>
        <div className="gch-dot-matrix" style={styles.bgGridOverlay} />

        <div style={styles.hubsGlowLeft} />
        <div style={styles.hubsGlowRight} />

        <svg
          style={styles.hubsWaveSvg}
          viewBox="0 0 1200 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 200 C300 120 500 280 800 160 C1000 80 1100 240 1200 180"
            stroke="#185C43"
            strokeWidth="1.5"
            strokeOpacity="0.12"
          />
          <path
            d="M0 240 C320 160 520 320 820 200 C1020 120 1120 280 1200 220"
            stroke="#185C43"
            strokeWidth="1.2"
            strokeOpacity="0.08"
            strokeDasharray="4 4"
          />
          <path
            d="M0 160 C280 80 480 240 780 120 C980 40 1080 200 1200 140"
            stroke="#185C43"
            strokeWidth="1.2"
            strokeOpacity="0.09"
          />
        </svg>

        <div style={styles.container}>
          <div style={styles.sectionHeaderCentered}>
            <div style={styles.sectionTag}>
              <Globe2 size={13} color="#185C43" style={{ marginRight: 6 }} />
              Global Footprint
            </div>
            <h2 style={styles.sectionTitle}>
              Regional Hubs & Technical Desks
            </h2>
            <p style={styles.sectionSubtitle}>
              Direct local technical presence across major climate finance, carbon registry, and sovereign compliance jurisdictions.
            </p>
          </div>

          <div style={styles.hubsGrid}>
            {globalHubs.map((hub, idx) => (
              <div key={idx} className="gch-hub-card" style={hub.isHQ ? styles.hubCardHQ : styles.hubCard}>
                <div style={styles.hubTopRow}>
                  <div style={styles.hubCityBlock}>
                    <span style={styles.hubCity}>{hub.city}</span>
                    <span style={styles.hubCountry}>{hub.country}</span>
                  </div>
                  <span style={hub.isHQ ? styles.statusBadgeHQ : styles.statusBadge}>
                    <span style={styles.pulseDotMini} />
                    {hub.status}
                  </span>
                </div>

                <div style={styles.hubRoleBox}>
                  <Building2 size={14} color="#185C43" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={styles.hubRoleText}>{hub.role}</span>
                </div>

                <div style={styles.hubAddressRow}>
                  <MapPin size={13} color="#6B7280" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={styles.hubAddressText}>{hub.address}</span>
                </div>

                <div style={styles.hubDivider} />

                <div style={styles.hubMetaFooter}>
                  <div style={styles.hubMetaItem}>
                    <Clock size={12} color="#6B7280" />
                    <span>{hub.timezone}</span>
                  </div>
                  <div style={styles.hubContactLinks}>
                    <a href={`mailto:${hub.email}`} style={styles.hubEmailLink} title={`Email ${hub.city}`}>
                      <Mail size={13} />
                    </a>
                    <a href={`tel:${hub.phone.replace(/[^0-9+]/g, '')}`} style={styles.hubPhoneLink} title={`Call ${hub.city}`}>
                      <Phone size={13} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  wrapper: {
    width: '100%',
    position: 'relative',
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
  bgGridOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
    zIndex: 0,
  },

  /* Trusted Registries Ribbon */
  trustedSection: {
    padding: '54px 0',
    backgroundColor: '#EDF4EF',
    borderTop: '1px solid #DFEAE1',
    borderBottom: '1px solid #DFEAE1',
    position: 'relative',
    overflow: 'hidden',
  },
  trustedHeaderWrap: {
    textAlign: 'center',
    marginBottom: '28px',
    position: 'relative',
    zIndex: 2,
  },
  trustedSubBadge: {
    fontSize: '11px',
    fontWeight: '800',
    color: '#185C43',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  trustedLabel: {
    fontSize: '14.5px',
    fontWeight: '600',
    color: '#3F4D45',
    marginTop: '4px',
  },
  trustedGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '16px',
    alignItems: 'stretch',
    position: 'relative',
    zIndex: 2,
  },
  trustedItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '14px 16px',
    borderRadius: '14px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E2EAE3',
    boxShadow: '0 2px 8px rgba(24, 92, 67, 0.04)',
  },
  trustedMarkPill: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    backgroundColor: '#E8F5EE',
    color: '#185C43',
    fontWeight: '800',
    fontSize: '11px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  trustedTextCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  trustedLogoText: {
    fontSize: '13px',
    fontWeight: '800',
    color: '#1F2937',
    letterSpacing: '-0.01em',
  },
  trustedSub: {
    fontSize: '11px',
    fontWeight: '500',
    color: '#6B7280',
    marginTop: '1px',
  },

  /* Global Regional Hubs Section */
  hubsSection: {
    padding: '88px 0',
    backgroundColor: '#F1F6F2',
    background: 'linear-gradient(180deg, #F0F6F2 0%, #EBF3ED 100%)',
    position: 'relative',
    overflow: 'hidden',
  },
  hubsGlowLeft: {
    position: 'absolute',
    top: '20%',
    left: '-80px',
    width: '520px',
    height: '520px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(24, 92, 67, 0.12) 0%, rgba(221, 251, 136, 0.14) 45%, transparent 70%)',
    filter: 'blur(80px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  hubsGlowRight: {
    position: 'absolute',
    bottom: '-50px',
    right: '-60px',
    width: '550px',
    height: '550px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(66, 184, 131, 0.15) 0%, rgba(189, 232, 208, 0.2) 50%, transparent 70%)',
    filter: 'blur(85px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  hubsWaveSvg: {
    position: 'absolute',
    top: '20%',
    left: 0,
    width: '100%',
    height: '350px',
    pointerEvents: 'none',
    zIndex: 1,
  },
  sectionHeaderCentered: {
    textAlign: 'center',
    maxWidth: '680px',
    margin: '0 auto 48px auto',
    position: 'relative',
    zIndex: 2,
  },
  sectionTag: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '4px 14px',
    borderRadius: '999px',
    backgroundColor: '#FFFFFF',
    color: '#185C43',
    fontSize: '12px',
    fontWeight: '700',
    border: '1px solid rgba(24, 92, 67, 0.18)',
    boxShadow: '0 2px 8px rgba(24, 92, 67, 0.05)',
    marginBottom: '14px',
  },
  sectionTitle: {
    fontSize: 'clamp(30px, 3.6vw, 42px)',
    fontWeight: '800',
    color: '#101828',
    letterSpacing: '-0.03em',
    lineHeight: '1.2',
    margin: '0 0 14px 0',
  },
  sectionSubtitle: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#55625B',
    margin: 0,
  },
  hubsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
    gap: '24px',
    position: 'relative',
    zIndex: 2,
  },
  hubCard: {
    borderRadius: '22px',
    padding: '24px',
    border: '1px solid #DFE7E1',
    boxShadow: '0 8px 24px -6px rgba(18, 61, 43, 0.06)',
    display: 'flex',
    flexDirection: 'column',
  },
  hubCardHQ: {
    borderRadius: '22px',
    padding: '24px',
    border: '1.8px solid #185C43',
    boxShadow: '0 16px 36px -8px rgba(24, 92, 67, 0.14)',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  hubTopRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: '14px',
  },
  hubCityBlock: {
    display: 'flex',
    flexDirection: 'column',
  },
  hubCity: {
    fontSize: '17px',
    fontWeight: '800',
    color: '#101828',
    letterSpacing: '-0.02em',
  },
  hubCountry: {
    fontSize: '12.5px',
    fontWeight: '600',
    color: '#185C43',
    marginTop: '2px',
  },
  statusBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '3px 10px',
    borderRadius: '999px',
    backgroundColor: '#F3F4F6',
    color: '#4B5563',
    fontSize: '11px',
    fontWeight: '600',
  },
  statusBadgeHQ: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '3px 10px',
    borderRadius: '999px',
    backgroundColor: '#E8F5EE',
    color: '#185C43',
    fontSize: '11px',
    fontWeight: '700',
  },
  pulseDotMini: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#21865A',
  },
  hubRoleBox: {
    display: 'flex',
    gap: '10px',
    padding: '10px 12px',
    borderRadius: '12px',
    backgroundColor: '#F5FAF6',
    marginBottom: '14px',
  },
  hubRoleText: {
    fontSize: '12px',
    lineHeight: '1.45',
    color: '#4B5563',
    fontWeight: '500',
  },
  hubAddressRow: {
    display: 'flex',
    gap: '10px',
    marginBottom: '18px',
  },
  hubAddressText: {
    fontSize: '12px',
    lineHeight: '1.45',
    color: '#6B7280',
  },
  hubDivider: {
    height: '1px',
    backgroundColor: '#EAEFEA',
    marginTop: 'auto',
    marginBottom: '14px',
  },
  hubMetaFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hubMetaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '11px',
    fontWeight: '600',
    color: '#6B7280',
  },
  hubContactLinks: {
    display: 'flex',
    gap: '8px',
  },
  hubEmailLink: {
    width: '28px',
    height: '28px',
    borderRadius: '8px',
    backgroundColor: '#E8F5EE',
    color: '#185C43',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
  },
  hubPhoneLink: {
    width: '28px',
    height: '28px',
    borderRadius: '8px',
    backgroundColor: '#F3F4F6',
    color: '#374151',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
  },
};

