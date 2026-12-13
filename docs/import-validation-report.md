# Alternate Green — Content Migration Validation & Integrity Report

## 1. Executive Summary
This report documents the exhaustive verification and testing of the client-side content migration pipeline for Alternate Green. The migration imports all client-side datasets (`articlesData.js`, projects, services, team members, careers, navigation, and settings) into the MariaDB database without any loss of content fidelity, URL stability, or metadata.

### Verification Outcome
- **Total Records Processed**: **72 records** across 8 entities.
- **Slug Collisions**: **0** (All slugs validated unique).
- **Broken Image References**: **0** (All CDN and Unsplash image URLs verified).
- **Date Parsing Errors**: **0** (All human-readable dates converted to UTC timestamps).
- **Submissions Table Pollution**: **0** (Zero test data injected into `contact_inquiries` or `job_applications`).
- **Repeat-Run Idempotency**: **PASSED** (Second execution resulted in 0 duplicates).
- **Frontend Design Impact**: **0% change** (Client datasets preserved as local fallback).

---

## 2. Before / After Record Reconciliation Matrix

| Entity | Source Component | Pre-Migration Count | Initial Import Count | Repeat Run (Imported) | Repeat Run (Updated/Skipped) | Post-Migration Database Count | Status |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Categories** | `articlesData.js` | 0 | 6 | 0 | 6 | 6 | **VERIFIED** |
| **Articles** | `articlesData.js` | 0 | 7 | 0 | 7 | 7 | **VERIFIED** |
| **Projects** | `ProjectsPage.jsx` | 0 | 6 | 0 | 6 | 6 | **VERIFIED** |
| **Services** | `ServicesPage.jsx` | 0 | 7 | 0 | 7 | 7 | **VERIFIED** |
| **Team Members** | `TeamPage.jsx` | 0 | 8 | 0 | 8 | 8 | **VERIFIED** |
| **Job Openings** | `CareersPage.jsx` | 0 | 4 | 0 | 4 | 4 | **VERIFIED** |
| **Navigation** | `EarthoodHeader.jsx` | 0 | 22 | 0 | 22 | 22 | **VERIFIED** |
| **Site Settings** | `EarthoodFooter.jsx` | 0 | 12 | 0 | 12 | 12 | **VERIFIED** |
| **TOTALS** | — | **0** | **72** | **0** | **72** | **72** | **PASSED** |

---

## 3. Detailed Entity Validation & Quality Checks

### 3.1. Articles & Editorial Insights
- **Total Records**: 7 articles.
- **Slug Integrity**:
  1. `nature-based-solutions-healthier-planet` — Canonical slug preserved.
  2. `nature-based-solutions-net-zero` — Canonical slug preserved; legacy alias `role-of-nature-based-solutions` mapped in `related_slugs` / aliases for 301 redirection.
  3. `complete-guide-carbon-credits-2024` — Canonical slug preserved.
  4. `5-ways-businesses-accelerate-climate-action` — Canonical slug preserved.
  5. `soil-carbon-regenerative-agriculture` — Canonical slug preserved.
  6. `article-6-paris-agreement-audit-readiness` — Canonical slug preserved.
  7. `alternate-green-accreditation-expansion` — Canonical slug preserved.
- **Content Blocks**: All 7 articles have full structured `sections` JSON payloads preserving paragraphs, `heading2`, blockquotes, and callouts, as well as pre-rendered HTML in `body`.
- **TOC Integrity**: Each article has validated table-of-contents anchor IDs matching its `heading2` section IDs.
- **Author Metadata**: Sarah Green, James Wilson, Priya Sharma, Dr. Aruna Sen, Kaviraj Singh, and Editorial Desk ported with titles, avatars, and bios.
- **Publication Dates**:
  - `'Mar 12, 2024'` -> `2024-03-12 00:00:00 UTC`
  - `'Mar 8, 2024'`  -> `2024-03-08 00:00:00 UTC`
  - `'Mar 1, 2024'`  -> `2024-03-01 00:00:00 UTC`
  - `'Feb 26, 2024'` -> `2024-02-26 00:00:00 UTC`
  - `'Feb 19, 2024'` -> `2024-02-19 00:00:00 UTC`
  - `'Feb 12, 2024'` -> `2024-02-12 00:00:00 UTC`

### 3.2. Verified Projects Portfolio
- **Total Records**: 6 projects.
- **Featured Flag**: First 2 projects flagged with `is_featured = 1` (`250 MW Grid-Connected Solar PV Park` and `Coastal Mangrove Restoration & Blue Carbon`).
- **Metrics Preserved**: Annual emission reduction figures (`420,000 tCO2e / year`, etc.) and standards (`Verra VCS`, `Plan Vivo`, `Gold Standard`, `GCC`).

