import React from 'react';

/**
 * PartnerLogosStrip
 * Horizontal service themes strip for Alternate Green:
 * Carbon Management, GHG Accounting, ESG Advisory, Climate Projects, Environmental Assessment, Sustainability Strategy
 */
export default function PartnerLogosStrip() {
  const themes = [
    { id: 'carbon-management', name: 'Carbon Management' },
    { id: 'ghg-accounting', name: 'GHG Accounting' },
    { id: 'esg-advisory', name: 'ESG Advisory' },
    { id: 'climate-projects', name: 'Climate Projects' },
    { id: 'environmental-assessment', name: 'Environmental Assessment' },
    { id: 'sustainability-strategy', name: 'Sustainability Strategy' },
  ];

  const renderItem = (item) => (
    <span style={styles.logoItem}>
      <span style={styles.themeDot} />
      <span style={{ fontWeight: '600', fontSize: '15px', letterSpacing: '-0.01em', color: '#264D37' }}>
        {item.name}
      </span>
    </span>
  );

  return (
    <section className="ag-partner-logos-strip" style={styles.section}>
      <style>{`
        .ag-partner-logos-strip {
          overflow: hidden;
          position: relative;
        }

        .ag-logos-desktop-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          gap: 24px;
          flex-wrap: nowrap;
        }

        .ag-logo-wrapper {
          color: #7B8B82;
          transition: color 0.25s ease, transform 0.25s ease;
          display: inline-flex;
          align-items: center;
          user-select: none;
          cursor: default;
          white-space: nowrap;
        }

        .ag-logo-wrapper:hover {
          color: #111827;
          transform: translateY(-1px);
        }

        /* Continuous scroll for smaller screen sizes */
        @media (max-width: 1100px) {
          .ag-logos-desktop-row {
            display: none !important;
          }

          .ag-logos-ticker-track {
            display: flex !important;
            width: max-content;
            animation: agLogosTicker 26s linear infinite;
          }

          .ag-logos-ticker-track:hover {
            animation-play-state: paused;
          }
        }

        @media (min-width: 1101px) {
          .ag-logos-ticker-wrap {
            display: none !important;
          }
        }

        @keyframes agLogosTicker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

      <div style={styles.container}>
        {/* Desktop Centered Evenly Spaced Row */}
        <div className="ag-logos-desktop-row">
          {themes.map((theme) => (
            <div key={theme.id} className="ag-logo-wrapper">
              {renderItem(theme)}
            </div>
          ))}
        </div>

        {/* Mobile / Tablet Smooth Infinite Marquee */}
        <div className="ag-logos-ticker-wrap" style={styles.tickerWrap}>
          <div className="ag-logos-ticker-track" style={styles.tickerTrack}>
            {/* Set 1 */}
            {themes.map((theme) => (
              <div key={`s1-${theme.id}`} className="ag-logo-wrapper" style={{ marginRight: '40px' }}>
                {renderItem(theme)}
              </div>
            ))}
            {/* Set 2 (for seamless loop) */}
            {themes.map((theme) => (
              <div key={`s2-${theme.id}`} className="ag-logo-wrapper" style={{ marginRight: '40px' }}>
                {renderItem(theme)}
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
    backgroundColor: '#FFFFFF',
    padding: '24px 0 36px 0',
    width: '100%',
    boxSizing: 'border-box',
    borderTop: '1px solid #EEF3EE',
    borderBottom: '1px solid #EEF3EE',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
    boxSizing: 'border-box',
  },
  logoItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  themeDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#21865A',
  },
  tickerWrap: {
    overflow: 'hidden',
    width: '100%',
    display: 'flex',
  },
  tickerTrack: {
    display: 'flex',
    alignItems: 'center',
    whiteSpace: 'nowrap',
  },
};

