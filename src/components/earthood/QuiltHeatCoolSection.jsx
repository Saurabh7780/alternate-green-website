import React from 'react';
import { Sparkles, ArrowUpRight, ChevronRight, Smartphone } from 'lucide-react';

/**
 * QuiltHeatCoolSection — Screenshot 4
 * "Quilt is the Smartest Way to Heat & Cool Your Home."
 * Golden yellow card with phone cutout, member avatars,
 * and high-res photo of couple with tablet in kitchen.
 */
export default function QuiltHeatCoolSection() {
  const memberAvatars = [
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
  ];

  return (
    <section style={styles.section} id="quilt-heat-cool">
      <style>{`
        .quilt-reservation-btn {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .quilt-reservation-btn:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12) !important;
        }
        @media (max-width: 960px) {
          .quilt-layout-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .quilt-yellow-card {
            height: auto !important;
            max-height: none !important;
            min-height: 380px !important;
          }
          .quilt-photo-wrap {
            height: 340px !important;
            max-height: 340px !important;
          }
        }
        @media (max-width: 640px) {
          .quilt-main-title {
            font-size: 27px !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        <div className="quilt-layout-grid" style={styles.layoutGrid}>
          {/* LEFT: Golden Yellow Rounded Card */}
          <div className="quilt-yellow-card" style={styles.yellowCard}>
            {/* Top Eyebrow */}
            <div style={styles.eyebrowRow}>
              <Sparkles size={16} color="#111827" />
              <span style={styles.eyebrowText}>Climate Change Group</span>
            </div>

            {/* Main Headline */}
            <h2 className="quilt-main-title" style={styles.mainTitle}>
              Quilt is the Smartest<br />
              Way{' '}
              <span style={styles.arrowIconCircle}>
                <ArrowUpRight size={16} color="#111827" strokeWidth={2.4} />
              </span>{' '}
              to Heat &amp;<br />
              Cool <span style={styles.underlinedText}>Your Home.</span>
            </h2>

            {/* Reservation Button */}
            <div style={styles.buttonRow}>
              <button className="quilt-reservation-btn" style={styles.reservationBtn}>
                <span>Place a reservation</span>
                <span style={styles.doubleArrow}>»</span>
              </button>
            </div>

            {/* Members & Avatars */}
            <div style={styles.membersRow}>
              <div style={styles.avatarsStack}>
                {memberAvatars.map((url, i) => (
                  <img
                    key={i}
                    src={url}
                    alt="Charity member avatar"
                    style={{
                      ...styles.avatarImg,
                      marginLeft: i > 0 ? '-10px' : 0,
                      zIndex: memberAvatars.length - i,
                    }}
                  />
                ))}
              </div>
              <span style={styles.membersText}>
                3,000+ Audits Verified<br />
                Across 40+ Countries
              </span>
            </div>

            {/* Bottom Notch Phone Icon Cutout */}
            <div style={styles.bottomNotchCircle}>
              <Smartphone size={18} color="#111827" />
            </div>
          </div>

          {/* RIGHT: High-Res Photo of Climate Action & Renewable Energy */}
          <div style={styles.photoCol}>
            <div className="quilt-photo-wrap" style={styles.photoWrap}>
              <img
                src="/images/alternate-green/hero_earth_landscape.jpg"
                alt="Pristine mountain and environmental landscape"
                style={styles.coupleImg}
                onError={(e) => {
                  e.currentTarget.src = '/images/solar_wind_island.jpg';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: '#FFFFFF',
    padding: '65px 0 75px 0',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#111827',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.05fr',
    gap: '30px',
    alignItems: 'stretch',
    maxWidth: '1080px',
    margin: '0 auto',
  },
  yellowCard: {
    backgroundColor: '#F5C936',
    borderRadius: '28px',
    padding: '36px 36px 38px 36px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
    boxShadow: '0 12px 32px rgba(245, 201, 54, 0.22)',
    height: '420px',
    maxHeight: '420px',
    boxSizing: 'border-box',
  },
  eyebrowRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px',
  },
  eyebrowText: {
    fontSize: '12.5px',
    fontWeight: '700',
    color: '#111827',
    letterSpacing: '-0.01em',
  },
  mainTitle: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.16',
    letterSpacing: '-0.025em',
    margin: '0 0 20px 0',
  },
  arrowIconCircle: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: '1.5px dashed #111827',
    verticalAlign: 'middle',
  },
  underlinedText: {
    textDecoration: 'underline',
    textUnderlineOffset: '5px',
    textDecorationThickness: '2px',
  },
  buttonRow: {
    marginBottom: '24px',
  },
  reservationBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    color: '#111827',
    border: 'none',
    borderRadius: '999px',
    padding: '10px 22px',
    fontSize: '13px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.08)',
  },
  doubleArrow: {
    fontSize: '15px',
    lineHeight: 1,
  },
  membersRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  avatarsStack: {
    display: 'flex',
    alignItems: 'center',
  },
  avatarImg: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #FFFFFF',
  },
  membersText: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#111827',
    lineHeight: '1.35',
  },
  bottomNotchCircle: {
    position: 'absolute',
    bottom: '-18px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    border: '2px solid #F5C936',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  },
  photoCol: {
    height: '420px',
    maxHeight: '420px',
    display: 'flex',
    flexDirection: 'column',
  },
  photoWrap: {
    borderRadius: '28px',
    overflow: 'hidden',
    height: '420px',
    maxHeight: '420px',
    width: '100%',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.1)',
    boxSizing: 'border-box',
  },
  coupleImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 15%',
    display: 'block',
  },
};
