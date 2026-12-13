import React from 'react';
import { ArrowUpRight, MapPin, Play, ChevronLeft, ChevronRight, Sparkles, RefreshCw, Star, Heart, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageBreadcrumb from '../common/PageBreadcrumb';

/**
 * GreenFightEnvironmentHero
 * Dedicated hero section matching the user's reference screenshot:
 * - Top-left: Floating card with moss thumbnail + "You can contribute to the preservation of nature!"
 * - Main title: "Join us in the [fight] for the environment" with capsule outline and sparkle accent
 * - Left column:
 *    1. Descriptive callout: "Join our team to protect nature together..."
 *    2. Avatar group + dark pill: "Join the community of 89+"
 *    3. Bottom block: "Green the Planet" eyebrow, "Share with us your results", "Learn More ↗" pill
 * - Right column:
 *    1. Large eco-architecture panorama (solar panels, hills, wind turbines)
 *    2. Floating overlays: "2689 Greenland, Sp9, UEA" with [< >] pill, "+29k New Projects" with mini avatars, and "▶ Green Energy Saving"
 *    3. Bottom block: Statement about reforestation + "About Us" soft-green pill & "View Campaigns ↗" link
 */
export default function GreenFightEnvironmentHero() {
  return (
    <section style={styles.section} id="fight-for-environment">
      <style>{`
        .gfe-fight-pill {
          display: inline-block;
          border: 1.5px solid #101828;
          border-radius: 999px;
          padding: 2px 24px;
          line-height: 1.15;
          vertical-align: middle;
          margin: 0 6px;
        }
        .gfe-hero-card {
          position: relative;
          width: 100%;
          height: 380px;
          border-radius: 28px;
          overflow: hidden;
          background: #E5EBE5;
          box-shadow: 0 16px 40px rgba(16, 24, 40, 0.08);
        }
        .gfe-hero-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .gfe-main-grid {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 36px;
          align-items: stretch;
        }
        .gfe-bottom-grid {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 36px;
          margin-top: 42px;
          align-items: end;
        }
        .gfe-btn-hover {
          transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .gfe-btn-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
        }
        .gfe-link-hover {
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .gfe-link-hover:hover {
          transform: translateX(3px);
          color: #21865A !important;
        }

        @media (max-width: 1024px) {
          .gfe-main-grid,
          .gfe-bottom-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .gfe-hero-card {
            height: 320px !important;
          }
          .gfe-title {
            font-size: 38px !important;
          }
        }
        @media (max-width: 640px) {
          .gfe-hero-card {
            height: 280px !important;
          }
          .gfe-title {
            font-size: 30px !important;
          }
          .gfe-floating-left,
          .gfe-floating-right {
            display: none !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Breadcrumb Navigation */}
        <PageBreadcrumb items={[{ label: 'Services' }]} />

        {/* Top Row: Floating Leaf Card on Left + Main Title on Right */}
        <div style={styles.topRow}>
          {/* Top-Left Floating Card */}
          <div style={styles.preservationCard}>
            <img
              src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=200&auto=format&fit=crop&q=80"
              alt="Lush green moss and nature"
              style={styles.preservationThumb}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/images/sage_leaves_circle.jpg';
              }}
            />
            <p style={styles.preservationText}>
              You can contribute to the preservation of nature!
            </p>
          </div>

          {/* Main Headline */}
          <div style={styles.headlineWrap}>
            <div style={styles.headlineWithIcon}>
              <h1 className="gfe-title" style={styles.mainTitle}>
                Join us in the <span className="gfe-fight-pill">fight</span>
                <br />
                for the environment
              </h1>
              <div style={styles.sparkleIcon}>
                <Sparkles size={24} color="#BEE684" />
              </div>
            </div>
          </div>
        </div>

        {/* Middle Main Content Grid */}
        <div className="gfe-main-grid" style={styles.mainGrid}>
          {/* Left Column: Callout & Community Button */}
          <div style={styles.leftColTop}>
            <div>
              <p style={styles.leftDesc}>
                Join our team to protect nature together. To do this, you can donate any amount or help us by participating in local green campaigns, educational outreach, and community reforestation initiatives.
              </p>
              <p style={styles.leftDescSub}>
                Through verified sustainable practices, cutting-edge environmental monitoring, and responsible ecological action, we work collaboratively to preserve vulnerable habitats and ensure natural balance for generations to come.
              </p>
              <p style={styles.leftDescSub}>
                Every contribution directly accelerates on-ground conservation, empowers youth awareness, and strengthens our shared global transition toward a cleaner, greener planet.
              </p>
            </div>

            <div style={styles.communityRow}>
              {/* Overlapping Avatars */}
              <div style={styles.avatarsGroup}>
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="Member"
                  style={styles.avatarImg}
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                  alt="Member"
                  style={{ ...styles.avatarImg, marginLeft: '-10px' }}
                />
              </div>

              {/* Dark Pill Button */}
              <Link to="/contact" className="gfe-btn-hover" style={styles.communityBtn}>
                <span>Join the community of 89+</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Panorama with Floating Badges */}
          <div className="gfe-hero-card">
            <img
              src="/images/solar_wind_island.jpg"
              alt="Futuristic eco pavilion with solar panels and wind turbines on green hills"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1400&auto=format&fit=crop&q=80';
              }}
            />

            {/* Floating Overlay Left: Location + [< >] arrows */}
            <div className="gfe-floating-left" style={styles.floatingLeft}>
              <div style={styles.floatingLeftTop}>
                <div style={styles.pinCircle}>
                  <MapPin size={13} color="#21865A" strokeWidth={2.4} />
                </div>
                <div style={styles.locationTextWrap}>
                  <div style={styles.locationTitle}>2689 Greenland,</div>
                  <div style={styles.locationSub}>Sp9, UEA</div>
                </div>
              </div>
              <div style={styles.miniNavPill}>
                <ChevronLeft size={12} color="#FFFFFF" />
                <ChevronRight size={12} color="#FFFFFF" />
              </div>
            </div>

            {/* Floating Overlay Right: +29k New Projects */}
            <div className="gfe-floating-right" style={styles.floatingRight}>
              <div style={styles.miniAvatarsRow}>
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80"
                  alt="Team"
                  style={styles.miniAvatar}
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80"
                  alt="Team"
                  style={{ ...styles.miniAvatar, marginLeft: '-6px' }}
                />
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80"
                  alt="Team"
                  style={{ ...styles.miniAvatar, marginLeft: '-6px' }}
                />
              </div>
              <div style={styles.projectsCountText}>+29k New Projects</div>
              <div style={styles.miniIconsBar}>
                <RefreshCw size={9} color="#718096" />
                <Star size={9} color="#718096" />
                <Heart size={9} color="#718096" />
                <Leaf size={9} color="#718096" />
              </div>
            </div>

            {/* Floating Overlay Bottom: "▶ Green Energy Saving" */}
            <div style={styles.floatingPlayPill}>
              <div style={styles.playIconSmall}>
                <Play size={10} color="#101828" fill="#101828" />
              </div>
              <span>Green Energy Saving</span>
            </div>
          </div>
        </div>

        {/* Bottom Split Row: "Share with us your results" + Lower Statement & CTAs */}
        <div className="gfe-bottom-grid" style={styles.bottomGrid}>
          {/* Bottom Left Block */}
          <div>
            <span style={styles.bottomEyebrow}>Green the Planet</span>
            <h3 style={styles.shareTitle}>
              Share with us<br />
              your results
            </h3>
            <Link to="/about" className="gfe-btn-hover" style={styles.learnMoreOutlinedBtn}>
              <span>Learn More</span>
              <ArrowUpRight size={15} color="#101828" strokeWidth={2.2} />
            </Link>
          </div>

          {/* Bottom Right Block */}
          <div>
            <p style={styles.bottomStatementText}>
              We strive to protect nature for future generations. The SaveWorld has carried
              out many successful projects for reforestation and biodiversity conservation.
            </p>
            <div style={styles.bottomActionsRow}>
              <Link to="/about" className="gfe-btn-hover" style={styles.aboutUsPillBtn}>
                <span>About Us</span>
              </Link>
              <Link to="/projects" className="gfe-link-hover" style={styles.viewCampaignsLink}>
                <span>View Campaigns</span>
                <ArrowUpRight size={14} color="#101828" strokeWidth={2.4} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '30px 0 68px 0',
    backgroundColor: '#FFFFFF',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#101828',
    borderBottom: '1px solid #EEF2EE',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
    boxSizing: 'border-box',
  },

  /* Top Row */
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '36px',
    flexWrap: 'wrap',
    gap: '24px',
  },
  preservationCard: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '14px',
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    padding: '10px 16px 10px 12px',
    boxShadow: '0 8px 24px rgba(16, 24, 40, 0.06)',
    border: '1px solid #EDF2EE',
    maxWidth: '260px',
  },
  preservationThumb: {
    width: '46px',
    height: '46px',
    borderRadius: '14px',
    objectFit: 'cover',
    flexShrink: 0,
  },
  preservationText: {
    fontSize: '12.5px',
    fontWeight: '600',
    lineHeight: '1.4',
    color: '#2D3748',
    margin: 0,
  },
  headlineWrap: {
    flex: '1',
    display: 'flex',
    justifyContent: 'center',
  },
  headlineWithIcon: {
    position: 'relative',
    display: 'inline-block',
    textAlign: 'center',
  },
  mainTitle: {
    fontSize: 'clamp(32px, 3.8vw, 48px)',
    fontWeight: '700',
    lineHeight: '1.2',
    color: '#101828',
    letterSpacing: '-0.025em',
    margin: 0,
  },
  sparkleIcon: {
    position: 'absolute',
    top: '-8px',
    right: '-36px',
  },

  /* Middle Grid */
  mainGrid: {},
  leftColTop: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '100%',
    boxSizing: 'border-box',
    paddingTop: '4px',
  },
  leftDesc: {
    fontSize: '13.5px',
    lineHeight: '1.62',
    color: '#374151',
    margin: '0 0 12px 0',
    fontWeight: '500',
  },
  leftDescSub: {
    fontSize: '13px',
    lineHeight: '1.58',
    color: '#4B5563',
    margin: '0 0 12px 0',
  },
  communityRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  avatarsGroup: {
    display: 'flex',
    alignItems: 'center',
  },
  avatarImg: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #FFFFFF',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
  },
  communityBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#101828',
    color: '#FFFFFF',
    borderRadius: '999px',
    padding: '9px 18px',
    fontSize: '12.5px',
    fontWeight: '600',
    textDecoration: 'none',
    boxShadow: '0 4px 12px rgba(16, 24, 40, 0.15)',
  },

  /* Hero Panorama Overlays */
  floatingLeft: {
    position: 'absolute',
    left: '20px',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    padding: '10px 14px',
    boxShadow: '0 8px 24px rgba(16, 24, 40, 0.12)',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  floatingLeftTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  pinCircle: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: '#E8F5E9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationTextWrap: {
    display: 'flex',
    flexDirection: 'column',
  },
  locationTitle: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#101828',
    lineHeight: '1.2',
  },
  locationSub: {
    fontSize: '10px',
    color: '#718096',
  },
  miniNavPill: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    backgroundColor: '#101828',
    borderRadius: '999px',
    padding: '3px 8px',
    width: 'fit-content',
  },

  floatingRight: {
    position: 'absolute',
    right: '20px',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    padding: '10px 14px',
    boxShadow: '0 8px 24px rgba(16, 24, 40, 0.12)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  miniAvatarsRow: {
    display: 'flex',
    alignItems: 'center',
  },
  miniAvatar: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1.5px solid #FFFFFF',
  },
  projectsCountText: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#101828',
  },
  miniIconsBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    marginTop: '2px',
  },

  floatingPlayPill: {
    position: 'absolute',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    borderRadius: '999px',
    padding: '8px 18px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 6px 20px rgba(16, 24, 40, 0.12)',
    fontSize: '12.5px',
    fontWeight: '600',
    color: '#101828',
  },
  playIconSmall: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    backgroundColor: '#E2E8F0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Bottom Split Row */
  bottomGrid: {},
  bottomEyebrow: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#718096',
    display: 'block',
    marginBottom: '6px',
  },
  shareTitle: {
    fontSize: 'clamp(26px, 2.6vw, 34px)',
    fontWeight: '800',
    lineHeight: '1.15',
    color: '#101828',
    letterSpacing: '-0.02em',
    margin: '0 0 16px 0',
  },
  learnMoreOutlinedBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    border: '1.5px solid #101828',
    borderRadius: '999px',
    padding: '8px 20px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#101828',
    textDecoration: 'none',
    backgroundColor: '#FFFFFF',
  },

  bottomStatementText: {
    fontSize: '14.5px',
    lineHeight: '1.65',
    color: '#4A5568',
    margin: '0 0 20px 0',
    maxWidth: '560px',
  },
  bottomActionsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '18px',
    flexWrap: 'wrap',
  },
  aboutUsPillBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#C8E6A0',
    color: '#173322',
    borderRadius: '999px',
    padding: '10px 24px',
    fontSize: '13.5px',
    fontWeight: '600',
    textDecoration: 'none',
  },
  viewCampaignsLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13.5px',
    fontWeight: '600',
    color: '#101828',
    textDecoration: 'none',
  },
};
