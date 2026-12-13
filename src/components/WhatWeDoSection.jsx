import React from 'react';
import { ArrowRight, Mic, Sparkles, Layers } from 'lucide-react';
import SpeakFeatureCard from './SpeakFeatureCard';

export default function WhatWeDoSection() {
  const cards = [
    {
      id: 'voice-to-text',
      icon: Mic,
      title: 'Voice to Text',
      description: 'Capture every idea as it happens.',
      imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=900&auto=format&fit=crop&q=80',
      accentColor: '#526BFF',
    },
    {
      id: 'ai-writing',
      icon: Sparkles,
      title: 'AI Writing',
      description: 'Turn rough thoughts into clear, polished writing.',
      imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=80',
      accentColor: '#FF9867',
    },
    {
      id: 'work-smarter',
      icon: Layers,
      title: 'Work Smarter',
      description: 'Move from idea to finished work faster.',
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=80',
      accentColor: '#10B981',
    },
  ];

  return (
    <section className="what-we-do-section" id="what-speak-ai-does">
      <div className="section-container">
        {/* Large Rounded Editorial Canvas Panel */}
        <div className="editorial-panel-light">
          <div className="editorial-grid">
            {/* Left Content Column (approx 34%) */}
            <div className="editorial-left-col">
              {/* Section Identifier Badge */}
              <div className="section-id-badge">
                <span className="num-pill">01</span>
                <span className="id-label">What Speak.ai Does</span>
              </div>

              {/* Oversized Stacked Headline */}
              <h2 className="editorial-headline">
                Thoughts<br />
                into<br />
                <span className="highlight-word">words.</span>
              </h2>

              {/* Supporting Description */}
              <p className="editorial-subtext">
                Turn your voice into clear, polished text. Capture ideas, create content, and communicate faster without interrupting your flow.
              </p>

              {/* Action Button */}
              <div className="cta-wrapper">
                <a href="#features" className="editorial-cta-btn">
                  <span>Explore Speak.ai</span>
                  <div className="cta-arrow-circle">
                    <ArrowRight size={16} />
                  </div>
                </a>
              </div>

              {/* Trust Indicator */}
              <div className="trust-indicator-row">
                <div className="avatar-stack">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                    alt="User avatar"
                    className="avatar-thumb"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                    alt="User avatar"
                    className="avatar-thumb"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                    alt="User avatar"
                    className="avatar-thumb"
                  />
                </div>
                <span className="trust-text">
                  Built for people who think faster than they type.
                </span>
              </div>
            </div>

            {/* Right Visual Cards Column (approx 66%) */}
            <div className="editorial-right-col">
              <div className="cards-horizontal-grid">
                {cards.map((card) => (
                  <SpeakFeatureCard key={card.id} {...card} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .what-we-do-section {
          padding-top: 40px;
          padding-bottom: 30px;
          position: relative;
        }

        .editorial-panel-light {
          background-color: #FFFFFF;
          border-radius: 32px;
          border: 1px solid rgba(220, 224, 232, 0.95);
          padding: 56px 56px 60px;
          max-width: 1240px;
          margin: 0 auto;
          box-sizing: border-box;
          box-shadow: 
            0 16px 48px -12px rgba(16, 20, 30, 0.05),
            0 2px 8px rgba(16, 20, 30, 0.02);
        }

        .editorial-grid {
          display: grid;
          grid-template-columns: 0.35fr 0.65fr;
          gap: 48px;
          align-items: stretch;
        }

        /* Left Column */
        .editorial-left-col {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-right: 12px;
        }

        .section-id-badge {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 28px;
        }

        .num-pill {
          background: #11141A;
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 999px;
        }

        .id-label {
          font-size: 14px;
          font-weight: 500;
          color: #44454A;
        }

        .editorial-headline {
          font-size: clamp(52px, 5.6vw, 84px);
          line-height: 0.98;
          font-weight: 650;
          color: #0E121A;
          letter-spacing: -0.04em;
          margin-bottom: 24px;
        }

        .highlight-word {
          color: #179E8C;
          background: linear-gradient(135deg, #1DB8A4 0%, #157E70 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .editorial-subtext {
          font-size: 17.5px;
          line-height: 1.6;
          color: #555861;
          max-width: 340px;
          margin-bottom: 36px;
        }

        .cta-wrapper {
          margin-bottom: 36px;
        }

        .editorial-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 16px;
          height: 54px;
          background: #101319;
          color: #FFFFFF;
          padding: 0 10px 0 24px;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 550;
          box-shadow: 0 4px 16px rgba(16, 19, 25, 0.2);
          transition: transform 0.2s ease, background-color 0.2s ease;
        }

        .editorial-cta-btn:hover {
          background: #1E232E;
          transform: translateY(-2px);
        }

        .cta-arrow-circle {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease;
        }

        .editorial-cta-btn:hover .cta-arrow-circle {
          transform: translateX(3px);
        }

        /* Trust indicator */
        .trust-indicator-row {
          display: flex;
          align-items: center;
          gap: 14px;
          padding-top: 16px;
        }

        .avatar-stack {
          display: flex;
          align-items: center;
        }

        .avatar-thumb {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 2px solid #FFFFFF;
          object-fit: cover;
          margin-left: -10px;
        }

        .avatar-thumb:first-child {
          margin-left: 0;
        }

        .trust-text {
          font-size: 13.5px;
          color: #6A6D76;
          font-weight: 450;
          line-height: 1.4;
          max-width: 220px;
        }

        /* Right Column Cards */
        .editorial-right-col {
          display: flex;
          align-items: center;
        }

        .cards-horizontal-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          width: 100%;
        }

        @media (max-width: 1200px) {
          .editorial-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .editorial-left-col {
            padding-right: 0;
          }

          .editorial-subtext {
            max-width: 520px;
          }

          .editorial-headline {
            line-height: 1.05;
          }
        }

        @media (max-width: 860px) {
          .cards-horizontal-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .editorial-panel-light {
            padding: 36px 28px;
            border-radius: 24px;
          }
        }
      `}</style>
    </section>
  );
}
