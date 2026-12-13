import React from 'react';

export default function WorkflowCard({
  number,
  icon: Icon,
  title,
  description,
  variant = 'dark', // 'lavender' | 'dark' | 'teal' | 'mint' | 'emerald'
  bgImage = null,
}) {
  return (
    <div className={`workflow-card card-variant-${variant}`}>
      {bgImage && (
        <>
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            className="workflow-card-bg-img"
            loading="lazy"
          />
          <div className="workflow-card-bg-overlay" aria-hidden="true" />
        </>
      )}

      {/* Top Header Row with Icon and Big Subtle Number */}
      <div className="card-top-row">
        <div className="icon-wrapper">
          {Icon && <Icon size={22} strokeWidth={2.2} />}
        </div>
        <span className="step-number-watermark">{number}</span>
      </div>

      {/* Content */}
      <div className="card-body">
        <h4 className="workflow-title">{title}</h4>
        <p className="workflow-desc">{description}</p>
      </div>

      <style>{`
        .workflow-card {
          border-radius: 22px;
          padding: clamp(18px, 1.8vw, 24px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 190px;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
          font-family: "Outfit", "Inter", -apple-system, sans-serif;
        }

        .workflow-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.25);
        }

        .workflow-card-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0.34;
          pointer-events: none;
          transition: transform 0.45s ease, opacity 0.3s ease;
          z-index: 0;
        }

        .workflow-card:hover .workflow-card-bg-img {
          transform: scale(1.05);
          opacity: 0.42;
        }

        .workflow-card-bg-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(155deg, rgba(49, 94, 70, 0.86) 0%, rgba(49, 94, 70, 0.72) 100%);
          pointer-events: none;
          z-index: 1;
        }

        .card-top-row,
        .card-body {
          position: relative;
          z-index: 2;
        }

        /* Variant: Vibrant Emerald Highlight (Step 01) */
        .card-variant-mint, .card-variant-lavender {
          background-color: #315E46;
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #FFFFFF;
          box-shadow: 0 10px 26px rgba(49, 94, 70, 0.24);
        }

        .card-variant-mint .icon-wrapper, .card-variant-lavender .icon-wrapper {
          color: #DDFB88;
        }

        .card-variant-mint .step-number-watermark, .card-variant-lavender .step-number-watermark {
          color: #FFFFFF !important;
        }

        .card-variant-mint .workflow-title, .card-variant-lavender .workflow-title {
          color: #FFFFFF !important;
        }

        .card-variant-mint .workflow-desc, .card-variant-lavender .workflow-desc {
          color: #E6F4EC;
          font-weight: 450;
        }

        /* Variant: Deep Forest Frosted (Step 02) */
        .card-variant-dark {
          background-color: #315E46;
          border: 1px solid rgba(255, 255, 255, 0.18);
          color: #FFFFFF;
        }

        .card-variant-dark .icon-wrapper {
          color: #A7F3D0;
        }

        .card-variant-dark .step-number-watermark {
          color: #FFFFFF !important;
        }

        .card-variant-dark .workflow-title {
          color: #FFFFFF !important;
        }

        .card-variant-dark .workflow-desc {
          color: #D2EADC;
        }

        /* Variant: Rich Emerald (Step 03) */
        .card-variant-teal, .card-variant-emerald {
          background-color: #315E46;
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #FFFFFF;
        }

        .card-variant-teal .icon-wrapper, .card-variant-emerald .icon-wrapper {
          color: #A7F3D0;
        }

        .card-variant-teal .step-number-watermark, .card-variant-emerald .step-number-watermark {
          color: #FFFFFF !important;
        }

        .card-variant-teal .workflow-title, .card-variant-emerald .workflow-title {
          color: #FFFFFF !important;
        }

        .card-variant-teal .workflow-desc, .card-variant-emerald .workflow-desc {
          color: #D2EADC;
        }

        .card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .step-number-watermark {
          font-size: 24px;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .workflow-title {
          font-size: 17px;
          font-weight: 700;
          letter-spacing: -0.015em;
          margin: 0 0 8px 0;
          line-height: 1.25;
        }

        .workflow-desc {
          font-size: 13.5px;
          line-height: 1.55;
          margin: 0;
        }
      `}</style>
    </div>
  );
}
