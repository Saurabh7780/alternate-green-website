import React from 'react';

export default function SpeakFeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  imageUrl, 
  accentColor = '#526BFF' 
}) {
  return (
    <div className="speak-feature-card" style={{ '--card-accent': accentColor }}>
      {/* Background Image with Zoom on Hover */}
      <div 
        className="card-bg-image"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />

      {/* Dark gradient overlay for text contrast */}
      <div className="card-gradient-overlay" />

      {/* Top Left Circular Icon Badge */}
      <div className="card-top-badge">
        {Icon && <Icon size={20} color="#FFFFFF" strokeWidth={2} />}
      </div>

      {/* Bottom Content */}
      <div className="card-bottom-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
      </div>

      <style>{`
        .speak-feature-card {
          position: relative;
          height: 520px;
          border-radius: 28px;
          overflow: hidden;
          background-color: #11141A;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px;
          cursor: pointer;
          box-shadow: 0 12px 36px rgba(16, 20, 28, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .speak-feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 48px rgba(16, 20, 28, 0.16);
          border-color: var(--card-accent, rgba(255, 255, 255, 0.2));
        }

        .card-bg-image {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
          z-index: 1;
        }

        .speak-feature-card:hover .card-bg-image {
          transform: scale(1.05);
        }

        .card-gradient-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(11, 15, 22, 0.12) 0%,
            rgba(11, 15, 22, 0.22) 45%,
            rgba(11, 15, 22, 0.88) 80%,
            rgba(11, 15, 22, 0.98) 100%
          );
          z-index: 2;
          pointer-events: none;
        }

        .card-top-badge {
          position: relative;
          z-index: 3;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(14, 18, 26, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
          transition: background-color 0.2s ease, transform 0.2s ease;
        }

        .speak-feature-card:hover .card-top-badge {
          background: rgba(14, 18, 26, 0.95);
          transform: scale(1.06);
        }

        .card-bottom-content {
          position: relative;
          z-index: 3;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .card-title {
          font-size: 26px;
          font-weight: 600;
          color: #FFFFFF;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin: 0;
        }

        .card-desc {
          font-size: 15px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.82);
          margin: 0;
          max-width: 240px;
        }

        @media (max-width: 1024px) {
          .speak-feature-card {
            height: 460px;
          }
          .card-title {
            font-size: 23px;
          }
        }

        @media (max-width: 640px) {
          .speak-feature-card {
            height: 400px;
          }
        }
      `}</style>
    </div>
  );
}
