import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { SpeakLogo } from './Icons';

export default function NavigationBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'User Guide', href: '#features' },
    { label: 'News', href: '#testimonials' },
    { label: 'Changelog', href: '#browser-mockup' },
    { label: 'APIs', href: '#streaming' },
  ];

  const handleDownload = () => {
    // Configurable download handler
    const userAgent = navigator.userAgent;
    const isMac = /Macintosh|Mac OS X/i.test(userAgent);
    const platform = isMac ? 'macOS' : 'Windows';
    alert(`Downloading Speak AI installer for ${platform}...`);
  };

  return (
    <header className="navbar-container">
      <nav className="navbar-pill" aria-label="Main Navigation">
        {/* Brand */}
        <a href="#home" className="navbar-brand">
          <SpeakLogo size={22} />
          <span className="navbar-brand-name">Speak ai</span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="navbar-links" role="list">
          {navItems.map((item) => {
            const isActive = activeItem === item.label;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveItem(item.label)}
                >
                  {isActive && <span className="active-dot" aria-hidden="true" />}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA */}
        <div className="navbar-actions">
          <button
            type="button"
            className="download-btn"
            onClick={handleDownload}
            aria-label="Download Speak AI"
          >
            <span>Download</span>
            <Download size={13} strokeWidth={2.4} />
          </button>

          {/* Mobile hamburger toggle */}
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <ul className="mobile-menu-links">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`mobile-nav-link ${activeItem === item.label ? 'active' : ''}`}
                  onClick={() => {
                    setActiveItem(item.label);
                    setMobileMenuOpen(false);
                  }}
                >
                  {activeItem === item.label && <span className="active-dot" />}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="download-btn mobile-download-btn"
            onClick={() => {
              handleDownload();
              setMobileMenuOpen(false);
            }}
          >
            <span>Download for Desktop</span>
            <Download size={14} />
          </button>
        </div>
      )}

      <style>{`
        .navbar-container {
          position: sticky;
          top: 20px;
          z-index: 100;
          display: flex;
          justify-content: center;
          padding: 24px 24px 8px;
        }

        .navbar-pill {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(225, 228, 234, 0.9);
          border-radius: var(--radius-pill);
          padding: 7px 8px 7px 18px;
          width: 100%;
          max-width: 820px;
          box-shadow: 
            0 8px 24px -4px rgba(16, 17, 22, 0.05),
            0 2px 6px -1px rgba(16, 17, 22, 0.03);
          transition: box-shadow 0.2s ease, border-color 0.2s ease;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 9px;
          text-decoration: none;
          color: var(--text-primary);
        }

        .navbar-brand-name {
          font-size: 14.5px;
          font-weight: 600;
          letter-spacing: -0.015em;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 6px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          font-size: 13px;
          font-weight: 450;
          color: var(--text-secondary);
          border-radius: var(--radius-pill);
          transition: color 0.15s ease, background-color 0.15s ease;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background-color: rgba(0, 0, 0, 0.03);
        }

        .nav-link.active {
          color: var(--text-primary);
          font-weight: 500;
        }

        .active-dot {
          width: 5px;
          height: 5px;
          background-color: #101116;
          border-radius: 50%;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .download-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: #111217;
          color: #FFFFFF;
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 500;
          border-radius: var(--radius-pill);
          box-shadow: 0 2px 6px rgba(17, 18, 23, 0.18);
          transition: background-color 0.15s ease, transform 0.15s ease;
        }

        .download-btn:hover {
          background: #23252E;
          transform: translateY(-1px);
        }

        .mobile-toggle {
          display: none;
          padding: 6px;
          border-radius: 8px;
          color: var(--text-primary);
        }

        .mobile-menu-drawer {
          position: absolute;
          top: calc(100% - 10px);
          left: 24px;
          right: 24px;
          background: #FFFFFF;
          border-radius: 20px;
          padding: 16px;
          border: 1px solid var(--border);
          box-shadow: var(--shadow-lg);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .mobile-menu-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
          border-radius: 10px;
        }

        .mobile-nav-link:hover,
        .mobile-nav-link.active {
          color: var(--text-primary);
          background: var(--surface);
        }

        .mobile-download-btn {
          width: 100%;
          justify-content: center;
          padding: 11px;
        }

        @media (max-width: 820px) {
          .navbar-links {
            display: none;
          }

          .mobile-toggle {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}
