import React, { useState } from 'react';
import { Sparkles, Edit3, Mail } from 'lucide-react';

export default function TypographyDemo() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section className="typography-streaming-section" id="streaming">
      <div className="section-container">
        {/* Upper Area: Large Typography Demonstration */}
        <div className="typo-demo-wrapper">
          <div className="soft-ambient-blur" aria-hidden="true" />

          <div className="typo-text-container">
            <p className="large-speech-prose">
              <span className="prose-muted">The rain had finally eased, </span>
              <span className="prose-dark">leaving the </span>
              <span className="word-pill-highlight">streets</span>
              <span className="prose-dark"> washed in silver </span>
              <span className="word-pill-highlight">light</span>
              <span className="prose-muted">. Elena pulled her coat tighter, not against the cold, but against the </span>
              
              {/* Waveform Pill in line */}
              <span 
                className="inline-wave-capsule" 
                onClick={() => setIsPlaying(!isPlaying)}
                title={isPlaying ? "Pause voice animation" : "Play voice animation"}
              >
                {[0.4, 0.7, 1.0, 0.5, 0.9, 1.2, 0.8, 0.6].map((scale, i) => (
                  <span
                    key={i}
                    className={`inline-wave-bar ${isPlaying ? 'animated' : ''}`}
                    style={{
                      height: `${scale * 18}px`,
                      animationDelay: `${i * 0.12}s`,
                    }}
                  />
                ))}
              </span>

              <span className="prose-dark"> feeling that someone had been following her </span>
              <span className="prose-muted">since she left the café </span>
              
              {/* Floating Blue Mail Pill at the end */}
              <span className="inline-mail-badge" title="Send update">
                <Mail size={16} className="mail-icon-white" />
              </span>
            </p>
          </div>
        </div>

        {/* Thin Horizontal Grid Divider Line with Crosshair markers */}
        <div className="grid-divider-wrap">
          <div className="grid-divider-line" />
          <div className="grid-cross gc-div-left" />
          <div className="grid-cross gc-div-right" />
        </div>

        {/* Lower Area: Streaming Mode Introduction */}
        <div className="streaming-intro-row">
          <div className="streaming-intro-left">
            <div className="section-badge-wrap">
              <span className="section-badge">
                <Edit3 size={13} />
                <span>Content Editing</span>
              </span>
            </div>
            <h2 className="section-title">
              Streaming mode built for<br />
              precise writing
            </h2>
          </div>

          <div className="streaming-intro-right">
            <p className="streaming-intro-desc">
              Capture your ideas as they come. Aqua processes every word in real time, refining phrasing, fixing grammar, and formatting text without delay.
            </p>
            <button className="streaming-cta-btn" type="button">
              <span>Content Editing Speake AI</span>
              <Sparkles size={15} className="sparkle-violet" />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .typography-streaming-section {
          position: relative;
          padding-top: 90px;
          padding-bottom: 90px;
        }

        @media (max-width: 768px) {
          .typography-streaming-section {
            padding-top: 60px;
            padding-bottom: 60px;
          }
        }

        /* Large Typography Container */
        .typo-demo-wrapper {
          position: relative;
          max-width: 1240px;
          margin: 0 auto 80px;
          display: flex;
          justify-content: center;
          text-align: center;
        }

        .soft-ambient-blur {
          position: absolute;
          width: 75%;
          height: 180px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: radial-gradient(
            ellipse at center,
            rgba(255, 255, 255, 0.95) 0%,
            rgba(240, 243, 250, 0.5) 60%,
            transparent 80%
          );
          filter: blur(32px);
          pointer-events: none;
          z-index: 0;
        }

        .typo-text-container {
          position: relative;
          z-index: 1;
        }

        .large-speech-prose {
          font-size: clamp(28px, 3.2vw, 42px);
          line-height: 1.6;
          font-weight: 450;
          letter-spacing: -0.025em;
        }

        .prose-muted {
          color: #9EA2AB;
          transition: color 0.2s ease;
        }

        .prose-dark {
          color: #101116;
          font-weight: 500;
        }

        /* Highlighted Word Pill */
        .word-pill-highlight {
          display: inline-block;
          background: #FFFFFF;
          color: #101116;
          font-weight: 550;
          padding: 3px 18px;
          margin: 0 6px;
          border-radius: var(--radius-pill);
          border: 1px solid rgba(220, 224, 232, 0.9);
          box-shadow: 
            0 6px 18px rgba(16, 17, 22, 0.06),
            0 1px 3px rgba(16, 17, 22, 0.02);
          transform: translateY(-2px);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .word-pill-highlight:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(16, 17, 22, 0.09);
        }

        /* Waveform Capsule Pill */
        .inline-wave-capsule {
          display: inline-flex;
          align-items: center;
          gap: 3.5px;
          background: #FFFFFF;
          border: 1px solid #E1E4EB;
          border-radius: var(--radius-pill);
          padding: 8px 16px;
          margin: 0 8px;
          box-shadow: 0 4px 12px rgba(16, 17, 22, 0.05);
          vertical-align: middle;
          cursor: pointer;
        }

        .inline-wave-bar {
          width: 3px;
          background-color: #101116;
          border-radius: 2px;
          transform-origin: center;
        }

        .inline-wave-bar.animated {
          animation: wavePulse 1.2s ease-in-out infinite;
        }

        /* Floating Blue Mail Pill Badge */
        .inline-mail-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: #3B82F6;
          border-radius: 10px;
          margin-left: 8px;
          box-shadow: 0 6px 16px rgba(59, 130, 246, 0.35);
          vertical-align: middle;
          cursor: pointer;
          transition: transform 0.15s ease;
        }

        .inline-mail-badge:hover {
          transform: scale(1.1);
        }

        .mail-icon-white {
          color: #FFFFFF;
        }

        /* Grid Divider */
        .grid-divider-wrap {
          position: relative;
          width: 100%;
          margin: 60px 0 64px;
        }

        .grid-divider-line {
          width: 100%;
          height: 1px;
          background: #E8EAEF;
        }

        .gc-div-left {
          top: 0;
          left: 0;
        }

        .gc-div-right {
          top: 0;
          right: 0;
          transform: translate(5px, -5px);
        }

        /* Lower Streaming Intro Row */
        .streaming-intro-row {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          align-items: flex-end;
          gap: 48px;
        }

        .section-badge-wrap {
          margin-bottom: 20px;
        }

        .streaming-intro-desc {
          font-size: 17px;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }

        .streaming-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #FFFFFF;
          border: 1px solid var(--border);
          padding: 10px 22px;
          border-radius: var(--radius-pill);
          font-size: 14.5px;
          font-weight: 500;
          color: var(--text-primary);
          box-shadow: 0 2px 8px rgba(16, 17, 22, 0.04);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .streaming-cta-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(16, 17, 22, 0.08);
        }

        .sparkle-violet {
          color: #9B5DE5;
        }

        @media (max-width: 900px) {
          .streaming-intro-row {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }
      `}</style>
    </section>
  );
}
