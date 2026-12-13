# Frontend Protection & Preservation Report
**Project:** Alternate Green — Backend Integration Audit  
**Architect:** Senior Software Architect (React 19 / PHP REST / Hostinger Architecture)  
**Date:** October 2026  
**Status:** Baseline Established — Strict Frontend Freeze Active  

---

## 1. Executive Summary & Non-Negotiable Contract

The Alternate Green public web platform is an advanced, high-performance **React 19 (v19.2.8)** and **Vite 8 (v8.3.4)** Single Page Application (SPA). It integrates **Three.js (v0.186.1)** WebGL rendering, **Framer Motion (v14.1.0)** physics-based animations, **Lucide React (v1.54.0)** typography iconography, and an extensive custom **Vanilla CSS** design system with zero external UI framework dependencies.

### The Non-Negotiable Protection Mandate
To ensure zero regressions, the following strict architectural rules are in effect:
1. **Zero Visual or Layout Changes:** No redesign, rewriting, re-theming, or alteration of margins, paddings, colors, responsive breakpoints, or animations.
2. **Zero Route Disruption:** All 18 existing routes and aliases defined in `App.jsx` must remain preserved at their current URLs.
3. **Zero Component Deletion or Relocation:** Existing components must remain in their established directory hierarchy (`src/components/`, `src/components/earthood/`, `src/pages/`).
4. **Preserved Fallback Mechanism:** Any data fetched from the future PHP/MySQL backend must utilize a non-blocking fallback to current bundled datasets, ensuring that if the API is offline or undergoing maintenance, the frontend continues to render without error.

---

## 2. Inventory of Protected Frontend Assets

Every file listed below is classified as **IMMUTABLE** during the backend integration phase:

### 2.1 Core Application & Styles
* `src/App.jsx` — Route definitions, scroll-to-top handler, navigation architecture.
* `src/main.jsx` — React 19 root mounting with StrictMode.
* `src/index.css` — Core design tokens (`--green-deep`, `--green-dark`, `--green-primary`, `--green-accent`, `--page-bg`, etc.), responsive utilities, typography rules.
* `src/App.css` — Supplementary component styles.
* `index.html` — Base HTML structure, Google Fonts preconnect (`Outfit`, `Inter`), baseline metadata.
* `public/.htaccess` — Apache rewrite rules for SPA client-side routing on Hostinger.

### 2.2 3D Graphics & Canvas Engines
* `src/components/Solwens3DScene.jsx` — Three.js WebGL canvas, custom physical materials, multi-point studio lighting, interactive rendering.
* `src/components/SolwensSecondaryScene.jsx` — Secondary WebGL canvas animation.
* `src/components/VoiceVisualization3D.jsx` — Three.js procedural audio/voice geometry.
* `src/components/VoiceVisualization.jsx` — 2D canvas procedural wave visualization.
* `src/components/SolwensHero.jsx` — Hero composition integrating the 3D scene.

### 2.3 Structural Layout & Navigation
* `src/components/earthood/EarthoodHeader.jsx` — Translucent sticky navigation pill, mobile drawer, multi-tier dropdown menus, active link indicators.
* `src/components/earthood/EarthoodFooter.jsx` — Multi-column footer with service directories, corporate links, regulatory pill, copyright.
* `src/components/earthood/EarthoodFinalCTA.jsx` — Universal conversion section with radial glow and trust badges.
* `src/components/NavigationBar.jsx` — Alternative navigation shell.
* `src/components/Footer.jsx` — Baseline footer component.
* `src/components/PageShell.jsx` — General layout wrapper.

### 2.4 All 41 Showcase & Thematic Sections (`src/components/earthood/`)
* `AccreditationsSection.jsx`
* `AgriculturalSuccessSection.jsx`
* `AtacamaClimateSection.jsx`
* `CompanyIntroSection.jsx`
* `CompanyServiceBenefitsSection.jsx`
* `DarkEcoPackagingHero.jsx`
* `EarthlinkHomeSection.jsx`
* `EarthoodFinalCTA.jsx`
* `EarthoodFooter.jsx`
* `EarthoodHeader.jsx`
* `EarthscoopHomeSection.jsx`
* `EcoCraftSustainabilitySection.jsx`
* `EcoProtectionRecyclingSection.jsx`
* `EcologicalChallengesSection.jsx`
* `EnvironmentalCampaignSection.jsx`
* `EnvironmentalEventsSection.jsx`
* `FeaturedProjectsSection.jsx`
* `FinFlowSolutionsBento.jsx`
* `FinFlowTestimonialSection.jsx`
* `GlobalEnergyTransitionSection.jsx`
* `GreenWorldCampaignHero.jsx`
* `GreenWorldEventsDanube.jsx`
* `GreenWorldGetInvolved.jsx`
* `HowDoWeWorkSection.jsx`
* `ImpactGlobalSection.jsx`
* `LegalSolutionsShowcase.jsx`
* `MeetTeamHomeSection.jsx`
* `MilestonesSection.jsx`
* `OrangeWasteRightPlaceSection.jsx`
* `OurServicesHomeSection.jsx`
* `ParadiseFishingShowcaseSection.jsx`
* `QuiltHeatCoolSection.jsx`
* `ScrapRecyclingLandingSection.jsx`
* `SkyvantaDroneShowcase.jsx`
* `SolarSolutionsSection.jsx`
* `SunlightWindHeroSection.jsx`
* `SuperfoodFeaturesShowcaseSection.jsx`
* `TeamJourneyBentoSection.jsx`
* `TechnologyImpactSection.jsx`
* `VerificationRoadmapSection.jsx`
* `WhyChooseUsSection.jsx`

