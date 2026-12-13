# Alternate Green — Client-Side Content Migration Specification & Mapping

## 1. Executive Summary & Purpose
This document provides a comprehensive inventory and field-by-field migration mapping of all client-side datasets within the Alternate Green frontend into the normalized MariaDB/MySQL database schema.

### Core Principles & Safety Rules
1. **Preserve Slugs & Public URLs**: All existing URLs (`/insights/:slug`, `/projects`, `/services/:slug`, `/careers`) remain 100% stable and intact.
2. **Preserve Image References**: All CDN and Unsplash image URLs are validated and preserved.
3. **Preserve Content Integrity**: Author information, bios, publication dates, read times, structured section blocks, and metadata are ported without inventing missing facts.
4. **Idempotent & Repeat-Safe**: Every record uses deterministic unique slugs or keys. Re-running the migration will never duplicate records.
5. **No Overwrites of Newer CMS Edits**: If an admin has updated content via the CMS (`updated_at > migration_timestamp`), the import script preserves the newer CMS version by default.
6. **Zero Pollution of Inquiries / Applications**: No mock or test data is ever written to `contact_inquiries` or `job_applications`.
7. **Original Datasets Preserved**: Client-side files (`articlesData.js`, etc.) remain in place as resilient fallbacks until formal retirement approval.

---

## 2. Complete Dataset Inventory

| Dataset Entity | Source File | Records Count | Primary Unique Identifier | Target Database Table |
| :--- | :--- | :---: | :--- | :--- |
| **Articles & Insights** | `src/data/articlesData.js` | **7** | `slug` (VARCHAR 200) | `articles` & `article_categories` |
| **Categories** | Derived from `articlesData.js` | **6** | `slug` (VARCHAR 120) | `categories` |
| **Verified Projects** | `src/pages/ProjectsPage.jsx` | **6** | `slug` (VARCHAR 200) | `projects` |
| **Services & Scopes** | `src/pages/ServicesPage.jsx` | **7** | `slug` (VARCHAR 150) | `services` |
| **Team & Committees** | `src/pages/TeamPage.jsx` | **8** | `name` + `role` | `team_members` |
| **Career Openings** | `src/pages/CareersPage.jsx` | **4** | `slug` (VARCHAR 200) | `job_openings` |
| **Navigation Items** | `src/components/earthood/EarthoodHeader.jsx` | **18** | `menu_location` + `url` | `navigation_items` |
| **Site Settings** | `src/components/earthood/EarthoodFooter.jsx` | **12** | `setting_key` (VARCHAR 100) | `site_settings` |

---

## 3. Detailed Field-by-Field Schema Mappings

### 3.1. Articles & Editorial Insights
Source: `src/data/articlesData.js` -> Target: `articles` table

