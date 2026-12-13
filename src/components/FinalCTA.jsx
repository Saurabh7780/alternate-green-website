import React from 'react';
import { Download, Sparkles, SlidersHorizontal } from 'lucide-react';
import { AppleIcon, WindowsIcon } from './Icons';

export default function FinalCTA() {
  const handleDownload = () => {
    alert('Starting download for Speak AI desktop app (macOS & Windows universal installer)...');
  };

  return (
    <section className="final-cta-section" id="download">
      {/* Horizontal Divider Line */}
      <div className="section-divider-h" />

      <div className="section-container">
        <div className="final-cta-grid">
          {/* Left Column */}
          <div className="final-cta-left">
            <div className="section-badge-wrap">
              <span className="section-badge">
                <Download size={13} />
                <span>Download Now</span>
              </span>
            </div>

            <h2 className="final-cta-title">
              Let your voice do<br />
              the writing.
            </h2>

            <p className="final-cta-desc">
              Speak.ai turns your thoughts instantly into polished updates that land in Windows and macOS.
            </p>

            <div className="cta-action-wrap">
              <button
                type="button"
                className="download-platform-btn"
                onClick={handleDownload}
              >
                <div className="platform-icons">
                  <AppleIcon size={18} />
                  <span className="icon-sep">/</span>
                  <WindowsIcon size={17} />
                </div>
                <span>Download for Windows/MacOS</span>
              </button>
              <div className="version-meta">v2.4.1 Universal · Free 14-day trial included</div>
            </div>
          </div>

          {/* Right Column: Floating transcript-editor interface */}
          <div className="final-cta-right">
            <div className="transcript-editor-outer">
              {/* White document card */}
              <div className="doc-card">
                <div className="doc-card-header">
                  <span className="chapter-heading">Chapter 2</span>
                  <div className="doc-counters">
                    <span>4,120 characters</span>
                    <span className="dot-sep">•</span>
                    <span>842 words</span>
                  </div>
                </div>

                <div className="doc-body-text">
                  <p>
                    The morning mist had begun to disperse over the harbor, unveiling the quiet silhouettes of distant cargo ships. 
                    <span className="highlight-violet"> Elena leaned against the brass rail,</span> watching the tide turn. 
                    Every thought seemed to <span className="highlight-blue">crystallize into sentences</span> without the familiar strain of fingers on glass.
                  </p>
                </div>

                {/* Bottom toolbar inside doc card */}
                <div className="doc-toolbar-bottom">
                  {/* Dark pill-shaped waveform control with blue accent */}
                  <div className="dark-wave-pill">
                    <div className="wave-bars-accent">
                      <span className="dbar h-1" />
                      <span className="dbar h-2" />
                      <span className="dbar h-3" />
                      <span className="dbar h-2" />
                      <span className="dbar h-1" />
                    </div>
                    <span className="wave-pill-status">Listening...</span>
                  </div>

                  <div className="doc-tool-actions">
                    <button className="icon-tool-btn" aria-label="Style settings">
                      <SlidersHorizontal size={15} />
                    </button>
                    <button className="icon-tool-btn sparkle-tool-btn" aria-label="AI Polish">
                      <Sparkles size={15} className="sparkle-gold" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .final-cta-section {
          position: relative;
          padding-top: 100px;
          padding-bottom: 110px;
        }

        @media (max-width: 768px) {
          .final-cta-section {
            padding-top: 60px;
            padding-bottom: 70px;
          }
        }

        .final-cta-grid {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          align-items: center;
          gap: 64px;
        }

        .final-cta-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .section-badge-wrap {
          margin-bottom: 24px;
        }

        .final-cta-title {
          font-size: clamp(38px, 4.4vw, 54px);
          font-weight: 550;
          line-height: 1.15;
          letter-spacing: -0.03em;
          color: var(--text-primary);
          margin-bottom: 22px;
        }

        .final-cta-desc {
          font-size: 17.5px;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 36px;
          max-width: 500px;
        }

        .cta-action-wrap {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .download-platform-btn {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          background: #FFFFFF;
          border: 1px solid var(--border);
          padding: 14px 28px;
          border-radius: var(--radius-pill);
          font-size: 15px;
          font-weight: 550;
          color: var(--text-primary);
          box-shadow: 
            0 6px 20px rgba(16, 17, 22, 0.06),
            0 1px 3px rgba(16, 17, 22, 0.03);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .download-platform-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(16, 17, 22, 0.1);
        }

        .platform-icons {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #101116;
        }

        .icon-sep {
          color: #9CA3AF;
          font-size: 14px;
        }

        .version-meta {
          font-size: 13px;
          color: #92959E;
          padding-left: 8px;
        }

        /* Right Floating Transcript Editor Mockup */
        .final-cta-right {
          display: flex;
          justify-content: center;
        }

        .transcript-editor-outer {
          width: 100%;
          max-width: 520px;
          background: #EEF0F4;
          border: 1px solid #E2E5EC;
          border-radius: 28px;
          padding: 22px;
          box-shadow: 0 20px 48px rgba(16, 17, 22, 0.06);
        }

        .doc-card {
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid #EAECEF;
          padding: 26px 28px 24px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .doc-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 14px;
          border-bottom: 1px solid #F1F3F6;
        }

        .chapter-heading {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
        }

        .doc-counters {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          color: #92959E;
        }

        .dot-sep {
          color: #D1D5DB;
        }

        .doc-body-text p {
          font-size: 14.5px;
          line-height: 1.65;
          color: #374151;
        }

        .highlight-violet {
          background: #F3E8FF;
          color: #6B21A8;
          padding: 2px 7px;
          border-radius: 4px;
        }

        .highlight-blue {
          background: #EFF6FF;
          color: #1D4ED8;
          padding: 2px 7px;
          border-radius: 4px;
        }

        .doc-toolbar-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 14px;
          border-top: 1px solid #F1F3F6;
        }

        .dark-wave-pill {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #111217;
          border-radius: var(--radius-pill);
          padding: 8px 18px;
        }

        .wave-bars-accent {
          display: flex;
          align-items: center;
          gap: 3px;
          height: 14px;
        }

        .dbar {
          width: 3px;
          background: #526BFF;
          border-radius: 1.5px;
        }

        .h-1 { height: 7px; }
        .h-2 { height: 13px; }
        .h-3 { height: 16px; }

        .wave-pill-status {
          font-size: 12px;
          font-weight: 500;
          color: #FFFFFF;
        }

        .doc-tool-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .icon-tool-btn {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: #F9FAFB;
          border: 1px solid #E5E7EB;
          color: #6B7280;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.15s ease;
        }

        .icon-tool-btn:hover {
          background: #F3F4F6;
          color: #111827;
        }

        .sparkle-gold {
          color: #F59E0B;
        }

        @media (max-width: 1024px) {
          .final-cta-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .final-cta-left {
            align-items: center;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
