# Alternate Green — Content Migration Rollback & Disaster Recovery Runbook

## 1. Overview & Rollback Strategy
This runbook provides complete operational procedures for rolling back the content migration or recovering from unexpected failures during data staging or production deployment.

### Key Architectural Safeguards
1. **Targeted Reversibility**: The rollback process removes only the migrated dataset records, preserving live customer inquiries in `contact_inquiries`, applicant submissions in `job_applications`, uploaded files in `media`, and custom CMS pages in `pages`.
2. **Client Fallback Resilience**: The React frontend retains bundled datasets (`articlesData.js`, `allProjects`, `initialOpenings`). If the API database is rolled back or disconnected, the frontend automatically falls back to bundled data without downtime or visual disruption.

---

## 2. Pre-Migration Backup Procedures

Always take a complete database snapshot before executing a live content migration:

### 2.1. Via CLI (SSH / Local Terminal)
```bash
# Create timestamped database backup
mysqldump -u u123456789_dbuser -p -h 127.0.0.1 u123456789_alternategreen > backup_pre_migration_$(date +%Y%m%d_%H%M%S).sql
```

### 2.2. Via Hostinger hPanel / phpMyAdmin
1. Log in to Hostinger hPanel -> **Databases** -> **phpMyAdmin**.
2. Select database `u123456789_alternategreen`.
3. Click the **Export** tab in the top navigation bar.
4. Select **Quick export method** (Format: SQL) and click **Export**.
5. Save the `.sql` backup file in a secure location.

---

## 3. Immediate Abort / Dry-Run Verification

Before committing changes, execute the migration in simulation mode:

```bash
# Run dry-run simulation
php backend/bin/migrate-content.php --dry-run
```

- When `--dry-run` is active, the script initiates a transaction, executes all inserts, updates, and foreign key linkings, validates constraints, and executes a `ROLLBACK`.
- **Zero changes are committed to the database.**
- Review the reconciliation summary table printed to stdout and inspect `backend/storage/logs/content-migration.log`.

---

## 4. Targeted Rollback (Preserves Customer Submissions & New CMS Pages)

If the migration succeeds but requires reversal without destroying real incoming customer inquiries, job applications, or newly authored CMS pages:

### Option A: Execute the Targeted Rollback SQL Script
Open phpMyAdmin or terminal and execute:
[`deployment/content-rollback.sql`](file:///d:/just%20webiste/deployment/content-rollback.sql)

```bash
mysql -u u123456789_dbuser -p u123456789_alternategreen < deployment/content-rollback.sql
```

### What this Targeted Rollback Does:
1. Deletes the 7 client articles by explicit slug, cascading pivot entries in `article_categories`.
2. Deletes the 6 default categories (only if no custom CMS articles reference them).
3. Deletes the 6 portfolio projects by slug.
4. Deletes the 7 services by slug.
5. Deletes the 8 team member profiles by name.
6. Deletes the 4 default job openings (only if no customer applications have been submitted against them).
7. Resets header and footer navigation items.
8. Resets default site settings.
9. **NEVER deletes records from `contact_inquiries` or `job_applications`.**

---

## 5. Full Database Snapshot Restoration (Complete Recovery)

If a critical structural error occurs and a full restore is necessary:

### 5.1. Via CLI
```bash
mysql -u u123456789_dbuser -p u123456789_alternategreen < backup_pre_migration_YYYYMMDD_HHMMSS.sql
```

### 5.2. Via Hostinger phpMyAdmin
1. In phpMyAdmin, click the **Import** tab.
2. Select your `backup_pre_migration_YYYYMMDD_HHMMSS.sql` file.
3. Click **Import** at the bottom of the page.
4. Verify table row counts match pre-migration baselines.

---

## 6. Post-Rollback Verification Checklist

After executing a rollback:
- [ ] Confirm `contact_inquiries` row count is unchanged.
- [ ] Confirm `job_applications` row count is unchanged.
- [ ] Confirm `media` storage files and database records are intact.
- [ ] Verify the public website at `https://alternategreen.com/insights` cleanly displays bundled articles via frontend local fallback.
- [ ] Test the contact form and career application flow to ensure submission processing remains functional.
- [ ] Inspect `backend/storage/logs/app.log` for any database constraint exceptions.
