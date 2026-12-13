import React from 'react';
import { SpeakLogo, XIcon, DiscordIcon, LinkedInIcon, YouTubeIcon } from './Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerColumns = [
    {
      title: 'Product',
      links: [
        { label: 'Home', href: '#home' },
        { label: 'User Guide', href: '#features' },
        { label: 'News', href: '#testimonials' },
        { label: 'Changelog', href: '#browser-mockup' },
        { label: 'llms.txt', href: '/llms.txt' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'About', href: '#about' },
        { label: 'Documentation', href: '#docs' },
        { label: 'Updates', href: '#updates' },
        { label: 'Release Notes', href: '#releases' },
        { label: 'api_reference.md', href: '/api_reference.md' },
      ],
    },
    {
      title: 'Platform',
      links: [
        { label: 'Pricing', href: '#pricing' },
        { label: 'Download', href: '#download' },
        { label: 'Manage', href: '#manage' },
        { label: "API's", href: '#apis' },
        { label: 'Watch', href: '#watch' },
      ],
    },
    {
      title: 'Legal & Info',
      links: [
        { label: 'Contact', href: '#contact' },
        { label: 'Privacy', href: '#privacy' },
        { label: 'Terms', href: '#terms' },
        { label: 'FAQs', href: '#faqs' },
        { label: 'feedback.txt', href: '/feedback.txt' },
      ],
    },
  ];

  return (
    <footer className="footer-wrapper">
      <div className="section-container">
        <div className="footer-inner-card">
          {/* Top Split: Brand Column & 4 Link Columns */}
          <div className="footer-main-grid">
            {/* Brand Info Left */}
            <div className="footer-brand-col">
              <div className="footer-brand-header">
                <SpeakLogo size={26} />
                <span className="footer-brand-name">Speak ai</span>
              </div>
              <p className="footer-brand-desc">
                Speak your thoughts and instantly turn them into polished updates that land in Slack. Share the full context, and keep your team aligned.
              </p>

              <div className="footer-social-wrap">
                <span className="social-label">Social Media</span>
                <div className="social-icons-row">
                  <a href="https://x.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="X (formerly Twitter)">
                    <XIcon size={15} />
                  </a>
                  <a href="https://discord.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Discord">
                    <DiscordIcon size={16} />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                    <LinkedInIcon size={15} />
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="YouTube">
                    <YouTubeIcon size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* 4 Link Columns */}
            <div className="footer-links-grid">
              {footerColumns.map((col, idx) => (
                <div key={idx} className="footer-link-col">
                  <ul className="footer-links-list">
                    {col.links.map((link, lIdx) => (
                      <li key={lIdx}>
                        <a href={link.href} className="footer-nav-link">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Status Row */}
          <div className="footer-bottom-bar">
            <div className="system-status-pill">
              <SpeakLogo size={16} />
              <span className="pulse-dot" />
              <span className="status-text">All systems operational</span>
            </div>

            <div className="legal-links-wrap">
              <a href="#privacy" className="legal-link">Privacy Policy</a>
              <span className="legal-sep">•</span>
              <a href="#terms" className="legal-link">Terms & Conditions</a>
              <span className="legal-sep">•</span>
              <span className="copyright-text">© {currentYear} Speak ai Inc.</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .footer-wrapper {
          padding-top: 40px;
          padding-bottom: 60px;
          position: relative;
        }

        @media (max-width: 768px) {
          .footer-wrapper {
            padding-top: 24px;
            padding-bottom: 40px;
          }
        }

        .footer-inner-card {
          background: #FFFFFF;
          border-radius: 28px;
          border: 1px solid #ECEEF2;
          padding: 60px 64px 36px;
          box-shadow: 0 4px 24px rgba(16, 17, 22, 0.03);
        }

        @media (max-width: 768px) {
          .footer-inner-card {
            padding: 36px 24px 28px;
            border-radius: 20px;
          }
        }

        .footer-main-grid {
          display: grid;
          grid-template-columns: 1.25fr 2fr;
          gap: 72px;
          margin-bottom: 56px;
        }

        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .footer-brand-header {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .footer-brand-name {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.015em;
        }

        .footer-brand-desc {
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 360px;
        }

        .footer-social-wrap {
          margin-top: 12px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .social-label {
          font-size: 12.5px;
          font-weight: 600;
          color: #92959E;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .social-icons-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .social-icon-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #F3F4F6;
          color: #4B5563;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease;
        }

        .social-icon-btn:hover {
          background: #111217;
          color: #FFFFFF;
          transform: translateY(-2px);
        }

        /* 4 Link Columns */
        .footer-links-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
        }

        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer-nav-link {
          font-size: 14.5px;
          color: var(--text-secondary);
          transition: color 0.15s ease;
        }

        .footer-nav-link:hover {
          color: var(--text-primary);
        }

        /* Bottom Status Row */
        .footer-bottom-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 28px;
          border-top: 1px solid #F1F3F6;
          flex-wrap: wrap;
          gap: 20px;
        }

        .system-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #F9FAFB;
          border: 1px solid #ECEEF2;
          padding: 7px 16px;
          border-radius: var(--radius-pill);
        }

        .status-text {
          font-size: 13px;
          font-weight: 500;
          color: #374151;
        }

        .legal-links-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13.5px;
          color: #92959E;
        }

        .legal-link {
          color: #6B7280;
          transition: color 0.15s ease;
        }

        .legal-link:hover {
          color: var(--text-primary);
        }

        .legal-sep {
          color: #D1D5DB;
        }

        .copyright-text {
          color: #9CA3AF;
        }

        @media (max-width: 1024px) {
          .footer-main-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .footer-links-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 560px) {
          .footer-links-grid {
            grid-template-columns: 1fr;
          }

          .footer-bottom-bar {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
