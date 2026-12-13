import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight, Menu, X, Leaf } from 'lucide-react';
import { apiClient } from '../../api/client';

export default function EarthoodHeader() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const closeTimerRef = useRef(null);

  const handleServicesMouseEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const handleServicesMouseLeave = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 220);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change or Escape
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const defaultServices = [
    { name: 'Carbon Validation & Verification', path: '/services/climate-change-carbon' },
    { name: 'ESG & Sustainability Advisory', path: '/services/esg-sustainability' },
    { name: 'Net Zero & Decarbonization', path: '/services/net-zero-decarbonization' },
    { name: 'Agriculture & FPO Advisory', path: '/services/agriculture-fpo' },
    { name: 'Carbon Credits & Climate Projects', path: '/services/carbon-credits' },
    { name: 'Environmental Services & Due Diligence', path: '/services/environmental-due-diligence' },
    { name: 'Energy & Resource Audits', path: '/services/energy-audits' },
  ];

  const [services, setServices] = useState(defaultServices);

  useEffect(() => {
    let isMounted = true;
    apiClient
      .get('/api/v1/services')
      .then((res) => {
        if (!isMounted) return;
        const data = res?.data || res;
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((item) => ({
            name: item.title,
            path: `/services/${item.slug}`,
          }));
          setServices(mapped);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <header
      style={{
        ...styles.header,
        ...(isScrolled ? styles.headerScrolled : {}),
      }}
      className={`alternate-green-header-sticky ${isScrolled ? 'is-scrolled' : ''}`}
    >
      <style>{`
        .alternate-green-header-sticky {
          position: -webkit-sticky !important;
          position: sticky !important;
          top: 0 !important;
          z-index: 1000 !important;
          width: 100% !important;
        }

        /* Invisible hover bridge between trigger pill and dropdown menu */
        .ag-dropdown-menu::before {
          content: '';
          position: absolute;
          top: -14px;
          left: 0;
          right: 0;
          height: 14px;
          background: transparent;
        }

        .ag-dropdown-item {
          transition: all 0.15s ease !important;
        }

        .ag-dropdown-item:hover {
          background-color: #F0F8F2 !important;
          color: #185C43 !important;
          transform: translateX(3px);
        }

        .ag-dropdown-item:hover .ag-dropdown-dot {
          background-color: #21865A !important;
          transform: scale(1.3);
        }

        @media (max-width: 480px) {
          .alternate-green-header-sticky {
            padding: 8px 14px !important;
          }
          .ag-header-brand-text {
            font-size: 15.5px !important;
          }
          .ag-header-brand-subtext {
            font-size: 9px !important;
          }
          .ag-header-brand-logo {
            height: 30px !important;
          }
        }
        @media (max-width: 380px) {
          .ag-header-brand-text {
            font-size: 14px !important;
          }
          .ag-header-brand-subtext {
            font-size: 8px !important;
          }
          .ag-header-brand-logo {
            height: 26px !important;
          }
        }
      `}</style>
      <div style={styles.headerInner}>
        {/* Brand Logo & Name */}
      <Link to="/" style={styles.brandLink} className="ag-header-brand-link">
        <img
          src="/logo.png"
          alt="Alternate Green Project Logo"
          style={styles.brandLogoImg}
          className="ag-header-brand-logo"
        />
        <div style={styles.brandTextWrap} className="ag-header-brand-text-wrap">
          <span style={styles.brandText} className="ag-header-brand-text">
            Alternate Green Project
          </span>
          <span style={styles.brandSubText} className="ag-header-brand-subtext">
            Private Limited
          </span>
        </div>
      </Link>

      {/* Center Translucent Navigation Pill (Desktop) */}
      <nav style={styles.centerNav} className="desktop-nav">
        <Link
          to="/"
          style={isActive('/') ? styles.navItemActive : styles.navItem}
        >
          <span>Home</span>
          {isActive('/') && <span style={styles.activeDot} />}
        </Link>

        <Link
          to="/about"
          style={isActive('/about') ? styles.navItemActive : styles.navItem}
        >
          <span>About Us</span>
          {isActive('/about') && <span style={styles.activeDot} />}
        </Link>

        {/* Services Dropdown */}
        <div
          style={styles.dropdownWrap}
          className="ag-dropdown-wrap"
          onMouseEnter={handleServicesMouseEnter}
          onMouseLeave={handleServicesMouseLeave}
        >
          <Link
            to="/services"
            style={
              location.pathname.startsWith('/services')
                ? styles.navItemActive
                : styles.navItem
            }
          >
            <span>Services</span>
            <ChevronDown size={14} style={{ opacity: 0.7, marginLeft: 2 }} />
          </Link>

          {servicesOpen && (
            <div style={styles.dropdownMenu} className="ag-dropdown-menu">
              {services.map((s) => (
                <Link
                  key={s.path}
                  to={s.path}
                  className="ag-dropdown-item"
                  style={styles.dropdownItem}
                  onClick={() => setServicesOpen(false)}
                >
                  <span className="ag-dropdown-dot" style={styles.dropdownDot} />
                  <span>{s.name}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          to="/projects"
          style={isActive('/projects') ? styles.navItemActive : styles.navItem}
        >
          <span>Projects</span>
          {isActive('/projects') && <span style={styles.activeDot} />}
        </Link>

        <Link
          to="/blog"
          style={isActive('/blog') || isActive('/insights') || isActive('/blogs') ? styles.navItemActive : styles.navItem}
        >
          <span>Insights</span>
          {(isActive('/blog') || isActive('/insights') || isActive('/blogs')) && <span style={styles.activeDot} />}
        </Link>
      </nav>

      {/* Right Action Button & Mobile Hamburger */}
      <div style={styles.headerRight} className="alternate-green-header-right">
        <Link to="/contact" style={styles.contactBtn} className="header-contact-btn">
          <span>Contact Us</span>
          <ArrowRight size={15} strokeWidth={2.2} />
        </Link>

        <button
          type="button"
          style={styles.mobileToggleBtn}
          className="header-mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} color="#123D2B" /> : <Menu size={22} color="#123D2B" />}
        </button>
      </div>
      </div>

      {/* Mobile Drawer & Backdrop */}
      {mobileMenuOpen && (
        <>
          <div
            className="header-mobile-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              height: '100vh',
              backgroundColor: 'rgba(10, 30, 20, 0.45)',
              backdropFilter: 'blur(3px)',
              WebkitBackdropFilter: 'blur(3px)',
              zIndex: 998,
            }}
          />
          <div style={styles.mobileDrawer} className="header-mobile-drawer">
            <Link to="/" style={styles.mobileNavItem} onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link to="/about" style={styles.mobileNavItem} onClick={() => setMobileMenuOpen(false)}>
              About Us
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Link to="/services" style={{ ...styles.mobileNavItem, flex: 1 }} onClick={() => setMobileMenuOpen(false)}>
                Services
              </Link>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-label={mobileServicesOpen ? 'Collapse Services' : 'Expand Services'}
                aria-expanded={mobileServicesOpen}
                style={{
                  minWidth: '44px',
                  minHeight: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#123D2B',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  borderRadius: '8px',
                }}
              >
                <ChevronDown
                  size={18}
                  style={{
                    transform: mobileServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>
            </div>
            {mobileServicesOpen && (
              <div style={styles.mobileSubList}>
                {services.map((s) => (
                  <Link
                    key={s.path}
                    to={s.path}
                    style={styles.mobileSubItem}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileServicesOpen(false);
                    }}
                  >
                    • {s.name}
                  </Link>
                ))}
              </div>
            )}
            <Link to="/projects" style={styles.mobileNavItem} onClick={() => setMobileMenuOpen(false)}>
              Projects
            </Link>
            <Link to="/blog" style={styles.mobileNavItem} onClick={() => setMobileMenuOpen(false)}>
              Insights
            </Link>
            <Link to="/contact" style={styles.mobileNavItem} onClick={() => setMobileMenuOpen(false)}>
              Contact Us
            </Link>

            <Link
              to="/contact"
              style={styles.mobileContactCta}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Schedule a Consultation</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </>
      )}
    </header>
  );
}

const styles = {
  header: {
    width: '100%',
    padding: '10px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxSizing: 'border-box',
    backgroundColor: 'rgba(250, 251, 248, 0.82)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderBottom: '1px solid transparent',
    transition: 'padding 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
  },
  headerScrolled: {
    padding: '8px 24px',
    backgroundColor: 'rgba(250, 251, 248, 0.94)',
    borderBottom: '1px solid rgba(227, 234, 228, 0.88)',
    boxShadow: '0 4px 20px rgba(18, 61, 43, 0.05)',
  },
  headerInner: {
    width: '100%',
    maxWidth: '1240px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 1002,
  },
  brandLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    color: '#123D2B',
  },
  brandLogoImg: {
    height: '36px',
    width: 'auto',
    objectFit: 'contain',
    display: 'block',
  },
  brandTextWrap: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    lineHeight: 1.1,
  },
  brandText: {
    fontSize: '18px',
    fontWeight: '700',
    letterSpacing: '-0.02em',
    color: '#123D2B',
    whiteSpace: 'nowrap',
    fontFamily: '"Outfit", sans-serif',
    lineHeight: 1.15,
  },
  brandSubText: {
    fontSize: '10px',
    fontWeight: '600',
    color: '#21865A',
    letterSpacing: '0.04em',
    whiteSpace: 'nowrap',
    fontFamily: '"Outfit", sans-serif',
    lineHeight: 1.1,
    marginTop: '1px',
  },
  centerNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    padding: '4px 6px',
    borderRadius: '32px',
    border: '1px solid rgba(227, 234, 228, 0.9)',
    boxShadow: '0 4px 20px rgba(18, 61, 43, 0.04)',
  },
  navItemActive: {
    backgroundColor: '#ffffff',
    color: '#123D2B',
    padding: '8px 16px',
    borderRadius: '999px',
    fontSize: '13.5px',
    fontWeight: '550',
    textDecoration: 'none',
    border: '1px solid rgba(66, 184, 131, 0.4)',
    boxShadow: '0 2px 8px rgba(18, 61, 43, 0.04)',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    cursor: 'pointer',
  },
  activeDot: {
    width: '5px',
    height: '5px',
    borderRadius: '50%',
    backgroundColor: '#42B883',
  },
  navItem: {
    padding: '8px 14px',
    color: '#66736A',
    fontSize: '13.5px',
    fontWeight: '450',
    textDecoration: 'none',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    transition: 'color 0.15s ease',
  },
  dropdownWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  dropdownMenu: {
    position: 'absolute',
    top: 'calc(100% + 4px)',
    left: '0',
    width: '320px',
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: '16px',
    border: '1px solid #E3EAE4',
    boxShadow: '0 16px 36px rgba(18, 61, 43, 0.12)',
    padding: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    zIndex: 100,
  },
  dropdownItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 14px',
    fontSize: '13px',
    color: '#17221B',
    textDecoration: 'none',
    borderRadius: '10px',
    transition: 'background-color 0.15s ease, color 0.15s ease',
  },
  dropdownDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#42B883',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  contactBtn: {
    backgroundColor: '#123D2B',
    color: '#ffffff',
    fontSize: '13.5px',
    fontWeight: '550',
    padding: '10px 20px',
    borderRadius: '999px',
    border: 'none',
    boxShadow: '0 4px 14px rgba(18, 61, 43, 0.18)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    textDecoration: 'none',
    transition: 'transform 0.15s ease, background-color 0.15s ease',
  },
  mobileToggleBtn: {
    display: 'none',
    background: 'transparent',
    border: 'none',
    borderRadius: '8px',
    padding: '6px',
    cursor: 'pointer',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileDrawer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    width: 'min(320px, 84vw)',
    height: 'calc(100vh - 60px)',
    overflowY: 'auto',
    boxSizing: 'border-box',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid #E3EAE4',
    borderRight: '1px solid #E3EAE4',
    boxShadow: '12px 0 36px rgba(18, 61, 43, 0.14)',
    padding: '20px 20px 80px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    zIndex: 999,
  },
  mobileNavItem: {
    fontSize: '15px',
    fontWeight: '550',
    color: '#17221B',
    textDecoration: 'none',
    padding: '4px 0',
  },
  mobileSubList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    paddingLeft: '12px',
    borderLeft: '2px solid #E3EAE4',
    marginBottom: '6px',
  },
  mobileSubItem: {
    fontSize: '13px',
    color: '#66736A',
    textDecoration: 'none',
    padding: '2px 0',
  },
  mobileContactCta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    backgroundColor: '#315E46',
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: '13.5px',
    padding: '12px 16px',
    borderRadius: '999px',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    boxShadow: '0 4px 14px rgba(49, 94, 70, 0.25)',
    marginTop: '8px',
  },
};
