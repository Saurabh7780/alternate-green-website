import React from 'react';
import { 
  Lock, 
  RotateCw, 
  Share2, 
  Plus, 
  Copy, 
  ArrowUpRight, 
  Menu, 
  Download, 
  User
} from 'lucide-react';
import { SpeakLogo } from './Icons';

export default function HeroBrowserPreview() {
  return (
    <div className="hero-browser-wrapper" id="browser-mockup-top">
      {/* Browser Window Frame */}
      <div className="browser-window">
        {/* Browser Top Chrome */}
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
              <Share2 size={14} />
            </button>
            <button className="toolbar-btn" aria-label="New tab">
              <Plus size={15} />
            </button>
            <button className="toolbar-btn" aria-label="Tabs">
              <Copy size={14} />
            </button>
          </div>
        </div>

        {/* Browser Content Interior */}
        <div className="browser-interior">
          {/* Top Row: 3 Metrics / Stats Cards */}
          <div className="stats-cards-grid">
            {/* Stat 1: 250K Active Users */}
            <div className="stat-card">
              <div className="stat-card-header">
                <div className="stat-icon-wrap stat-icon-green">
                  <User size={18} />
                </div>
                <ArrowUpRight size={16} className="stat-arrow" />
              </div>
              <div className="stat-card-body">
                <div className="stat-number">250K</div>
                <div className="stat-label">Active Users</div>
              </div>
            </div>

            {/* Stat 2: 2.5M Total Download */}
            <div className="stat-card">
              <div className="stat-card-header">
                <div className="stat-icon-wrap stat-icon-blue">
                  <Download size={18} />
                </div>
                <ArrowUpRight size={16} className="stat-arrow" />
              </div>
              <div className="stat-card-body">
                <div className="stat-number">2.5M</div>
                <div className="stat-label">Total Download</div>
              </div>
            </div>

            {/* Stat 3: 4.6M Total Users */}
            <div className="stat-card">
              <div className="stat-card-header">
                <div className="stat-icon-wrap stat-icon-dark">
                  <User size={18} />
                </div>
                <ArrowUpRight size={16} className="stat-arrow" />
              </div>
              <div className="stat-card-body">
                <div className="stat-number">4.6M</div>
                <div className="stat-label">Total Users</div>
              </div>
            </div>
          </div>

          {/* Bottom Area: Document preview + AI Assistant */}
          <div className="workspace-split">
            {/* Left: Document View */}
            <div className="doc-view-panel">
              <div className="doc-panel-header">
                <div className="doc-panel-left">
                  <Menu size={16} className="doc-menu-icon" />
                  <span className="doc-meta-badge">6,038 characters &nbsp; 2,401 words</span>
                </div>
                <button className="doc-share-btn" aria-label="Export">
                  <Share2 size={15} />
                </button>
              </div>

              <div className="doc-skeleton-content">
                <div className="doc-line-item">
                  <span className="bullet-dot bullet-blue" />
                  <div className="skeleton-bar bar-long" />
                </div>
                <div className="doc-line-item indented">
                  <div className="skeleton-bar bar-med" />
                </div>

                <div className="doc-line-item">
                  <span className="bullet-dot bullet-blue" />
                  <div className="skeleton-bar bar-long" />
                </div>
                <div className="doc-line-item indented">
                  <div className="skeleton-bar bar-short" />
                </div>

                <div className="doc-line-item">
                  <span className="bullet-dot bullet-gray" />
                  <div className="skeleton-bar bar-long" />
                </div>
                <div className="doc-line-item indented">
                  <div className="skeleton-bar bar-med" />
                </div>
              </div>
            </div>

            {/* Right: AI Assistant Conversation */}
            <div className="assistant-panel">
              <div className="assistant-header">
                <SpeakLogo size={20} />
                <span className="assistant-title">Speak ai</span>
              </div>

              <div className="assistant-greeting">
                Hello, how can I help?
              </div>

              {/* User Prompt */}
              <div className="prompt-bubble">
                <p>
                  I want the hero section to have a big headline in bold, then a subheadline that's a little lighter, and maybe a button that says 'Get Started.'
                </p>
              </div>

              {/* Bot Response */}
              <div className="response-card">
                <div className="response-heading">
                  1. Build better digital products, faster
                </div>
                <div className="response-body">
                  Design, manage, and launch high-quality experiences with tools made for modern teams.
                </div>
                <div className="response-footer">
                  <span className="example-tag">Example:</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-browser-wrapper {
          width: 100%;
          margin-top: 60px;
          position: relative;
          z-index: 10;
        }

        .browser-window {
          width: 100%;
          background: #FFFFFF;
          border-radius: 24px;
          border: 1px solid rgba(220, 224, 232, 0.95);
          box-shadow: 
            0 28px 72px -16px rgba(16, 17, 22, 0.09),
            0 8px 24px -4px rgba(16, 17, 22, 0.03);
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
          justify-content: center;
          padding: 4px;
        }

        .browser-interior {
          padding: 28px 28px 32px;
          background: #FAFBFD;
        }

        /* Stats Grid */
        .stats-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }

        .stat-card {
          background: #FFFFFF;
          border: 1px solid #ECEEF2;
          border-radius: 18px;
          padding: 20px 22px;
          box-shadow: 0 2px 8px rgba(16, 17, 22, 0.02);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(16, 17, 22, 0.05);
        }

        .stat-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .stat-icon-wrap {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-icon-green {
          background: #ECFDF5;
          color: #10B981;
        }

        .stat-icon-blue {
          background: #EFF6FF;
          color: #3B82F6;
        }

        .stat-icon-dark {
          background: #F3F4F6;
          color: #1F2937;
        }

        .stat-arrow {
          color: #9CA3AF;
        }

        .stat-number {
          font-size: 32px;
          font-weight: 650;
          color: #101116;
          letter-spacing: -0.025em;
          line-height: 1.1;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 13.5px;
          color: #6B7280;
          font-weight: 450;
        }

        /* Split Workspace */
        .workspace-split {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 20px;
        }

        /* Left Document View */
        .doc-view-panel {
          background: #FFFFFF;
          border: 1px solid #ECEEF2;
          border-radius: 18px;
          padding: 20px 22px 24px;
        }

        .doc-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 14px;
          border-bottom: 1px solid #F1F3F6;
          margin-bottom: 20px;
        }

        .doc-panel-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .doc-menu-icon {
          color: #6B7280;
        }

        .doc-meta-badge {
          font-size: 12px;
          color: #6B7280;
          background: #F3F4F6;
          padding: 4px 10px;
          border-radius: 999px;
          font-weight: 450;
        }

        .doc-share-btn {
          color: #9CA3AF;
        }

        .doc-skeleton-content {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .doc-line-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .doc-line-item.indented {
          padding-left: 24px;
        }

        .bullet-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
        }

        .bullet-blue { background: #3B82F6; }
        .bullet-gray { background: #D1D5DB; }

        .skeleton-bar {
          height: 10px;
          background: #E5E7EB;
          border-radius: 5px;
        }

        .bar-long { width: 88%; }
        .bar-med { width: 65%; }
        .bar-short { width: 45%; }

        /* Right Assistant Panel */
        .assistant-panel {
          background: #FFFFFF;
          border: 1px solid #ECEEF2;
          border-radius: 18px;
          padding: 20px 22px 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .assistant-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 2px;
        }

        .assistant-title {
          font-size: 15px;
          font-weight: 600;
          color: #101116;
        }

        .assistant-greeting {
          font-size: 14px;
          color: #6B7280;
        }

        .prompt-bubble {
          background: #F3F4F6;
          border-radius: 14px;
          padding: 12px 16px;
        }

        .prompt-bubble p {
          font-size: 13.5px;
          line-height: 1.5;
          color: #374151;
        }

        .response-card {
          border-left: 2.5px solid #526BFF;
          padding-left: 14px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .response-heading {
          font-size: 13.5px;
          font-weight: 600;
          color: #111827;
        }

        .response-body {
          font-size: 13px;
          color: #4B5563;
          line-height: 1.45;
        }

        .response-footer {
          margin-top: 4px;
        }

        .example-tag {
          font-size: 12px;
          color: #6B7280;
          font-weight: 500;
        }

        @media (max-width: 900px) {
          .stats-cards-grid {
            grid-template-columns: 1fr;
          }

          .workspace-split {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
