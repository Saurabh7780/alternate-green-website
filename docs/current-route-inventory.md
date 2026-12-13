# Current Route Inventory & Analysis
**Project:** Alternate Green — Public Web Platform  
**Architecture:** Single Page Application (SPA) via `react-router-dom` v7  
**Date:** October 2026  

---

## 1. Route Table & High-Level Summary

| # | Route Path | Alias / Alternate Paths | Component File | Type | Data Nature |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | `/` | — | `src/pages/HomePage.jsx` | Static Route | Multi-Section Composite |
| **2** | `/about` | — | `src/pages/AboutPage.jsx` | Static Route | Static + Showcase Sections |
| **3** | `/services` | — | `src/pages/ServicesPage.jsx` | Static Route | Hardcoded Array + FAQs |
| **4** | `/services/climate-change-carbon` | `/services/carbon-validation-verification` | `src/pages/ServiceClimateCarbonPage.jsx` | Static Route | Sector Specific Guide |
| **5** | `/services/esg-sustainability` | — | `src/pages/ServiceESGPage.jsx` | Static Route | Sector Specific Guide |
| **6** | `/services/net-zero-decarbonization` | — | `src/pages/ServiceNetZeroPage.jsx` | Static Route | Sector Specific Guide |
| **7** | `/services/agriculture-fpo` | — | `src/pages/ServiceAgriculturePage.jsx` | Static Route | Sector Specific Guide |
| **8** | `/services/carbon-credits` | — | `src/pages/ServiceCarbonCreditsPage.jsx` | Static Route | Sector Specific Guide |
| **9** | `/services/environmental-due-diligence` | — | `src/pages/ServiceDueDiligencePage.jsx` | Static Route | Sector Specific Guide |
| **10** | `/services/energy-audits` | — | `src/pages/ServiceEnergyAuditsPage.jsx` | Static Route | Sector Specific Guide |
| **11** | `/projects` | — | `src/pages/ProjectsPage.jsx` | Static Route | Filterable Hardcoded Array |
| **12** | `/accreditations` | — | `src/pages/AccreditationsPage.jsx` | Static Route | Static Scopes & Badges |
| **13** | `/team` | — | `src/pages/TeamPage.jsx` | Static Route | Hardcoded Committees + Leadership |
| **14** | `/insights` | — | `src/pages/InsightsPage.jsx` | Static Route | Dynamic State + API Ready |
| **15** | `/insights/:slug` | — | `src/pages/InsightDetailPage.jsx` | **Dynamic Route** | Parameterized via `:slug` + API Ready |
| **16** | `/contact` | `/contact-us` | `src/pages/ContactPage.jsx` | Static Route | Static Sections + Inquiries |
| **17** | `/earthlink` | — | `src/pages/EarthlinkPage.jsx` | Static Route | Product & Platform Showcase |
| **18** | `/careers` | — | `src/pages/CareersPage.jsx` | Static Route | Hardcoded Openings Array |
| **19** | `*` | — | `<Navigate to="/" replace />` | Catch-All | Redirect to `/` |

---

## 2. Detailed Route Specifications

### 2.1 Route: `/` (Home Page)
* **File:** `src/pages/HomePage.jsx`
* **Layout Shell:** Uses universal `EarthoodHeader` (sticky) and `EarthoodFooter`.
* **Primary Sections Rendered:**
  - `SpeakHero` (Preserved 3D Solwens composition, interactive WebGL, hero statistics)
  - `WhatWeDoSection` & `OurApproachSection`
  - GreenWorld Campaign Suite: `GreenWorldCampaignHero`, `GreenWorldEventsDanube`, `GreenWorldGetInvolved`
  - Assurance & Process Suite: `CompanyServiceBenefitsSection`, `TechnologyImpactSection`, `HowDoWeWorkSection`, `VerificationRoadmapSection`
  - Bento & Showcase Suite: `TeamJourneyBentoSection`, `SolarSolutionsSection`, `TestimonialsSection`, `EarthscoopHomeSection`
  - Circular Economy Suite: `DarkEcoPackagingHero`, `ScrapRecyclingLandingSection`, `OrangeWasteRightPlaceSection`, `QuiltHeatCoolSection`
  - Conversion: `EarthoodFinalCTA`
* **Data Sources:** In-component props, SVG assets, and static content structures.
* **SEO Metadata:** Inherits base title from `index.html`.

---

### 2.2 Route: `/insights` (Editorial & Article Catalogue)
* **File:** `src/pages/InsightsPage.jsx`
* **Layout Shell:** `EarthoodHeader`, Boxed Container (`1280px`), `EarthoodFinalCTA`, `EarthoodFooter`.
* **Dynamic Behavior:**
  - Category selector: `'All', 'Sustainability', 'Carbon Credits', 'Agriculture', 'Climate Action', 'Company News'`.
  - Search query filter across title, excerpt, and category.
  - Bookmark state stored in component state (`Set`).
  - Hero trending tags and topic tile shortcuts.
