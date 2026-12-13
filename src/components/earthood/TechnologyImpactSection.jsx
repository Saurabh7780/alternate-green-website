import React from 'react';
import { Home, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * TechnologyImpactSection
 * Recreates Reference Screenshot 2:
 * - Top Row:
 *     * Breadcrumb: Home icon + "Home / Our Expertise"
 *     * Main Heading: "Powering Climate Action Through Environmental Expertise"
 *     * Upper-right Description: "We provide independent environmental and carbon verification services..."
 *     * Compact CTA button: "Explore Services"
 * - Lower 3-Part Row:
 *     * Left photographic card: Technical environmental assessment collaboration
 *     * Center pale-green statistics card: "Projects Supported", "3,000+", short description, overlapping avatars + plus circle
 *     * Right photographic card: Environmental consultants collaborating around conference table
 */
export default function TechnologyImpactSection() {
  return (
    <section style={styles.section} id="technology-impact">
      <div style={styles.container}>
        {/* ================= TOP HEADER & DESCRIPTION ROW ================= */}
        <div style={styles.topRow}>
          {/* Top Left: Breadcrumb & Main Heading */}
          <div style={styles.headerLeftCol}>
            {/* Breadcrumb */}
            <div style={styles.breadcrumb}>
              <Home size={14} color="#66736A" style={styles.breadcrumbIcon} />
              <Link to="/" style={styles.breadcrumbLink}>Home</Link>
              <span style={styles.breadcrumbSeparator}>/</span>
              <Link to="/about" style={styles.breadcrumbCurrentLink}>About Us</Link>
            </div>

            {/* Main Heading */}
            <h2 style={styles.heading}>
              Powering Climate Action<br />
              Through Environmental Expertise
            </h2>
          </div>

          {/* Top Right: Paragraph & CTA Button */}
          <div style={styles.headerRightCol}>
            <p style={styles.topDescription}>
              We provide independent environmental and carbon verification services that help
              organizations build credibility, strengthen sustainability practices, and make
              measurable progress.
            </p>
            <div>
              <Link to="/services" style={styles.exploreBtn}>
                Explore Services
              </Link>
            </div>
          </div>
        </div>

        {/* ================= LOWER 3-PART VISUAL ROW ================= */}
        <div style={styles.visualRow}>
          {/* Card 1: Left Photographic Card */}
          <div style={styles.photoCardLeft}>
            <img
              src="/showcase/s2-tech-assessment.jpg"
              alt="Environmental professionals collaborating on climate data analysis"
              style={styles.cardImage}
            />
          </div>

          {/* Card 2: Central Pale-Green Statistics Card */}
          <div style={styles.statsCardCenter}>
            <div style={styles.statsTop}>
              <h3 style={styles.statsHeading}>
                Projects Supported
              </h3>
            </div>

            <div style={styles.statsMiddle}>
              <div style={styles.statsMetric}>3,000+</div>
              <p style={styles.statsDescription}>
                Independent validations and climate impact assessments delivered across 40+ countries.
              </p>
            </div>

            {/* Overlapping Avatars Row */}
            <div style={styles.avatarsRow}>
              <img
                src="/showcase/avatar-1.jpg"
                alt="Climate consultant"
                style={{ ...styles.avatarImg, zIndex: 3 }}
              />
              <img
                src="/showcase/avatar-2.jpg"
                alt="Environmental engineer"
                style={{ ...styles.avatarImg, marginLeft: '-11px', zIndex: 2 }}
              />
              <img
                src="/showcase/avatar-3.jpg"
                alt="Carbon auditor"
                style={{ ...styles.avatarImg, marginLeft: '-11px', zIndex: 1 }}
              />
              <div style={styles.avatarPlus}>
                <Plus size={15} color="#FFFFFF" strokeWidth={2.6} />
              </div>
            </div>
          </div>

          {/* Card 3: Right Photographic Card */}
          <div style={styles.photoCardRight}>
            <img
              src="/showcase/s2-team-table.jpg"
              alt="Sustainability advisory team meeting around conference table"
              style={styles.cardImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '90px 5%',
    backgroundColor: '#FAFBF8',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
  },

  /* Top Row */
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '46px',
    gap: '36px',
    flexWrap: 'wrap',
  },
  headerLeftCol: {
    flex: '1.2',
    minWidth: '320px',
  },
  breadcrumb: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: '#66736A',
    marginBottom: '16px',
    fontWeight: '500',
  },
  breadcrumbIcon: {
    marginRight: '2px',
  },
  breadcrumbLink: {
    color: '#66736A',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
  },
  breadcrumbSeparator: {
    color: '#A0ACA3',
    margin: '0 2px',
  },
  breadcrumbCurrentLink: {
    color: '#17221B',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
  },
  heading: {
    fontSize: 'clamp(32px, 3.8vw, 46px)',
    fontWeight: '700',
    color: '#17221B',
    lineHeight: '1.18',
    letterSpacing: '-0.025em',
    margin: 0,
  },

  /* Header Right Column */
  headerRightCol: {
    flex: '0.8',
    minWidth: '280px',
    maxWidth: '430px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '18px',
  },
  topDescription: {
    fontSize: '14.5px',
    lineHeight: '1.6',
    color: '#66736A',
    margin: 0,
  },
  exploreBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#A0B89C', // Soft sage green pill button matching reference
    color: '#FFFFFF',
    padding: '10px 24px',
    borderRadius: '999px',
    fontSize: '14px',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'background-color 0.2s ease, transform 0.2s ease',
    boxShadow: '0 4px 14px rgba(160, 184, 156, 0.25)',
  },

  /* Lower 3-Part Visual Row */
  visualRow: {
    display: 'flex',
    gap: '24px',
    alignItems: 'stretch',
    width: '100%',
    flexWrap: 'wrap',
  },
  photoCardLeft: {
    flex: '1.15',
    minWidth: '280px',
    height: '350px',
    borderRadius: '24px',
    overflow: 'hidden',
    backgroundColor: '#EAEFE9',
    boxShadow: '0 10px 30px rgba(18, 61, 43, 0.05)',
  },
  photoCardRight: {
    flex: '1.15',
    minWidth: '280px',
    height: '350px',
    borderRadius: '24px',
    overflow: 'hidden',
    backgroundColor: '#EAEFE9',
    boxShadow: '0 10px 30px rgba(18, 61, 43, 0.05)',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },

  /* Center Pale Green Stats Card */
  statsCardCenter: {
    flex: '0.75',
    minWidth: '240px',
    maxWidth: '280px',
    height: '350px',
    borderRadius: '24px',
    backgroundColor: '#E7F2E4', // Soft pale green from reference
    padding: '30px 24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: '0 10px 30px rgba(18, 61, 43, 0.04)',
  },
  statsTop: {
    display: 'flex',
    flexDirection: 'column',
  },
  statsHeading: {
    fontSize: '18px',
    fontWeight: '650',
    color: '#284631',
    margin: 0,
    lineHeight: '1.3',
    letterSpacing: '-0.01em',
  },
  statsMiddle: {
    display: 'flex',
    flexDirection: 'column',
    margin: 'auto 0',
  },
  statsMetric: {
    fontSize: '44px',
    fontWeight: '750',
    color: '#17221B',
    lineHeight: '1',
    letterSpacing: '-0.025em',
    marginBottom: '10px',
  },
  statsDescription: {
    fontSize: '12.5px',
    lineHeight: '1.45',
    color: '#556858',
    margin: 0,
    fontWeight: '500',
  },
  avatarsRow: {
    display: 'flex',
    alignItems: 'center',
  },
  avatarImg: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2.5px solid #E7F2E4',
    display: 'block',
  },
  avatarPlus: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#17221B',
    border: '2.5px solid #E7F2E4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '-11px',
    zIndex: 4,
  },
};
