import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  TrendingUp,
  Wind,
  Sprout,
  FileSearch,
  Coins,
  ArrowRight,
} from 'lucide-react';

export default function OurServicesHomeSection() {
  const serviceCards = [
    {
      title: 'Carbon Validation and Verification',
      desc: 'Independent validation and verification of GHG reduction projects under UNFCCC CDM, Verra VCS, Gold Standard, and GCC.',
      icon: <Wind size={24} color="#185C43" />,
      path: '/services/climate-change-carbon',
      badge: 'UNFCCC Accredited',
    },
    {
      title: 'ESG and Sustainability',
      desc: 'Materiality assessment, ESG disclosure frameworks (BRSR, GRI, SASB, TCFD), and independent corporate sustainability assurance.',
      icon: <TrendingUp size={24} color="#185C43" />,
      path: '/services/esg-sustainability',
      badge: 'Corporate Reporting',
    },
    {
      title: 'Net-Zero and Decarbonization Advisory',
      desc: 'Comprehensive GHG accounting (Scope 1, 2, 3), reduction modeling, science-aligned targets (SBTi), and net-zero roadmaps.',
      icon: <ShieldCheck size={24} color="#185C43" />,
      path: '/services/net-zero-decarbonization',
      badge: 'SBTi Aligned',
    },
    {
      title: 'Agriculture and FPO Advisory',
      desc: 'Empowering Farmer Producer Organisations with sustainable practices, climate resilience, and regenerative agriculture programs.',
      icon: <Sprout size={24} color="#185C43" />,
      path: '/services/agriculture-fpo',
      badge: 'Rural Sustainability',
    },
    {
      title: 'Carbon Credit and Climate Projects',
      desc: 'Technical advisory for carbon credit generation, additionality evaluation, baseline quantification, and registry issuance.',
      icon: <Coins size={24} color="#185C43" />,
      path: '/services/carbon-credits',
      badge: 'High Integrity',
    },
    {
      title: 'Environmental Services',
      desc: 'Phase I & II environmental site assessments, environmental due diligence (EDD), and industrial resource efficiency audits.',
      icon: <FileSearch size={24} color="#185C43" />,
      path: '/services/environmental-due-diligence',
      badge: 'Risk Mitigation',
    },
  ];

  return (
    <section style={styles.section} id="services">
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.eyebrowWrap}>
            <span style={styles.eyebrow}>WHAT WE DO</span>
          </div>
          <h2 style={styles.heading}>
            Expertise for a Changing Climate.
          </h2>
          <p style={styles.subheading}>
            Our verified assurance and advisory solutions provide the technical credibility
            needed to navigate international carbon standards, regulatory demands, and corporate ESG expectations.
          </p>
        </div>

        {/* Services Grid */}
        <div style={styles.grid}>
          {serviceCards.map((service, idx) => (
            <div key={idx} style={styles.card}>
              <div style={styles.cardTop}>
                <div style={styles.iconCircle}>{service.icon}</div>
                <span style={styles.badge}>{service.badge}</span>
              </div>

              <h3 style={styles.cardTitle}>{service.title}</h3>
              <p style={styles.cardDesc}>{service.desc}</p>

              <div style={styles.cardBottom}>
                <Link to={service.path} style={styles.learnMoreLink}>
                  <span>Learn More</span>
                  <ArrowRight size={14} style={{ marginLeft: 6 }} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Bar */}
        <div style={styles.bottomBar}>
          <div style={styles.bottomText}>
            Looking for tailored validation, verification, or sustainability advisory?
          </div>
          <Link to="/contact" style={styles.bottomBtn}>
            Speak with an Auditor
          </Link>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '90px 6%',
    backgroundColor: '#ffffff',
    position: 'relative',
    borderTop: '1px solid #E3EAE4',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    maxWidth: '780px',
    margin: '0 auto 60px auto',
  },
  eyebrowWrap: {
    marginBottom: '12px',
  },
  eyebrow: {
    fontSize: '12.5px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#21865A',
    textTransform: 'uppercase',
  },
  heading: {
    fontSize: 'clamp(32px, 3.6vw, 46px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.16',
    letterSpacing: '-0.025em',
    marginBottom: '18px',
  },
  subheading: {
    fontSize: '16.5px',
    lineHeight: '1.55',
    color: '#66736A',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
    gap: '24px',
    marginBottom: '48px',
  },
  card: {
    backgroundColor: '#FAFBF8',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
    padding: '30px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.02)',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '22px',
  },
  iconCircle: {
    width: '48px',
    height: '48px',
    borderRadius: '14px',
    backgroundColor: '#ffffff',
    border: '1px solid #E3EAE4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(18, 61, 43, 0.04)',
  },
  badge: {
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    padding: '5px 12px',
    borderRadius: '999px',
    fontSize: '11.5px',
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: '18.5px',
    fontWeight: '600',
    color: '#123D2B',
    marginBottom: '12px',
    lineHeight: '1.3',
  },
  cardDesc: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#66736A',
    marginBottom: '24px',
  },
  cardBottom: {
    marginTop: 'auto',
  },
  learnMoreLink: {
    display: 'inline-flex',
    alignItems: 'center',
    color: '#21865A',
    fontSize: '13.5px',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'color 0.15s ease',
  },
  bottomBar: {
    backgroundColor: '#F0F8F2',
    borderRadius: '20px',
    padding: '24px 36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '20px',
    border: '1px solid #D1DCD3',
  },
  bottomText: {
    fontSize: '16px',
    fontWeight: '550',
    color: '#123D2B',
  },
  bottomBtn: {
    backgroundColor: '#123D2B',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: '600',
    padding: '12px 24px',
    borderRadius: '999px',
    textDecoration: 'none',
    boxShadow: '0 4px 14px rgba(18, 61, 43, 0.2)',
  },
};