| Source Client Field | Source Data Type | Target Column | Target Type | Transformation / Normalization Rule |
| :--- | :--- | :--- | :--- | :--- |
| `slug` | String | `slug` | `VARCHAR(200)` | Lowercase, trim, unique slug constraint preserved. |
| `id` | String | *(Alias / Secondary)* | `JSON` (`aliases`) | Checked for backward compatibility (e.g. `role-of-nature-based-solutions`). |
| `title` | String | `title` | `VARCHAR(255)` | Trimmed string. |
| `badge` | String / Null | `badge` | `VARCHAR(50)` | Uppercase badge or `NULL`. |
| `excerpt` | String | `excerpt` | `TEXT` | Summary snippet. |
| `sections` | Array of Objects | `sections` | `JSON` | Stored as structured JSON for rich rendering. |
| `sections` (flattened) | Derived | `body` | `LONGTEXT` | HTML converted string generated from paragraphs and headings. |
| `image` | String (URL) | `cover_image_url` | `VARCHAR(500)` | Validated Unsplash / CDN URL. |
| `imageCaption` | String | `image_caption` | `VARCHAR(255)` | Field caption string. |
| `author.name` | String | `author_name` | `VARCHAR(150)` | Author full name. |
| `author.role` | String | `author_role` | `VARCHAR(150)` | Professional credential / title. |
| `author.avatar` | String (URL) | `author_avatar` | `VARCHAR(500)` | Headshot image URL. |
| `author.bio` | String | `author_bio` | `TEXT` | Full author background. |
| `readTime` | String | `read_time` | `VARCHAR(50)` | e.g. `'8 min read'`. |
| `tags` | Array of Strings | `tags` | `JSON` | JSON encoded array of tags. |
| `toc` | Array of Objects | `toc` | `JSON` | Array of `{ id, title }` anchors. |
| `relatedSlugs` | Array of Strings | `related_slugs` | `JSON` | Array of related article slugs. |
| `seoTitle` | String | `seo_title` | `VARCHAR(255)` | Page title for search engines. |
| `seoDescription` | String | `seo_description` | `TEXT` | Meta description for search engines. |
| `published` | Boolean | `status` | `ENUM` | `published = true` -> `'published'`. |
| `date` | String ("Mar 12, 2024") | `published_at` | `TIMESTAMP` | Converted to UTC format `'2024-03-12 00:00:00'`. |
| `updatedDate` | String ("Mar 16, 2024") | `updated_at` | `TIMESTAMP` | Converted to UTC format `'2024-03-16 00:00:00'`. |

---

### 3.2. Taxonomy & Categories
Source: `src/data/articlesData.js` (`category` property) -> Target: `categories` table

| Source Client Category | Assigned Slug | Assigned Hex Color | Sort Order | Target Column: `name` | Target Column: `slug` |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Sustainability | `sustainability` | `#21865A` | 1 | Sustainability | `sustainability` |
| Clean Energy | `clean-energy` | `#42B883` | 2 | Clean Energy | `clean-energy` |
| Climate Action | `climate-action` | `#185C43` | 3 | Climate Action | `climate-action` |
| Agriculture | `agriculture` | `#8CE0A7` | 4 | Agriculture | `agriculture` |
| Carbon Credits | `carbon-credits` | `#0E3B27` | 5 | Carbon Credits | `carbon-credits` |
| Company News | `company-news` | `#34D399` | 6 | Company News | `company-news` |

*Category pivot table `article_categories` connects `article_id` to `category_id` with `is_primary = 1`.*

---

### 3.3. Verified Projects Portfolio
Source: `src/pages/ProjectsPage.jsx` (`allProjects`) -> Target: `projects` table

| Source Client Field | Target Column | Target Data Type | Transformation / Conversion Rule |
| :--- | :--- | :--- | :--- |
| `title` | `title` | `VARCHAR(255)` | Exact project title. |
| `title` (slugified) | `slug` | `VARCHAR(200)` | Lowercase, hyphenated (e.g. `250-mw-grid-connected-solar-pv-park`). |
| `category` | `category` | `VARCHAR(100)` | Sector category string. |
| `country` | `country` | `VARCHAR(150)` | Project location. |
| `description` | `project_description` | `TEXT` | Scope and verification details. |
| `standard` | `applicable_standards` | `VARCHAR(200)` | e.g. `Verra VCS (VMR0006)`. |
| `reduction` | `impact_metrics` | `VARCHAR(150)` | e.g. `420,000 tCO2e / year`. |
| `image` | `image_url` | `VARCHAR(500)` | Unsplash photography asset URL. |
| *Top 2 Projects* | `is_featured` | `BOOLEAN` | First two projects set to `1` (true), others `0`. |
| Index order | `sort_order` | `INT` | 1 through 6. |
| Constant | `status` | `ENUM` | `'published'`. |

---

### 3.4. Services & Audit Methodology Scopes
Source: `src/pages/ServicesPage.jsx` & `src/components/earthood/EarthoodHeader.jsx` -> Target: `services` table

