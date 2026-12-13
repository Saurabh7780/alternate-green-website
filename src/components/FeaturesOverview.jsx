import React, { useState } from 'react';
import { 
  Sparkles, 
  Volume2, 
  X, 
  Globe2, 
  History 
} from 'lucide-react';
import { 
  SlackIcon, 
  DiscordIcon, 
  GmailIcon, 
  PdfIcon, 
  TeamsIcon 
} from './Icons';

export default function FeaturesOverview() {
  const [dictionaryWord, setDictionaryWord] = useState('');
  const [customWords, setCustomWords] = useState(['Kubernetes', 'FastAPI', 'Symphony', 'PostgreSQL', 'LangChain']);

  const handleAddWord = (e) => {
    e.preventDefault();
    if (dictionaryWord.trim() && !customWords.includes(dictionaryWord.trim())) {
      setCustomWords([dictionaryWord.trim(), ...customWords.slice(0, 5)]);
      setDictionaryWord('');
    }
  };

  return (
    <section className="features-section" id="features">
      {/* Horizontal Divider Line */}
      <div className="section-divider-h" />

      <div className="section-container">
        {/* Section Header */}
        <div className="features-header-row">
          <div className="features-header-left">
            <div className="section-badge-wrap">
              <span className="section-badge">
                <Volume2 size={13} />
                <span>How it works Speak ai</span>
              </span>
            </div>
            <h2 className="section-title">
              Built for the way<br />
              you work
            </h2>
          </div>

          <div className="features-header-right">
            <p className="features-header-desc">
              Advanced features that give you more control, more accuracy, and a voice-to-text experience designed for the way you work.
            </p>
            <button className="write-voice-cta" type="button">
              <span>Write with your Voice</span>
              <Sparkles size={15} className="sparkle-icon" />
            </button>
          </div>
        </div>

        {/* Row 1: Two Large Cards (Card A & Card B) */}
        <div className="features-grid-row-1">
          {/* Card A: Your words, perfected by AI */}
          <div className="feature-card feature-card-lg">
            <div className="feature-card-header">
              <h3 className="feature-card-title">Your words, perfected by AI</h3>
              <p className="feature-card-desc">
                Speak ai model trained on real workflows to understand natural speech, correct grammar, and preserve every word while refining your text in real time.
              </p>
            </div>

            <div className="perfected-ai-mockup">
              {/* Visual Speech Editing Interface */}
              <div className="transcript-box">
                {/* Left & Right Gradient Markers */}
                <div className="gradient-marker marker-left" />
                <div className="gradient-marker marker-right" />

                {/* Speech Lines */}
                <div className="speech-lines-column">
                  {/* Line 1 */}
                  <div className="speech-row">
                    <div className="mini-wave">
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                    </div>
                    <span className="speech-text">This Speak AI listens the w...</span>
                  </div>

                  {/* Line 2 with correction */}
                  <div className="speech-row">
                    <div className="mini-wave">
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                    </div>
                    <span className="speech-text">
                      It <span className="word-error">Anderstands</span> <span className="word-corrected">understands</span> your words,...
                    </span>
                  </div>

                  {/* Line 3 with grammar cleanup */}
                  <div className="speech-row">
                    <div className="mini-wave">
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                    </div>
                    <span className="speech-text">
                      As you talk, it <span className="word-error">eleons</span> <span className="word-corrected">cleans</span> up gra...
                    </span>
                  </div>

                  {/* Line 4 with green addition */}
                  <div className="speech-row">
                    <div className="mini-wave green-wave">
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                    </div>
                    <span className="speech-text">
                      your meaning intact, <span className="word-added">and i...</span>
                    </span>
                  </div>

                  {/* Line 5 */}
                  <div className="speech-row">
                    <div className="mini-wave">
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                      <span className="mwave-bar" />
                    </div>
                    <span className="speech-text">
                      No rewriting. No <span className="word-error">lest</span> <span className="word-corrected">lost</span> words..
                    </span>
                  </div>
                </div>

                {/* Right side ghost skeleton tokens */}
                <div className="skeleton-tokens-col">
                  <div className="token-pill token-pill-wide" />
                  <div className="token-pill token-pill-med" />
                  <div className="token-pill token-pill-wide" />
                  <div className="token-pill token-pill-short" />
                </div>
              </div>
            </div>
          </div>

          {/* Card B: Writing style, your way */}
          <div className="feature-card feature-card-lg">
            <div className="feature-card-header">
              <h3 className="feature-card-title">Writing style, your way</h3>
              <p className="feature-card-desc">
                Set your tone and rules. From lowercase Slack messages to structured docs, Speak ai adapts to your preferences automatically.
              </p>
            </div>

            <div className="style-mockup-area">
              {/* Dotted pattern matrix background */}
              <div className="dot-pattern-canvas" />

              {/* Layered Floating White Chat Bubble */}
              <div className="floating-rule-bubble">
                <div className="rule-bubble-left">
                  <div className="bubble-avatar-blue">
                    <Sparkles size={14} className="sparkle-blue" />
                  </div>
                  <div className="rule-text">
                    Use all lowercase (gen z) in iMessage, Slack, and Signal. Don't start sentences with 'And' or 'Because'.
                  </div>
                </div>
                <button className="bubble-close-btn" aria-label="Dismiss rule">
                  <X size={13} />
                </button>
              </div>

              {/* Secondary lower message panel */}
              <div className="secondary-msg-panel">
                <div className="secondary-avatar">
                  <Sparkles size={12} />
                </div>
                <div className="secondary-skeleton-lines">
                  <div className="sec-bar sec-bar-long" />
                  <div className="sec-bar sec-bar-short" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Three Cards (Card C, Card D, Card E) */}
        <div className="features-grid-row-2">
          {/* Card C: Custom dictionary */}
          <div className="feature-card feature-card-sm">
            <div className="feature-card-header">
              <h3 className="feature-card-title">Custom dictionary</h3>
              <p className="feature-card-desc">
                Teach Speak ai the words you use most, like names, brands, or technical terms, and watch accuracy improve instantly.
              </p>
            </div>

            <div className="dictionary-mockup">
              {/* Input field */}
              <form onSubmit={handleAddWord} className="dict-input-wrap">
                <input
                  type="text"
                  placeholder="Add new word..."
                  value={dictionaryWord}
                  onChange={(e) => setDictionaryWord(e.target.value)}
                  className="dict-input"
                />
                <button type="submit" className="dict-submit-btn" aria-label="Add word">
                  <Sparkles size={14} />
                </button>
              </form>

              {/* Placeholder tokens matrix */}
              <div className="dict-tokens-matrix">
                {customWords.map((word, i) => (
                  <span key={i} className="dict-token">
                    {word}
                  </span>
                ))}
                <div className="token-pill token-pill-short" />
                <div className="token-pill token-pill-med" />
              </div>
            </div>
          </div>

          {/* Card D: Speaks your language */}
          <div className="feature-card feature-card-sm">
            <div className="feature-card-header">
              <h3 className="feature-card-title">Speaks your language</h3>
              <p className="feature-card-desc">
                Understands 49 languages with clarity and precision, adapting naturally to how you speak.
              </p>
            </div>

            <div className="language-mockup">
              <div className="dot-pattern-canvas-sm" />
              
              {/* Central Globe Icon */}
              <div className="lang-center-hub">
                <div className="globe-circle">
                  <Globe2 size={19} color="#FFFFFF" />
                </div>

                {/* Radiating connecting lines & satellite badges */}
                <div className="satellite-hub sat-pos-1">
                  <div className="mini-icon-badge"><SlackIcon size={16} /></div>
                </div>
                <div className="satellite-hub sat-pos-2">
                  <div className="mini-icon-badge"><PdfIcon size={16} /></div>
                </div>
                <div className="satellite-hub sat-pos-3">
                  <div className="mini-icon-badge"><TeamsIcon size={16} /></div>
                </div>
                <div className="satellite-hub sat-pos-4">
                  <div className="mini-icon-badge"><DiscordIcon size={16} /></div>
                </div>
                <div className="satellite-hub sat-pos-5">
                  <div className="mini-icon-badge"><GmailIcon size={16} /></div>
                </div>
                <div className="satellite-hub sat-pos-6">
                  <div className="mini-icon-badge">
                    <span className="lang-code-text">ES</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card E: Secure transcript history */}
          <div className="feature-card feature-card-sm">
            <div className="feature-card-header">
              <h3 className="feature-card-title">Secure transcript history</h3>
              <p className="feature-card-desc">
                Access your past transcripts. Nothing is stored on our servers, so your data always stays yours.
              </p>
            </div>

            <div className="history-mockup">
              <div className="history-rows-wrap">
                <div className="history-row">
                  <div className="history-pill-stripes w-80" />
                </div>
                <div className="history-row split">
                  <div className="history-pill-stripes w-40" />
                  <div className="history-pill-stripes w-50" />
                </div>
                <div className="history-row split">
                  <div className="history-pill-stripes w-45" />
                  <div className="history-pill-stripes w-45" />
                </div>
              </div>

              {/* Circular violet history control */}
              <div className="history-btn-wrap">
                <button className="history-action-btn" aria-label="Transcript History">
                  <History size={16} color="#FFFFFF" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .features-section {
          padding-top: 100px;
          padding-bottom: 100px;
          position: relative;
        }

        @media (max-width: 768px) {
          .features-section {
            padding-top: 60px;
            padding-bottom: 60px;
          }
        }

        .features-header-row {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          align-items: flex-end;
          gap: 48px;
          margin-bottom: 56px;
        }

        .section-badge-wrap {
          margin-bottom: 20px;
        }

        .features-header-desc {
          font-size: 17px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .write-voice-cta {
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

        .write-voice-cta:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(16, 17, 22, 0.08);
        }

        .sparkle-icon {
          color: #9B5DE5;
        }

        /* Card Grids */
        .features-grid-row-1 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-bottom: 24px;
        }

        .features-grid-row-2 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .feature-card {
          background: #FFFFFF;
          border: 1px solid #ECEEF2;
          border-radius: 24px;
          padding: 32px 34px 28px;
          box-shadow: 0 4px 20px rgba(16, 17, 22, 0.03);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .feature-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(16, 17, 22, 0.06);
        }

        .feature-card-header {
          margin-bottom: 28px;
        }

        .feature-card-title {
          font-size: 22px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 10px;
          letter-spacing: -0.02em;
        }

        .feature-card-desc {
          font-size: 14.5px;
          color: var(--text-secondary);
          line-height: 1.55;
        }

        /* Card A: Perfected AI Mockup */
        .perfected-ai-mockup {
          position: relative;
          background: #FAFBFD;
          border-radius: 18px;
          padding: 22px;
          border: 1px solid #F0F2F6;
          min-height: 200px;
        }

        .transcript-box {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 110px;
          gap: 20px;
        }

        .gradient-marker {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 3px;
          border-radius: 2px;
          background: linear-gradient(to bottom, #526BFF, #9B5DE5);
        }

        .marker-left {
          left: 55px;
        }

        .marker-right {
          left: 310px;
        }

        @media (max-width: 600px) {
          .marker-right {
            display: none;
          }
        }

        .speech-lines-column {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .speech-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .mini-wave {
          display: flex;
          align-items: center;
          gap: 2.5px;
          height: 14px;
        }

        .mwave-bar {
          width: 2.5px;
          height: 12px;
          background: #71757E;
          border-radius: 1px;
        }

        .green-wave .mwave-bar {
          background: #10B981;
        }

        .speech-text {
          font-size: 13px;
          color: #374151;
          font-family: var(--font-sans);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .word-error {
          color: #EF4444;
          text-decoration: line-through;
          margin-right: 4px;
        }

        .word-corrected {
          color: #101116;
          font-weight: 550;
        }

        .word-added {
          color: #10B981;
          font-weight: 550;
        }

        .skeleton-tokens-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
          justify-content: center;
        }

        .token-pill {
          height: 16px;
          background: #E5E7EB;
          border-radius: 999px;
          background-image: repeating-linear-gradient(
            45deg,
            rgba(255, 255, 255, 0.4),
            rgba(255, 255, 255, 0.4) 3px,
            transparent 3px,
            transparent 6px
          );
        }

        .token-pill-wide { width: 100%; }
        .token-pill-med { width: 75%; }
        .token-pill-short { width: 50%; }

        /* Card B: Writing Style */
        .style-mockup-area {
          position: relative;
          background: #FAFBFD;
          border-radius: 18px;
          padding: 24px 20px;
          border: 1px solid #F0F2F6;
          min-height: 200px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          justify-content: center;
        }

        .dot-pattern-canvas {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(#D6D9E2 1px, transparent 1px);
          background-size: 14px 14px;
          opacity: 0.7;
          pointer-events: none;
        }

        .floating-rule-bubble {
          position: relative;
          z-index: 2;
          background: #FFFFFF;
          border-radius: 16px;
          border: 1px solid #E5E7EB;
          padding: 14px 18px;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 14px;
        }

        .rule-bubble-left {
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }

        .bubble-avatar-blue {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #EEF2FF;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sparkle-blue {
          color: #4F46E5;
        }

        .rule-text {
          font-size: 13px;
          color: #374151;
          line-height: 1.5;
        }

        .bubble-close-btn {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #111827;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .secondary-msg-panel {
          position: relative;
          z-index: 2;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 14px;
          border: 1px solid #EAECEF;
          padding: 10px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          width: 80%;
        }

        .secondary-avatar {
          color: #9CA3AF;
        }

        .secondary-skeleton-lines {
          display: flex;
          flex-direction: column;
          gap: 5px;
          flex: 1;
        }

        .sec-bar {
          height: 7px;
          background: #E5E7EB;
          border-radius: 3.5px;
        }

        .sec-bar-long { width: 90%; }
        .sec-bar-short { width: 50%; }

        /* Card C: Custom dictionary */
        .dictionary-mockup {
          background: #FAFBFD;
          border-radius: 18px;
          padding: 18px;
          border: 1px solid #F0F2F6;
          display: flex;
          flex-direction: column;
          gap: 16px;
          min-height: 180px;
        }

        .dict-input-wrap {
          display: flex;
          align-items: center;
          background: #FFFFFF;
          border: 1px solid #E5E7EB;
          border-radius: 999px;
          padding: 6px 8px 6px 18px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
        }

        .dict-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 13.5px;
          color: #111827;
          background: transparent;
        }

        .dict-input::placeholder {
          color: #9CA3AF;
        }

        .dict-submit-btn {
          width: 28px;
          height: 28px;
          background: #7C3AED;
          color: #FFFFFF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(124, 58, 237, 0.3);
          transition: transform 0.15s ease;
        }

        .dict-submit-btn:hover {
          transform: scale(1.08);
        }

        .dict-tokens-matrix {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .dict-token {
          font-size: 12px;
          font-weight: 500;
          color: #4B5563;
          background: #FFFFFF;
          border: 1px solid #E5E7EB;
          padding: 4px 10px;
          border-radius: 999px;
        }

        /* Card D: Speaks your language */
        .language-mockup {
          position: relative;
          background: #FAFBFD;
          border-radius: 18px;
          padding: 18px;
          border: 1px solid #F0F2F6;
          min-height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dot-pattern-canvas-sm {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(#D6D9E2 1px, transparent 1px);
          background-size: 12px 12px;
          opacity: 0.6;
        }

        .lang-center-hub {
          position: relative;
          width: 170px;
          height: 140px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .globe-circle {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #111827;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 16px rgba(17, 24, 39, 0.22);
          z-index: 5;
        }

        .satellite-hub {
          position: absolute;
          z-index: 4;
        }

        .mini-icon-badge {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid #E5E7EB;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .lang-code-text {
          font-size: 10px;
          font-weight: 700;
          color: #6B7280;
        }

        .sat-pos-1 { top: 0; left: 24px; }
        .sat-pos-2 { top: 0; right: 24px; }
        .sat-pos-3 { top: 55px; right: 0; }
        .sat-pos-4 { bottom: 0; right: 30px; }
        .sat-pos-5 { bottom: 0; left: 30px; }
        .sat-pos-6 { top: 55px; left: 0; }

        /* Card E: Secure transcript history */
        .history-mockup {
          background: #FAFBFD;
          border-radius: 18px;
          padding: 20px;
          border: 1px solid #F0F2F6;
          min-height: 180px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
        }

        .history-rows-wrap {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .history-row {
          width: 100%;
        }

        .history-row.split {
          display: flex;
          gap: 10px;
        }

        .history-pill-stripes {
          height: 22px;
          background: #ECEFF4;
          border-radius: 999px;
          background-image: repeating-linear-gradient(
            -45deg,
            #E2E6EE,
            #E2E6EE 3px,
            #EDF0F7 3px,
            #EDF0F7 6px
          );
        }

        .w-80 { width: 80%; }
        .w-50 { width: 50%; }
        .w-45 { width: 45%; }
        .w-40 { width: 40%; }

        .history-btn-wrap {
          display: flex;
          justify-content: flex-end;
        }

        .history-action-btn {
          width: 36px;
          height: 36px;
          background: #526BFF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(82, 107, 255, 0.35);
          transition: transform 0.15s ease;
        }

        .history-action-btn:hover {
          transform: scale(1.1);
        }

        @media (max-width: 1024px) {
          .features-header-row {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .features-grid-row-1 {
            grid-template-columns: 1fr;
          }

          .features-grid-row-2 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
