# Data Source & Schema Inventory
**Project:** Alternate Green — Public Web Platform  
**Target Backend:** PHP 8.3+ PDO REST API + MariaDB / MySQL (Hostinger Shared Hosting)  
**Date:** October 2026  

---

## 1. Executive Overview

The Alternate Green application currently operates on client-side state, JSON-like JavaScript structures, and hardcoded in-component arrays. This document catalogs all data models, their field types, current rendering mechanics, and the corresponding normalized **MySQL / MariaDB table schemas** required for seamless backend migration with zero frontend disruption.

---

## 2. Inventory of Current Data Sources

### 2.1 Articles & Insights Model (`src/data/articlesData.js`)
* **Consumer Components:** 
  - `src/pages/InsightsPage.jsx` (grid catalogue, category filter, trending tags)
  - `src/pages/InsightDetailPage.jsx` (dynamic detail reader via `getArticleBySlug`)
  - `src/components/earthood/EarthscoopHomeSection.jsx` (homepage featured previews)
* **Current JavaScript Data Structure:**
```javascript
{
  id: "nature-based-solutions-healthier-planet",
  slug: "nature-based-solutions-healthier-planet",
  title: "The Rise of Nature-Based Solutions for a Healthier Planet",
  category: "Sustainability",
  badge: "FEATURED ARTICLE",
  published: true,
  excerpt: "Discover how nature-based solutions can restore ecosystems...",
  author: {
    name: "Sarah Green",
    role: "Head of Nature-Based Systems",
    avatar: "https://images.unsplash.com/photo-...",
    bio: "Environmental scientist and auditor with over 14 years..."
  },
  date: "Mar 12, 2024",
  updatedDate: "Mar 16, 2024",
  readTime: "8 min read",
  image: "https://images.unsplash.com/photo-...",
  imageCaption: "High-altitude canopy survey of restored mangrove...",
  tags: ["Nature-Based Solutions", "Carbon Removal", "Verra VCS", "Biodiversity"],
  seoTitle: "The Rise of Nature-Based Solutions for a Healthier Planet | Alternate Green",
  seoDescription: "Learn how nature-based solutions (NbS) restore ecosystems...",
  toc: [
    { id: "introduction", title: "The Pivotal Role of Biological Carbon" },
    { id: "technological-rigor", title: "Quantification: From Satellites to Soil Cores" }
  ],
  sections: [
    { type: "paragraph", text: "..." },
    { type: "heading2", id: "introduction", text: "..." },
    { type: "blockquote", quote: "...", author: "...", role: "..." },
    { type: "infobox", title: "...", text: "..." }
  ],
  relatedSlugs: ["article-6-paris-agreement-audit-readiness", ...]
}
```