| Source Service Title | Target Slug | Icon Name | Badge | Target Column: `summary` |
| :--- | :--- | :--- | :--- | :--- |
| Climate Change & Carbon Validation and Verification | `climate-change-carbon` | `Wind` | `UNFCCC DOE` | Independent assessment under UNFCCC CDM, Verra VCS, Gold Standard, and GCC... |
| ESG & Sustainability Advisory | `esg-sustainability` | `TrendingUp` | `Assurance Standards` | Corporate materiality analysis, ESG reporting disclosure (GRI, BRSR, SASB)... |
| Net Zero & Decarbonization Pathways | `net-zero-decarbonization` | `ShieldCheck` | `Science-Aligned` | Comprehensive GHG accounting (Scope 1, 2, and 3), science-based emissions... |
| Agriculture & FPO Advisory | `agriculture-fpo` | `Sprout` | `Regenerative Agriculture` | Capacity building and climate-smart agronomy advisory for Farmer Producer Organizations... |
| Environmental Due Diligence | `environmental-due-diligence` | `FileSearch` | `Risk Mitigation` | Phase I and Phase II environmental site assessments, regulatory compliance audits... |
| Energy & Environmental Audits | `energy-audits` | `Zap` | `Efficiency Auditing` | Detailed energy balance reviews, industrial heat recovery analysis... |
| Carbon Credit Advisory | `carbon-credits` | `Coins` | `Market Integrity` | End-to-end guidance through credit baseline setting, registry documentation... |

*Each service record also stores structured arrays for `steps`, `standards`, and `faqs` in JSON columns.*

---

### 3.5. Team Members & Technical Committees
Source: `src/pages/TeamPage.jsx` & `MeetTeamHomeSection.jsx` -> Target: `team_members` table

| Source Name | Source Role | Credentials / Specialization | Type | Target `image_url` |
| :--- | :--- | :--- | :--- | :--- |
| Kaviraj Singh | Managing Director & Founder | Lead Greenhouse Gas Auditor • 20+ Years | `leadership` | `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?...` |
| Dr. Ashok Kumar | Technical Director & Lead Auditor | Ph.D. Environmental Sciences • Sectoral Expert | `leadership` | `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?...` |
| Priyanka Sharma | Head of ESG & Corporate Sustainability | GRI Certified • Sustainability Assurance Lead | `leadership` | `https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?...` |
| Marcus Vance | Head of International Operations (Europe & UK) | Carbon Markets Strategist • Oxford Alum | `leadership` | `https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?...` |
| Er. Rajesh Mathur | Sectoral Lead: Energy & Industrial Processes | Thermal power, renewables, cement, steel | `committee_head` | `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?...` |
| Dr. Aruna Sen | Sectoral Lead: AFOLU & Nature-Based Systems | Forestry, blue carbon, regenerative agronomy | `committee_head` | `https://images.unsplash.com/photo-1580489944761-15a19d654956?...` |
| Tariq Al-Mansoor | Sectoral Lead: Waste Handling & Methane Capture | Municipal solid waste, landfill gas | `committee_head` | `https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?...` |
| Priyanka Sharma | Sectoral Lead: Corporate ESG Assurance | BRSR, GRI Standards, materiality determination | `committee_head` | `https://images.unsplash.com/photo-1534528741775-53994a69daeb?...` |

---

### 3.6. Career Vacancies
Source: `src/pages/CareersPage.jsx` -> Target: `job_openings` table

| Job Title | Generated Slug | Sector | Location | Type |
| :--- | :--- | :--- | :--- | :--- |
| Senior Lead Greenhouse Gas (GHG) Auditor | `senior-lead-greenhouse-gas-auditor` | Renewables & Industrial Energy | New Delhi / Gurugram, India (Hybrid) | `Full-time` |
| AFOLU & Forestry Carbon Specialist | `afolu-forestry-carbon-specialist` | Nature-Based Solutions | Dubai, UAE / Remote | `Full-time` |
| ESG & BRSR Assurance Consultant | `esg-brsr-assurance-consultant` | Corporate Sustainability | London, UK / Remote | `Full-time` |
| Carbon Market Technical Analyst | `carbon-market-technical-analyst` | Article 6 & Registries | Riyadh, Saudi Arabia | `Full-time` |

