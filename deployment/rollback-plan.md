# Alternate Green — Production Rollback Plan

This runbook defines the exact rollback procedures for Alternate Green on Hostinger Premium Shared Hosting in the event of deployment failure, visual regression, API disruption, or database inconsistency.

---

## 1. Incident Severity & Rollback Decision Matrix

| Severity Level | Definition | Impact | Action |
| :--- | :--- | :--- | :--- |
| **SEV-1 (Critical)** | Entire site offline, database corruption, critical authentication failure, or data leak | Public site or admin completely unreachable | **Immediate Rollback** to last known-good snapshot (< 15 mins) |
| **SEV-2 (High)** | Inbound forms broken (contact/careers), broken SPA navigation, or 500 errors on key routes | Customer submissions failing or major page blank | **Rollback affected component** (Frontend, Backend, or DB) |
| **SEV-3 (Moderate)** | Visual styling flaw, non-critical typo, or minor admin UI bug | Core functionality intact, cosmetic or minor issue | **Hotfix Forward**; rollback generally not required |

---

## 2. Pre-Deployment Snapshot Protocol

Prior to performing any production deployment, always create the following backup snapshots:

### 2.1 File Backup Archive

Using SSH or Hostinger File Manager, create a compressed backup of the current live files:

```bash
# SSH command to archive current live site
cd /home/u123456789/domains/alternategreen.com

# Create timestamped tarball of current public_html and backend
tar -czf "backup_predeploy_$(date +%Y%m%d_%H%M%S).tar.gz" public_html backend
```

### 2.2 Database Snapshot (mysqldump)

Export a point-in-time snapshot before running any migrations:

```bash
# Export full database with structure and data
mysqldump -u u123456789_dbuser -p u123456789_alternategreen \
  --single-transaction \
  --quick \
  --default-character-set=utf8mb4 \
  > "db_backup_predeploy_$(date +%Y%m%d_%H%M%S).sql"
```

*Alternative via phpMyAdmin:*  
Navigate to database `u123456789_alternategreen` > **Export** > Format **SQL** > **Export**.

---

## 3. Component-Specific Rollback Procedures

### Procedure A: Frontend Public Website Rollback

**Scenario:** Visual regressions, Three.js canvas crashes, styling breakage, or broken client routing on the public website.

1. **Locate the Last Known-Good Build:**  
   Retrieve the previously verified `dist.zip` or uncompressed bundle.
2. **Replace Static Assets in `public_html/`:**
   ```bash
   cd /home/u123456789/domains/alternategreen.com/public_html

   # Remove broken assets and index
   rm -rf assets index.html

   # Restore last known-good frontend bundle
   cp -r /home/u123456789/backups/last_good_public/assets ./
   cp /home/u123456789/backups/last_good_public/index.html ./
   ```
3. **Preserve Subdirectories:**  
   Ensure `admin/`, `api/`, and `.htaccess` remain untouched during this operation.
4. **Purge Browser & LiteSpeed Cache:**  
   In hPanel, navigate to **Advanced > Cache Manager** and click **Purge All**.
5. **Verify:**  
   Visit `https://alternategreen.com/` in an incognito window. Verify hero canvas, navigation, and `/services`, `/projects` routes.

---

### Procedure B: Admin Dashboard Application Rollback

**Scenario:** Admin portal JavaScript errors, broken login screen, or editor rendering failures.

1. **Locate the Last Known-Good Admin Build:**  
   Retrieve the verified `admin-dist.zip` or previous backup folder.
2. **Replace Admin Assets in `public_html/admin/`:**
   ```bash
   cd /home/u123456789/domains/alternategreen.com/public_html/admin

   # Remove broken admin assets
   rm -rf assets index.html

   # Restore last known-good admin bundle
   cp -r /home/u123456789/backups/last_good_admin/assets ./
   cp /home/u123456789/backups/last_good_admin/index.html ./
   ```
3. **Verify:**  
   Navigate to `https://alternategreen.com/admin/login`. Ensure the login form renders and permits session authentication.

---

### Procedure C: Backend PHP API Rollback

**Scenario:** 500 Internal Server Errors on `/api/v1/*`, broken form processing, or broken auth session handling.