#### Corresponding MySQL Schema:
```sql
CREATE TABLE authors (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    role VARCHAR(150) NOT NULL,
    avatar VARCHAR(500) NOT NULL,
    bio TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    color VARCHAR(20) DEFAULT '#21865A',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE articles (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(200) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    category_id INT UNSIGNED NOT NULL,
    author_id INT UNSIGNED NOT NULL,
    badge VARCHAR(50) DEFAULT NULL,
    published BOOLEAN NOT NULL DEFAULT TRUE,
    excerpt TEXT NOT NULL,
    date_display VARCHAR(50) NOT NULL,
    read_time VARCHAR(50) NOT NULL,
    image VARCHAR(500) NOT NULL,
    image_caption VARCHAR(255) DEFAULT NULL,
    tags JSON DEFAULT NULL,
    seo_title VARCHAR(255) DEFAULT NULL,
    seo_description TEXT DEFAULT NULL,
    toc JSON DEFAULT NULL,
    sections JSON NOT NULL,
    related_slugs JSON DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
    INDEX idx_slug (slug),
    INDEX idx_published (published),
    INDEX idx_category (category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

### 2.2 Projects Portfolio Model (`src/pages/ProjectsPage.jsx`)
* **Consumer Component:** `src/pages/ProjectsPage.jsx`
* **Current JavaScript Structure:**
```javascript
{
  title: "250 MW Grid-Connected Solar PV Park",
  category: "Renewable Energy", // 'Renewable Energy' | 'Nature-Based / AFOLU' | 'Energy Efficiency' | 'Agriculture'
  country: "India (Rajasthan)",
  standard: "Verra VCS (VMR0006)",
  reduction: "420,000 tCO2e / year",
  description: "Independent validation and annual verification of clean electricity...",
  image: "https://images.unsplash.com/photo-..."
}
```

#### Corresponding MySQL Schema:
```sql
CREATE TABLE project_categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE projects (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category_id INT UNSIGNED NOT NULL,
    country VARCHAR(150) NOT NULL,
    standard VARCHAR(150) NOT NULL,
    reduction VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(500) NOT NULL,
    sort_order INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES project_categories(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

### 2.3 Team & Technical Committees Model
* **Consumer Components:** 
  - `src/components/earthood/MeetTeamHomeSection.jsx` (Executive leadership)
  - `src/pages/TeamPage.jsx` (Technical committee sectoral leads)
* **Current JavaScript Structure:**
```javascript
// Executive Team:
{
  name: "Kaviraj Singh",
  role: "Managing Director & Founder",
  credentials: "Lead Greenhouse Gas Auditor • 20+ Years Expertise",
  bio: "Leading climate expert with extensive background in UNFCCC CDM...",
  image: "https://images.unsplash.com/photo-..."
}

// Technical Committees:
{
  title: "Energy & Industrial Processes",
  head: "Sectoral Lead: Er. Rajesh Mathur",
  scope: "Thermal power, renewables, cement, steel, chemical production."
}
```

#### Corresponding MySQL Schema:
```sql
CREATE TABLE team_members (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    role VARCHAR(150) NOT NULL,
    credentials VARCHAR(255) NOT NULL,
    bio TEXT NOT NULL,
    image VARCHAR(500) NOT NULL,
    type ENUM('leadership', 'advisor', 'auditor') DEFAULT 'leadership',
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE technical_committees (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    head VARCHAR(200) NOT NULL,
    scope TEXT NOT NULL,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

### 2.4 Careers & Job Openings Model (`src/pages/CareersPage.jsx`)
* **Consumer Component:** `src/pages/CareersPage.jsx`
* **Current JavaScript Structure:**
```javascript
{
  title: "Senior Lead Greenhouse Gas (GHG) Auditor",
  sector: "Renewables & Industrial Energy",
  location: "New Delhi / Gurugram, India (Hybrid)",
  type: "Full-time",
  desc: "Lead independent validation and verification audits under UNFCCC CDM..."
}
```

#### Corresponding MySQL Schema:
```sql
CREATE TABLE job_openings (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    sector VARCHAR(150) NOT NULL,
    location VARCHAR(200) NOT NULL,
    type VARCHAR(50) DEFAULT 'Full-time',
    description TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

### 2.5 Form Submissions & Inquiries Models

#### A. Newsletter Subscriptions
* **Source Locations:**
  - `src/pages/InsightsPage.jsx` (`handleNewsletterSubmit` via `newsletterForm`)
  - `src/components/earthood/AtacamaClimateSection.jsx` (`handleSubscribe` via `subscribeForm`)
* **Current Front-end Validation:**
  - Checks if input string includes `'@'` and `'.'`.
  - Sets state to `'success'` or `'error'` with auto-dismiss after 3000ms–4500ms.

```sql
CREATE TABLE newsletter_subscribers (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    source_page VARCHAR(100) DEFAULT 'insights',
    ip_address VARCHAR(45) DEFAULT NULL,
    status ENUM('active', 'unsubscribed') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### B. Contact Inquiries & Project Consultation
* **Source Locations:**
  - `src/components/earthood/EarthoodFinalCTA.jsx`
  - `src/pages/ContactPage.jsx`
  - Future contact modal / inline inquiry box

```sql
CREATE TABLE contact_inquiries (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) DEFAULT NULL,
    organization VARCHAR(200) DEFAULT NULL,
    service_interest VARCHAR(100) DEFAULT NULL,
    message TEXT NOT NULL,
    ip_address VARCHAR(45) DEFAULT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

## 3. Image Handling & Media Delivery

1. **Local Textures & System Media (`public/`):**
   - High-resolution planetary textures for 3D earth rendering (`earth-blue-marble.jpg`, `earth-clouds.png`, `earth-lights.png`, `earth-normal.jpg`, `earth-topology.png`).
   - SVG icons and site favicons (`favicon.svg`, `icons.svg`).
   - Local agricultural showcases (`green-apples.jpg`, `carrots-harvest.jpg`, `asparagus.jpg`).
   - *Policy:* Kept entirely in `public/` and served statically via Apache.
2. **External High-Resolution Photography (Unsplash CDN):**
   - Used for blog article headers, team member headshots, project cards, and industrial backgrounds.
   - Built with CDN URL parameters for responsive optimization: `?w=1200&auto=format&fit=crop&q=80`.
   - *Policy:* The backend will store standard image URLs or relative paths if media uploads are enabled in the future.
