import React from 'react';
import { PenTool } from 'lucide-react';
import VoiceVisualization from './VoiceVisualization';
import HeroBrowserPreview from './HeroBrowserPreview';

export default function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="section-container">
        {/* Two Column Hero */}
        <div className="hero-grid">
          {/* Left Column (50%) */}
          <div className="hero-content">
            {/* Pill Badge */}
            <div className="hero-badge-wrap">
              <span className="section-badge">
                <PenTool size={13} strokeWidth={2.2} />
                <span>Write as fast as you imagine</span>
              </span>
            </div>

            {/* Large Two-line Headline */}
            <h1 className="hero-headline">
              We’ve typed for 150<br />
              Years. It’s time to Speak
            </h1>

            {/* Supporting Text */}
            <p className="hero-subtext">
              Speak ai turns your voice into clear text in real time, for everything from AI prompts to essays.
            </p>
          </div>

          {/* Right Column (50%): Voice Visualization */}
          <div className="hero-visual">
            <VoiceVisualization />
          </div>
        </div>

        {/* Browser Window Showcase Preview */}
        <HeroBrowserPreview />
      </div>

      <style>{`
        .hero-section {
          padding-top: 36px;
          padding-bottom: 64px;
          position: relative;
        }

        @media (max-width: 768px) {
          .hero-section {
            padding-top: 24px;
            padding-bottom: 44px;
          }
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 48px;
          margin-bottom: 40px;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .hero-badge-wrap {
          margin-bottom: 20px;
        }

        .hero-headline {
          font-size: clamp(36px, 4.2vw, 54px);
          line-height: 1.12;
          font-weight: 550;
          color: var(--text-primary);
          letter-spacing: -0.035em;
          margin-bottom: 20px;
          max-width: 540px;
        }

        .hero-subtext {
          font-size: 16.5px;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 480px;
        }

        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          
          .hero-content {
            align-items: center;
            text-align: center;
          }

          .hero-headline {
            max-width: 100%;
          }

          .hero-subtext {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
