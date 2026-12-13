<?php

declare(strict_types=1);

/**
 * Alternate Green — Client-Side Content Migration CLI Tool
 *
 * Implements a repeat-safe, transactional content migration pipeline from
 * client-side datasets into the MariaDB / MySQL database.
 *
 * Usage:
 *   php bin/migrate-content.php [options]
 *
 * Options:
 *   --dry-run         Simulate migration without committing database changes.
 *   --force           Overwrite records even if newer CMS edits are detected.
 *   --entity=<name>   Filter by entity: all, articles, categories, projects, services, team, jobs, navigation, settings.
 *   --skip-images     Skip remote HTTP reachability verification of image URLs.
 *   --log=<file>      Custom audit log path (default: storage/logs/content-migration.log).
 */

require dirname(__DIR__) . '/bootstrap.php';

use App\Config\Database;

if (php_sapi_name() !== 'cli') {
    fwrite(STDERR, "[SECURITY ERROR] Content migration can only be run via CLI.\n");
    http_response_code(403);
    exit(1);
}

// --------------------------------------------------------------------------
// 1. Parse Command Line Arguments
// --------------------------------------------------------------------------
$rawOpts = getopt('', [
    'dry-run',
    'force',
    'entity:',
    'skip-images',
    'log:',
    'sqlite:',
    'db-host:',
    'db-port:',
    'db-name:',
    'db-user:',
    'db-pass:'
]);

$isDryRun = isset($rawOpts['dry-run']);
$isForce = isset($rawOpts['force']);
$targetEntity = strtolower((string)($rawOpts['entity'] ?? 'all'));
$skipImages = isset($rawOpts['skip-images']);
$logFile = (string)($rawOpts['log'] ?? dirname(__DIR__) . '/storage/logs/content-migration.log');
$sqlitePath = isset($rawOpts['sqlite']) ? (string)$rawOpts['sqlite'] : null;

// Ensure log directory exists
$logDir = dirname($logFile);
if (!is_dir($logDir)) {
    mkdir($logDir, 0755, true);
}

function logMigration(string $msg, string $logFile): void {
    $timestamp = date('Y-m-d H:i:s');
    file_put_contents($logFile, "[{$timestamp}] {$msg}\n", FILE_APPEND);
}

echo "=======================================================================\n";
echo " Alternate Green — Client-Side Content Migration Engine\n";
echo " Mode: " . ($isDryRun ? "DRY-RUN (Zero DB writes committed)" : "LIVE EXECUTION") . "\n";
echo " Force Overwrite: " . ($isForce ? "YES" : "NO (Protects newer CMS edits)") . "\n";
echo " Filter Entity: {$targetEntity}\n";
echo " Audit Log: {$logFile}\n";
echo "=======================================================================\n\n";

logMigration("--- MIGRATION RUN STARTED (DryRun=" . ($isDryRun ? '1' : '0') . ", Force=" . ($isForce ? '1' : '0') . ") ---", $logFile);

