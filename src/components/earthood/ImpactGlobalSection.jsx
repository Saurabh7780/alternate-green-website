import React from 'react';
import { MapPin } from 'lucide-react';

export default function ImpactGlobalSection() {
  const stats = [
    { value: '3,000+', label: 'Projects Validated & Verified', sub: 'Across compliance & voluntary registries' },
    { value: '40+', label: 'Countries Covered', sub: 'Global technical footprint & local expertise' },
    { value: '150M+', label: 'tCO2e GHG Assessed', sub: 'Cumulative emissions quantified' },
    { value: '100+', label: 'Auditors & Technical Experts', sub: 'Multidisciplinary sectoral capabilities' },
  ];

  const offices = [
    { city: 'Ahmedabad, India', type: 'Global Headquarters', address: '601, 6th Floor, K Star Business Hub, Nr White Pelican, Dahegam Cross Road, Ahmedabad - 382330' },
    { city: 'Dubai, UAE', type: 'Middle East Hub', address: 'Dubai Silicon Oasis, DDP, Building A2' },
    { city: 'Riyadh, Saudi Arabia', type: 'Regional Office', address: 'King Fahd Road, Al Olaya District' },
    { city: 'London, United Kingdom', type: 'Europe Hub', address: '71-75 Shelton Street, Covent Garden, London' },
  ];

  return (
    <section style={styles.section} id="global-impact">
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.eyebrowWrap}>
            <span style={styles.eyebrow}>OUR REACH</span>
          </div>
          <h2 style={styles.heading}>
            Supporting Climate Action Across Sectors.
          </h2>
          <p style={styles.subheading}>
            Our international footprint enables us to conduct rigorous on-site validation and
            verification while aligning with national climate policies, Article 6 mechanisms, and global registries.
          </p>
        </div>

        {/* Big Numbers Grid */}
        <div style={styles.statsGrid}>
          {stats.map((stat, idx) => (
            <div key={idx} style={styles.statCard}>
              <div style={styles.statValue}>{stat.value}</div>
              <div style={styles.statLabel}>{stat.label}</div>
              <div style={styles.statSub}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Global Hubs */}
        <div style={styles.officesContainer}>
          <div style={styles.officesTitle}>Key Operational Hubs</div>
          <div style={styles.officesGrid}>
            {offices.map((office, idx) => (
              <div key={idx} style={styles.officeCard}>
                <div style={styles.officeTop}>
                  <MapPin size={16} color="#21865A" />
                  <span style={styles.officeCity}>{office.city}</span>
                </div>
                <div style={styles.officeType}>{office.type}</div>
                <div style={styles.officeAddress}>{office.address}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '90px 6%',
    backgroundColor: '#FAFBF8',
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
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '24px',
    marginBottom: '56px',
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    padding: '36px 28px',
    border: '1px solid #E3EAE4',
    boxShadow: '0 8px 24px rgba(18, 61, 43, 0.03)',
    textAlign: 'center',
  },
  statValue: {
    fontSize: '48px',
    fontWeight: '800',
    color: '#185C43',
    lineHeight: '1',
    letterSpacing: '-0.03em',
    marginBottom: '12px',
  },
  statLabel: {
    fontSize: '15.5px',
    fontWeight: '600',
    color: '#123D2B',
    marginBottom: '6px',
  },
  statSub: {
    fontSize: '13px',
    color: '#66736A',
  },
  officesContainer: {
    backgroundColor: '#ffffff',
    borderRadius: '24px',
    border: '1px solid #E3EAE4',
    padding: '36px',
  },
  officesTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#123D2B',
    marginBottom: '24px',
  },
  officesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
  },
  officeCard: {
    backgroundColor: '#FAFBF8',
    borderRadius: '14px',
    padding: '20px',
    border: '1px solid #E3EAE4',
  },
  officeTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '6px',
  },
  officeCity: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#123D2B',
  },
  officeType: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#21865A',
    marginBottom: '6px',
  },
  officeAddress: {
    fontSize: '12.5px',
    color: '#66736A',
    lineHeight: '1.4',
  },
};
