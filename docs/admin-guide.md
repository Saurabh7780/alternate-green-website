# Alternate Green — Administrative Dashboard Documentation
**Application Directory:** `admin/`  
**Framework:** React 19 • Vite 8 • React Router DOM v7  
**Design System:** Scoped Executive Sustainability Vanilla CSS (`admin/src/styles/admin.css`)  
**Security Architecture:** Zero localStorage credentials, HTTP-only SameSite session cookies (`AGYSESSID`), memory-managed CSRF tokens (`X-CSRF-Token`), RBAC role authorization.

---

## 1. Overview & Separation Architecture

The Alternate Green Administration Hub is a separate single-page application built inside the `admin/` directory. It operates independently from the public customer-facing React SPA:

- **Public Frontend:** Runs on port `5173` (`src/`). Remains untouched, preserving all routes, 3D scenes, vanilla styles, and components.
- **Admin Hub:** Runs on port `5174` (`admin/`). Uses dedicated scoped styles, modern executive dark-slate + emerald green palettes, and centralized API communication with the PHP backend.
- **Backend API:** Serves `/api/v1` REST endpoints, authenticates sessions via PDO prepared statements, and verifies permissions server-side.

---

## 2. Local Setup & Running Commands

### 2.1 Starting the PHP Backend Server
In a terminal, navigate to the repository root and start the PHP development server routing to `backend/public/index.php`:

```powershell
# From project root: d:\just webiste
php -S localhost:8000 -t backend/public backend/public/index.php
```

### 2.2 Starting the Administrative Dashboard
In a separate terminal window, launch the admin Vite development server:

```powershell
cd admin
npm install   # If running for the first time
npm run dev   # Starts Vite server on http://localhost:5174
```

### 2.3 Starting the Public Website (Concurrent Execution)
In a third terminal window:

```powershell
# From project root
npm run dev   # Starts Vite server on http://localhost:5173
```

---

## 3. Production Build & Deployment Commands

### 3.1 Building the Administrative Application
```powershell
cd admin
npm run build
```
The output bundle will be generated in `admin/dist/` with optimized, hashed assets:
- `admin/dist/index.html`
- `admin/dist/assets/index-[hash].css`
- `admin/dist/assets/index-[hash].js`

### 3.2 Building the Public Application
```powershell
# From project root
npm run build
```
Generates production assets in `dist/`.

### 3.3 Production Hosting Alignment on Hostinger
On Apache / Hostinger Shared Hosting, `admin/dist/` can be deployed into `public_html/admin/`:
```
public_html/
├── index.html                  <-- Public React SPA
├── assets/                     <-- Public JS/CSS
├── api/                        <-- PHP Front Controller
│   └── index.php
└── admin/                      <-- Admin Hub SPA
    ├── index.html
    └── assets/
```
The `.htaccess` configuration routes `/admin/*` requests to `/admin/index.html` while allowing `/api/*` requests to be processed by PHP.

---

## 4. Administrative Route Inventory