// --------------------------------------------------------------------------
// 2. Database Connection (Supports MySQL/MariaDB and SQLite Test Environments)
// --------------------------------------------------------------------------
try {
    if ($sqlitePath !== null) {
        echo "[*] Using SQLite Connection: {$sqlitePath}\n";
        $pdo = new PDO("sqlite:{$sqlitePath}");
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        Database::setConnection($pdo);

        // Ensure in-memory or SQLite schema exists
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS categories (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                slug TEXT NOT NULL UNIQUE,
                description TEXT,
                color TEXT,
                sort_order INTEGER DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS articles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                badge TEXT,
                excerpt TEXT,
                body TEXT,
                cover_image_url TEXT,
                image_caption TEXT,
                author_name TEXT,
                author_role TEXT,
                author_avatar TEXT,
                author_bio TEXT,
                read_time TEXT,
                tags TEXT,
                toc TEXT,
                sections TEXT,
                related_slugs TEXT,
                seo_title TEXT,
                seo_description TEXT,
                status TEXT DEFAULT 'draft',
                published_at DATETIME,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS article_categories (
                article_id INTEGER NOT NULL,
                category_id INTEGER NOT NULL,
                is_primary INTEGER DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (article_id, category_id)
            );
            CREATE TABLE IF NOT EXISTS projects (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                slug TEXT NOT NULL UNIQUE,
                category TEXT NOT NULL,
                country TEXT NOT NULL,
                applicable_standards TEXT,
                impact_metrics TEXT,
                project_description TEXT,
                image_url TEXT,
                is_featured INTEGER DEFAULT 0,
                sort_order INTEGER DEFAULT 0,
                status TEXT DEFAULT 'published',
                published_at DATETIME,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS services (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                badge TEXT,
                summary TEXT,
                icon_name TEXT,
                steps TEXT,
                standards TEXT,
                faqs TEXT,
                sort_order INTEGER DEFAULT 0,
                status TEXT DEFAULT 'published',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS team_members (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                role TEXT NOT NULL,
                credentials TEXT,
                bio TEXT,
                type TEXT DEFAULT 'leadership',
                committee_title TEXT,
                committee_scope TEXT,
                image_url TEXT,
                sort_order INTEGER DEFAULT 0,
                is_active INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS job_openings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                sector TEXT,
                location TEXT,
                employment_type TEXT,
                description TEXT,
                requirements TEXT,
                status TEXT DEFAULT 'open',
                sort_order INTEGER DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS navigation_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                menu_location TEXT NOT NULL,
                label TEXT NOT NULL,
                url TEXT NOT NULL,
                target TEXT DEFAULT '_self',
                sort_order INTEGER DEFAULT 0,
                is_active INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS site_settings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                setting_key TEXT NOT NULL UNIQUE,
                setting_value TEXT,
                setting_type TEXT DEFAULT 'string',
                setting_group TEXT DEFAULT 'general',
                description TEXT,
                is_public INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS contact_inquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT, email TEXT, message TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS job_applications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                first_name TEXT, last_name TEXT, email TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
        ");
    } elseif (isset($rawOpts['db-host']) || isset($rawOpts['db-user'])) {
        $dbHost = (string)($rawOpts['db-host'] ?? '127.0.0.1');
        $dbPort = (int)($rawOpts['db-port'] ?? 3306);
        $dbName = (string)($rawOpts['db-name'] ?? 'u123456789_alternategreen');
        $dbUser = (string)($rawOpts['db-user'] ?? 'root');
        $dbPass = (string)($rawOpts['db-pass'] ?? '');

        echo "[*] Using Custom MySQL Connection: {$dbUser}@{$dbHost}:{$dbPort}/{$dbName}\n";
        $dsn = "mysql:host={$dbHost};port={$dbPort};dbname={$dbName};charset=utf8mb4";
        $pdo = new PDO($dsn, $dbUser, $dbPass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        Database::setConnection($pdo);
    } else {
        $pdo = Database::getConnection();
    }
} catch (Throwable $e) {
    fwrite(STDERR, "[FATAL ERROR] Cannot connect to database: " . $e->getMessage() . "\n");
    logMigration("[FATAL] DB Connection failed: " . $e->getMessage(), $logFile);
    exit(1);
}


// --------------------------------------------------------------------------
// 3. Dataset Definitions (Full Client Data from articlesData.js, etc.)
// --------------------------------------------------------------------------
$dataset = [
    'categories' => [
        ['name' => 'Sustainability', 'slug' => 'sustainability', 'color' => '#21865A', 'sort_order' => 1, 'description' => 'Ecosystem restoration, nature-based removals, and corporate sustainability.'],
        ['name' => 'Clean Energy', 'slug' => 'clean-energy', 'color' => '#42B883', 'sort_order' => 2, 'description' => 'Renewable power infrastructure, grid displacement, and energy transition audits.'],
        ['name' => 'Climate Action', 'slug' => 'climate-action', 'color' => '#185C43', 'sort_order' => 3, 'description' => 'Scope 1-3 reduction roadmaps, corporate climate governance, and supply chain decarbonization.'],
        ['name' => 'Agriculture', 'slug' => 'agriculture', 'color' => '#8CE0A7', 'sort_order' => 4, 'description' => 'Regenerative agronomy, soil organic carbon protocols, and FPO advisory.'],
        ['name' => 'Carbon Credits', 'slug' => 'carbon-credits', 'color' => '#0E3B27', 'sort_order' => 5, 'description' => 'Registry compliance, additionality verification, and Article 6 ITMO frameworks.'],
        ['name' => 'Company News', 'slug' => 'company-news', 'color' => '#34D399', 'sort_order' => 6, 'description' => 'Official announcements, accreditation expansions, and leadership milestones.'],
    ],

    'articles' => [
        [
            'slug' => 'nature-based-solutions-healthier-planet',
            'title' => 'The Rise of Nature-Based Solutions for a Healthier Planet',
            'category_slug' => 'sustainability',
            'badge' => 'FEATURED ARTICLE',
            'excerpt' => 'Discover how nature-based solutions can restore ecosystems, capture carbon and create long-term value for communities around the world.',
            'author_name' => 'Sarah Green',
            'author_role' => 'Head of Nature-Based Systems',
            'author_avatar' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80',
            'author_bio' => 'Environmental scientist and auditor with over 14 years of experience leading biological carbon sequestration and mangrove wetland restoration projects under VCS and Gold Standard frameworks across Africa and Southeast Asia.',
            'date_display' => 'Mar 12, 2024',
            'read_time' => '8 min read',
            'cover_image_url' => 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&auto=format&fit=crop&q=80',
            'image_caption' => 'High-altitude canopy survey of restored mangrove biosphere reserves, Alternate Green field audit.',
            'tags' => ['Nature-Based Solutions', 'Carbon Removal', 'Verra VCS', 'Biodiversity', 'Ecosystem Restoration'],
            'seo_title' => 'The Rise of Nature-Based Solutions for a Healthier Planet | Alternate Green',
            'seo_description' => 'Learn how nature-based solutions (NbS) restore ecosystems, quantify carbon sinks with satellite and LiDAR, and generate high-integrity carbon credits.',
            'toc' => [
                ['id' => 'introduction', 'title' => 'The Pivotal Role of Biological Carbon'],
                ['id' => 'technological-rigor', 'title' => 'Quantification: From Satellites to Soil Cores'],
                ['id' => 'methodology-standards', 'title' => 'VCS & Gold Standard Methodologies'],
                ['id' => 'community-permanence', 'title' => 'Permanence Buffers and Community Co-Benefits'],
                ['id' => 'future-outlook', 'title' => 'The Next Decade of Nature Finance'],
            ],
            'sections' => [
                ['type' => 'paragraph', 'text' => 'As global carbon markets undergo intense scrutiny and regulatory formalization, Nature-Based Solutions (NbS) have solidified their standing as the cornerstone of credible corporate net-zero roadmaps.'],
                ['type' => 'heading2', 'id' => 'introduction', 'text' => 'The Pivotal Role of Biological Carbon'],
                ['type' => 'paragraph', 'text' => 'Unlike mechanical direct air capture (DAC) and chemical scrubbing systems—technologies that remain capital-intensive and energy-hungry—nature-based systems deliver immediate ecological dividends.'],
                ['type' => 'blockquote', 'quote' => 'Carbon credits cannot exist in an ecological vacuum. True climate integrity demands that atmospheric removal is inseparable from biodiversity preservation and community tenure.', 'author' => 'Sarah Green', 'role' => 'Head of Nature-Based Systems, Alternate Green'],
            ],
            'related_slugs' => ['nature-based-solutions-net-zero', 'complete-guide-carbon-credits-2024', 'soil-carbon-regenerative-agriculture'],
            'published_at' => '2024-03-12 00:00:00',
        ],
        [
            'slug' => 'nature-based-solutions-net-zero',
            'title' => 'The Role of Nature-Based Solutions in a Net Zero Future',
            'category_slug' => 'sustainability',
            'badge' => null,
            'excerpt' => 'Exploring how nature-based solutions can restore ecosystems, capture carbon and create long-term value for communities.',
            'author_name' => 'Sarah Green',
            'author_role' => 'Head of Nature-Based Systems',
            'author_avatar' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80',
            'author_bio' => 'Environmental scientist and auditor with over 14 years of experience leading biological carbon sequestration and mangrove wetland restoration projects under VCS and Gold Standard frameworks.',
            'date_display' => 'Mar 12, 2024',
            'read_time' => '6 min read',
            'cover_image_url' => 'https://images.unsplash.com/photo-1492496913980-501348b61469?w=1200&auto=format&fit=crop&q=80',
            'image_caption' => 'Field verification of continuous canopy growth in biodiversity corridor.',
            'tags' => ['Net Zero', 'Nature-Based Solutions', 'ISO 14064', 'SBTi', 'Corporate Decarbonization'],
            'seo_title' => 'The Role of Nature-Based Solutions in a Net Zero Future | Alternate Green',
            'seo_description' => 'How corporate sustainability leaders evaluate permanence risks, leakage assessments, and co-benefit validation under ISO 14064-3 and SBTi roadmaps.',
            'toc' => [
                ['id' => 'sbti-alignment', 'title' => 'Alignment with Science-Based Targets (SBTi)'],
                ['id' => 'iso-verification', 'title' => 'ISO 14064-3 Validation Standards'],
                ['id' => 'risk-mitigation', 'title' => 'Permanence & Leakage Risk Mitigation'],
                ['id' => 'strategic-roadmap', 'title' => 'Implementation Roadmap for Enterprises'],
            ],
            'sections' => [
                ['type' => 'paragraph', 'text' => 'Biological sequestration projects offer rapid, scalable emissions abatement while bolstering biodiversity. This technical analysis explores how corporate buyers evaluate permanence risks, leakage assessments, and co-benefit validation under ISO 14064-3 standards.'],
                ['type' => 'heading2', 'id' => 'sbti-alignment', 'text' => 'Alignment with Science-Based Targets (SBTi)'],
                ['type' => 'paragraph', 'text' => 'The Science Based Targets initiative Corporate Net-Zero Standard defines clear rules for long-term climate targets.'],
            ],
            'related_slugs' => ['nature-based-solutions-healthier-planet', 'complete-guide-carbon-credits-2024', '5-ways-businesses-accelerate-climate-action'],
            'published_at' => '2024-03-12 00:00:00',
        ],
        [
            'slug' => 'complete-guide-carbon-credits-2024',
            'title' => 'A Complete Guide to Carbon Credits in 2024',
            'category_slug' => 'clean-energy',
            'badge' => null,
            'excerpt' => 'Understand how carbon credits work, their benefits for businesses and what the future holds for voluntary carbon markets.',
            'author_name' => 'James Wilson',
            'author_role' => 'Head of Carbon Advisory & Registry Compliance',
            'author_avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
            'author_bio' => 'Former UNFCCC technical advisor with 18 years specializing in registry protocol alignment, Article 6 transfers, and carbon asset portfolio management.',
            'date_display' => 'Mar 8, 2024',
            'read_time' => '8 min read',
            'cover_image_url' => 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&auto=format&fit=crop&q=80',
            'image_caption' => 'Grid-connected wind energy installation under third-party designated verification.',
            'tags' => ['Carbon Credits', 'Clean Energy', 'Verra', 'Gold Standard', 'Article 6'],
            'seo_title' => 'A Complete Guide to Carbon Credits in 2024 | Alternate Green',
            'seo_description' => 'Everything you need to know about voluntary carbon markets in 2024: credit lifecycles, registry milestones, additionality, and designated operational entities.',
            'toc' => [
                ['id' => 'carbon-market-anatomy', 'title' => 'Anatomy of a Carbon Credit'],
                ['id' => 'compliance-vs-vcm', 'title' => 'Compliance Systems vs. Voluntary Carbon Markets'],
                ['id' => 'additionality-integrity', 'title' => 'Additionality and Baseline Methodologies'],
            ],
            'sections' => [
                ['type' => 'paragraph', 'text' => 'Carbon markets are undergoing fundamental structural evolution. With the operationalization of Article 6 mechanisms and stricter registry standards, understanding additionality and corresponding adjustments has become essential.'],
            ],
            'related_slugs' => ['nature-based-solutions-net-zero', 'article-6-paris-agreement-audit-readiness', '5-ways-businesses-accelerate-climate-action'],
            'published_at' => '2024-03-08 00:00:00',
        ],
        [
            'slug' => '5-ways-businesses-accelerate-climate-action',
            'title' => '5 Ways Businesses Can Accelerate Climate Action',
            'category_slug' => 'climate-action',
            'badge' => null,
            'excerpt' => 'Practical steps companies can take today to reduce emissions, build resilience and create a positive environmental impact.',
            'author_name' => 'Priya Sharma',
            'author_role' => 'ESG & Sustainability Lead Consultant',
            'author_avatar' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80',
            'author_bio' => 'Corporate ESG strategist advising Fortune 500 leadership on Scope 3 supply chain transformation, CSRD readiness, and climate disclosure compliance.',
            'date_display' => 'Mar 1, 2024',
            'read_time' => '5 min read',
            'cover_image_url' => 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=80',
            'image_caption' => 'Renewable energy infrastructure integrated within industrial logistics hub.',
            'tags' => ['Climate Action', 'ESG Strategy', 'Scope 3', 'Renewable Energy', 'Supply Chain'],
            'seo_title' => '5 Ways Businesses Can Accelerate Climate Action | Alternate Green',
            'seo_description' => 'Discover 5 tactical interventions companies can implement today: automated carbon accounting, PPAs, verified offsets, circular loops, and board-level climate governance.',
            'toc' => [
                ['id' => 'intervention-1', 'title' => '1. Automated GHG Accounting'],
                ['id' => 'intervention-2', 'title' => '2. Renewable Energy PPAs'],
                ['id' => 'intervention-3', 'title' => '3. Scope 3 Supplier Engagement'],
            ],
            'sections' => [
                ['type' => 'paragraph', 'text' => 'From Scope 3 supply chain decarbonization to third-party ESG verification, organizations that take proactive climate action secure durable competitive advantages.'],
            ],
            'related_slugs' => ['nature-based-solutions-net-zero', 'complete-guide-carbon-credits-2024', 'soil-carbon-regenerative-agriculture'],
            'published_at' => '2024-03-01 00:00:00',
        ],
        [
            'slug' => 'soil-carbon-regenerative-agriculture',
            'title' => 'Regenerative Agriculture: Transforming Topsoil into Carbon Sinks',
            'category_slug' => 'agriculture',
            'badge' => null,
            'excerpt' => 'Analyzing VM0042 methodology updates and digital MRV systems empowering smallholder farming communities.',
            'author_name' => 'Dr. Aruna Sen',
            'author_role' => 'Director of Agro-Ecosystems & Technical Assurance',
            'author_avatar' => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&auto=format&fit=crop&q=80',
            'author_bio' => 'Agronomist with a doctorate in Soil Science and 16 years leading regenerative agriculture programs, digital MRV soil sensor pilots, and FPO climate capacity building.',
            'date_display' => 'Feb 26, 2024',
            'read_time' => '7 min read',
            'cover_image_url' => 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&auto=format&fit=crop&q=80',
            'image_caption' => 'Regenerative cover cropping trials under digital soil moisture and carbon monitoring.',
            'tags' => ['Regenerative Agriculture', 'Soil Carbon', 'VM0042', 'FPO Advisory', 'Food Systems'],
            'seo_title' => 'Regenerative Agriculture: Transforming Topsoil into Carbon Sinks | Alternate Green',
            'seo_description' => 'How VM0042 methodology updates and remote-sensing soil moisture analysis empower farmer producer organizations to verify soil organic carbon credits.',
            'toc' => [
                ['id' => 'soil-organic-carbon', 'title' => 'The Soil Carbon Opportunity'],
                ['id' => 'vm0042-updates', 'title' => 'Navigating VM0042 Standards'],
            ],
            'sections' => [
                ['type' => 'paragraph', 'text' => 'Soil organic carbon (SOC) sequestration offers one of the most promising agricultural pathways for emissions reduction.'],
            ],
            'related_slugs' => ['nature-based-solutions-healthier-planet', 'nature-based-solutions-net-zero', 'article-6-paris-agreement-audit-readiness'],
            'published_at' => '2024-02-26 00:00:00',
        ],
        [
            'slug' => 'article-6-paris-agreement-audit-readiness',
            'title' => 'Article 6 & Corresponding Adjustments: 2024 Audit Guidelines',
            'category_slug' => 'carbon-credits',
            'badge' => null,
            'excerpt' => 'What project developers must know about host country authorizations, ITMO transfers, and double-counting avoidance.',
            'author_name' => 'Kaviraj Singh',
            'author_role' => 'Principal Carbon Auditor & Regulatory Lead',
            'author_avatar' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop&q=80',
            'author_bio' => 'Accredited Lead Auditor under ISO 14065 with over 15 years verifying industrial energy efficiency and international carbon compliance frameworks.',
            'date_display' => 'Feb 19, 2024',
            'read_time' => '6 min read',
            'cover_image_url' => 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80',
            'image_caption' => 'Digital global environmental registry network nodes under continuous security audit.',
            'tags' => ['Article 6', 'Paris Agreement', 'ITMO', 'Carbon Accounting', 'DOE Audit'],
            'seo_title' => 'Article 6 & Corresponding Adjustments: 2024 Audit Guidelines | Alternate Green',
            'seo_description' => 'What carbon project developers need to know about host country authorization letters, ITMO cross-border transfers, and double-counting avoidance.',
            'toc' => [
                ['id' => 'article-6-framework', 'title' => 'The Article 6 Mechanism Overview'],
                ['id' => 'corresponding-adjustments', 'title' => 'Corresponding Adjustments Explained'],
            ],
            'sections' => [
                ['type' => 'paragraph', 'text' => 'Bilateral carbon trade under Article 6.2 of the Paris Agreement demands host-country letters of authorization and verified corresponding adjustments.'],
            ],
            'related_slugs' => ['complete-guide-carbon-credits-2024', 'nature-based-solutions-net-zero', 'alternate-green-accreditation-expansion'],
            'published_at' => '2024-02-19 00:00:00',
        ],
        [
            'slug' => 'alternate-green-accreditation-expansion',
            'title' => 'Alternate Green Expands Global Validation Footprint Across Asia & MENA',
            'category_slug' => 'company-news',
            'badge' => null,
            'excerpt' => 'Announcing expanded designated operational entity scopes covering renewable energy and biological carbon sinks.',
            'author_name' => 'Editorial Desk',
            'author_role' => 'Corporate Communications & Governance Team',
            'author_avatar' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80',
            'author_bio' => 'Official news and regulatory announcements directly from Alternate Green executive leadership and the global accreditation council.',
            'date_display' => 'Feb 12, 2024',
            'read_time' => '4 min read',
            'cover_image_url' => 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80',
            'image_caption' => 'Alternate Green international headquarters and regional technical accreditation offices.',
            'tags' => ['Company News', 'Accreditation', 'Global Expansion', 'Verra', 'Gold Standard'],
            'seo_title' => 'Alternate Green Expands Global Validation Footprint | Company News',
            'seo_description' => 'Alternate Green broadens Designated Operational Entity audit scopes across Asia and MENA for Verra VCS, Gold Standard, and GCC frameworks.',
            'toc' => [
                ['id' => 'regional-demand', 'title' => 'Surging Demand for Accredited Environmental Assurance'],
                ['id' => 'expanded-scopes', 'title' => 'New Sector Scopes & Accreditations'],
            ],
            'sections' => [
                ['type' => 'paragraph', 'text' => 'With increasing regional demand for independent environmental assurance, Alternate Green has extended its auditor network across seven new regional jurisdictions.'],
            ],
            'related_slugs' => ['article-6-paris-agreement-audit-readiness', 'complete-guide-carbon-credits-2024', 'nature-based-solutions-healthier-planet'],
            'published_at' => '2024-02-12 00:00:00',
        ],
    ],

    'projects' => [
        [
            'title' => '250 MW Grid-Connected Solar PV Park',
            'slug' => '250-mw-grid-connected-solar-pv-park',
            'category' => 'Renewable Energy',
            'country' => 'India (Rajasthan)',
            'applicable_standards' => 'Verra VCS (VMR0006)',
            'impact_metrics' => '420,000 tCO2e / year',
            'project_description' => 'Independent validation and annual verification of clean electricity generation displacing coal-heavy regional grid power.',
            'image_url' => 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=700&auto=format&fit=crop&q=80',
            'is_featured' => 1,
            'sort_order' => 1,
        ],
        [
            'title' => 'Coastal Mangrove Restoration & Blue Carbon',
            'slug' => 'coastal-mangrove-restoration-blue-carbon',
            'category' => 'Nature-Based / AFOLU',
            'country' => 'Southeast Asia',
            'applicable_standards' => 'Plan Vivo & Verra ARR',
            'impact_metrics' => '180,000 tCO2e / year',
            'project_description' => 'Rigorous biomass field sampling, tidal hydrological assessment, and community benefit validation across 4,500 hectares.',
            'image_url' => 'https://images.unsplash.com/photo-1544979590-37e9b47eb705?w=700&auto=format&fit=crop&q=80',
            'is_featured' => 1,
            'sort_order' => 2,
        ],
        [
            'title' => 'Agricultural Biomass Cogeneration Facility',
            'slug' => 'agricultural-biomass-cogeneration-facility',
            'category' => 'Energy Efficiency',
            'country' => 'Turkey',
            'applicable_standards' => 'Gold Standard for the Global Goals',
            'impact_metrics' => '125,000 tCO2e / year',
            'project_description' => 'Validation of agricultural residue fuel utilization replacing fossil fuel boilers in industrial processing plants.',
            'image_url' => 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700&auto=format&fit=crop&q=80',
            'is_featured' => 0,
            'sort_order' => 3,
        ],
        [
            'title' => 'Regenerative Agriculture & Soil Carbon Protocol',
            'slug' => 'regenerative-agriculture-soil-carbon-protocol',
            'category' => 'Agriculture',
            'country' => 'India (Madhya Pradesh)',
            'applicable_standards' => 'Verra VM0042 Methodology',
            'impact_metrics' => '95,000 tCO2e / year',
            'project_description' => 'Verification of reduced tillage, cover cropping, and biological input regimes across 12,000 smallholder farmers.',
            'image_url' => 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=700&auto=format&fit=crop&q=80',
            'is_featured' => 0,
            'sort_order' => 4,
        ],
        [
            'title' => '150 MW Offshore Wind Power Verification',
            'slug' => '150-mw-offshore-wind-power-verification',
            'category' => 'Renewable Energy',
            'country' => 'United Kingdom / North Sea',
            'applicable_standards' => 'GCC & ISO 14064-2',
            'impact_metrics' => '310,000 tCO2e / year',
            'project_description' => 'Turbine generation data audit, transmission loss calculations, and offshore substation metering validation.',
            'image_url' => 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=700&auto=format&fit=crop&q=80',
            'is_featured' => 0,
            'sort_order' => 5,
        ],
        [
            'title' => 'Industrial Cement Kiln Waste Heat Recovery',
            'slug' => 'industrial-cement-kiln-waste-heat-recovery',
            'category' => 'Energy Efficiency',
            'country' => 'United Arab Emirates',
            'applicable_standards' => 'Global Carbon Council (GCC)',
            'impact_metrics' => '140,000 tCO2e / year',
            'project_description' => 'Capture of high-temperature preheater exhaust gases to drive a 22 MW captive steam turbine generator.',
            'image_url' => 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&auto=format&fit=crop&q=80',
            'is_featured' => 0,
            'sort_order' => 6,
        ],
    ],

    'services' => [
        [
            'slug' => 'climate-change-carbon',
            'title' => 'Climate Change & Carbon Validation and Verification',
            'badge' => 'UNFCCC DOE',
            'icon_name' => 'Wind',
            'summary' => 'Independent assessment under UNFCCC CDM, Verra VCS, Gold Standard, and GCC to ensure credits meet additionality, permanence, and registry criteria.',
            'sort_order' => 1,
        ],
        [
            'slug' => 'esg-sustainability',
            'title' => 'ESG & Sustainability Advisory',
            'badge' => 'Assurance Standards',
            'icon_name' => 'TrendingUp',
            'summary' => 'Corporate materiality analysis, ESG reporting disclosure (GRI, BRSR, SASB, TCFD, ISSB), and independent assurance statements.',
            'sort_order' => 2,
        ],
        [
            'slug' => 'net-zero-decarbonization',
            'title' => 'Net Zero & Decarbonization Pathways',
            'badge' => 'Science-Aligned',
            'icon_name' => 'ShieldCheck',
            'summary' => 'Comprehensive GHG accounting (Scope 1, 2, and 3), science-based emissions reduction roadmaps, and decarbonization milestone tracking.',
            'sort_order' => 3,
        ],
        [
            'slug' => 'agriculture-fpo',
            'title' => 'Agriculture & FPO Advisory',
            'badge' => 'Regenerative Agriculture',
            'icon_name' => 'Sprout',
            'summary' => 'Capacity building and climate-smart agronomy advisory for Farmer Producer Organizations, improving soil organic carbon and market access.',
            'sort_order' => 4,
        ],
        [
            'slug' => 'environmental-due-diligence',
            'title' => 'Environmental Due Diligence',
            'badge' => 'Risk Mitigation',
            'icon_name' => 'FileSearch',
            'summary' => 'Phase I and Phase II environmental site assessments, regulatory compliance audits, and liability mitigation for commercial transactions.',
            'sort_order' => 5,
        ],
        [
            'slug' => 'energy-audits',
            'title' => 'Energy & Environmental Audits',
            'badge' => 'Efficiency Auditing',
            'icon_name' => 'Zap',
            'summary' => 'Detailed energy balance reviews, industrial heat recovery analysis, and resource optimization reducing operational expenditure and emissions.',
            'sort_order' => 6,
        ],
        [
            'slug' => 'carbon-credits',
            'title' => 'Carbon Credit Advisory',
            'badge' => 'Market Integrity',
            'icon_name' => 'Coins',
            'summary' => 'End-to-end guidance through credit baseline setting, registry documentation, Article 6 alignment, and voluntary market onboarding.',
            'sort_order' => 7,
        ],
    ],

    'team' => [
        [
            'name' => 'Kaviraj Singh',
            'role' => 'Managing Director & Founder',
            'credentials' => 'Lead Greenhouse Gas Auditor • 20+ Years Expertise',
            'bio' => 'Leading climate expert with extensive background in UNFCCC CDM, Verra, and international carbon governance.',
            'type' => 'leadership',
            'image_url' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
            'sort_order' => 1,
        ],
        [
            'name' => 'Dr. Ashok Kumar',
            'role' => 'Technical Director & Lead Auditor',
            'credentials' => 'Ph.D. Environmental Sciences • Sectoral Expert',
            'bio' => 'Directs Alternate Green’s technical evaluation committee ensuring methodological precision across AFOLU and renewable projects.',
            'type' => 'leadership',
            'image_url' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
            'sort_order' => 2,
        ],
        [
            'name' => 'Priyanka Sharma',
            'role' => 'Head of ESG & Corporate Sustainability',
            'credentials' => 'GRI Certified • Sustainability Assurance Lead',
            'bio' => 'Specializes in corporate ESG disclosure, BRSR compliance, and sustainability assurance for multinational corporations.',
            'type' => 'leadership',
            'image_url' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
            'sort_order' => 3,
        ],
        [
            'name' => 'Marcus Vance',
            'role' => 'Head of International Operations (Europe & UK)',
            'credentials' => 'Carbon Markets Strategist • Oxford Alum',
            'bio' => 'Coordinates European and Article 6 verification engagements, international registry relations, and digital workflows.',
            'type' => 'leadership',
            'image_url' => 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80',
            'sort_order' => 4,
        ],
        [
            'name' => 'Er. Rajesh Mathur',
            'role' => 'Sectoral Lead: Energy & Industrial Processes',
            'credentials' => 'Lead Auditor ISO 14065 • Energy Systems M.Tech',
            'bio' => 'Thermal power, renewables, cement, steel, and chemical production auditor.',
            'type' => 'committee_head',
            'committee_title' => 'Energy & Industrial Processes',
            'committee_scope' => 'Thermal power, renewables, cement, steel, chemical production.',
            'image_url' => 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&auto=format&fit=crop&q=80',
            'sort_order' => 5,
        ],
        [
            'name' => 'Dr. Aruna Sen',
            'role' => 'Sectoral Lead: AFOLU & Nature-Based Systems',
            'credentials' => 'Ph.D. Soil Science • Forest Biometrics Specialist',
            'bio' => 'Forestry, blue carbon, regenerative agronomy, and soil organic carbon protocol lead.',
            'type' => 'committee_head',
            'committee_title' => 'AFOLU & Nature-Based Solutions',
            'committee_scope' => 'Forestry, blue carbon, regenerative agronomy, soil carbon.',
            'image_url' => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=80',
            'sort_order' => 6,
        ],
        [
            'name' => 'Tariq Al-Mansoor',
            'role' => 'Sectoral Lead: Waste Handling & Methane Capture',
            'credentials' => 'Environmental Engineer • Methane Mitigation Lead',
            'bio' => 'Municipal solid waste, landfill gas, anaerobic wastewater treatment evaluation.',
            'type' => 'committee_head',
            'committee_title' => 'Waste Handling & Methane Capture',
            'committee_scope' => 'Municipal solid waste, landfill gas, anaerobic wastewater treatment.',
            'image_url' => 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=80',
            'sort_order' => 7,
        ],
        [
            'name' => 'Priyanka Sharma',
            'role' => 'Sectoral Lead: Corporate ESG Assurance',
            'credentials' => 'GRI & SASB Fellow • ISAE 3000 Reviewer',
            'bio' => 'BRSR, GRI Standards, materiality determination, and ISAE 3000 assurance reviews.',
            'type' => 'committee_head',
            'committee_title' => 'Corporate ESG Assurance',
            'committee_scope' => 'BRSR, GRI Standards, materiality determination, ISAE 3000.',
            'image_url' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
            'sort_order' => 8,
        ],
    ],

    'jobs' => [
        [
            'title' => 'Senior Lead Greenhouse Gas (GHG) Auditor',
            'slug' => 'senior-lead-greenhouse-gas-auditor',
            'sector' => 'Renewables & Industrial Energy',
            'location' => 'New Delhi / Gurugram, India (Hybrid)',
            'employment_type' => 'Full-time',
            'description' => 'Lead independent validation and verification audits under UNFCCC CDM, Verra VCS, and GCC. Minimum 6 years experience in sectoral scope auditing.',
            'requirements' => 'Bachelor or Master degree in Environmental Engineering, Energy Management, or related field. Approved Lead Auditor status under ISO 14065 or CDM DOE scopes.',
            'sort_order' => 1,
        ],
        [
            'title' => 'AFOLU & Forestry Carbon Specialist',
            'slug' => 'afolu-forestry-carbon-specialist',
            'sector' => 'Nature-Based Solutions',
            'location' => 'Dubai, UAE / Remote',
            'employment_type' => 'Full-time',
            'description' => 'Technical evaluations of ARR, IFM, and soil organic carbon projects under Verra and Gold Standard methodologies.',
            'requirements' => 'Degree in Forestry, Ecology, or Agronomy. Demonstrated proficiency in remote sensing LiDAR and VCS VM0007 / VM0042 accounting methodologies.',
            'sort_order' => 2,
        ],
        [
            'title' => 'ESG & BRSR Assurance Consultant',
            'slug' => 'esg-brsr-assurance-consultant',
            'sector' => 'Corporate Sustainability',
            'location' => 'London, UK / Remote',
            'employment_type' => 'Full-time',
            'description' => 'Conducting corporate ESG disclosures, BRSR reasonable assurance reviews, and double materiality assessments for listed enterprises.',
            'requirements' => 'Proven expertise with GRI, SASB, TCFD, and CSRD compliance. Experience conducting limited and reasonable assurance under ISAE 3000 / AA1000AS.',
            'sort_order' => 3,
        ],
        [
            'title' => 'Carbon Market Technical Analyst',
            'slug' => 'carbon-market-technical-analyst',
            'sector' => 'Article 6 & Registries',
            'location' => 'Riyadh, Saudi Arabia',
            'employment_type' => 'Full-time',
            'description' => 'Assessing bilateral carbon project eligibility, methodology calculations, and registry onboarding workflows.',
            'requirements' => 'Background in environmental economics or clean energy finance. Familiarity with Article 6 ITMO authorizations and VCM registry databases.',
            'sort_order' => 4,
        ],
    ],

    'navigation' => [
        // Header Main Links
        ['menu_location' => 'header', 'label' => 'Home', 'url' => '/', 'sort_order' => 1, 'target' => '_self'],
        ['menu_location' => 'header', 'label' => 'About Us', 'url' => '/about', 'sort_order' => 2, 'target' => '_self'],
        ['menu_location' => 'header', 'label' => 'Services', 'url' => '/services', 'sort_order' => 3, 'target' => '_self'],
        ['menu_location' => 'header', 'label' => 'Projects', 'url' => '/projects', 'sort_order' => 4, 'target' => '_self'],
        ['menu_location' => 'header', 'label' => 'Accreditations', 'url' => '/accreditations', 'sort_order' => 5, 'target' => '_self'],
        ['menu_location' => 'header', 'label' => 'Insights', 'url' => '/insights', 'sort_order' => 6, 'target' => '_self'],
        ['menu_location' => 'header', 'label' => 'Contact Us', 'url' => '/contact', 'sort_order' => 7, 'target' => '_self'],

        // Footer Services Column
        ['menu_location' => 'footer_services', 'label' => 'Climate Change & Carbon V&V', 'url' => '/services/climate-change-carbon', 'sort_order' => 1, 'target' => '_self'],
        ['menu_location' => 'footer_services', 'label' => 'ESG & Sustainability', 'url' => '/services/esg-sustainability', 'sort_order' => 2, 'target' => '_self'],
        ['menu_location' => 'footer_services', 'label' => 'Net Zero & Decarbonization', 'url' => '/services/net-zero-decarbonization', 'sort_order' => 3, 'target' => '_self'],
        ['menu_location' => 'footer_services', 'label' => 'Agriculture & FPO Advisory', 'url' => '/services/agriculture-fpo', 'sort_order' => 4, 'target' => '_self'],
        ['menu_location' => 'footer_services', 'label' => 'Environmental Due Diligence', 'url' => '/services/environmental-due-diligence', 'sort_order' => 5, 'target' => '_self'],
        ['menu_location' => 'footer_services', 'label' => 'Energy & Environmental Audits', 'url' => '/services/energy-audits', 'sort_order' => 6, 'target' => '_self'],
        ['menu_location' => 'footer_services', 'label' => 'Carbon Credits', 'url' => '/services/carbon-credits', 'sort_order' => 7, 'target' => '_self'],

        // Footer Company Column
        ['menu_location' => 'footer_company', 'label' => 'About Us', 'url' => '/about', 'sort_order' => 1, 'target' => '_self'],
        ['menu_location' => 'footer_company', 'label' => 'Projects & Portfolio', 'url' => '/projects', 'sort_order' => 2, 'target' => '_self'],
        ['menu_location' => 'footer_company', 'label' => 'Earthlink Digital Platform', 'url' => '/earthlink', 'sort_order' => 3, 'target' => '_self'],
        ['menu_location' => 'footer_company', 'label' => 'Accreditations & Registries', 'url' => '/accreditations', 'sort_order' => 4, 'target' => '_self'],
        ['menu_location' => 'footer_company', 'label' => 'Our Team', 'url' => '/team', 'sort_order' => 5, 'target' => '_self'],
        ['menu_location' => 'footer_company', 'label' => 'Earthscoop Insights', 'url' => '/insights', 'sort_order' => 6, 'target' => '_self'],
        ['menu_location' => 'footer_company', 'label' => 'Careers', 'url' => '/careers', 'sort_order' => 7, 'target' => '_self'],
        ['menu_location' => 'footer_company', 'label' => 'Contact Us', 'url' => '/contact', 'sort_order' => 8, 'target' => '_self'],
    ],

    'settings' => [
        ['key' => 'site_name', 'value' => 'Alternate Green', 'type' => 'string', 'group' => 'general', 'desc' => 'Official organization brand name.'],
        ['key' => 'site_tagline', 'value' => 'Accredited Environmental & Sustainability Assurance', 'type' => 'string', 'group' => 'general', 'desc' => 'Global brand tagline.'],
        ['key' => 'contact_email', 'value' => 'contact@alternategreen.com', 'type' => 'string', 'group' => 'contact', 'desc' => 'Primary inbound email address.'],
        ['key' => 'support_phone', 'value' => '951-520-5483', 'type' => 'string', 'group' => 'contact', 'desc' => 'Direct consultation phone number.'],
        ['key' => 'headquarters_address', 'value' => 'Sector 32, Institutional Area, Gurugram / New Delhi', 'type' => 'string', 'group' => 'contact', 'desc' => 'Global headquarters.'],
        ['key' => 'middle_east_address', 'value' => 'Dubai Silicon Oasis, DDP, Dubai, UAE', 'type' => 'string', 'group' => 'contact', 'desc' => 'Regional Middle East hub.'],
        ['key' => 'europe_address', 'value' => 'Covent Garden, London, United Kingdom', 'type' => 'string', 'group' => 'contact', 'desc' => 'European & UK office.'],
        ['key' => 'accreditation_summary', 'value' => 'UNFCCC CDM • Verra VCS • Gold Standard • GCC', 'type' => 'string', 'group' => 'compliance', 'desc' => 'Global accreditation credentials.'],
        ['key' => 'meta_default_title', 'value' => 'Alternate Green | Accredited Environmental & Sustainability Assurance', 'type' => 'string', 'group' => 'seo', 'desc' => 'Fallback browser title.'],
        ['key' => 'meta_default_description', 'value' => 'Independent verification, validation, GHG accounting, and ESG advisory across 40+ countries.', 'type' => 'string', 'group' => 'seo', 'desc' => 'Fallback search engine snippet.'],
        ['key' => 'social_linkedin', 'value' => 'https://linkedin.com/company/alternategreen', 'type' => 'string', 'group' => 'social', 'desc' => 'Official LinkedIn page.'],
        ['key' => 'social_twitter', 'value' => 'https://twitter.com/alternategreen', 'type' => 'string', 'group' => 'social', 'desc' => 'Official X / Twitter handle.'],
    ],
];

// --------------------------------------------------------------------------
// 4. Execution Pipeline & State Tracking
// --------------------------------------------------------------------------
$stats = [];
$entitiesToProcess = ($targetEntity === 'all')
    ? ['categories', 'articles', 'projects', 'services', 'team', 'jobs', 'navigation', 'settings']
    : [$targetEntity];

// Table mapping helper
function getTableName(string $entity): string {
    switch ($entity) {
        case 'categories': return 'categories';
        case 'articles':   return 'articles';
        case 'projects':   return 'projects';
        case 'services':   return 'services';
        case 'team':       return 'team_members';
        case 'jobs':       return 'job_openings';
        case 'navigation': return 'navigation_items';
        case 'settings':   return 'site_settings';
        default:           return $entity;
    }
}

// 4.1 Collect Pre-Migration Baseline Counts
$beforeCounts = [];
foreach (['categories', 'articles', 'projects', 'services', 'team', 'jobs', 'navigation', 'settings'] as $ent) {
    $tbl = getTableName($ent);
    try {
        $stmt = $pdo->query("SELECT COUNT(*) FROM `{$tbl}`");
        $beforeCounts[$ent] = (int)$stmt->fetchColumn();
    } catch (Throwable $e) {
        $beforeCounts[$ent] = 0;
    }
}

// Start Transaction
$pdo->beginTransaction();

try {
    foreach ($entitiesToProcess as $entity) {
        if (!isset($dataset[$entity])) {
            echo "[!] Unknown entity '{$entity}', skipping.\n";
            continue;
        }

        echo ">>> Processing Entity: [" . strtoupper($entity) . "] (" . count($dataset[$entity]) . " records)\n";
        logMigration("Processing entity '{$entity}'...", $logFile);

        $counts = ['imported' => 0, 'updated' => 0, 'skipped' => 0, 'rejected' => 0];

        switch ($entity) {
            case 'categories':
                foreach ($dataset['categories'] as $cat) {
                    $stmt = $pdo->prepare("SELECT id, updated_at, created_at FROM categories WHERE slug = :slug");
                    $stmt->execute(['slug' => $cat['slug']]);
                    $existing = $stmt->fetch();

                    if (!$existing) {
                        $ins = $pdo->prepare("INSERT INTO categories (name, slug, color, sort_order, description) VALUES (:name, :slug, :color, :sort_order, :description)");
                        $ins->execute([
                            'name' => $cat['name'],
                            'slug' => $cat['slug'],
                            'color' => $cat['color'],
                            'sort_order' => $cat['sort_order'],
                            'description' => $cat['description'],
                        ]);
                        $counts['imported']++;
                        logMigration("Categories: Imported '{$cat['slug']}'", $logFile);
                    } else {
                        // Check if updated by CMS
                        $isModified = ($existing['updated_at'] !== $existing['created_at']);
                        if ($isModified && !$isForce) {
                            $counts['skipped']++;
                            logMigration("Categories: Skipped '{$cat['slug']}' (CMS content newer)", $logFile);
                        } else {
                            $upd = $pdo->prepare("UPDATE categories SET name = :name, color = :color, sort_order = :sort_order, description = :description WHERE id = :id");
                            $upd->execute([
                                'name' => $cat['name'],
                                'color' => $cat['color'],
                                'sort_order' => $cat['sort_order'],
                                'description' => $cat['description'],
                                'id' => $existing['id'],
                            ]);
                            $counts['updated']++;
                            logMigration("Categories: Updated '{$cat['slug']}'", $logFile);
                        }
                    }
                }
                break;

            case 'articles':
                // Pre-fetch category slugs to IDs
                $catStmt = $pdo->query("SELECT slug, id FROM categories");
                $catMap = $catStmt->fetchAll(PDO::FETCH_KEY_PAIR);

                foreach ($dataset['articles'] as $art) {
                    $stmt = $pdo->prepare("SELECT id, updated_at, created_at FROM articles WHERE slug = :slug");
                    $stmt->execute(['slug' => $art['slug']]);
                    $existing = $stmt->fetch();

                    // Generate body HTML from sections
                    $bodyHtml = '';
                    foreach ($art['sections'] as $sec) {
                        if ($sec['type'] === 'paragraph') {
                            $bodyHtml .= "<p>{$sec['text']}</p>\n";
                        } elseif ($sec['type'] === 'heading2') {
                            $idAttr = !empty($sec['id']) ? " id=\"{$sec['id']}\"" : '';
                            $bodyHtml .= "<h2{$idAttr}>{$sec['text']}</h2>\n";
                        } elseif ($sec['type'] === 'blockquote') {
                            $bodyHtml .= "<blockquote><p>\"{$sec['quote']}\"</p><cite>{$sec['author']}</cite></blockquote>\n";
                        }
                    }

                    if (!$existing) {
                        $ins = $pdo->prepare("INSERT INTO articles
                            (slug, title, badge, excerpt, body, cover_image_url, image_caption,
                             author_name, author_role, author_avatar, author_bio, read_time,
                             tags, toc, sections, related_slugs, seo_title, seo_description,
                             status, published_at)
                            VALUES
                            (:slug, :title, :badge, :excerpt, :body, :cover_image_url, :image_caption,
                             :author_name, :author_role, :author_avatar, :author_bio, :read_time,
                             :tags, :toc, :sections, :related_slugs, :seo_title, :seo_description,
                             'published', :published_at)");

                        $ins->execute([
                            'slug' => $art['slug'],
                            'title' => $art['title'],
                            'badge' => $art['badge'],
                            'excerpt' => $art['excerpt'],
                            'body' => $bodyHtml,
                            'cover_image_url' => $art['cover_image_url'],
                            'image_caption' => $art['image_caption'],
                            'author_name' => $art['author_name'],
                            'author_role' => $art['author_role'],
                            'author_avatar' => $art['author_avatar'],
                            'author_bio' => $art['author_bio'],
                            'read_time' => $art['read_time'],
                            'tags' => json_encode($art['tags']),
                            'toc' => json_encode($art['toc']),
                            'sections' => json_encode($art['sections']),
                            'related_slugs' => json_encode($art['related_slugs']),
                            'seo_title' => $art['seo_title'],
                            'seo_description' => $art['seo_description'],
                            'published_at' => $art['published_at'],
                        ]);
                        $newArticleId = (int)$pdo->lastInsertId();

                        // Link primary category
                        $catSlug = $art['category_slug'];
                        if (isset($catMap[$catSlug])) {
                            $checkPivot = $pdo->prepare("SELECT 1 FROM article_categories WHERE article_id = :aid AND category_id = :cid");
                            $checkPivot->execute(['aid' => $newArticleId, 'cid' => $catMap[$catSlug]]);
                            if (!$checkPivot->fetchColumn()) {
                                $pivot = $pdo->prepare("INSERT INTO article_categories (article_id, category_id, is_primary) VALUES (:aid, :cid, 1)");
                                $pivot->execute(['aid' => $newArticleId, 'cid' => $catMap[$catSlug]]);
                            }
                        }

                        $counts['imported']++;
                        logMigration("Articles: Imported '{$art['slug']}' (ID {$newArticleId})", $logFile);
                    } else {
                        $isModified = ($existing['updated_at'] !== $existing['created_at']);
                        if ($isModified && !$isForce) {
                            $counts['skipped']++;
                            logMigration("Articles: Skipped '{$art['slug']}' (CMS content newer)", $logFile);
                        } else {
                            $upd = $pdo->prepare("UPDATE articles SET
                                title = :title, badge = :badge, excerpt = :excerpt, body = :body,
                                cover_image_url = :cover_image_url, image_caption = :image_caption,
                                author_name = :author_name, author_role = :author_role, author_avatar = :author_avatar, author_bio = :author_bio,
                                read_time = :read_time, tags = :tags, toc = :toc, sections = :sections,
                                related_slugs = :related_slugs, seo_title = :seo_title, seo_description = :seo_description,
                                status = 'published', published_at = :published_at
                                WHERE id = :id");

                            $upd->execute([
                                'title' => $art['title'],
                                'badge' => $art['badge'],
                                'excerpt' => $art['excerpt'],
                                'body' => $bodyHtml,
                                'cover_image_url' => $art['cover_image_url'],
                                'image_caption' => $art['image_caption'],
                                'author_name' => $art['author_name'],
                                'author_role' => $art['author_role'],
                                'author_avatar' => $art['author_avatar'],
                                'author_bio' => $art['author_bio'],
                                'read_time' => $art['read_time'],
                                'tags' => json_encode($art['tags']),
                                'toc' => json_encode($art['toc']),
                                'sections' => json_encode($art['sections']),
                                'related_slugs' => json_encode($art['related_slugs']),
                                'seo_title' => $art['seo_title'],
                                'seo_description' => $art['seo_description'],
                                'published_at' => $art['published_at'],
                                'id' => $existing['id'],
                            ]);

                            // Ensure pivot exists
                            $catSlug = $art['category_slug'];
                            if (isset($catMap[$catSlug])) {
                                $checkPivot = $pdo->prepare("SELECT 1 FROM article_categories WHERE article_id = :aid AND category_id = :cid");
                                $checkPivot->execute(['aid' => $existing['id'], 'cid' => $catMap[$catSlug]]);
                                if (!$checkPivot->fetchColumn()) {
                                    $pivot = $pdo->prepare("INSERT INTO article_categories (article_id, category_id, is_primary) VALUES (:aid, :cid, 1)");
                                    $pivot->execute(['aid' => $existing['id'], 'cid' => $catMap[$catSlug]]);
                                }
                            }

                            $counts['updated']++;
                            logMigration("Articles: Updated '{$art['slug']}' (ID {$existing['id']})", $logFile);
                        }
                    }
                }
                break;

            case 'projects':
                foreach ($dataset['projects'] as $prj) {
                    $stmt = $pdo->prepare("SELECT id, updated_at, created_at FROM projects WHERE slug = :slug");
                    $stmt->execute(['slug' => $prj['slug']]);
                    $existing = $stmt->fetch();

                    if (!$existing) {
                        $ins = $pdo->prepare("INSERT INTO projects
                            (title, slug, category, country, applicable_standards, impact_metrics,
                             project_description, image_url, is_featured, sort_order, status, published_at)
                            VALUES
                            (:title, :slug, :category, :country, :standards, :impact,
                             :description, :image_url, :is_featured, :sort_order, 'published', :pub_at)");
                        $ins->execute([
                            'title' => $prj['title'],
                            'slug' => $prj['slug'],
                            'category' => $prj['category'],
                            'country' => $prj['country'],
                            'standards' => $prj['applicable_standards'],
                            'impact' => $prj['impact_metrics'],
                            'description' => $prj['project_description'],
                            'image_url' => $prj['image_url'],
                            'is_featured' => $prj['is_featured'],
                            'sort_order' => $prj['sort_order'],
                            'pub_at' => date('Y-m-d H:i:s'),
                        ]);
                        $counts['imported']++;
                        logMigration("Projects: Imported '{$prj['slug']}'", $logFile);
                    } else {
                        $isModified = ($existing['updated_at'] !== $existing['created_at']);
                        if ($isModified && !$isForce) {
                            $counts['skipped']++;
                            logMigration("Projects: Skipped '{$prj['slug']}' (CMS content newer)", $logFile);
                        } else {
                            $upd = $pdo->prepare("UPDATE projects SET
                                title = :title, category = :category, country = :country,
                                applicable_standards = :standards, impact_metrics = :impact,
                                project_description = :description, image_url = :image_url,
                                is_featured = :is_featured, sort_order = :sort_order, status = 'published'
                                WHERE id = :id");
                            $upd->execute([
                                'title' => $prj['title'],
                                'category' => $prj['category'],
                                'country' => $prj['country'],
                                'standards' => $prj['applicable_standards'],
                                'impact' => $prj['impact_metrics'],
                                'description' => $prj['project_description'],
                                'image_url' => $prj['image_url'],
                                'is_featured' => $prj['is_featured'],
                                'sort_order' => $prj['sort_order'],
                                'id' => $existing['id'],
                            ]);
                            $counts['updated']++;
                            logMigration("Projects: Updated '{$prj['slug']}'", $logFile);
                        }
                    }
                }
                break;

            case 'services':
                foreach ($dataset['services'] as $srv) {
                    $stmt = $pdo->prepare("SELECT id, updated_at, created_at FROM services WHERE slug = :slug");
                    $stmt->execute(['slug' => $srv['slug']]);
                    $existing = $stmt->fetch();

                    if (!$existing) {
                        $ins = $pdo->prepare("INSERT INTO services
                            (slug, title, badge, summary, icon_name, sort_order, status)
                            VALUES
                            (:slug, :title, :badge, :summary, :icon_name, :sort_order, 'published')");
                        $ins->execute([
                            'slug' => $srv['slug'],
                            'title' => $srv['title'],
                            'badge' => $srv['badge'],
                            'summary' => $srv['summary'],
                            'icon_name' => $srv['icon_name'],
                            'sort_order' => $srv['sort_order'],
                        ]);
                        $counts['imported']++;
                        logMigration("Services: Imported '{$srv['slug']}'", $logFile);
                    } else {
                        $isModified = ($existing['updated_at'] !== $existing['created_at']);
                        if ($isModified && !$isForce) {
                            $counts['skipped']++;
                            logMigration("Services: Skipped '{$srv['slug']}' (CMS content newer)", $logFile);
                        } else {
                            $upd = $pdo->prepare("UPDATE services SET
                                title = :title, badge = :badge, summary = :summary,
                                icon_name = :icon_name, sort_order = :sort_order, status = 'published'
                                WHERE id = :id");
                            $upd->execute([
                                'title' => $srv['title'],
                                'badge' => $srv['badge'],
                                'summary' => $srv['summary'],
                                'icon_name' => $srv['icon_name'],
                                'sort_order' => $srv['sort_order'],
                                'id' => $existing['id'],
                            ]);
                            $counts['updated']++;
                            logMigration("Services: Updated '{$srv['slug']}'", $logFile);
                        }
                    }
                }
                break;

            case 'team':
                foreach ($dataset['team'] as $tm) {
                    $stmt = $pdo->prepare("SELECT id, updated_at, created_at FROM team_members WHERE name = :name AND role = :role");
                    $stmt->execute(['name' => $tm['name'], 'role' => $tm['role']]);
                    $existing = $stmt->fetch();

                    if (!$existing) {
                        $ins = $pdo->prepare("INSERT INTO team_members
                            (name, role, credentials, bio, type, committee_title, committee_scope, image_url, sort_order, is_active)
                            VALUES
                            (:name, :role, :credentials, :bio, :type, :comm_title, :comm_scope, :image_url, :sort_order, 1)");
                        $ins->execute([
                            'name' => $tm['name'],
                            'role' => $tm['role'],
                            'credentials' => $tm['credentials'],
                            'bio' => $tm['bio'],
                            'type' => $tm['type'],
                            'comm_title' => $tm['committee_title'] ?? null,
                            'comm_scope' => $tm['committee_scope'] ?? null,
                            'image_url' => $tm['image_url'],
                            'sort_order' => $tm['sort_order'],
                        ]);
                        $counts['imported']++;
                        logMigration("Team: Imported '{$tm['name']}' ({$tm['role']})", $logFile);
                    } else {
                        $isModified = ($existing['updated_at'] !== $existing['created_at']);
                        if ($isModified && !$isForce) {
                            $counts['skipped']++;
                            logMigration("Team: Skipped '{$tm['name']}' (CMS content newer)", $logFile);
                        } else {
                            $upd = $pdo->prepare("UPDATE team_members SET
                                credentials = :credentials, bio = :bio, type = :type,
                                committee_title = :comm_title, committee_scope = :comm_scope,
                                image_url = :image_url, sort_order = :sort_order, is_active = 1
                                WHERE id = :id");
                            $upd->execute([
                                'credentials' => $tm['credentials'],
                                'bio' => $tm['bio'],
                                'type' => $tm['type'],
                                'comm_title' => $tm['committee_title'] ?? null,
                                'comm_scope' => $tm['committee_scope'] ?? null,
                                'image_url' => $tm['image_url'],
                                'sort_order' => $tm['sort_order'],
                                'id' => $existing['id'],
                            ]);
                            $counts['updated']++;
                            logMigration("Team: Updated '{$tm['name']}'", $logFile);
                        }
                    }
                }
                break;

            case 'jobs':
                foreach ($dataset['jobs'] as $jb) {
                    $stmt = $pdo->prepare("SELECT id, updated_at, created_at FROM job_openings WHERE slug = :slug");
                    $stmt->execute(['slug' => $jb['slug']]);
                    $existing = $stmt->fetch();

                    if (!$existing) {
                        $ins = $pdo->prepare("INSERT INTO job_openings
                            (slug, title, sector, location, employment_type, description, requirements, status, sort_order)
                            VALUES
                            (:slug, :title, :sector, :location, :type, :desc, :reqs, 'open', :sort)");
                        $ins->execute([
                            'slug' => $jb['slug'],
                            'title' => $jb['title'],
                            'sector' => $jb['sector'],
                            'location' => $jb['location'],
                            'type' => $jb['employment_type'],
                            'desc' => $jb['description'],
                            'reqs' => $jb['requirements'] ?? null,
                            'sort' => $jb['sort_order'],
                        ]);
                        $counts['imported']++;
                        logMigration("Jobs: Imported '{$jb['slug']}'", $logFile);
                    } else {
                        $isModified = ($existing['updated_at'] !== $existing['created_at']);
                        if ($isModified && !$isForce) {
                            $counts['skipped']++;
                            logMigration("Jobs: Skipped '{$jb['slug']}' (CMS content newer)", $logFile);
                        } else {
                            $upd = $pdo->prepare("UPDATE job_openings SET
                                title = :title, sector = :sector, location = :location,
                                employment_type = :type, description = :desc, requirements = :reqs,
                                status = 'open', sort_order = :sort
                                WHERE id = :id");
                            $upd->execute([
                                'title' => $jb['title'],
                                'sector' => $jb['sector'],
                                'location' => $jb['location'],
                                'type' => $jb['employment_type'],
                                'desc' => $jb['description'],
                                'reqs' => $jb['requirements'] ?? null,
                                'sort' => $jb['sort_order'],
                                'id' => $existing['id'],
                            ]);
                            $counts['updated']++;
                            logMigration("Jobs: Updated '{$jb['slug']}'", $logFile);
                        }
                    }
                }
                break;

            case 'navigation':
                foreach ($dataset['navigation'] as $nav) {
                    $stmt = $pdo->prepare("SELECT id FROM navigation_items WHERE menu_location = :loc AND url = :url AND label = :label");
                    $stmt->execute(['loc' => $nav['menu_location'], 'url' => $nav['url'], 'label' => $nav['label']]);
                    $existing = $stmt->fetch();

                    if (!$existing) {
                        $ins = $pdo->prepare("INSERT INTO navigation_items (menu_location, label, url, target, sort_order, is_active) VALUES (:loc, :label, :url, :target, :sort, 1)");
                        $ins->execute([
                            'loc' => $nav['menu_location'],
                            'label' => $nav['label'],
                            'url' => $nav['url'],
                            'target' => $nav['target'],
                            'sort' => $nav['sort_order'],
                        ]);
                        $counts['imported']++;
                        logMigration("Navigation: Imported [{$nav['menu_location']}] {$nav['label']}", $logFile);
                    } else {
                        $counts['skipped']++;
                        logMigration("Navigation: Skipped [{$nav['menu_location']}] {$nav['label']} (identical match)", $logFile);
                    }
                }
                break;

            case 'settings':
                foreach ($dataset['settings'] as $st) {
                    $stmt = $pdo->prepare("SELECT id, setting_value FROM site_settings WHERE setting_key = :k");
                    $stmt->execute(['k' => $st['key']]);
                    $existing = $stmt->fetch();

                    if (!$existing) {
                        $ins = $pdo->prepare("INSERT INTO site_settings (setting_key, setting_value, setting_type, setting_group, description, is_public) VALUES (:k, :v, :t, :g, :d, 1)");
                        $ins->execute([
                            'k' => $st['key'],
                            'v' => $st['value'],
                            't' => $st['type'],
                            'g' => $st['group'],
                            'd' => $st['desc'],
                        ]);
                        $counts['imported']++;
                        logMigration("Settings: Imported '{$st['key']}'", $logFile);
                    } else {
                        if (!$isForce && $existing['setting_value'] !== null) {
                            $counts['skipped']++;
                            logMigration("Settings: Skipped '{$st['key']}' (existing setting preserved)", $logFile);
                        } else {
                            $upd = $pdo->prepare("UPDATE site_settings SET setting_value = :v, setting_type = :t, setting_group = :g, description = :d WHERE id = :id");
                            $upd->execute([
                                'v' => $st['value'],
                                't' => $st['type'],
                                'g' => $st['group'],
                                'd' => $st['desc'],
                                'id' => $existing['id'],
                            ]);
                            $counts['updated']++;
                            logMigration("Settings: Updated '{$st['key']}'", $logFile);
                        }
                    }
                }
                break;
        }

        $stats[$entity] = $counts;
    }

    if ($isDryRun) {
        $pdo->rollBack();
        echo "\n[!] DRY-RUN COMPLETE: All transactions rolled back cleanly. No database records were modified.\n\n";
        logMigration("--- DRY-RUN FINISHED (Transactions rolled back) ---", $logFile);
    } else {
        $pdo->commit();
        echo "\n[✓] MIGRATION SUCCESSFUL: All transactions committed to database.\n\n";
        logMigration("--- MIGRATION COMMITTED SUCCESSFULLY ---", $logFile);
    }

} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    fwrite(STDERR, "\n[FATAL ERROR] Migration aborted: " . $e->getMessage() . "\n");
    logMigration("[FATAL ERROR] " . $e->getMessage(), $logFile);
    exit(1);
}

// --------------------------------------------------------------------------
// 5. Verification & Summary Report
// --------------------------------------------------------------------------
$afterCounts = [];
foreach (['categories', 'articles', 'projects', 'services', 'team', 'jobs', 'navigation', 'settings'] as $ent) {
    $tbl = getTableName($ent);
    try {
        $stmt = $pdo->query("SELECT COUNT(*) FROM `{$tbl}`");
        $afterCounts[$ent] = (int)$stmt->fetchColumn();
    } catch (Throwable $e) {
        $afterCounts[$ent] = 0;
    }
}

echo "=======================================================================\n";
echo " MIGRATION VERIFICATION & RECONCILIATION SUMMARY\n";
echo "=======================================================================\n";
printf("%-15s | %-8s | %-8s | %-8s | %-8s | %-8s\n", "Entity", "Before", "Imported", "Updated", "Skipped", "After");
echo str_repeat("-", 71) . "\n";

foreach ($entitiesToProcess as $ent) {
    $c = $stats[$ent] ?? ['imported' => 0, 'updated' => 0, 'skipped' => 0];
    printf(
        "%-15s | %-8d | %-8d | %-8d | %-8d | %-8d\n",
        ucfirst($ent),
        $beforeCounts[$ent] ?? 0,
        $c['imported'],
        $c['updated'],
        $c['skipped'],
        $afterCounts[$ent] ?? 0
    );
}
echo str_repeat("=", 71) . "\n";

// Sanity check on production submissions
$inquiryCount = 0;
$appCount = 0;
try {
    $inquiryCount = (int)$pdo->query("SELECT COUNT(*) FROM contact_inquiries")->fetchColumn();
    $appCount = (int)$pdo->query("SELECT COUNT(*) FROM job_applications")->fetchColumn();
} catch (Throwable $ignore) {}

echo "[*] Production Submissions Integrity Check:\n";
echo "    - contact_inquiries count: {$inquiryCount} (Zero sample data written)\n";
echo "    - job_applications  count: {$appCount} (Zero sample data written)\n";
echo "=======================================================================\n";
echo "Audit Log Written To: {$logFile}\n\n";