1. **Revert Source Code in `backend/`:**
   ```bash
   cd /home/u123456789/domains/alternategreen.com/backend

   # Revert src/ and bootstrap.php to last known-good commit/archive
   cp -r /home/u123456789/backups/last_good_backend/src ./
   cp /home/u123456789/backups/last_good_backend/bootstrap.php ./
   ```
2. **Re-Optimize Composer Autoloader:**
   ```bash
   composer dump-autoload --optimize --no-dev
   ```
3. **Verify API Health:**
   ```bash
   curl -i https://alternategreen.com/api/v1/health
   ```
   *Expected Response:* HTTP 200 `{"status":"healthy","database":"connected"}`.

---

### Procedure D: Database Rollback (Two Strategies)

Depending on whether customer data (inquiries, job applications) was received during the deployment window, choose between **Targeted Content Rollback** and **Full Point-in-Time Restore**.

#### Strategy 1: Targeted Content Rollback (Recommended)

Use `deployment/content-rollback.sql` when you need to undo migrated content without deleting new inquiries, candidate applications, or admin audit logs that came in from live visitors.

```bash
# Execute targeted rollback script via MySQL CLI
mysql -u u123456789_dbuser -p u123456789_alternategreen < /home/u123456789/domains/alternategreen.com/backend/deployment/content-rollback.sql
```

*What this script does:*
- Removes migrated default articles, projects, services, team members, categories, jobs, navigation, and settings.
- **Protects and preserves:**
  - `contact_inquiries` (All customer leads remain intact).
  - `job_applications` and candidate CV files (All job applicants remain intact).
  - `admin_users` and `activity_logs` (Security audit trails remain intact).
  - Custom media uploaded by editors.

#### Strategy 2: Full Point-in-Time Database Restore

Use this only in disaster recovery scenarios where the entire schema must be reverted to the pre-deployment state.

```bash
# Restore full pre-deployment snapshot
mysql -u u123456789_dbuser -p u123456789_alternategreen < /home/u123456789/db_backup_predeploy_YYYYMMDD_HHMMSS.sql
```

*Alternative via phpMyAdmin:*  
In phpMyAdmin, check all tables in `u123456789_alternategreen` > **With selected: Drop** > Navigate to **Import** > Select `db_backup_predeploy_YYYYMMDD_HHMMSS.sql` > Click **Go**.

---

## 4. Emergency Maintenance Mode Protocol

If diagnosis requires taking the public site offline temporarily while preserving admin access:

1. Create a `maintenance.html` file in `public_html/`.
2. Edit `public_html/.htaccess` and place the following rules at the top of the file:

```apache
# Emergency Maintenance Mode
<IfModule mod_rewrite.c>
    RewriteEngine On
    # Allow administrative access and API traffic
    RewriteCond %{REQUEST_URI} !^/admin [NC]
    RewriteCond %{REQUEST_URI} !^/api [NC]
    RewriteCond %{REQUEST_URI} !^/maintenance\.html$ [NC]
    # Allow team IP address (replace with your office/home IP)
    RewriteCond %{REMOTE_ADDR} !^203\.0\.113\.195$
    RewriteRule ^.*$ /maintenance.html [R=302,L]
</IfModule>
```

3. Once the issue is resolved or rolled back, remove this block from `.htaccess`.

---

## 5. Post-Rollback Verification & Sign-Off

After executing any rollback procedure, complete the following verification steps:

- [ ] **Liveness Verification:** `GET /api/v1/health` returns HTTP 200.
- [ ] **Public Website Inspection:**
  - Verify homepage renders with full Three.js canvas.
  - Verify `/services`, `/projects`, and `/insights` load without console errors.
- [ ] **Form Submission Inspection:**
  - Test contact submission with a test email. Confirm record appears in database.
- [ ] **Admin Portal Inspection:**
  - Log in to `/admin/login` and verify dashboard metrics display properly.
- [ ] **Incident Log Entry:**
  - Record the timestamp, root cause, rolled-back components, and remediation actions in `backend/storage/logs/incident-$(date +%Y%m%d).log`.