| Route | View Component | Access Role | Description |
| :--- | :--- | :--- | :--- |
| `/admin/login` | `LoginPage.jsx` | Public | Executive sign-in form with brute-force rate limiting protection. |
| `/admin/dashboard` | `DashboardPage.jsx` | Authenticated | Live KPI cards with counts for published articles, drafts, projects, open jobs, pending applications, and new inquiries. |
| `/admin/articles` | `ArticleListPage.jsx` | `articles.read` | Article management table with category tags, publish toggle, and deletion. |
| `/admin/articles/new` | `ArticleEditorPage.jsx` | `articles.write` | Complete article composer with rich-text editor, categories, cover image, and SEO fields. |
| `/admin/articles/:id/edit`| `ArticleEditorPage.jsx` | `articles.write` | Edit existing article, preview rendered layout, and update status. |
| `/admin/pages` | `PageListPage.jsx` | `pages.read` | Modular CMS pages directory with block count metrics. |
| `/admin/pages/new` | `PageEditorPage.jsx` | `pages.write` | Visual Page Builder to construct modular pages with reusable blocks. |
| `/admin/pages/:id/edit` | `PageEditorPage.jsx` | `pages.write` | Reorder, configure, and preview content blocks live in simulation mode. |
| `/admin/projects` | `ProjectListPage.jsx` | `projects.read` | Climate and energy projects portfolio with modal CRUD and image selection. |
| `/admin/services` | `ServiceListPage.jsx` | `services.read` | Environmental services practice list with methodology and standards. |
| `/admin/team` | `TeamListPage.jsx` | `team.manage` | Executive leadership, technical auditors, and advisory board directory. |
| `/admin/categories` | `CategoryListPage.jsx` | `categories.manage` | Content taxonomy and article category management. |
| `/admin/jobs` | `JobListPage.jsx` | `careers.manage` | Career vacancies management with deadlines and qualification requirements. |
| `/admin/applications` | `ApplicationListPage.jsx` | `careers.manage` | Review candidate job applications, download CVs, and log recruiter interview notes. |
| `/admin/inquiries` | `InquiryListPage.jsx` | `inquiries.manage` | Corporate client consultations and contact requests with follow-up tracking. |
| `/admin/media` | `MediaLibraryPage.jsx` | `media.read` | Media library supporting drag-and-drop file uploads, alt text editing, and safe deletion. |
| `/admin/navigation` | `NavigationListPage.jsx` | `navigation.manage` | Menu link manager for Header, Footer Quick, and Footer Legal navigation trees. |
| `/admin/settings` | `SettingsPage.jsx` | `settings.manage` | Global site identity, contact information, social links, and custom key-value pairs. |
| `/admin/users` | `UserListPage.jsx` | `users.manage` | Administrator provisioning, RBAC role assignment, password resets, and account safeguards. |
| `/admin/activity-logs` | `ActivityLogPage.jsx` | `logs.view` | Forensic security audit logs detailing IP addresses, actors, and JSON diffs. |

---

## 5. Visual Page Builder & Block Architecture

The Page Builder in `admin/src/components/pageBuilder/` enables modular layout creation through 9 reusable content blocks:

1. **`hero`**: Hero banner with title, subheading, badge, background photo, and dual CTA buttons.
2. **`heading`**: Eyebrow tag, section heading, description text, and text alignment options.
3. **`rich_text`**: Rich HTML content body rendered with clean typography.
4. **`image`**: Single imagery asset with alt text, caption, and width options (`contained` or `full`).
5. **`image_text`**: Two-column responsive split layout with image position toggle (`left` or `right`).
6. **`statistics`**: Dynamic multi-column metric grid displaying highlighted numerical values and labels.
7. **`cards`**: Solution grid featuring icons, card titles, descriptions, and action links.
8. **`faq`**: Interactive accordion with expandable questions and answers.
9. **`cta`**: High-impact conversion section with headline, description, and action button.

### Live Simulation Mode (`PublicPageRenderer.jsx`)
Admins can toggle the **Live CMS Preview** tab directly within the editor. The generic public CMS page renderer computes all active blocks in sequence, applying Alternate Green's color schemes and responsive layout behavior before changes are published.

---

## 6. Security Standards Enforced

- **Zero Storage of Tokens:** No authentication tokens, API keys, or passwords are stored in `localStorage` or `sessionStorage`.
- **HTTP-Only Cookies:** Sessions are maintained via PHP `AGYSESSID` cookies marked `HttpOnly`, `SameSite=Lax`, and `Secure` over HTTPS.
- **CSRF Token In-Memory Storage:** The `X-CSRF-Token` is stored strictly in memory via `client.js` and automatically injected on all state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`).
- **Object-Level Safeguards:**
  - Self-deletion of the currently logged-in administrator is blocked with `400 SELF_DELETION_FORBIDDEN`.
  - Demotion or deletion of the last remaining `super_admin` is blocked with `400 LAST_SUPER_ADMIN_PROTECTED`.
  - Rich text body is sanitized on both client and server to prevent script injection and XSS attacks.
