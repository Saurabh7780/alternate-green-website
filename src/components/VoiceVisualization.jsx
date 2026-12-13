import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SlackIcon, DiscordIcon, GmailIcon, PdfIcon, TeamsIcon } from './Icons';

export default function VoiceVisualization() {
  const [isHovered, setIsHovered] = useState(false);
  const [typedText] = useState('Hello!');
  const [caretVisible, setCaretVisible] = useState(true);

  // Blinking caret effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCaretVisible((v) => !v);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="voice-viz-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Soft blurred background ambient glow */}
      <div className="ambient-glow" />

      {/* Upward flowing aura curves */}
      <svg className="aura-rays" viewBox="0 0 500 240" fill="none">
        <path
          d="M 200 240 C 200 140, 230 70, 250 0"
          stroke="url(#ray-gradient-1)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.6"
        />
        <path
          d="M 300 240 C 300 140, 270 70, 250 0"
          stroke="url(#ray-gradient-2)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.6"
        />
        <defs>
          <linearGradient id="ray-gradient-1" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#526BFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#9B5DE5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ray-gradient-2" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FF9867" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF5E7E" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Radial orbit ticks track */}
      <div className="orbit-ticks-wrapper">
        <svg className="ticks-svg" viewBox="0 0 480 340">
          <ellipse
            cx="240"
            cy="170"
            rx="205"
            ry="135"
            fill="none"
            stroke="#DCDFE7"
            strokeWidth="1.2"
            strokeDasharray="3 7"
          />
        </svg>

        {/* Floating Integration Icons - Scaled up */}
        {/* Slack - Top */}
        <motion.div
          className="orbit-icon orbit-top"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="icon-pill">
            <SlackIcon size={24} />
          </div>
        </motion.div>

        {/* Discord - Top Right */}
        <motion.div
          className="orbit-icon orbit-top-right"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        >
          <div className="icon-pill">
            <DiscordIcon size={24} />
          </div>
        </motion.div>

        {/* Teams - Bottom Right */}
        <motion.div
          className="orbit-icon orbit-bottom-right"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        >
          <div className="icon-pill">
            <TeamsIcon size={24} />
          </div>
        </motion.div>

        {/* Gmail - Bottom */}
        <motion.div
          className="orbit-icon orbit-bottom"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        >
          <div className="icon-pill">
            <GmailIcon size={24} />
          </div>
        </motion.div>

        {/* PDF - Left */}
        <motion.div
          className="orbit-icon orbit-left"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
        >
          <div className="icon-pill">
            <PdfIcon size={24} />
          </div>
        </motion.div>
      </div>

      {/* Central Horizontal Voice Capsule */}
      <motion.div
        className="central-capsule-border"
        animate={{ scale: isHovered ? 1.03 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <div className="central-capsule-inner">
          {/* Waveform Bars */}
          <div className="waveform-container" aria-label="Speech audio waveform">
            {[0.4, 0.7, 1.0, 0.6, 0.9, 1.3, 0.8, 0.5, 0.3].map((heightScale, idx) => (
              <span
                key={idx}
                className="wave-bar"
                style={{
                  height: `${heightScale * 24}px`,
                  animationDelay: `${idx * 0.12}s`,
                }}
              />
            ))}
          </div>

          {/* Text and Caret */}
          <div className="capsule-text-wrap">
            <span className="capsule-text">{typedText}</span>
            <span className={`typing-caret ${caretVisible ? 'visible' : ''}`}>|</span>
          </div>
        </div>
      </motion.div>

      {/* Curved Decorative Text Path Beneath */}
      <div className="curved-text-wrapper" aria-hidden="true">
        <svg viewBox="0 0 460 120" className="curved-svg">
          <path
            id="textCurvePath"
            d="M 40 85 Q 230 15 420 85"
            fill="none"
          />
          <text className="curved-label">
            <textPath
              href="#textCurvePath"
              startOffset="50%"
              textAnchor="middle"
            >
              speak ai turns your voice into clear
            </textPath>
          </text>
        </svg>
      </div>

      <style>{`
        .voice-viz-container {
          position: relative;
          width: 100%;
          max-width: 490px;
          height: 380px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
        }

        .ambient-glow {
          position: absolute;
          width: 420px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(
            ellipse at center,
            rgba(82, 107, 255, 0.22) 0%,
            rgba(155, 93, 229, 0.18) 35%,
            rgba(255, 152, 103, 0.14) 65%,
            transparent 80%
          );
          filter: blur(44px);
          pointer-events: none;
          z-index: 0;
        }

        .aura-rays {
          position: absolute;
          top: -20px;
          width: 360px;
          height: 180px;
          pointer-events: none;
          z-index: 1;
        }

        .orbit-ticks-wrapper {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }

        .ticks-svg {
          width: 100%;
          height: 100%;
          position: absolute;
        }

        .orbit-icon {
          position: absolute;
          z-index: 5;
        }

        .orbit-top {
          top: 22px;
          left: 50%;
          transform: translateX(-50%);
        }

        .orbit-top-right {
          top: 90px;
          right: 32px;
        }

        .orbit-bottom-right {
          bottom: 90px;
          right: 50px;
        }

        .orbit-bottom {
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
        }

        .orbit-left {
          top: 170px;
          left: 24px;
        }

        .icon-pill {
          width: 52px;
          height: 52px;
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(225, 228, 234, 0.95);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 
            0 10px 24px -4px rgba(16, 17, 22, 0.08),
            0 2px 6px rgba(16, 17, 22, 0.03);
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .icon-pill:hover {
          transform: scale(1.12);
          box-shadow: 0 14px 28px -4px rgba(16, 17, 22, 0.14);
        }

        /* Capsule with gradient border */
        .central-capsule-border {
          position: relative;
          z-index: 10;
          padding: 3px;
          border-radius: 9999px;
          background: linear-gradient(
            135deg,
            #526BFF 0%,
            #9B5DE5 35%,
            #FF5E7E 70%,
            #FF9867 100%
          );
          box-shadow: 
            0 20px 48px -8px rgba(82, 107, 255, 0.26),
            0 8px 18px -4px rgba(255, 94, 126, 0.2),
            0 0 0 1px rgba(255, 255, 255, 0.8) inset;
        }

        .central-capsule-inner {
          display: flex;
          align-items: center;
          gap: 20px;
          background: #FFFFFF;
          padding: 22px 42px 22px 34px;
          border-radius: 9999px;
          box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.9);
        }

        .waveform-container {
          display: flex;
          align-items: center;
          gap: 4px;
          height: 32px;
        }

        .wave-bar {
          width: 3.5px;
          background-color: #101116;
          border-radius: 2px;
          animation: wavePulse 1.2s ease-in-out infinite;
        }

        .capsule-text-wrap {
          display: flex;
          align-items: center;
          gap: 2px;
        }

        .capsule-text {
          font-size: 32px;
          font-weight: 600;
          color: #101116;
          letter-spacing: -0.02em;
        }

        .typing-caret {
          font-size: 32px;
          font-weight: 300;
          color: #101116;
          opacity: 0;
          transition: opacity 0.1s linear;
          margin-left: 2px;
        }

        .typing-caret.visible {
          opacity: 1;
        }

        /* Curved Text Underneath */
        .curved-text-wrapper {
          position: absolute;
          bottom: -15px;
          width: 420px;
          height: 80px;
          pointer-events: none;
          z-index: 4;
        }

        .curved-svg {
          width: 100%;
          height: 100%;
        }

        .curved-label {
          font-family: var(--font-sans);
          font-size: 15px;
          font-weight: 500;
          fill: #7D818C;
          letter-spacing: 0.04em;
        }

        @media (max-width: 640px) {
          .voice-viz-container {
            height: 340px;
            max-width: 380px;
          }
          .central-capsule-inner {
            padding: 16px 28px 16px 22px;
            gap: 14px;
          }
          .capsule-text {
            font-size: 24px;
          }
          .typing-caret {
            font-size: 24px;
          }
          .icon-pill {
            width: 42px;
            height: 42px;
          }
          .curved-text-wrapper {
            width: 320px;
          }
          .curved-label {
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  );
}