### 2.5 All 18 Application Pages (`src/pages/`)
* `HomePage.jsx`
* `AboutPage.jsx`
* `ServicesPage.jsx`
* `ServiceClimateCarbonPage.jsx`
* `ServiceESGPage.jsx`
* `ServiceNetZeroPage.jsx`
* `ServiceAgriculturePage.jsx`
* `ServiceCarbonCreditsPage.jsx`
* `ServiceDueDiligencePage.jsx`
* `ServiceEnergyAuditsPage.jsx`
* `ProjectsPage.jsx`
* `AccreditationsPage.jsx`
* `TeamPage.jsx`
* `InsightsPage.jsx`
* `InsightDetailPage.jsx`
* `ContactPage.jsx`
* `EarthlinkPage.jsx`
* `CareersPage.jsx`

---

## 3. Strict Permitted Exceptions for Future Integration Phase

When backend integration is executed in future phases, modifications to frontend files will be restricted strictly to **data fetching hooks and form submissions**. 

| Component / File | Current State | Permitted Future Exception | Forbidden Actions |
| :--- | :--- | :--- | :--- |
| `src/data/articlesData.js` | Contains `articlesData` array + `getArticleBySlug` with existing `/api/articles.php?slug=...` fetch. | Maintain existing fallback; ensure returned API data matches the expected schema keys. | Do not remove fallback data; do not alter helper function signatures. |
| `src/pages/InsightsPage.jsx` | Contains local articles state + existing `fetch('/api/articles.php')` hook. Newsletter simulation. | Connect `handleNewsletterSubmit` to `POST /api/newsletter.php`. | Do not change layout, topic categories, search bar behavior, or cards. |
| `src/pages/ProjectsPage.jsx` | Hardcoded `allProjects` array inside component. | Introduce `useEffect` with `fetch('/api/projects.php')` with fallback to `allProjects`. | Do not alter grid styles, category filter buttons, or project card DOM structure. |
| `src/pages/TeamPage.jsx` & `MeetTeamHomeSection.jsx` | Hardcoded arrays for leadership and technical committees. | Introduce `useEffect` with `fetch('/api/team.php')` with fallback to current arrays. | Do not alter image card dimensions, typography, or badge styling. |
| `src/pages/CareersPage.jsx` | Hardcoded `openings` array with `mailto:` link. | Introduce `useEffect` with `fetch('/api/careers.php')` with fallback to current openings. | Do not alter opening cards or tag aesthetics. |
| `src/components/earthood/AtacamaClimateSection.jsx` | Client-side `handleSubscribe` state timeout. | Connect `handleSubscribe` to `POST /api/newsletter.php`. | Do not touch lime theme, radar animation, or input styling. |
| Contact Form Integration (`ContactPage.jsx` / `EarthoodFinalCTA.jsx`) | Static presentation linking to `/contact` / mailto. | Optional introduction of an inquiry modal or form wired to `POST /api/contact.php`. | Must use identical button styling, fonts, and alert styles. |

---

## 4. Baseline Verification & Health Check

### 4.1 Production Build Verification
The build pipeline was executed and validated:
```bash
npm run build
```
* **Vite Version:** 8.3.4
* **Build Result:** `Exit code 0` (SUCCESS)
* **Modules Transformed:** 2,380 modules in 8.20 seconds
* **Output Artifacts:**
  - `dist/index.html` (1.00 kB)
  - `dist/assets/index-CwFhnpQu.css` (7.24 kB)
  - `dist/assets/index-DduA_Ln_.js` (1,383.11 kB)

### 4.2 Runtime Browser Verification
The application was launched on `http://localhost:5173/` and verified across key routes using autonomous browser instrumentation:
* **Route `/` (Homepage):**
  - Title: `Alternate Green — Building a More Sustainable Future Through Verified Climate Action`
  - Sticky navigation header, 3D Canvas visual elements, and multi-tier sections render smoothly.
* **Route `/insights` (Editorial Hub):**
  - Title, search input, topic category filters, featured article hero, and 6-card grid render as designed.
* **Route `/insights/nature-based-solutions-healthier-planet` (Detail View):**
  - Dynamic SEO title: `The Rise of Nature-Based Solutions for a Healthier Planet | Alternate Green`
  - Dynamic meta tags (`og:title`, `og:image`, `canonical`), reading progress indicator, and Table of Contents fully functional.
* **Console Logs:** Clean. No React runtime errors, no CSS layout shifts, no broken asset references. (Benign deprecation notice: `THREE.Clock` marked for future migration to `THREE.Timer`).
