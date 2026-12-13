import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import {
  Leaf,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const { login, isAuthenticated } = useAuth();
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFieldErrors({});

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setFieldErrors((prev) => ({ ...prev, email: 'Administrator email is required.' }));
      return;
    }
    if (!password) {
      setFieldErrors((prev) => ({ ...prev, password: 'Password is required.' }));
      return;
    }

    setIsLoading(true);
    try {
      await login(trimmedEmail, password);
      showSuccess('Successfully authenticated. Welcome to Alternate Green.');
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      if (err.fields && Object.keys(err.fields).length > 0) {
        setFieldErrors(err.fields);
      }
      showError(err.message || 'Invalid administrator credentials. Please check your email or password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setFieldErrors({});
    showSuccess('Admin credentials loaded. Click "Sign In" to proceed.');
  };

  return (
    <div style={styles.container}>
      {/* Background Decorative Mesh & Radial Glows */}
      <div style={styles.radialTopLeft} />
      <div style={styles.radialBottomRight} />
      <div style={styles.gridOverlay} />

      {/* Main Glassmorphic Card */}
      <div style={styles.card}>
        {/* Brand Icon & Heading */}
        <div style={styles.header}>
          <div style={styles.logoBadge}>
            <Leaf size={24} color="#FFFFFF" strokeWidth={2.4} />
          </div>

          <div style={styles.brandTitleRow}>
            <h1 style={styles.brandTitle}>Alternate Green</h1>
            <span style={styles.assurancePill}>VVB Assurance</span>
          </div>

          <p style={styles.brandSubtitle}>
            Administrative Operations & Carbon Verification Hub
          </p>
        </div>

        {/* Demo Credentials Quick-Fill Banner (local development only, never in production builds) */}
        {import.meta.env.DEV && (
        <div style={styles.demoBanner}>
          <div style={styles.demoBannerLeft}>
            <Sparkles size={14} color="#176448" />
            <span style={styles.demoBannerTitle}>Quick Access</span>
          </div>
          <button
            type="button"
            onClick={() => handleFillDemo('admin@alternategreen.test', 'Admin12345678!')}
            style={styles.demoPillBtn}
            title="Auto-fill Super Admin credentials"
          >
            <span>Auto-fill Admin</span>
            <ArrowRight size={12} />
          </button>
        </div>
        )}

        {/* Authentication Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Email Field */}
          <div style={styles.inputGroup}>
            <label style={styles.label} htmlFor="email">
              Administrator Email
            </label>
            <div style={styles.inputWrapper}>
              <div style={styles.inputIconBox}>
                <Mail size={16} color="var(--ag-text-muted, #84958A)" />
              </div>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: null }));
                }}
                placeholder="admin@alternategreen.test"
                disabled={isLoading}
                autoComplete="email"
                style={{
                  ...styles.input,
                  borderColor: fieldErrors.email ? 'var(--ag-status-danger, #C94C4C)' : 'rgba(23, 100, 72, 0.14)',
                }}
              />
            </div>
            {fieldErrors.email && (
              <span style={styles.errorText}>{fieldErrors.email}</span>
            )}
          </div>

          {/* Password Field */}
          <div style={styles.inputGroup}>
            <div style={styles.passwordLabelRow}>
              <label style={styles.label} htmlFor="password">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.showPasswordBtn}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                <span>{showPassword ? 'Hide' : 'Show'}</span>
              </button>
            </div>
            <div style={styles.inputWrapper}>
              <div style={styles.inputIconBox}>
                <Lock size={16} color="var(--ag-text-muted, #84958A)" />
              </div>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: null }));
                }}
                placeholder="••••••••••••"
                disabled={isLoading}
                autoComplete="current-password"
                style={{
                  ...styles.input,
                  borderColor: fieldErrors.password ? 'var(--ag-status-danger, #C94C4C)' : 'rgba(23, 100, 72, 0.14)',
                }}
              />
            </div>
            {fieldErrors.password && (
              <span style={styles.errorText}>{fieldErrors.password}</span>
            )}
          </div>

          {/* Remember Me Option */}
          <div style={styles.rememberRow}>
            <label style={styles.rememberLabel}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={styles.checkbox}
              />
              <span>Remember administrator session</span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            style={styles.submitBtn}
            className="ag-btn-login-glow"
          >
            {isLoading ? (
              <span style={styles.loadingSpinner}>Authenticating...</span>
            ) : (
              <>
                <span>Sign In to Assurance Hub</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Security & Standards Footnote */}
        <div style={styles.footerNotice}>
          <div style={styles.securityPill}>
            <ShieldCheck size={14} color="#176448" />
            <span>ISO 14065 Duty Segregation • 256-Bit TLS Secured</span>
          </div>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.backLink}
            title="Open Alternate Green public website"
          >
            <span>Return to public website</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F6F8F4',
    padding: '24px 16px',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: 'var(--ag-font-sans, "Inter", sans-serif)',
  },

  /* Atmospheric Background Glows */
  radialTopLeft: {
    position: 'absolute',
    top: '-15%',
    left: '-10%',
    width: '55vw',
    height: '55vw',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(167, 212, 173, 0.32) 0%, rgba(246, 248, 244, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  radialBottomRight: {
    position: 'absolute',
    bottom: '-20%',
    right: '-10%',
    width: '60vw',
    height: '60vw',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(147, 199, 155, 0.28) 0%, rgba(246, 248, 244, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  gridOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `
      linear-gradient(to right, rgba(23, 100, 72, 0.035) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(23, 100, 72, 0.035) 1px, transparent 1px)
    `,
    backgroundSize: '48px 48px',
    pointerEvents: 'none',
    zIndex: 1,
  },

  /* Glassmorphic Card */
  card: {
    position: 'relative',
    zIndex: 10,
    width: '100%',
    maxWidth: '460px',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.95)',
    borderRadius: '24px',
    padding: '38px 34px 30px',
    boxShadow: '0 24px 60px rgba(18, 61, 46, 0.07), inset 0 1px 0 rgba(255, 255, 255, 1)',
    transition: 'all 0.2s ease',
  },

  /* Header Section */
  header: {
    textAlign: 'center',
    marginBottom: '24px',
  },
  logoBadge: {
    width: '52px',
    height: '52px',
    borderRadius: '16px',
    background: 'linear-gradient(135deg, #123D2E 0%, #176448 60%, #27966B 100%)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(23, 100, 72, 0.24)',
    border: '1.5px solid rgba(255, 255, 255, 0.85)',
    marginBottom: '14px',
  },
  brandTitleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    flexWrap: 'wrap',
  },
  brandTitle: {
    fontSize: '1.65rem',
    fontWeight: '700',
    color: '#123D2E',
    letterSpacing: '-0.025em',
    lineHeight: '1.2',
    margin: 0,
  },
  assurancePill: {
    fontSize: '0.6875rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    padding: '2px 8px',
    borderRadius: '999px',
    backgroundColor: 'rgba(23, 100, 72, 0.10)',
    color: '#176448',
    border: '1px solid rgba(23, 100, 72, 0.16)',
  },
  brandSubtitle: {
    fontSize: '0.84rem',
    color: 'var(--ag-text-secondary, #586B60)',
    marginTop: '6px',
    lineHeight: '1.45',
  },

  /* Demo Banner */
  demoBanner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '9px 12px',
    borderRadius: '12px',
    backgroundColor: 'rgba(23, 100, 72, 0.05)',
    border: '1px solid rgba(23, 100, 72, 0.12)',
    marginBottom: '22px',
    gap: '8px',
  },
  demoBannerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  demoBannerTitle: {
    fontSize: '0.75rem',
    fontWeight: '600',
    color: '#123D2E',
  },
  demoPillBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '4px 10px',
    borderRadius: '999px',
    backgroundColor: '#FFFFFF',
    border: '1px solid rgba(23, 100, 72, 0.18)',
    fontSize: '0.72rem',
    fontWeight: '600',
    color: '#176448',
    cursor: 'pointer',
    boxShadow: '0 2px 6px rgba(18, 61, 46, 0.06)',
    transition: 'all 0.15s ease',
  },

  /* Form Controls */
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    color: '#173B2F',
  },
  passwordLabelRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  showPasswordBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '0.72rem',
    fontWeight: '600',
    color: '#586B60',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIconBox: {
    position: 'absolute',
    left: '12px',
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    padding: '11px 14px 11px 38px',
    borderRadius: '12px',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    border: '1px solid rgba(23, 100, 72, 0.15)',
    color: '#173B2F',
    fontSize: '0.88rem',
    transition: 'border-color 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease',
    outline: 'none',
    boxShadow: '0 1px 3px rgba(18, 61, 46, 0.03)',
  },
  errorText: {
    fontSize: '0.75rem',
    color: 'var(--ag-status-danger, #C94C4C)',
    fontWeight: '600',
    marginTop: '2px',
  },

  /* Remember Row */
  rememberRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: '2px',
  },
  rememberLabel: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.8125rem',
    color: '#586B60',
    cursor: 'pointer',
    userSelect: 'none',
  },
  checkbox: {
    accentColor: '#176448',
    cursor: 'pointer',
    width: '15px',
    height: '15px',
  },

  /* Submit Button */
  submitBtn: {
    marginTop: '8px',
    width: '100%',
    padding: '12px 20px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #123D2E 0%, #176448 65%, #27966B 100%)',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    color: '#FFFFFF',
    fontSize: '0.88rem',
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    cursor: 'pointer',
    boxShadow: '0 6px 18px rgba(23, 100, 72, 0.25)',
    transition: 'all 0.18s ease',
  },
  loadingSpinner: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },

  /* Footer Section */
  footerNotice: {
    marginTop: '26px',
    paddingTop: '18px',
    borderTop: '1px solid rgba(23, 100, 72, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
  securityPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.725rem',
    color: '#586B60',
    fontWeight: '500',
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: '0.75rem',
    fontWeight: '600',
    color: '#176448',
    textDecoration: 'none',
    transition: 'color 0.15s ease',
  },
};