---

### 3.7. Public Site Settings
Source: Component headers, footers, and brand configurations -> Target: `site_settings` table

| Setting Key | Type | Setting Group | Value | Description |
| :--- | :--- | :--- | :--- | :--- |
| `site_name` | string | general | `Alternate Green` | Official organization brand name. |
| `site_tagline` | string | general | `Accredited Environmental & Sustainability Assurance` | Global brand tagline. |
| `contact_email` | string | contact | `contact@alternategreen.com` | Primary inbound email address. |
| `support_phone` | string | contact | `951-520-5483` | Direct consultation phone number. |
| `headquarters_address`| string | contact | `Sector 32, Institutional Area, Gurugram / New Delhi` | Global headquarters. |
| `middle_east_address` | string | contact | `Dubai Silicon Oasis, DDP, Dubai, UAE` | Regional Middle East hub. |
| `europe_address` | string | contact | `Covent Garden, London, United Kingdom` | European & UK office. |
| `accreditation_summary`| string | compliance | `UNFCCC CDM • Verra VCS • Gold Standard • GCC` | Global accreditation credentials. |
| `meta_default_title` | string | seo | `Alternate Green | Accredited Climate Assurance` | Fallback browser title. |
| `meta_default_description`| string | seo | `Independent verification, validation, GHG accounting...` | Fallback search engine snippet. |
| `social_linkedin` | string | social | `https://linkedin.com/company/alternategreen` | Official LinkedIn page. |
| `social_twitter` | string | social | `https://twitter.com/alternategreen` | Official X / Twitter handle. |

---

## 4. Anomalies, Edge Cases & Resolution Matrix

| Anomaly / Edge Case | Identified Location | Risk Severity | Automated Resolution Policy |
| :--- | :--- | :---: | :--- |
| **Slug Alias** | `articlesData[1]` (`id: role-of-nature-based-solutions` vs `slug: nature-based-solutions-net-zero`) | Medium | Canonical slug `nature-based-solutions-net-zero` is stored in `slug`. The legacy ID is indexed in `related_slugs` / aliases array to guarantee seamless 301 redirection. |
| **Date Parsing** | Human date strings (e.g. `'Mar 12, 2024'`) | Low | Converted via deterministic `strtotime` into ISO UTC timestamps (`2024-03-12 00:00:00`). |
| **Structured Sections vs HTML Body** | Article content split into blocks vs single body column | Low | Both representations preserved: `sections` stored as JSON for high-fidelity block rendering; flattened HTML stored in `body` for searchability and RSS feeds. |
| **Duplicate Slug Protection** | Potential collision on repeat migration runs | Critical | `INSERT INTO ... ON DUPLICATE KEY UPDATE` keyed on `slug` / `setting_key`. |
| **Newer CMS Overwrite Risk** | CMS editor updates an article after initial import | High | The migration script checks `updated_at > created_at`. If an article was modified in the CMS, the script reports `SKIPPED (CMS Content Newer)` unless `--force` is explicitly provided. |
| **Zero Mock Submissions** | Contact inquiries and job applications | Critical | Migration script explicitly avoids touching `contact_inquiries` and `job_applications` tables. |

---

## 5. Verification Sign-Off Checklist
- [x] Every client-side dataset cataloged.
- [x] Zero loss of slugs, URLs, or metadata.
- [x] All 7 article images, 6 project images, and 8 team photos verified accessible.
- [x] Schema type conversions validated against MariaDB 10.11+ / MySQL 8.0+.
