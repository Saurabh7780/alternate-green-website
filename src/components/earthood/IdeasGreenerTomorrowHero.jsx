import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Leaf, Layers, Wind } from 'lucide-react';

export default function IdeasGreenerTomorrowHero() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const trendingTags = [
    'Climate Action',
    'Carbon Credits',
    'Sustainable Agriculture',
    'Clean Energy',
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/blog?q=${encodeURIComponent(search.trim())}`);
    } else {
      navigate('/blog');
    }
  };

  const handleTagClick = (tag) => {
    navigate(`/blog?q=${encodeURIComponent(tag)}`);
  };

  return (
    <section style={styles.sectionWrap} id="ideas-greener-tomorrow">
      <div style={styles.container}>
        <div style={styles.heroBox} className="insights-hero-box">
          {/* Left Column: Heading, Subtitle, Search and Trending Tags */}
          <div style={styles.heroLeftCol} className="insights-hero-left">
            <div style={styles.heroEyebrowRow}>
              <span style={styles.heroEyebrow}>BLOG</span>
              <div style={styles.heroEyebrowLine} />
            </div>

            <h2 style={styles.heroTitle}>
              Ideas for a <em style={styles.heroTitleItalic}>Greener</em> Tomorrow
            </h2>

            <p style={styles.heroSubtitle}>
              Expert perspectives, real-world stories and practical ideas for a more sustainable and resilient future.
            </p>

            <form onSubmit={handleSearchSubmit} style={styles.heroSearchForm}>
              <div style={styles.heroSearchWrapper}>
                <Search size={16} color="#66736A" style={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Search articles, topics or keywords..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={styles.heroSearchInput}
                />
                <button type="submit" style={styles.heroSearchBtn} aria-label="Search">
                  <ArrowRight size={15} color="#FFFFFF" />
                </button>
              </div>
            </form>

            <div style={styles.heroTrendingRow}>
              <span style={styles.heroTrendingLabel}>Trending:</span>
              <div style={styles.heroTrendingList}>
                {trendingTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleTagClick(tag)}
                    style={styles.heroTrendingChip}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Atmospheric Landscape & Photorealistic Earth Globe */}
          <div style={styles.heroRightCol} className="insights-hero-right">
            <div style={styles.heroImageWrapper}>
              <img
                src="/images/alternate-green/hero_earth_landscape.jpg"
                alt="Earth in pristine nature landscape"
                style={styles.heroBgImg}
              />
              <div style={styles.heroImgGradient} />

              <div style={styles.heroBadgeTopRight}>
                <div style={styles.floatingBadgePill}>
                  <Leaf size={13} color="#21865A" />
                  <span>Climate Action</span>
                </div>
              </div>

              <div style={styles.heroBadgeFarRight}>
                <div style={styles.floatingBadgePill}>
                  <Layers size={13} color="#185C43" />
                  <span>Carbon Credits</span>
                </div>
              </div>

              <div style={styles.heroBadgeBottomRight}>
                <div style={styles.floatingBadgePill}>
                  <Wind size={13} color="#21865A" />
                  <span>Clean Energy</span>
                </div>
              </div>

              <div style={styles.heroHandwrittenText}>
                <span>A cleaner healthier planet for future generations.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  sectionWrap: {
    padding: '30px 0 45px 0',
    backgroundColor: 'transparent',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  heroBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: '28px',
    border: '1px solid #E3EAE4',
    overflow: 'hidden',
    display: 'grid',
    gridTemplateColumns: '1.05fr 1fr',
    boxShadow: '0 8px 24px rgba(18, 61, 43, 0.04)',
    minHeight: '380px',
  },
  heroLeftCol: {
    padding: '40px 36px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    boxSizing: 'border-box',
  },
  heroEyebrowRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '14px',
  },
  heroEyebrow: {
    fontSize: '11px',
    fontWeight: '800',
    color: '#21865A',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
  },
  heroEyebrowLine: {
    width: '24px',
    height: '1.5px',
    backgroundColor: '#BDE8D0',
    borderRadius: '999px',
  },
  heroTitle: {
    fontSize: 'clamp(32px, 3.4vw, 46px)',
    fontWeight: '700',
    lineHeight: 1.15,
    letterSpacing: '-0.03em',
    color: '#123D2B',
    marginBottom: '14px',
  },
  heroTitleItalic: {
    fontStyle: 'italic',
    fontWeight: '400',
    fontFamily: "Georgia, 'Times New Roman', serif",
    color: '#185C43',
  },
  heroSubtitle: {
    fontSize: '15px',
    lineHeight: 1.55,
    color: '#66736A',
    marginBottom: '26px',
    maxWidth: '460px',
  },
  heroSearchForm: {
    width: '100%',
    maxWidth: '460px',
    marginBottom: '20px',
  },
  heroSearchWrapper: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#FAFBF8',
    border: '1px solid #D1DCD3',
    borderRadius: '9999px',
    padding: '5px 6px 5px 16px',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
  },
  searchIcon: {
    marginRight: '8px',
    flexShrink: 0,
  },
  heroSearchInput: {
    flex: 1,
    border: 'none',
    background: 'none',
    outline: 'none',
    fontSize: '13.5px',
    color: '#17221B',
    fontFamily: 'inherit',
  },
  heroSearchBtn: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    backgroundColor: '#123D2B',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    transition: 'background-color 0.15s ease, transform 0.15s ease',
  },
  heroTrendingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
  },
  heroTrendingLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#8E9892',
  },
  heroTrendingList: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  heroTrendingChip: {
    fontSize: '12px',
    fontWeight: '550',
    color: '#185C43',
    backgroundColor: '#F0F8F2',
    border: '1px solid #EDF3EE',
    padding: '4px 10px',
    borderRadius: '9999px',
    cursor: 'pointer',
    transition: 'background-color 0.15s ease, border-color 0.15s ease',
  },
  heroRightCol: {
    position: 'relative',
    overflow: 'hidden',
    minHeight: '380px',
  },
  heroImageWrapper: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
  },
  heroBgImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  heroImgGradient: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '120px',
    background: 'linear-gradient(to right, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)',
    pointerEvents: 'none',
  },
  heroBadgeTopRight: {
    position: 'absolute',
    top: '20px',
    right: '24px',
  },
  heroBadgeFarRight: {
    position: 'absolute',
    top: '46%',
    right: '18px',
  },
  heroBadgeBottomRight: {
    position: 'absolute',
    bottom: '48px',
    right: '24px',
  },
  floatingBadgePill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(255, 255, 255, 0.8)',
    padding: '6px 14px',
    borderRadius: '9999px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#111827',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  },
  heroHandwrittenText: {
    position: 'absolute',
    bottom: '18px',
    left: '24px',
    color: 'rgba(255, 255, 255, 0.95)',
    fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif",
    fontStyle: 'italic',
    fontSize: '13px',
    textShadow: '0 1px 4px rgba(0, 0, 0, 0.4)',
  },
};

