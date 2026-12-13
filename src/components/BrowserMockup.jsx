import React, { useState } from 'react';
import { 
  Lock, 
  RotateCw, 
  Share2, 
  Plus, 
  Copy, 
  Sparkles, 
  Smile, 
  Paperclip, 
  Send 
} from 'lucide-react';
import { DocIcon, PdfIcon, SheetIcon } from './Icons';

export default function BrowserMockup() {
  const [typedMessage, setTypedMessage] = useState('');
  const [isSpacePressed, setIsSpacePressed] = useState(false);

  return (
    <section className="browser-mockup-section" id="browser-mockup">
      <div className="section-container">
        {/* 3D Depth Browser Stage: Left/Right Background Window Cards + Center Main Card */}
        <div className="browser-stage">
          {/* Left Tilted/Offset Background Window Edge */}
          <div className="bg-window bg-window-left" aria-hidden="true">
            <div className="bg-toolbar">
              <div className="bg-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="bg-icons">
                <Share2 size={13} />
                <Plus size={13} />
                <Copy size={13} />
              </div>
            </div>
            <div className="bg-content-body">
              <div className="bg-skeleton-bar" />
              <div className="bg-skeleton-card" />
              <div className="bg-skeleton-card" />
            </div>
          </div>

          {/* Right Tilted/Offset Background Window Edge */}
          <div className="bg-window bg-window-right" aria-hidden="true">
            <div className="bg-toolbar">
              <div className="bg-icons">
                <Share2 size={13} />
                <Plus size={13} />
                <Copy size={13} />
              </div>
              <div className="bg-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
            </div>
            <div className="bg-content-body">
              <div className="bg-skeleton-bar" />
              <div className="bg-skeleton-card" />
              <div className="bg-skeleton-card" />
            </div>
          </div>

          {/* Foreground Center Browser Window - Expanded to Full Container Width */}
          <div className="main-browser-window">
            {/* Browser Chrome Toolbar */}
            <div className="browser-toolbar">
              <div className="window-dots" aria-hidden="true">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>

              <div className="url-bar">
                <div className="shield-icon" aria-hidden="true">
                  <div className="shield-inner" />
                </div>
                <div className="url-text-wrap">
                  <Lock size={12} className="url-lock" />
                  <span className="url-text">https://speak.ai.app</span>
                </div>
                <RotateCw size={13} className="url-reload" />
              </div>

              <div className="toolbar-actions" aria-hidden="true">
                <button className="toolbar-btn" aria-label="Share">
                  <Share2 size={15} />
                </button>
                <button className="toolbar-btn" aria-label="New tab">
                  <Plus size={16} />
                </button>
                <button className="toolbar-btn" aria-label="Tabs">
                  <Copy size={15} />
                </button>
              </div>
            </div>

            {/* App Interior */}
            <div className="app-interior">
              {/* Left App Sidebar */}
              <div className="app-sidebar">
                <div className="sidebar-avatar-circle" />
                <div className="sidebar-divider" />
                <div className="sidebar-items">
                  <div className="sidebar-item active" />
                  <div className="sidebar-item" />
                  <div className="sidebar-item" />
                  <div className="sidebar-item" />
                  <div className="sidebar-item" />
                  <div className="sidebar-item" />
                </div>
              </div>

              {/* Main Slack/Team Chat Body */}
              <div className="app-main-body">
                {/* Top skeleton header */}
                <div className="top-skeleton-header">
                  <div className="skel-line w-40" />
                  <div className="skel-line w-25" />
                </div>

                {/* Date divider pill */}
                <div className="date-divider-pill">
                  <span>Today</span>
                </div>

                {/* Message from alxdoe */}
                <div className="chat-message-row">
                  <div className="chat-avatar">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                      alt="alxdoe avatar"
                      className="avatar-img"
                    />
                  </div>
                  <div className="chat-message-bubble">
                    <div className="chat-author-line">
                      <span className="author-name">alxdoe</span>
                      <span className="message-time">12:45 PM</span>
                    </div>
                    <p className="message-text">
                      Morning team! 👋 This is the final week for the Symphony project, so let’s make sure everything is on track. <span className="mention-tag">@smith</span> could you share a quick status update with us?
                    </p>
                  </div>
                </div>

                {/* Message Input Box */}
                <div className="chat-input-container">
                  <input
                    type="text"
                    placeholder="Message to #Acme..."
                    value={typedMessage}
                    onChange={(e) => setTypedMessage(e.target.value)}
                    className="chat-input"
                  />
                  <div className="chat-input-toolbar">
                    <div className="chat-tools-left">
                      <Smile size={18} className="tool-icon" />
                      <Paperclip size={18} className="tool-icon" />
                    </div>
                    <button className="chat-send-btn" aria-label="Send">
                      <Send size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid Divider */}
        <div className="section-divider-line" />
        <div className="grid-cross gc-mockup-left" />
        <div className="grid-cross gc-mockup-right" />

        {/* Bottom Description & Format Badges */}
        <div className="clarity-bottom-row">
          {/* Left Heading & Hint */}
          <div className="clarity-left">
            <h3 className="clarity-title">Clarity at the speed of voice</h3>
            <p className="clarity-desc">
              Speak your thoughts and instantly turn them into polished updates that land in Slack. Share the full context, and keep your team aligned.
            </p>
            <div
              className={`clarity-shortcut-pill ${isSpacePressed ? 'active' : ''}`}
              onMouseDown={() => setIsSpacePressed(true)}
              onMouseUp={() => setIsSpacePressed(false)}
            >
              <span>Hold</span>
              <kbd className="space-kbd">Space</kbd>
              <span>and try yourself</span>
              <Sparkles size={15} className="sparkle-violet" />
            </div>
          </div>

          {/* Right "Designed for" Document Format Icons */}
          <div className="clarity-right">
            <span className="designed-for-label">Designed for</span>
            <div className="format-badges-group">
              <div className="format-badge" title="Word / Google Docs">
                <DocIcon size={34} />
              </div>
              <div className="format-badge" title="PDF Document">
                <PdfIcon size={34} />
              </div>
              <div className="format-badge" title="Excel / Spreadsheets">
                <SheetIcon size={34} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .browser-mockup-section {
          position: relative;
          padding-top: 80px;
          padding-bottom: 80px;
        }

        @media (max-width: 768px) {
          .browser-mockup-section {
            padding-top: 50px;
            padding-bottom: 50px;
          }
        }

        /* 3D Browser Stage */
        .browser-stage {
          position: relative;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 72px;
        }

        /* Background Windows */
        .bg-window {
          position: absolute;
          top: 24px;
          bottom: 24px;
          width: 90%;
          background: #FFFFFF;
          border-radius: 24px;
          border: 1px solid #ECEEF2;
          box-shadow: 0 16px 40px rgba(16, 17, 22, 0.04);
          z-index: 1;
          opacity: 0.85;
          pointer-events: none;
          overflow: hidden;
        }

        .bg-window-left {
          left: -3%;
          transform: perspective(1200px) rotateY(4deg) scale(0.97);
        }

        .bg-window-right {
          right: -3%;
          transform: perspective(1200px) rotateY(-4deg) scale(0.97);
        }

        @media (max-width: 1024px) {
          .bg-window {
            display: none;
          }
        }

        .bg-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 18px;
          background: #F8F9FA;
          border-bottom: 1px solid #EDEDEF;
        }

        .bg-dots {
          display: flex;
          gap: 6px;
        }

        .bg-icons {
          display: flex;
          gap: 10px;
          color: #9CA3AF;
        }

        .bg-content-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .bg-skeleton-bar {
          height: 12px;
          background: #F3F4F6;
          border-radius: 6px;
          width: 60%;
        }

        .bg-skeleton-card {
          height: 48px;
          background: #F9FAFB;
          border-radius: 12px;
          border: 1px solid #F3F4F6;
        }

        /* Foreground Center Main Browser */
        .main-browser-window {
          position: relative;
          z-index: 5;
          width: 100%;
          background: #FFFFFF;
          border-radius: 24px;
          border: 1px solid rgba(220, 224, 232, 0.95);
          box-shadow: 
            0 32px 84px -16px rgba(16, 17, 22, 0.1),
            0 8px 28px -4px rgba(16, 17, 22, 0.04);
          overflow: hidden;
        }

        .browser-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 22px;
          background: #F8F9FA;
          border-bottom: 1px solid #EDEDEF;
        }

        .window-dots {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .dot {
          width: 11px;
          height: 11px;
          border-radius: 50%;
        }

        .dot-red { background: #FF5F56; }
        .dot-yellow { background: #FFBD2E; }
        .dot-green { background: #27C93F; }

        .url-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #FFFFFF;
          border: 1px solid #E5E7EB;
          border-radius: var(--radius-pill);
          padding: 7px 18px;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
        }

        .shield-icon {
          width: 13px;
          height: 13px;
          border-radius: 3px;
          background: #101116;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .url-text-wrap {
          display: flex;
          align-items: center;
          gap: 6px;
          flex: 1;
          justify-content: center;
        }

        .url-lock {
          color: #71757E;
        }

        .url-text {
          font-size: 13px;
          color: #4B4F58;
          font-weight: 450;
        }

        .url-reload {
          color: #92959E;
          cursor: pointer;
        }

        .toolbar-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #71757E;
        }

        .toolbar-btn {
          color: inherit;
          display: flex;
          align-items: center;
          padding: 4px;
        }

        /* App Interior */
        .app-interior {
          display: grid;
          grid-template-columns: 96px 1fr;
          min-height: 440px;
          background: #FAFBFD;
        }

        @media (max-width: 640px) {
          .app-interior {
            grid-template-columns: 60px 1fr;
          }
        }

        .app-sidebar {
          background: #F3F4F6;
          border-right: 1px solid #ECEEF2;
          padding: 20px 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .sidebar-avatar-circle {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          background: #E5E7EB;
        }

        .sidebar-divider {
          width: 30px;
          height: 1px;
          background: #E5E7EB;
        }

        .sidebar-items {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
          align-items: center;
        }

        .sidebar-item {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: #E5E7EB;
        }

        .sidebar-item.active {
          background: #526BFF;
        }

        .app-main-body {
          padding: 32px 36px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .top-skeleton-header {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 24px;
        }

        .skel-line {
          height: 10px;
          background: #E5E7EB;
          border-radius: 5px;
        }

        .w-40 { width: 40%; }
        .w-25 { width: 25%; }

        .date-divider-pill {
          display: flex;
          justify-content: center;
          margin: 12px 0 32px;
          position: relative;
        }

        .date-divider-pill::before {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          top: 50%;
          height: 1px;
          background: #ECEEF2;
          z-index: 1;
        }

        .date-divider-pill span {
          position: relative;
          z-index: 2;
          background: #FFFFFF;
          border: 1px solid #E5E7EB;
          border-radius: 999px;
          padding: 4px 16px;
          font-size: 12.5px;
          font-weight: 500;
          color: #6B7280;
        }

        /* Message */
        .chat-message-row {
          display: flex;
          gap: 16px;
          margin-bottom: 40px;
        }

        .chat-avatar {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          overflow: hidden;
          flex-shrink: 0;
        }

        .avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .chat-author-line {
          display: flex;
          align-items: baseline;
          gap: 10px;
          margin-bottom: 6px;
        }

        .author-name {
          font-size: 15px;
          font-weight: 600;
          color: #111827;
        }

        .message-time {
          font-size: 12.5px;
          color: #9CA3AF;
        }

        .message-text {
          font-size: 15px;
          line-height: 1.55;
          color: #374151;
        }

        .mention-tag {
          color: #526BFF;
          font-weight: 550;
        }

        /* Chat Input Box */
        .chat-input-container {
          background: #FFFFFF;
          border: 1px solid #E5E7EB;
          border-radius: 18px;
          padding: 16px 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .chat-input {
          border: none;
          outline: none;
          font-size: 14.5px;
          color: #111827;
          background: transparent;
        }

        .chat-input::placeholder {
          color: #9CA3AF;
        }

        .chat-input-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .chat-tools-left {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #9CA3AF;
        }

        .tool-icon {
          cursor: pointer;
          transition: color 0.15s ease;
        }

        .tool-icon:hover {
          color: #4B5563;
        }

        .chat-send-btn {
          width: 32px;
          height: 32px;
          background: #111827;
          color: #FFFFFF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
          transition: transform 0.15s ease;
        }

        .chat-send-btn:hover {
          transform: scale(1.08);
        }

        /* Bottom Section Divider */
        .section-divider-line {
          width: 100%;
          height: 1px;
          background: #E8EAEF;
          margin-bottom: 48px;
        }

        .gc-mockup-left {
          left: 0;
        }

        .gc-mockup-right {
          right: 0;
          transform: translate(5px, -5px);
        }

        /* Clarity Bottom Row */
        .clarity-bottom-row {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          align-items: center;
          gap: 56px;
        }

        .clarity-title {
          font-size: clamp(26px, 3vw, 36px);
          font-weight: 550;
          color: var(--text-primary);
          margin-bottom: 12px;
          letter-spacing: -0.025em;
        }

        .clarity-desc {
          font-size: 16px;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 24px;
          max-width: 580px;
        }

        .clarity-shortcut-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #FFFFFF;
          border: 1px solid var(--border);
          border-radius: var(--radius-pill);
          padding: 9px 18px;
          font-size: 14px;
          color: var(--text-secondary);
          box-shadow: 0 2px 8px rgba(16, 17, 22, 0.04);
          cursor: pointer;
          user-select: none;
          transition: transform 0.15s ease;
        }

        .clarity-shortcut-pill.active {
          transform: scale(0.98);
        }

        .space-kbd {
          background: #F3F4F6;
          border: 1px solid #D1D5DB;
          border-radius: 5px;
          padding: 3px 8px;
          font-size: 12.5px;
          font-weight: 600;
          color: #111827;
        }

        .sparkle-violet {
          color: #9B5DE5;
        }

        .clarity-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 16px;
        }

        .designed-for-label {
          font-size: 15px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .format-badges-group {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .format-badge {
          width: 52px;
          height: 52px;
          background: #FFFFFF;
          border: 1px solid #ECEEF2;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 10px rgba(16, 17, 22, 0.04);
          transition: transform 0.2s ease;
        }

        .format-badge:hover {
          transform: translateY(-2px);
        }

        @media (max-width: 900px) {
          .clarity-bottom-row {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .clarity-right {
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
}