* **Backend Readiness:**
  - Already contains an active `useEffect` hook listening to `/api/articles.php`.
  - Gracefully falls back to 6 bundled articles if the endpoint is not yet mounted.
* **SEO Metadata:** Inherits base metadata.

---

### 2.3 Route: `/insights/:slug` (Article Detail Page)
* **File:** `src/pages/InsightDetailPage.jsx`
* **Route Parameter:** `:slug` extracted via `useParams()`.
* **Data Retrieval Flow:**
  - Executes `getArticleBySlug(slug)` from `src/data/articlesData.js`.
  - Dispatches `fetch('/api/articles.php?slug=' + slug)` with fallback to bundled array.
  - Manages 3 operational UI states: Loading skeleton, Error/Not Found screen, and Published Article view.
* **SEO & Dynamic Head Manipulation:**
  - Dynamically updates `document.title` to `${article.seoTitle}`.
  - Injects or updates `meta[name="description"]`.
  - Dynamically generates `link[rel="canonical"]`.
  - Dynamically updates `meta[property="og:title"]` and `meta[property="og:image"]`.
  - Reverts title upon component unmount.
* **Article Interactive Features:**
  - Dynamic Table of Contents (ToC) with active heading detection on scroll.
  - Reading progress bar fixed to the top of the viewport.
  - Estimated reading time and author credentials card.
  - Copy link and social sharing buttons.

---

### 2.4 Route: `/projects` (Project Portfolio)
* **File:** `src/pages/ProjectsPage.jsx`
* **Content Nature:** Hardcoded in-file array `allProjects` with 6 detailed projects:
  - 250 MW Solar PV Park (India)
  - Coastal Mangrove Restoration (Southeast Asia)
  - Agricultural Biomass Cogeneration (Turkey)
  - Regenerative Agriculture Protocol (India)
  - 150 MW Offshore Wind (UK)
  - Cement Kiln Waste Heat Recovery (UAE)
* **Filtering:** Category filter tabs (`All`, `Renewable Energy`, `Nature-Based / AFOLU`, `Energy Efficiency`, `Agriculture`).
* **Future Parameterization Potential:**
  - Could easily support dynamic hydration via `/api/projects.php`.
  - Can optionally support `/projects/:slug` if dedicated case-study pages are ever requested in the future.

---

### 2.5 Route: `/team` (Leadership & Advisory)
* **File:** `src/pages/TeamPage.jsx`
* **Child Components:** Renders `MeetTeamHomeSection` (4 executive leadership profiles) + `technicalCommittees` (4 sectoral audit teams).
* **Content Nature:** Hardcoded arrays across both files.
* **Future Parameterization Potential:**
  - Can be hydrated from a unified `/api/team.php` endpoint.

---

### 2.6 Route: `/careers` (Career Opportunities)
* **File:** `src/pages/CareersPage.jsx`
* **Content Nature:** Hardcoded array of 4 professional positions with sector, location, job type, description, and `mailto:careers@alternategreen.com` CTA.
* **Future Parameterization Potential:**
  - Can be hydrated via `/api/careers.php`.

---

### 2.7 Route: `/contact` & `/contact-us` (Contact & Inquiries)
* **File:** `src/pages/ContactPage.jsx`
* **Content Nature:** Displays circular economy showcase sections (`DarkEcoPackagingHero`, `ScrapRecyclingLandingSection`, `OrangeWasteRightPlaceSection`, `QuiltHeatCoolSection`).
* **Conversion Points:** Connects to `mailto:` links and navigation CTAs.
* **Future Parameterization Potential:**
  - Can integrate an active inquiry submission form dispatching to `POST /api/contact.php`.

---

### 2.8 Routes: `/services/*` (Service Detail Directory)
* **Services Hub:** `/services` (`ServicesPage.jsx`) — Lists 7 primary services, 6 target industry sectors, and 8 FAQs.
* **Dedicated Service Pages:**
  - `/services/climate-change-carbon` & `/services/carbon-validation-verification` (`ServiceClimateCarbonPage.jsx`)
  - `/services/esg-sustainability` (`ServiceESGPage.jsx`)
  - `/services/net-zero-decarbonization` (`ServiceNetZeroPage.jsx`)
  - `/services/agriculture-fpo` (`ServiceAgriculturePage.jsx`)
  - `/services/carbon-credits` (`ServiceCarbonCreditsPage.jsx`)
  - `/services/environmental-due-diligence` (`ServiceDueDiligencePage.jsx`)
  - `/services/energy-audits` (`ServiceEnergyAuditsPage.jsx`)
* **Content Nature:** Dedicated handcrafted pages with unique step-by-step audit timelines, applicable carbon standards, regulatory scopes, and accordion FAQs.
* **Architectural Recommendation:** Keep these routes static as dedicated JSX pages because their typography, unique step layouts, and iconography are highly tailored for high-converting landing pages.