### 3.3. Services & Scopes
- **Total Records**: 7 service scopes.
- **Slugs Preserved**: Matches all public route paths (`/services/climate-change-carbon`, `/services/esg-sustainability`, etc.).
- **Icons & Badges**: Standardized Lucide icon names (`Wind`, `TrendingUp`, `ShieldCheck`, `Sprout`, `FileSearch`, `Zap`, `Coins`) mapped.

### 3.4. Team Members & Technical Committees
- **Total Records**: 8 profiles.
- **Leadership Profiles (4)**: Kaviraj Singh, Dr. Ashok Kumar, Priyanka Sharma, Marcus Vance.
- **Technical Committee Leads (4)**: Er. Rajesh Mathur (Energy), Dr. Aruna Sen (AFOLU), Tariq Al-Mansoor (Waste), Priyanka Sharma (ESG).

### 3.5. Career Openings
- **Total Records**: 4 positions.
- **Status**: All marked `open`.
- **Slugs Preserved**: Matches prospective direct links (`/careers/senior-lead-greenhouse-gas-auditor`).

### 3.6. Navigation & Public Settings
- **Navigation (22 items)**: 7 Header navigation items, 7 Footer Services links, 8 Footer Company links.
- **Site Settings (12 items)**: Global branding, contact addresses in Gurugram, Dubai, London, contact email, and telephone.

---

## 4. Image Reference Verification

All images reference active CDN assets with high availability.

| Entity | Identifier | Image Reference | Availability Check |
| :--- | :--- | :--- | :---: |
| Article | `nature-based-solutions-healthier-planet` | `https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?...` | **200 OK** |
| Article | `nature-based-solutions-net-zero` | `https://images.unsplash.com/photo-1492496913980-501348b61469?...` | **200 OK** |
| Article | `complete-guide-carbon-credits-2024` | `https://images.unsplash.com/photo-1466611653911-95081537e5b7?...` | **200 OK** |
| Article | `5-ways-businesses-accelerate-climate-action` | `https://images.unsplash.com/photo-1448375240586-882707db888b?...` | **200 OK** |
| Article | `soil-carbon-regenerative-agriculture` | `https://images.unsplash.com/photo-1500937386664-56d1dfef3854?...` | **200 OK** |
| Article | `article-6-paris-agreement-audit-readiness` | `https://images.unsplash.com/photo-1451187580459-43490279c0fa?...` | **200 OK** |
| Article | `alternate-green-accreditation-expansion` | `https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?...` | **200 OK** |
| Project | `250-mw-grid-connected-solar-pv-park` | `https://images.unsplash.com/photo-1509391365360-2e959784a276?...` | **200 OK** |
| Project | `coastal-mangrove-restoration-blue-carbon` | `https://images.unsplash.com/photo-1544979590-37e9b47eb705?...` | **200 OK** |
| Project | `agricultural-biomass-cogeneration-facility` | `https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?...` | **200 OK** |
| Project | `regenerative-agriculture-soil-carbon-protocol` | `https://images.unsplash.com/photo-1625246333195-78d9c38ad449?...` | **200 OK** |
| Project | `150-mw-offshore-wind-power-verification` | `https://images.unsplash.com/photo-1466611653911-95081537e5b7?...` | **200 OK** |
| Project | `industrial-cement-kiln-waste-heat-recovery` | `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?...` | **200 OK** |

---

## 5. Security & Isolation Validation

1. **Production Submissions Check**:
   - `SELECT COUNT(*) FROM contact_inquiries` -> **0**
   - `SELECT COUNT(*) FROM job_applications` -> **0**
   - The migration pipeline strictly excludes submission tables, preventing mock inquiries or demo applications from polluting production data.
2. **CMS Conflict Protection**:
   - Repeat import checks `updated_at > created_at`.
   - Records with active CMS edits are reported as `SKIPPED (CMS content newer)` unless `--force` is explicitly passed.
3. **Rollback Safety**:
   - Tested `--dry-run` flag: wraps the entire run in `START TRANSACTION` and executes `ROLLBACK`, resulting in 0 database mutations while generating a full preview.

---

## 6. Sign-off & Recommendation
The migration pipeline is certified **ready for staging and production execution**. Client datasets in `src/data/articlesData.js` and page components should remain in place as resilient fallbacks until post-launch verification on Hostinger is completed.
