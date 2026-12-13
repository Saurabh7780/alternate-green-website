import React, { useState } from 'react';
import {
  ChevronDown,
  Play,
  Copy,
  Check,
  Eye,
  EyeOff,
  Plus,
  Square,
  Circle,
  Type,
  Box,
  PenTool,
  MousePointer,
  Menu,
  X as CloseIcon,
  X,
} from 'lucide-react';
import Solwens3DScene from './Solwens3DScene';
import SolwensSecondaryScene from './SolwensSecondaryScene';

export default function SolwensHero() {
  const [copied, setCopied] = useState(false);
  const [codeHidden, setCodeHidden] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [panelClosed, setPanelClosed] = useState(false);

  const codeSnippet = `<iframe src='https://my.solwens.designcubeaxis\nwebsiteupdatedinprod-c7eb2ea95c5e22c58b14b5333ee86583/'\n'frameborder='0' width='100%' height='100%'></iframe>`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeSnippet).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section className="solwens-hero-section" style={styles.wrapper}>
      {/* Outer subtle glow atmosphere */}
      <div style={styles.outerAtmosphere} />

      {/* Main Solwens Website Canvas Container */}
      <div className="solwens-hero-canvas" style={styles.canvas}>
        {/* Ambient Purple & Colored Glows */}
        <div style={styles.ambientPurpleGlow} />
        <div style={styles.ambientTopRightGlow} />
        <div style={styles.ambientBottomGlow} />

        {/* ---------------- 1. TOP NAVIGATION ---------------- */}
        <header style={styles.header}>
          {/* Brand Logo & Name */}
          <a href="#solwens" style={styles.brandLink}>
            <div style={styles.logoCube}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" fill="#101014" />
                <path d="M12 2L21 7L12 12L3 7L12 2Z" fill="#2d2d38" />
                <path d="M12 12V22L3 17V7L12 12Z" fill="#181820" />
                <path d="M12 12L21 7V17L12 22V12Z" fill="#0d0d12" />
              </svg>
            </div>
            <span style={styles.brandName}>Solwens.io</span>
          </a>

          {/* Center Navigation Pill */}
          <nav style={styles.centerNav}>
            <a href="#home" style={styles.navHomePill}>
              Home
            </a>
            <div style={styles.navDropdownItem}>
              <span>Features</span>
              <ChevronDown size={14} style={{ opacity: 0.6 }} />
            </div>
            <a href="#resources" style={styles.navLink}>
              Resources
            </a>
            <div style={styles.navDropdownItem}>
              <span>Examples</span>
              <ChevronDown size={14} style={{ opacity: 0.6 }} />
            </div>
            <a href="#pricing" style={styles.navLink}>
              Pricing
            </a>
          </nav>

          {/* Right Action Button */}
          <div style={styles.headerRight}>
            <button style={styles.launchBtn}>
              Launch App
            </button>
          </div>
        </header>

        {/* ---------------- 2. MAIN HERO BODY ---------------- */}
        <div style={styles.heroBody}>
          {/* Left Text & CTA Column */}
          <div style={styles.leftCol}>
            {/* Top Badge */}
            <div style={styles.badgeRow}>
              <div style={styles.badgeCircle}>
                <div style={styles.badgeCircleInner} />
              </div>
              <span style={styles.badgeText}>Productive Sales Pipelines</span>
            </div>

            {/* Oversized Headline */}
            <h1 style={styles.headline}>
              Where ideas<br />
              become matter
            </h1>

            {/* Supporting Description */}
            <p style={styles.description}>
              3D-editor platform for creating, modeling,<br />
              visualizing, and editing your projects
            </p>

            {/* Action Buttons */}
            <div style={styles.btnRow}>
              <button style={styles.primaryBtn}>
                Get Started For Free
              </button>

              <button
                style={styles.secondaryBtn}
                onClick={() => setVideoModalOpen(true)}
              >
                <div style={styles.playIconCircle}>
                  <Play size={13} fill="#101014" color="#101014" style={{ marginLeft: 2 }} />
                </div>
                <span>Watch Video</span>
              </button>
            </div>
          </div>

          {/* Right 3D Visual & Interactive Overlays Column */}
          <div style={styles.rightCol}>
            {/* Three.js Interactive 3D Canvas */}
            <div style={styles.sceneContainer}>
              <Solwens3DScene />
            </div>

            {/* Front Glass Annotations */}
            <div style={styles.glassLabelTop}>3D MODEL</div>
            <div style={styles.glassLabelCenter}>
              <div style={styles.glassLabelCenterUA}>UA25</div>
              <div style={styles.glassLabelCenterFraction}>3/8</div>
            </div>
            <div style={styles.glassLabelBottom}>
              <div style={{ fontWeight: 600, letterSpacing: '0.04em' }}>TOPOLOGY OBJECT</div>
              <div style={{ opacity: 0.85, marginTop: 2 }}>Polygon Mesh • Clean Geometry</div>
              <div style={{ opacity: 0.75 }}>Format: OBJ • Units: mm</div>
            </div>

            {/* Floating 3D Editor Toolbar (Above Cube, tilted) */}
            <div style={styles.floatingToolbar}>
              {/* Yellow Plus Button */}
              <button style={styles.tbYellowBtn} title="Add New">
                <Plus size={15} color="#000000" strokeWidth={3} />
              </button>

              {/* Editing Tools */}
              <div style={styles.tbToolGroup}>
                <button style={styles.tbIconBtn} title="Select/Rect">
                  <Square size={14} />
                </button>
                <button style={styles.tbIconBtn} title="Circle">
                  <Circle size={14} />
                </button>
                <button style={styles.tbIconBtn} title="Text">
                  <Type size={14} />
                </button>
                <button style={styles.tbIconBtn} title="3D Cube">
                  <Box size={14} />
                </button>
                <button style={styles.tbIconBtn} title="Pen">
                  <PenTool size={14} />
                </button>
                {/* Pink Cursor Badge */}
                <div style={styles.tbPinkCursor} title="Pointer">
                  <MousePointer size={12} fill="#ffffff" color="#ffffff" />
                </div>
              </div>

              <div style={styles.tbDivider} />

              {/* Menu icon */}
              <button style={styles.tbIconBtn} title="Menu">
                <Menu size={14} />
              </button>

              {/* Zoom */}
              <span style={styles.tbZoom}>100%</span>

              {/* Export Button */}
              <button style={styles.tbExportBtn}>Export</button>

              {/* Far Right Yellow Action Button */}
              <button style={styles.tbYellowActionBtn} title="Play/Execute">
                <Play size={12} fill="#000000" color="#000000" />
              </button>
            </div>

            {/* Floating Yellow Collaboration Label: Ann Designer */}
            <div style={styles.collabAnn}>
              <div style={styles.cursorArrowDown}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#eab308">
                  <path d="M4 0l16 12-7 2-3 8z" />
                </svg>
              </div>
              <span style={styles.collabAnnText}>Ann Designer</span>
            </div>

            {/* Floating Material Settings Panel (Overlapping left of cube) */}
            {!panelClosed && (
              <div style={styles.materialPanel}>
                <div style={styles.matHeader}>
                  <span style={styles.matTitle}>Texture Material</span>
                  <button
                    onClick={() => setPanelClosed(true)}
                    style={styles.matCloseBtn}
                  >
                    <CloseIcon size={12} />
                  </button>
                </div>

                {/* Dropdown */}
                <div style={styles.matDropdown}>
                  <span>Pulse Plastic Material</span>
                  <ChevronDown size={13} style={{ opacity: 0.6 }} />
                </div>

                {/* Material Preview Thumbnail */}
                <div style={styles.matPreviewContainer}>
                  <div style={styles.matPreviewGradient} />
                </div>

                {/* Color Row */}
                <div style={styles.matRow}>
                  <span style={styles.matLabel}>Color</span>
                  <div style={styles.matRowRight}>
                    <div style={styles.colorSwatch} />
                    <span style={styles.matValue}>60%</span>
                    <Eye size={12} style={{ opacity: 0.7, marginLeft: 4 }} />
                  </div>
                </div>

                {/* Material Row */}
                <div style={styles.matRow}>
                  <span style={styles.matLabel}>Material</span>
                  <div style={styles.matRowRight}>
                    <span style={styles.matValue}>100%</span>
                    <button style={styles.matAddBtn}>
                      <Plus size={11} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Floating Code Panel (Lower right in front of cube) */}
            {!codeHidden ? (
              <div style={styles.codePanel}>
                <div style={styles.codeSnippetBox}>
                  <pre style={styles.codeText}>
                    <span style={{ color: '#ec4899' }}>&lt;iframe</span>{' '}
                    <span style={{ color: '#38bdf8' }}>src=</span>
                    <span style={{ color: '#a7f3d0' }}>
                      'https://my.solwens.designcubeaxis
                    </span>
                    {'\n'}
                    <span style={{ color: '#a7f3d0' }}>
                      websiteupdatedinprod-c7eb2ea95c5e22c58b14b5333ee86583/'
                    </span>
                    {'\n'}
                    <span style={{ color: '#38bdf8' }}>'frameborder=</span>
                    <span style={{ color: '#fef08a' }}>'0'</span>{' '}
                    <span style={{ color: '#38bdf8' }}>width=</span>
                    <span style={{ color: '#fef08a' }}>'100%'</span>{' '}
                    <span style={{ color: '#38bdf8' }}>height=</span>
                    <span style={{ color: '#fef08a' }}>'100%'</span>
                    <span style={{ color: '#ec4899' }}>&gt;&lt;/iframe&gt;</span>
                  </pre>
                </div>

                {/* Action buttons */}
                <div style={styles.codeBtnRow}>
                  <button onClick={handleCopyCode} style={styles.copyBtn}>
                    {copied ? (
                      <>
                        <Check size={13} color="#22c55e" />
                        <span style={{ color: '#22c55e' }}>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setCodeHidden(true)}
                    style={styles.hideBtn}
                  >
                    <EyeOff size={13} />
                    <span>Hide Code</span>
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setCodeHidden(false)}
                style={styles.showCodePill}
              >
                <Eye size={13} />
                <span>Show Code</span>
              </button>
            )}

            {/* Floating Pink Collaboration Label: Jeremy Developer */}
            <div style={styles.collabJeremy}>
              <div style={styles.cursorArrowUp}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#f43f5e">
                  <path d="M0 0l16 12-7 2-3 8z" />
                </svg>
              </div>
              <span style={styles.collabJeremyText}>Jeremy Developer</span>
            </div>

            {/* Floating Small Badges: Cube Icon Badge & Webflow Badge */}
            <div style={styles.badgeCubeIcon} title="3D Engine">
              <Box size={14} color="#ffffff" />
            </div>
            <div style={styles.badgeWebflow} title="Webflow Certified">
              <span style={{ fontWeight: 800, fontSize: 13, color: '#ffffff' }}>W</span>
            </div>
          </div>
        </div>

        {/* ---------------- 3. BOTTOM ELEMENTS ---------------- */}
        {/* Secondary Yellow-Green 3D Object (Cropped at bottom boundary) */}
        <div style={styles.secondary3DBox}>
          <div style={styles.secondaryCanvasWrapper}>
            <SolwensSecondaryScene />
          </div>
          {/* Glass annotations for the small green cube */}
          <div style={styles.secGlassTop}>3D MODEL</div>
          <div style={styles.secGlassBottom}>
            <div style={{ fontWeight: 600 }}>TOPOLOGY OBJECT</div>
            <div style={{ opacity: 0.8 }}>Format: OBJ • Units: mm</div>
          </div>
          <div style={styles.secGlassRight}>
            <div style={{ fontWeight: 700, fontSize: 13 }}>YM92</div>
            <div style={{ opacity: 0.8 }}>5/8</div>
          </div>
        </div>

        {/* Social Icons (Bottom-Left inside canvas) */}
        <div style={styles.socialRow}>
          <a href="#twitter" style={styles.socialIcon} aria-label="X Twitter">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a href="#discord" style={styles.socialIcon} aria-label="Discord">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
          </a>
          <a href="#github" style={styles.socialIcon} aria-label="GitHub">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
        </div>

        {/* Scroll For More Indicator (Bottom-Center) */}
        <div style={styles.scrollIndicator}>
          <span style={styles.scrollText}>Scroll For More</span>
          <div style={styles.mousePill}>
            <div style={styles.mouseWheel} />
          </div>
        </div>
      </div>

      {/* ---------------- 4. VIDEO MODAL ---------------- */}
      {videoModalOpen && (
        <div style={styles.modalOverlay} onClick={() => setVideoModalOpen(false)}>
          <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Solwens 3D Platform Overview</h3>
              <button
                onClick={() => setVideoModalOpen(false)}
                style={styles.modalCloseBtn}
              >
                <X size={18} />
              </button>
            </div>
            <div style={styles.modalVideoContainer}>
              <div style={styles.videoMockPlayer}>
                <div style={styles.mockPlayLarge}>
                  <Play size={36} fill="#ffffff" color="#ffffff" style={{ marginLeft: 4 }} />
                </div>
                <div style={styles.mockVideoInfo}>
                  Experience next-generation 3D spatial modeling in the browser
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ---------------- STYLES ----------------
const styles = {
  wrapper: {
    width: '100%',
    padding: '24px 0 40px 0',
    backgroundColor: '#E9E9F5',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    boxSizing: 'border-box',
    fontFamily:
      '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  outerAtmosphere: {
    position: 'absolute',
    inset: 0,
    background:
      'radial-gradient(ellipse at 50% 25%, rgba(220, 208, 255, 0.45) 0%, rgba(233, 233, 245, 0) 75%)',
    pointerEvents: 'none',
  },
  canvas: {
    width: '94%',
    maxWidth: '1440px',
    minHeight: '790px',
    backgroundColor: '#F6F5FA',
    borderRadius: '24px',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 24px 60px -15px rgba(100, 85, 150, 0.12)',
    border: '1px solid rgba(255, 255, 255, 0.85)',
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
  },
  ambientPurpleGlow: {
    position: 'absolute',
    top: '12%',
    right: '8%',
    width: '680px',
    height: '680px',
    background:
      'radial-gradient(circle, rgba(168, 85, 247, 0.28) 0%, rgba(139, 92, 246, 0.12) 42%, rgba(246, 245, 250, 0) 70%)',
    pointerEvents: 'none',
    zIndex: 1,
    filter: 'blur(35px)',
  },
  ambientTopRightGlow: {
    position: 'absolute',
    top: '-8%',
    right: '-5%',
    width: '450px',
    height: '450px',
    background:
      'radial-gradient(circle, rgba(236, 72, 153, 0.14) 0%, rgba(246, 245, 250, 0) 65%)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  ambientBottomGlow: {
    position: 'absolute',
    bottom: '-12%',
    left: '18%',
    width: '450px',
    height: '450px',
    background:
      'radial-gradient(circle, rgba(163, 230, 53, 0.18) 0%, rgba(246, 245, 250, 0) 65%)',
    pointerEvents: 'none',
    zIndex: 1,
  },

  /* HEADER */
  header: {
    width: '100%',
    padding: '24px 48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    zIndex: 30,
    boxSizing: 'border-box',
  },
  brandLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    color: '#101014',
  },
  logoCube: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: '20px',
    fontWeight: '700',
    letterSpacing: '-0.02em',
    color: '#101014',
  },
  centerNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'rgba(255, 255, 255, 0.65)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    padding: '4px 6px',
    borderRadius: '9999px',
    border: '1px solid rgba(255, 255, 255, 0.85)',
    boxShadow: '0 4px 18px rgba(0, 0, 0, 0.03)',
  },
  navHomePill: {
    backgroundColor: '#ffffff',
    color: '#101014',
    padding: '8px 18px',
    borderRadius: '9999px',
    fontSize: '14px',
    fontWeight: '500',
    textDecoration: 'none',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
    border: '1px solid rgba(251, 191, 136, 0.45)',
    transition: 'transform 0.15s ease',
  },
  navDropdownItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '8px 14px',
    color: '#62616B',
    fontSize: '14px',
    fontWeight: '400',
    cursor: 'pointer',
    transition: 'color 0.15s ease',
  },
  navLink: {
    padding: '8px 14px',
    color: '#62616B',
    fontSize: '14px',
    fontWeight: '400',
    textDecoration: 'none',
    transition: 'color 0.15s ease',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
  },
  launchBtn: {
    backgroundColor: '#ffffff',
    color: '#101014',
    fontSize: '14px',
    fontWeight: '500',
    padding: '10px 22px',
    borderRadius: '9999px',
    border: '1px solid rgba(251, 191, 136, 0.55)',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.03)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },

  /* HERO BODY */
  heroBody: {
    display: 'flex',
    flex: 1,
    position: 'relative',
    padding: '10px 48px 100px 48px',
    boxSizing: 'border-box',
    zIndex: 10,
  },
  leftCol: {
    width: '44%',
    maxWidth: '520px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    zIndex: 25,
    paddingTop: '10px',
  },
  badgeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '9px',
    marginBottom: '24px',
  },
  badgeCircle: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    border: '1.5px solid #8b5cf6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeCircleInner: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#8b5cf6',
  },
  badgeText: {
    fontSize: '16.5px',
    color: '#62616B',
    fontWeight: '400',
    letterSpacing: '-0.01em',
  },
  headline: {
    fontSize: 'clamp(50px, 5.1vw, 82px)',
    fontWeight: '300',
    lineHeight: '0.98',
    letterSpacing: '-0.035em',
    color: '#101014',
    margin: '0 0 24px 0',
  },
  description: {
    fontSize: '16.5px',
    color: '#62616B',
    lineHeight: '1.48',
    maxWidth: '430px',
    margin: '0 0 34px 0',
  },
  btnRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    backgroundColor: '#0c0b10',
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: '500',
    minWidth: '205px',
    height: '52px',
    borderRadius: '12px',
    border: '1px solid rgba(168, 85, 247, 0.45)',
    boxShadow: '0 8px 24px rgba(12, 11, 16, 0.22)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 24px',
    whiteSpace: 'nowrap',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  secondaryBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    color: '#101014',
    fontSize: '15px',
    fontWeight: '500',
    minWidth: '190px',
    height: '52px',
    borderRadius: '12px',
    border: '1px solid rgba(251, 191, 136, 0.7)',
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.04)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 24px',
    whiteSpace: 'nowrap',
    gap: '10px',
    transition: 'transform 0.2s ease',
  },
  playIconCircle: {
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    backgroundColor: 'transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* RIGHT 3D & FLOATING PANELS */
  rightCol: {
    flex: 1,
    position: 'relative',
    minHeight: '580px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sceneContainer: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    inset: 0,
    zIndex: 5,
  },

  /* GLASS ANNOTATIONS */
  glassLabelTop: {
    position: 'absolute',
    top: '13%',
    left: '26%',
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.12em',
    color: 'rgba(255, 255, 255, 0.75)',
    zIndex: 6,
    pointerEvents: 'none',
    textShadow: '0 2px 8px rgba(0,0,0,0.25)',
  },
  glassLabelCenter: {
    position: 'absolute',
    top: '36%',
    right: '25%',
    zIndex: 6,
    pointerEvents: 'none',
    textAlign: 'left',
  },
  glassLabelCenterUA: {
    fontSize: '36px',
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.92)',
    letterSpacing: '-0.02em',
    lineHeight: '1.05',
    textShadow: '0 2px 14px rgba(0,0,0,0.3)',
  },
  glassLabelCenterFraction: {
    fontSize: '36px',
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.92)',
    letterSpacing: '-0.02em',
    lineHeight: '1.05',
    textShadow: '0 2px 14px rgba(0,0,0,0.3)',
  },
  glassLabelBottom: {
    position: 'absolute',
    bottom: '22%',
    left: '30%',
    fontSize: '10.5px',
    color: 'rgba(255, 255, 255, 0.75)',
    zIndex: 6,
    pointerEvents: 'none',
    lineHeight: '1.45',
    textShadow: '0 2px 8px rgba(0,0,0,0.3)',
  },

  /* FLOATING EDITOR TOOLBAR */
  floatingToolbar: {
    position: 'absolute',
    top: '2%',
    right: '6%',
    backgroundColor: '#09090c',
    borderRadius: '14px',
    padding: '6px 8px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 20px 45px rgba(0, 0, 0, 0.35)',
    transform: 'rotate(-2.5deg)',
    zIndex: 25,
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  tbYellowBtn: {
    backgroundColor: '#dfff19',
    width: '28px',
    height: '28px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    cursor: 'pointer',
  },
  tbToolGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  tbIconBtn: {
    background: 'transparent',
    border: 'none',
    color: '#a1a1aa',
    padding: '4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4px',
  },
  tbPinkCursor: {
    backgroundColor: '#ec4899',
    width: '24px',
    height: '24px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  tbDivider: {
    width: '1px',
    height: '18px',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  tbZoom: {
    color: '#ffffff',
    fontSize: '12px',
    fontWeight: '500',
    padding: '0 4px',
  },
  tbExportBtn: {
    backgroundColor: '#ffffff',
    color: '#09090c',
    fontSize: '11.5px',
    fontWeight: '600',
    padding: '5px 12px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
  },
  tbYellowActionBtn: {
    backgroundColor: '#dfff19',
    width: '26px',
    height: '26px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    cursor: 'pointer',
  },

  /* COLLABORATION LABELS */
  collabAnn: {
    position: 'absolute',
    top: '15%',
    left: '12%',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    zIndex: 22,
  },
  cursorArrowDown: {
    display: 'flex',
  },
  collabAnnText: {
    backgroundColor: '#fef08a',
    color: '#000000',
    fontSize: '11px',
    fontWeight: '600',
    padding: '3px 8px',
    borderRadius: '9999px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
  },
  collabJeremy: {
    position: 'absolute',
    bottom: '2%',
    right: '4%',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    zIndex: 22,
  },
  cursorArrowUp: {
    display: 'flex',
  },
  collabJeremyText: {
    backgroundColor: '#fecdd3',
    color: '#881337',
    fontSize: '11px',
    fontWeight: '600',
    padding: '3px 10px',
    borderRadius: '9999px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  },

  /* FLOATING MATERIAL PANEL */
  materialPanel: {
    position: 'absolute',
    top: '36%',
    left: '3%',
    width: '185px',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.95)',
    boxShadow: '0 20px 45px rgba(60, 40, 110, 0.12)',
    padding: '12px 14px',
    zIndex: 20,
    transform: 'rotate(1.5deg)',
  },
  matHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  matTitle: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#101014',
  },
  matCloseBtn: {
    background: 'none',
    border: 'none',
    color: '#9ca3af',
    cursor: 'pointer',
    padding: 0,
    display: 'flex',
  },
  matDropdown: {
    backgroundColor: 'rgba(240, 240, 248, 0.75)',
    borderRadius: '8px',
    padding: '5px 8px',
    fontSize: '10px',
    color: '#374151',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '10px',
  },
  matPreviewContainer: {
    width: '100%',
    height: '62px',
    borderRadius: '8px',
    overflow: 'hidden',
    backgroundColor: '#18181b',
    marginBottom: '10px',
  },
  matPreviewGradient: {
    width: '100%',
    height: '100%',
    background:
      'radial-gradient(circle at 40% 40%, #71717a 0%, #27272a 45%, #09090b 100%)',
  },
  matRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '6px',
  },
  matLabel: {
    fontSize: '10.5px',
    color: '#6b7280',
    fontWeight: '500',
  },
  matRowRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  },
  colorSwatch: {
    width: '15px',
    height: '15px',
    borderRadius: '4px',
    backgroundColor: '#9333ea',
    border: '1px solid rgba(0,0,0,0.1)',
  },
  matValue: {
    fontSize: '10.5px',
    fontWeight: '600',
    color: '#111827',
  },
  matAddBtn: {
    width: '16px',
    height: '16px',
    borderRadius: '4px',
    backgroundColor: '#e5e7eb',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },

  /* FLOATING CODE PANEL */
  codePanel: {
    position: 'absolute',
    bottom: '9%',
    right: '3%',
    width: '320px',
    backgroundColor: '#0a0a0e',
    borderRadius: '14px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 24px 50px rgba(0, 0, 0, 0.42)',
    padding: '12px 14px',
    zIndex: 22,
    transform: 'rotate(-1.5deg)',
  },
  codeSnippetBox: {
    overflowX: 'auto',
    marginBottom: '10px',
  },
  codeText: {
    margin: 0,
    fontFamily:
      '"SF Mono", Menlo, Consolas, Monaco, "Courier New", monospace',
    fontSize: '10.5px',
    lineHeight: '1.45',
    color: '#f8fafc',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-all',
  },
  codeBtnRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    paddingTop: '8px',
  },
  copyBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    color: '#ffffff',
    fontSize: '11px',
    fontWeight: '500',
    padding: '6px 10px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    transition: 'background 0.15s ease',
  },
  hideBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    color: '#94a3b8',
    fontSize: '11px',
    fontWeight: '500',
    padding: '6px 10px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.04)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  },
  showCodePill: {
    position: 'absolute',
    bottom: '10%',
    right: '6%',
    backgroundColor: '#0a0a0e',
    color: '#ffffff',
    fontSize: '11.5px',
    fontWeight: '500',
    padding: '6px 14px',
    borderRadius: '9999px',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    zIndex: 22,
  },

  /* SMALL BADGES */
  badgeCubeIcon: {
    position: 'absolute',
    bottom: '16%',
    left: '28%',
    width: '30px',
    height: '30px',
    borderRadius: '8px',
    backgroundColor: '#0f0e14',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.35)',
    zIndex: 20,
  },
  badgeWebflow: {
    position: 'absolute',
    bottom: '9%',
    left: '36%',
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    backgroundColor: '#0f0e14',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.35)',
    zIndex: 20,
  },

  /* BOTTOM ELEMENTS */
  secondary3DBox: {
    position: 'absolute',
    bottom: '-120px',
    left: '21%',
    width: '300px',
    height: '300px',
    pointerEvents: 'none',
    zIndex: 8,
  },
  secondaryCanvasWrapper: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  secGlassTop: {
    position: 'absolute',
    top: '32%',
    left: '8%',
    fontSize: '10px',
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.7)',
    letterSpacing: '0.08em',
  },
  secGlassBottom: {
    position: 'absolute',
    bottom: '22%',
    left: '26%',
    fontSize: '9px',
    color: 'rgba(255, 255, 255, 0.75)',
    lineHeight: '1.3',
  },
  secGlassRight: {
    position: 'absolute',
    top: '42%',
    right: '10%',
    fontSize: '10px',
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'right',
  },
  socialRow: {
    position: 'absolute',
    bottom: '24px',
    left: '48px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    zIndex: 25,
  },
  socialIcon: {
    color: '#71707d',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    transition: 'color 0.15s ease, transform 0.15s ease',
  },
  scrollIndicator: {
    position: 'absolute',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    zIndex: 25,
    pointerEvents: 'none',
  },
  scrollText: {
    fontSize: '11.5px',
    fontWeight: '500',
    color: '#62616B',
    letterSpacing: '-0.01em',
  },
  mousePill: {
    width: '14px',
    height: '22px',
    borderRadius: '8px',
    border: '1.5px solid #8c8b98',
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '3px',
    boxSizing: 'border-box',
  },
  mouseWheel: {
    width: '2px',
    height: '5px',
    backgroundColor: '#8c8b98',
    borderRadius: '1px',
    animation: 'solwensScrollBounce 1.5s infinite ease-in-out',
  },

  /* VIDEO MODAL */
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    padding: '20px',
  },
  modalCard: {
    backgroundColor: '#101014',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 30px 80px rgba(0, 0, 0, 0.6)',
    width: '100%',
    maxWidth: '780px',
    overflow: 'hidden',
  },
  modalHeader: {
    padding: '18px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  },
  modalTitle: {
    fontSize: '17px',
    fontWeight: '600',
    color: '#ffffff',
    margin: 0,
  },
  modalCloseBtn: {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '6px',
    display: 'flex',
  },
  modalVideoContainer: {
    padding: '24px',
  },
  videoMockPlayer: {
    width: '100%',
    height: '380px',
    borderRadius: '12px',
    backgroundColor: '#181822',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    background:
      'radial-gradient(ellipse at 50% 50%, #2e1065 0%, #110d24 70%, #080612 100%)',
    border: '1px solid rgba(168, 85, 247, 0.25)',
  },
  mockPlayLarge: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    backgroundColor: 'rgba(168, 85, 247, 0.85)',
    boxShadow: '0 0 35px rgba(168, 85, 247, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    marginBottom: '16px',
  },
  mockVideoInfo: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: '14px',
    fontWeight: '400',
  },
};
