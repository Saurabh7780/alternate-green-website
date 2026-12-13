import React, { useState } from 'react';
import { ArrowRight, ChevronRight, ChevronLeft, ArrowUpRight, CheckCircle2, Leaf, Globe, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * ScrapRecyclingLandingSection — Screenshot 1
 * Complete recreation of the Logoipsum Scrap Recycling landing page:
 * 1. Hero with 5-arched card cutout collage & Get Started Today
 * 2. Marquee ticker: Eco-friendly the planet...
 * 3. Turning Scrap Into Sustainable Value (How It Works + Greenhouse)
 * 4. Why It Matters (4 expandable rows with Beach Cleanup expanded)
 * 5. Success Stories & Rahim Ahmed testimonial + 14 circular avatars
 * 6. Together for a Sustainable Tomorrow (3 cards with circular photo insets)
 * 7. Environmental Impact with Smart Packaging (4 folder cards)
 * 8. Dark green Logoipsum footer
 */
export default function ScrapRecyclingLandingSection({ showFooter = false }) {
  const [activeMatterIdx, setActiveMatterIdx] = useState(1); // 1 = Beach Cleanup active by default

  const matterRows = [
    {
      title: 'Park Cleaning',
      desc: 'Keeping urban spaces clean to prevent landfill overflow and water management issues.',
      image: null,
    },
    {
      title: 'Beach Cleanup',
      desc: 'Cleaning coastlines and empowering communities to protect marine ecosystems.',
      image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=500&auto=format&fit=crop&q=80',
    },
    {
      title: 'Tree Planting',
      desc: 'Restoring forest cover and offsetting carbon emissions through community-driven tree planting programs.',
      image: null,
    },
    {
      title: 'Education Events',
      desc: 'Engaging communities with local workshops and educating waste reduction habits.',
      image: null,
    },
  ];

  const storyAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80',
  ];

  return (
    <div style={styles.wrapper} id="scrap-recycling-landing">
      <style>{`
        @keyframes scrapMarqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .scrap-marquee-track {
          display: flex;
          width: max-content;
          animation: scrapMarqueeScroll 24s linear infinite;
        }
        .scrap-hover-card {
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }
        .scrap-hover-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.08);
        }
        @media (max-width: 1024px) {
          .scrap-hero-5cards {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .scrap-two-col {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .scrap-footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 768px) {
          .scrap-hero-title {
            font-size: 32px !important;
          }
          .scrap-section-title {
            font-size: 26px !important;
          }
          .scrap-why-title {
            font-size: 26px !important;
          }
          .scrap-tomorrow-title {
            font-size: 24px !important;
          }
          .scrap-watermark-text {
            font-size: 48px !important;
          }
        }
        @media (max-width: 640px) {
          .scrap-hero-5cards {
            grid-template-columns: 1fr !important;
          }
          .scrap-footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .scrap-hero-title {
            font-size: 26px !important;
          }
        }
      `}</style>

      {/* ================= 1. HERO SECTION ================= */}
      <section style={styles.heroSection}>
        <div style={styles.container}>
          <div style={styles.heroHeaderCenter}>
            <h1 className="scrap-hero-title" style={styles.heroTitle}>
              Turn Waste Into Opportunity<br />
              Smarter Scrap Recycling Starts Here
            </h1>
            <p style={styles.heroSubtitle}>
              We help businesses and communities recycle efficiently, reduce environmental impact, and unlock
              value from scrap materials — from plastics to metals and beyond.
            </p>
          </div>

          {/* 5 Arched Cut-out Photo Cards */}
          <div className="scrap-hero-5cards" style={styles.archedCardsRow}>
            {/* Card 1 */}
            <div className="scrap-hover-card" style={styles.archedCard}>
              <img
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&auto=format&fit=crop&q=80"
                alt="Sorting scrap materials"
                style={styles.archedImg}
              />
            </div>
            {/* Card 2 */}
            <div className="scrap-hover-card" style={styles.archedCard}>
              <img
                src="https://images.unsplash.com/photo-1582408921715-18e7806365c1?w=400&auto=format&fit=crop&q=80"
                alt="Green recycling bin with bottles"
                style={styles.archedImg}
              />
            </div>
            {/* Card 3 (Center) */}
            <div className="scrap-hover-card" style={styles.archedCardCenter}>
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&auto=format&fit=crop&q=80"
                alt="Volunteers planting saplings"
                style={styles.archedImg}
              />
            </div>
            {/* Card 4 */}
            <div className="scrap-hover-card" style={styles.archedCard}>
              <img
                src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=400&auto=format&fit=crop&q=80"
                alt="Paper and cardboard recycling"
                style={styles.archedImg}
              />
            </div>
            {/* Card 5 */}
            <div className="scrap-hover-card" style={styles.archedCard}>
              <img
                src="https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?w=400&auto=format&fit=crop&q=80"
                alt="Students with recycling bin"
                style={styles.archedImg}
              />
            </div>
          </div>

          {/* Get Started Today Button */}
          <div style={styles.centerBtnWrap}>
            <button style={styles.getStartedPill}>
              <span>Get Started Today</span>
              <div style={styles.darkArrowCircle}>
                <ArrowRight size={14} color="#FFFFFF" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* ================= 2. MARQUEE TICKER ================= */}
      <div style={styles.marqueeSection}>
        <div className="scrap-marquee-track">
          {[...Array(6)].map((_, i) => (
            <div key={i} style={styles.marqueeGroup}>
              <span style={styles.marqueeItem}>Eco-friendly the planet <span style={styles.sunSymbol}>☼</span></span>
              <span style={styles.marqueeItem}>Conserve the planet <span style={styles.sunSymbol}>☼</span></span>
              <span style={styles.marqueeItem}>Save the planet <span style={styles.sunSymbol}>☼</span></span>
              <span style={styles.marqueeItem}>Environmentally-friendly <span style={styles.sunSymbol}>☼</span></span>
              <span style={styles.marqueeItem}>Green the planet <span style={styles.sunSymbol}>☼</span></span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 3. TURNING SCRAP INTO SUSTAINABLE VALUE ================= */}
      <section style={styles.contentSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeaderFlex}>
            <div>
              <h2 className="scrap-section-title" style={styles.sectionTitle}>Turning Scrap Into Sustainable Value</h2>
              <p style={styles.sectionSubtitle}>
                Our advanced recycling solutions help reduce waste while creating reusable materials that support
                a circular economy, from collection to processing, we make sustainability simple and effective.
              </p>
            </div>
            <button style={styles.exploreImpactBtn}>
              <span>Explore Our Impact</span>
              <div style={styles.darkArrowCircleSmall}><ArrowRight size={13} color="#FFFFFF" /></div>
            </button>
          </div>

          <div className="scrap-two-col" style={styles.scrapTwoColGrid}>
            {/* Left box */}
            <div style={styles.howItWorksBox}>
              <div style={styles.howItWorksHeader}>
                <div style={styles.howCircleIcon}><Leaf size={16} color="#185C43" /></div>
                <h3 style={styles.howTitle}>How It Works</h3>
              </div>
              <p style={styles.howDesc}>
                Choose a collection point for you or visit one of our redemption centers. We accept a wide range
                of recyclable materials including plastics, metals, paper, and e-waste. Once collected, your scrap
                is carefully sorted using state-of-the-art automated technology and manual inspection.
              </p>

              {/* 2 insets row */}
              <div style={styles.twoSmallImagesRow}>
                <img
                  src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&auto=format&fit=crop&q=80"
                  alt="Soil planting seedlings"
                  style={styles.smallInsetImg}
                />
                <img
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=300&auto=format&fit=crop&q=80"
                  alt="Recycling park containers"
                  style={styles.smallInsetImg}
                />
              </div>

              <div style={styles.energySavingBlock}>
                <h4 style={styles.energyTitle}>Up to 80% Energy Savings</h4>
                <p style={styles.energyDesc}>
                  Our advanced recycling systems are engineered to dramatically reduce energy consumption — up to 80%
                  less energy compared to traditional manufacturing, and reduce resulting emissions.
                </p>
              </div>
            </div>

            {/* Right greenhouse photo */}
            <div style={styles.greenhouseWrap}>
              <img
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=700&auto=format&fit=crop&q=80"
                alt="Botanical plant nursery greenhouse"
                style={styles.greenhouseImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. WHY IT MATTERS ================= */}
      <section style={styles.whySection}>
        <div style={styles.container}>
          <div style={styles.centerHeaderNarrow}>
            <h2 className="scrap-why-title" style={styles.whyMainTitle}>Why It Matters</h2>
            <p style={styles.whyMainSub}>
              Creating lasting environmental change through every action — because every step toward sustainability
              makes a difference.
            </p>
          </div>

          <div style={styles.matterRowsList}>
            {matterRows.map((row, idx) => {
              const isActive = activeMatterIdx === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveMatterIdx(idx)}
                  style={{
                    ...styles.matterRowItem,
                    backgroundColor: isActive ? '#0D402B' : '#F4F6F4',
                    color: isActive ? '#FFFFFF' : '#111827',
                  }}
                >
                  <div style={styles.matterRowLeft}>
                    <span style={styles.matterTitleText}>{row.title}</span>
                    <p style={{ ...styles.matterDescText, color: isActive ? '#CBE2D4' : '#6B7280' }}>
                      {row.desc}
                    </p>
                  </div>

                  {isActive && row.image && (
                    <div style={styles.matterActiveImgWrap}>
                      <img src={row.image} alt={row.title} style={styles.matterActiveImg} />
                    </div>
                  )}

                  <div style={{ ...styles.matterCircleArrow, backgroundColor: isActive ? '#145A3C' : '#FFFFFF' }}>
                    <ArrowUpRight size={16} color={isActive ? '#FFFFFF' : '#111827'} strokeWidth={2.2} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={styles.centerBtnWrap}>
            <button style={styles.getStartedPill}>
              <span>Start Your Recycling Journey</span>
              <div style={styles.darkArrowCircle}><ArrowRight size={14} color="#FFFFFF" /></div>
            </button>
          </div>
        </div>
      </section>

      {/* ================= 5. SUCCESS STORIES & RAHIM AHMED ================= */}
      <section style={styles.storiesSection}>
        <div style={styles.container}>
          <div style={styles.rahimTestimonialCard}>
            <div style={styles.rahimAvatarCol}>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80"
                alt="Rahim Ahmed Operations Manager"
                style={styles.rahimAvatar}
              />
              <div>
                <div style={styles.rahimName}>Rahim Ahmed</div>
                <div style={styles.rahimRole}>Operations Manager, GreenTech Manufacturing</div>
              </div>
            </div>

            <p style={styles.rahimQuote}>
              A relief wood manufacturing company partnered with us to improve its waste management process. Previously,
              a large portion of their scrap materials ended up in landfills, increasing both costs and environmental
              impact. After implementing our recycling solution, they were able to efficiently reuse core materials,
              reducing landfill waste by <span style={styles.readMoreGreen}>Read More...</span>
            </p>
          </div>

          {/* Giant Watermark Typography */}
          <div style={styles.successStoriesWatermarkWrap}>
            <span className="scrap-watermark-text" style={styles.watermarkText}>SUCCESS STORIES</span>
          </div>

          {/* Avatar circles row */}
          <div style={styles.avatarsBubbleGrid}>
            {storyAvatars.map((url, i) => (
              <img key={i} src={url} alt="Community avatar" style={styles.bubbleAvatarImg} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= 6. TOGETHER FOR A SUSTAINABLE TOMORROW ================= */}
      <section style={styles.tomorrowSection}>
        <div style={styles.container}>
          <div style={styles.tomorrowHeaderRow}>
            <div>
              <h2 className="scrap-tomorrow-title" style={styles.tomorrowTitle}>Together for a Sustainable Tomorrow</h2>
              <p style={styles.tomorrowSub}>
                Join us in building a future where waste is minimized, resources are valued, and communities
                thrive through responsible action.
              </p>
            </div>
            <div style={styles.carouselArrows}>
              <button style={styles.carouselBtn}><ChevronLeft size={18} color="#FFFFFF" /></button>
              <button style={styles.carouselBtn}><ChevronRight size={18} color="#FFFFFF" /></button>
            </div>
          </div>

          <div style={styles.tomorrowGrid}>
            {/* Card 1 */}
            <div className="scrap-hover-card" style={styles.tomorrowCard}>
              <div style={styles.tomorrowCardLeft}>
                <h4 style={styles.tomorrowCardTitle}>Waste Solutions</h4>
                <p style={styles.tomorrowCardDesc}>
                  We make recycling simple and efficient, helping you manage waste in a smarter and more responsible way.
                </p>
                <div style={styles.readMoreWithDot}>
                  <span>Read More...</span>
                  <div style={styles.miniGreenDot}><ArrowRight size={10} color="#FFFFFF" /></div>
                </div>
              </div>
              <div style={styles.tomorrowCircleImgWrap}>
                <img
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300&auto=format&fit=crop&q=80"
                  alt="Holding plant globe"
                  style={styles.tomorrowCircleImg}
                />
              </div>
            </div>

            {/* Card 2 (Dark Green) */}
            <div className="scrap-hover-card" style={styles.tomorrowCardDark}>
              <div style={styles.tomorrowCardLeft}>
                <h4 style={styles.tomorrowCardTitleDark}>Greener Living</h4>
                <p style={styles.tomorrowCardDescDark}>
                  Adopt eco-friendly habits that reduce your environmental footprint and support a cleaner lifestyle.
                </p>
                <div style={styles.readMoreWithDotDark}>
                  <span>Read More...</span>
                  <div style={styles.miniWhiteDot}><ArrowRight size={10} color="#0E422C" /></div>
                </div>
              </div>
              <div style={styles.tomorrowCircleImgWrap}>
                <img
                  src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&auto=format&fit=crop&q=80"
                  alt="Seedlings in soil"
                  style={styles.tomorrowCircleImg}
                />
              </div>
            </div>

            {/* Card 3 */}
            <div className="scrap-hover-card" style={styles.tomorrowCard}>
              <div style={styles.tomorrowCardLeft}>
                <h4 style={styles.tomorrowCardTitle}>Natural Balance</h4>
                <p style={styles.tomorrowCardDesc}>
                  Our actions focus on bringing back the balance between human activity and nature through sustainable practices.
                </p>
                <div style={styles.readMoreWithDot}>
                  <span>Read More...</span>
                  <div style={styles.miniGreenDot}><ArrowRight size={10} color="#FFFFFF" /></div>
                </div>
              </div>
              <div style={styles.tomorrowCircleImgWrap}>
                <img
                  src="https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=300&auto=format&fit=crop&q=80"
                  alt="Holding sprout"
                  style={styles.tomorrowCircleImg}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. ENVIRONMENTAL IMPACT WITH SMART PACKAGING ================= */}
      <section style={styles.packagingSection}>
        <div style={styles.container}>
          <div style={styles.centerHeaderNarrow}>
            <h2 className="scrap-why-title" style={styles.whyMainTitle}>Environmental Impact with Smart Packaging</h2>
            <p style={styles.whyMainSub}>
              We're committed to transforming how packaging interacts with the planet, by embracing innovative,
              sustainable materials and thoughtful design.
            </p>
          </div>

          <div style={styles.packagingGrid}>
            <div className="scrap-hover-card" style={styles.tabFolderCard}>
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&auto=format&fit=crop&q=80"
                alt="Smart eco globe"
                style={styles.tabFolderImg}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/eco_tree_planting.jpg';
                }}
              />
            </div>
            <div className="scrap-hover-card" style={styles.tabFolderCard}>
              <img
                src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&auto=format&fit=crop&q=80"
                alt="Moss and hourglass"
                style={styles.tabFolderImg}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/sage_leaves_circle.jpg';
                }}
              />
            </div>
            <div className="scrap-hover-card" style={styles.tabFolderCard}>
              <img
                src="/images/alternate-green/carbon_globe_hero.jpg"
                alt="Earth light in hands"
                style={styles.tabFolderImg}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/solar_wind_island.jpg';
                }}
              />
            </div>
            <div className="scrap-hover-card" style={styles.tabFolderCard}>
              <img
                src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&auto=format&fit=crop&q=80"
                alt="Seedling under dome"
                style={styles.tabFolderImg}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/wind_turbines_landscape.jpg';
                }}
              />
            </div>
          </div>

          <div style={styles.centerBtnWrap}>
            <button style={styles.getStartedPill}>
              <span>Explore Our Solutions</span>
              <div style={styles.darkArrowCircle}><ArrowRight size={14} color="#FFFFFF" /></div>
            </button>
          </div>
        </div>
      </section>

      {/* ================= 8. LOGOIPSUM DARK GREEN FOOTER ================= */}
      {showFooter && (
        <footer style={styles.footer}>
          <div style={styles.container}>
            <div className="scrap-footer-grid" style={styles.footerGrid}>
              {/* Brand Col */}
              <div style={styles.footerBrandCol}>
                <div style={styles.brandTitleWrap}>
                  <div style={styles.brandLogoCircle}>
                    <Leaf size={18} color="#FFFFFF" />
                  </div>
                  <span style={styles.brandTitleText}>Logoipsum</span>
                </div>
                <div style={styles.followUsTitle}>Follow Us</div>
                <div style={styles.socialIconsRow}>
                  <div style={styles.socialCircle}>f</div>
                  <div style={styles.socialCircle}>✆</div>
                  <div style={styles.socialCircle}>📸</div>
                </div>
              </div>

              {/* Col 1: Quick Links */}
              <div>
                <h5 style={styles.footerColHeading}>Quick Links</h5>
                <ul style={styles.footerLinksList}>
                  <li><a href="#scrap-recycling-landing" style={styles.footerLink}>Home</a></li>
                  <li><a href="#scrap-recycling-landing" style={styles.footerLink}>About Us</a></li>
                  <li><a href="#scrap-recycling-landing" style={styles.footerLink}>Success Stories</a></li>
                  <li><a href="#scrap-recycling-landing" style={styles.footerLink}>Resources</a></li>
                  <li><a href="#scrap-recycling-landing" style={styles.footerLink}>Solutions</a></li>
                </ul>
              </div>

              {/* Col 2: Social Media */}
              <div>
                <h5 style={styles.footerColHeading}>Social Media</h5>
                <ul style={styles.footerLinksList}>
                  <li><a href="#scrap-recycling-landing" style={styles.footerLink}>Facebook</a></li>
                  <li><a href="#scrap-recycling-landing" style={styles.footerLink}>Instagram</a></li>
                  <li><a href="#scrap-recycling-landing" style={styles.footerLink}>Twitter</a></li>
                  <li><a href="#scrap-recycling-landing" style={styles.footerLink}>YouTube</a></li>
                </ul>
              </div>

              {/* Col 3: Contact Information */}
              <div>
                <h5 style={styles.footerColHeading}>Contact Information</h5>
                <p style={styles.footerContactText}>
                  Address: 30 Grand Sultan<br />
                  Street, Topdon, Dhaka 150<br /><br />
                  Phone: +880 126 234 126<br /><br />
                  Email: enquiry@alternategreenproject.com
                </p>
              </div>
            </div>

            <div style={styles.footerBottomBar}>
              <span>© 2026 LOGOIPSUM. All rights reserved.</span>
              <span>Privacy Policy | Terms &amp; Conditions</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    backgroundColor: '#FFFFFF',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#111827',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  heroSection: {
    padding: '70px 0 50px 0',
    backgroundColor: '#FFFFFF',
  },
  heroHeaderCenter: {
    textAlign: 'center',
    maxWidth: '780px',
    margin: '0 auto 40px auto',
  },
  heroTitle: {
    fontSize: '44px',
    fontWeight: '800',
    color: '#111827',
    lineHeight: '1.18',
    letterSpacing: '-0.025em',
    margin: '0 0 16px 0',
  },
  heroSubtitle: {
    fontSize: '13.5px',
    lineHeight: '1.6',
    color: '#6B7280',
    margin: 0,
  },
  archedCardsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '16px',
    marginBottom: '40px',
  },
  archedCard: {
    height: '240px',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
  },
  archedCardCenter: {
    height: '260px',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.1)',
    transform: 'translateY(-10px)',
  },
  archedImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  centerBtnWrap: {
    display: 'flex',
    justifyContent: 'center',
    margin: '36px 0',
  },
  getStartedPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '12px',
    backgroundColor: '#FFFFFF',
    color: '#111827',
    border: '1.5px solid #E5E7EB',
    borderRadius: '999px',
    padding: '8px 8px 8px 22px',
    fontSize: '13px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.06)',
  },
  darkArrowCircle: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#0D402B',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  marqueeSection: {
    backgroundColor: '#0E442D',
    padding: '12px 0',
    overflow: 'hidden',
  },
  marqueeGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    paddingRight: '24px',
  },
  marqueeItem: {
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.04em',
    whiteSpace: 'nowrap',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  sunSymbol: {
    color: '#7AC39A',
    fontSize: '14px',
  },
  contentSection: {
    padding: '80px 0',
    backgroundColor: '#FFFFFF',
  },
  sectionHeaderFlex: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '32px',
    marginBottom: '44px',
    flexWrap: 'wrap',
  },
  sectionTitle: {
    fontSize: '34px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 10px 0',
  },
  sectionSubtitle: {
    fontSize: '13px',
    lineHeight: '1.55',
    color: '#6B7280',
    maxWidth: '560px',
    margin: 0,
  },
  exploreImpactBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#FFFFFF',
    border: '1.5px solid #E5E7EB',
    borderRadius: '999px',
    padding: '8px 8px 8px 20px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#111827',
    cursor: 'pointer',
  },
  darkArrowCircleSmall: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: '#0D402B',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrapTwoColGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 1fr',
    gap: '32px',
    alignItems: 'stretch',
  },
  howItWorksBox: {
    backgroundColor: '#FAFBF9',
    borderRadius: '26px',
    padding: '36px',
    border: '1px solid #EEF2EE',
  },
  howItWorksHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '14px',
  },
  howCircleIcon: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#E4F1E9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  howTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#111827',
    margin: 0,
  },
  howDesc: {
    fontSize: '12.5px',
    lineHeight: '1.6',
    color: '#6B7280',
    margin: '0 0 24px 0',
  },
  twoSmallImagesRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
    marginBottom: '28px',
  },
  smallInsetImg: {
    width: '100%',
    height: '110px',
    borderRadius: '16px',
    objectFit: 'cover',
  },
  energySavingBlock: {
    borderTop: '1px solid #E5E7EB',
    paddingTop: '20px',
  },
  energyTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 8px 0',
  },
  energyDesc: {
    fontSize: '12px',
    lineHeight: '1.55',
    color: '#6B7280',
    margin: 0,
  },
  greenhouseWrap: {
    borderRadius: '28px',
    overflow: 'hidden',
    height: '100%',
    minHeight: '380px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.08)',
  },
  greenhouseImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  whySection: {
    padding: '80px 0',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid #EEF3EE',
  },
  centerHeaderNarrow: {
    textAlign: 'center',
    maxWidth: '640px',
    margin: '0 auto 48px auto',
  },
  whyMainTitle: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 14px 0',
  },
  whyMainSub: {
    fontSize: '13px',
    lineHeight: '1.6',
    color: '#6B7280',
    margin: 0,
  },
  matterRowsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  matterRowItem: {
    borderRadius: '22px',
    padding: '24px 28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '24px',
    cursor: 'pointer',
    transition: 'background-color 0.25s ease, color 0.25s ease',
  },
  matterRowLeft: {
    flex: 1,
  },
  matterTitleText: {
    fontSize: '17px',
    fontWeight: '700',
    display: 'block',
    marginBottom: '6px',
  },
  matterDescText: {
    fontSize: '12.5px',
    lineHeight: '1.5',
    margin: 0,
  },
  matterActiveImgWrap: {
    width: '140px',
    height: '76px',
    borderRadius: '14px',
    overflow: 'hidden',
    flexShrink: 0,
  },
  matterActiveImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  matterCircleArrow: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    flexShrink: 0,
  },
  storiesSection: {
    padding: '80px 0',
    backgroundColor: '#FAFBF9',
    position: 'relative',
    overflow: 'hidden',
  },
  rahimTestimonialCard: {
    display: 'grid',
    gridTemplateColumns: '260px 1fr',
    gap: '36px',
    alignItems: 'center',
    marginBottom: '48px',
  },
  rahimAvatarCol: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  rahimAvatar: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  rahimName: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#111827',
  },
  rahimRole: {
    fontSize: '11px',
    color: '#6B7280',
    marginTop: '2px',
  },
  rahimQuote: {
    fontSize: '13.5px',
    lineHeight: '1.7',
    color: '#4B5563',
    margin: 0,
  },
  readMoreGreen: {
    color: '#0E422C',
    fontWeight: '700',
  },
  successStoriesWatermarkWrap: {
    textAlign: 'center',
    margin: '20px 0',
  },
  watermarkText: {
    fontSize: '84px',
    fontWeight: '900',
    letterSpacing: '0.04em',
    color: '#E5EBE6',
    userSelect: 'none',
  },
  avatarsBubbleGrid: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    marginTop: '20px',
  },
  bubbleAvatarImg: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    objectFit: 'cover',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  },
  tomorrowSection: {
    padding: '80px 0',
    backgroundColor: '#FFFFFF',
  },
  tomorrowHeaderRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '24px',
    marginBottom: '44px',
    flexWrap: 'wrap',
  },
  tomorrowTitle: {
    fontSize: '34px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 10px 0',
  },
  tomorrowSub: {
    fontSize: '13px',
    lineHeight: '1.55',
    color: '#6B7280',
    margin: 0,
  },
  carouselArrows: {
    display: 'flex',
    gap: '10px',
  },
  carouselBtn: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#0E422C',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  tomorrowGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
    gap: '24px',
  },
  tomorrowCard: {
    backgroundColor: '#F5F7F5',
    borderRadius: '24px',
    padding: '28px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
  },
  tomorrowCardDark: {
    backgroundColor: '#0E422C',
    borderRadius: '24px',
    padding: '28px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    color: '#FFFFFF',
  },
  tomorrowCardLeft: {
    flex: 1,
  },
  tomorrowCardTitle: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 8px 0',
  },
  tomorrowCardTitleDark: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#FFFFFF',
    margin: '0 0 8px 0',
  },
  tomorrowCardDesc: {
    fontSize: '11.5px',
    lineHeight: '1.5',
    color: '#6B7280',
    margin: '0 0 16px 0',
  },
  tomorrowCardDescDark: {
    fontSize: '11.5px',
    lineHeight: '1.5',
    color: '#CBE2D4',
    margin: '0 0 16px 0',
  },
  readMoreWithDot: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '11.5px',
    fontWeight: '700',
    color: '#111827',
  },
  readMoreWithDotDark: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '11.5px',
    fontWeight: '700',
    color: '#FFFFFF',
  },
  miniGreenDot: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    backgroundColor: '#0E422C',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniWhiteDot: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tomorrowCircleImgWrap: {
    width: '90px',
    height: '90px',
    borderRadius: '50%',
    overflow: 'hidden',
    flexShrink: 0,
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.1)',
  },
  tomorrowCircleImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  packagingSection: {
    padding: '80px 0',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid #EEF3EE',
  },
  packagingGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
    marginBottom: '20px',
  },
  tabFolderCard: {
    borderRadius: '24px',
    overflow: 'hidden',
    height: '240px',
    boxShadow: '0 10px 24px rgba(0, 0, 0, 0.08)',
  },
  tabFolderImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  footer: {
    backgroundColor: '#0A3322',
    color: '#FFFFFF',
    padding: '70px 0 30px 0',
  },
  footerGrid: {
    display: 'grid',
    gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr',
    gap: '48px',
    marginBottom: '56px',
  },
  footerBrandCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  brandTitleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  brandLogoCircle: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    backgroundColor: '#1E6342',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitleText: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: '-0.02em',
  },
  followUsTitle: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#CBE2D4',
  },
  socialIconsRow: {
    display: 'flex',
    gap: '12px',
  },
  socialCircle: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    cursor: 'pointer',
  },
  footerColHeading: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#FFFFFF',
    margin: '0 0 18px 0',
  },
  footerLinksList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  footerLink: {
    color: '#B8D4C3',
    fontSize: '12.5px',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
  },
  footerContactText: {
    fontSize: '12px',
    lineHeight: '1.6',
    color: '#B8D4C3',
    margin: 0,
  },
  footerBottomBar: {
    borderTop: '1px solid rgba(255, 255, 255, 0.12)',
    paddingTop: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '11px',
    color: '#8BAF99',
    flexWrap: 'wrap',
    gap: '12px',
  },
};
