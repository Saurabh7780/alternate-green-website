/**
 * Alternate Green Data Adapters
 * Transforms REST API MariaDB schema records into the exact data structures
 * expected by existing React components, preserving visual presentation 100%.
 */

/**
 * Format date string into human-readable e.g. "Mar 12, 2024"
 */
export function formatArticleDate(rawDate) {
  if (!rawDate) return 'Recently';
  try {
    const d = new Date(rawDate);
    if (isNaN(d.getTime())) return String(rawDate);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(d);
  } catch {
    return String(rawDate);
  }
}

/**
 * Estimate reading time from word count
 */
export function estimateReadingTime(textOrHtml = '') {
  if (!textOrHtml) return '5 min read';
  const clean = String(textOrHtml).replace(/<[^>]*>?/gm, ' ');
  const words = clean.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

/**
 * Extract Table of Contents from HTML heading tags
 */
export function extractTocFromHtml(html = '') {
  if (!html) return [];
  const toc = [];
  const headingRegex = /<h2(?:\s+id=["']([^"']*)["'])?[^>]*>(.*?)<\/h2>/gi;
  let match;
  let idx = 0;

  while ((match = headingRegex.exec(html)) !== null) {
    const rawId = match[1];
    const text = match[2].replace(/<[^>]*>?/gm, '').trim();
    const id = rawId || text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `section-${idx++}`;
    if (text) {
      toc.push({ id, title: text });
    }
  }

  return toc;
}

/**
 * Adapter: Single Article (for InsightDetailPage and Insights cards)
 */
export function adaptArticle(apiArticle) {
  if (!apiArticle) return null;

  const title = apiArticle.title || 'Untitled Article';
  const slug = apiArticle.slug || String(apiArticle.id || '');
  const excerpt = apiArticle.excerpt || '';
  const content = apiArticle.content || '';
  const dateFormatted = formatArticleDate(apiArticle.published_at || apiArticle.created_at);
  const readTime = apiArticle.read_time || estimateReadingTime(content || excerpt);

  // Author normalization
  const authorName = apiArticle.author_name || apiArticle.author?.name || 'Alternate Green Editorial Desk';
  const authorRole = apiArticle.author_role || apiArticle.author?.role || 'Climate Integrity & Assurance';
  const authorAvatar = apiArticle.author_avatar || apiArticle.author?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80';
  const authorBio = apiArticle.author_bio || apiArticle.author?.bio || 'Senior climate verification auditor and environmental analyst at Alternate Green.';

  // Category normalization
  let category = 'Sustainability';
  if (Array.isArray(apiArticle.categories) && apiArticle.categories.length > 0) {
    category = apiArticle.categories[0].name || category;
  } else if (apiArticle.category) {
    category = typeof apiArticle.category === 'string' ? apiArticle.category : apiArticle.category.name || category;
  }

  // Table of Contents
  let toc = [];
  if (Array.isArray(apiArticle.toc) && apiArticle.toc.length > 0) {
    toc = apiArticle.toc;
  } else if (content) {
    toc = extractTocFromHtml(content);
  }

  // Tags
  let tags = ['Climate Action', 'Carbon Validation', 'Sustainability'];
  if (Array.isArray(apiArticle.tags)) {
    tags = apiArticle.tags;
  } else if (typeof apiArticle.tags === 'string') {
    tags = apiArticle.tags.split(',').map((t) => t.trim()).filter(Boolean);
  }

  return {
    id: apiArticle.id || slug,
    slug,
    title,
    category,
    badge: apiArticle.badge || 'EDITORIAL INSIGHT',
    published: apiArticle.status === 'published' || apiArticle.published !== false,
    excerpt,
    content,
    sections: Array.isArray(apiArticle.sections) ? apiArticle.sections : null,
    author: {
      name: authorName,
      role: authorRole,
      avatar: authorAvatar,
      bio: authorBio,
    },
    // Top-level author fields for components accessing author directly
    authorName,
    authorRole,
    authorAvatar,
    date: dateFormatted,
    updatedDate: formatArticleDate(apiArticle.updated_at || apiArticle.published_at),
    readTime,
    image: apiArticle.featured_image || apiArticle.image || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&auto=format&fit=crop&q=80',
    imageCaption: apiArticle.image_caption || apiArticle.imageCaption || '',
    tags,
    seoTitle: apiArticle.meta_title || apiArticle.seoTitle || `${title} | Alternate Green`,
    seoDescription: apiArticle.meta_description || apiArticle.seoDescription || excerpt,
    toc,
    relatedSlugs: apiArticle.related_slugs || apiArticle.relatedSlugs || [],
  };
}

/**
 * Adapter: Articles Collection (for InsightsPage)
 */
export function adaptArticlesList(apiArticles) {
  if (!Array.isArray(apiArticles)) return [];
  return apiArticles.map(adaptArticle).filter(Boolean);
}

/**
 * Adapter: Categories Collection
 */
export function adaptCategories(apiCategories) {
  if (!Array.isArray(apiCategories)) return ['All'];
  const names = apiCategories
    .map((c) => (typeof c === 'string' ? c : c.name))
    .filter(Boolean);
  return ['All', ...new Set(names)];
}

/**
 * Adapter: Project Item (for ProjectsPage)
 */
const DEFAULT_PROJECT_IMAGES = {
  1: '/images/solar_wind_island.jpg',
  2: '/images/nature_terrace.jpg',
  3: '/images/alternate-green/hero_earth_landscape.jpg',
  4: '/images/eco_tree_planting.jpg',
  5: '/images/wind_turbines_landscape.jpg',
  6: '/images/alternate-green/panoramic_forest_canopy.jpg',
  13: '/images/forest_aerial_road.jpg',
};

export function adaptProject(apiProject) {
  if (!apiProject) return null;
  const defaultImg = DEFAULT_PROJECT_IMAGES[apiProject.id] || '/images/solar_wind_island.jpg';
  const imgUrl = apiProject.image || apiProject.image_url || apiProject.featured_image;

  return {
    id: apiProject.id,
    title: apiProject.title || 'Untitled Project',
    slug: apiProject.slug || String(apiProject.id),
    category: apiProject.category || 'Renewable Energy',
    country: apiProject.country || apiProject.location || 'Global',
    standard: apiProject.standard || apiProject.applicable_standards || 'Verra VCS / Gold Standard',
    reduction: apiProject.reduction || apiProject.impact_metrics || apiProject.reduction_target || 'Verified Carbon Mitigation',
    description: apiProject.description || apiProject.project_description || apiProject.summary || (apiProject.content ? apiProject.content.replace(/<[^>]*>?/gm, '').slice(0, 180) + '...' : ''),
    image: imgUrl || defaultImg,
  };
}

export function adaptProjectsList(apiProjects) {
  if (!Array.isArray(apiProjects)) return [];
  return apiProjects.map(adaptProject).filter(Boolean);
}

/**
 * Adapter: Job Opening (for CareersPage)
 */
export function adaptJob(apiJob) {
  if (!apiJob) return null;
  const rawDesc = apiJob.description || '';
  const cleanDesc = rawDesc.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();

  return {
    id: apiJob.id,
    title: apiJob.title || 'Open Position',
    sector: apiJob.sector || 'General Audit',
    location: apiJob.location || 'Remote / Hybrid',
    type: apiJob.employment_type || 'Full-time',
    desc: cleanDesc.length > 200 ? cleanDesc.slice(0, 197) + '...' : cleanDesc,
    fullDescription: rawDesc,
    requirements: apiJob.requirements || '',
    deadline: apiJob.application_deadline || null,
    slug: apiJob.slug || String(apiJob.id),
  };
}

export function adaptJobsList(apiJobs) {
  if (!Array.isArray(apiJobs)) return [];
  return apiJobs.map(adaptJob).filter(Boolean);
}

/**
 * Adapter: Team Member (for TeamPage and MeetTeamHomeSection)
 */
export function adaptTeamMember(apiMember) {
  if (!apiMember) return null;
  return {
    id: apiMember.id,
    name: apiMember.name || '',
    role: apiMember.role || 'Climate Integrity Specialist',
    type: apiMember.type || 'leadership',
    credentials: apiMember.credentials || 'Lead Greenhouse Gas Auditor • Verified Scope Expert',
    bio: apiMember.bio || '',
    image: apiMember.photo_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
    linkedin: apiMember.linkedin_url || null,
  };
}

export function adaptTeamList(apiTeam) {
  if (!Array.isArray(apiTeam)) return [];
  return apiTeam.map(adaptTeamMember).filter(Boolean);
}

/**
 * Adapter: Service Item
 */
export function adaptService(apiService) {
  if (!apiService) return null;
  return {
    id: apiService.id,
    slug: apiService.slug,
    title: apiService.title || '',
    badge: apiService.badge || null,
    summary: apiService.summary || '',
    iconName: apiService.icon_name || null,
    steps: Array.isArray(apiService.steps) ? apiService.steps : [],
    standards: Array.isArray(apiService.standards) ? apiService.standards : [],
    faqs: Array.isArray(apiService.faqs) ? apiService.faqs : [],
    seoTitle: apiService.seo_title || `${apiService.title} | Alternate Green`,
    seoDescription: apiService.seo_description || apiService.summary || '',
    sortOrder: apiService.sort_order || 0,
  };
}

export function adaptServicesList(apiServices) {
  if (!Array.isArray(apiServices)) return [];
  return apiServices.map(adaptService).filter(Boolean);
}

/**
 * Adapter: Navigation Item
 */
export function adaptNavigationItem(apiItem) {
  if (!apiItem) return null;
  return {
    id: apiItem.id,
    parentId: apiItem.parent_id || null,
    menuLocation: apiItem.menu_location || 'header',
    label: apiItem.label || '',
    url: apiItem.url || '/',
    target: apiItem.target || '_self',
    sortOrder: apiItem.sort_order || 0,
  };
}

export function adaptNavigationList(apiNav) {
  if (!Array.isArray(apiNav)) return [];
  return apiNav.map(adaptNavigationItem).filter(Boolean);
}

/**
 * Adapter: Public Site Settings
 */
export function adaptPublicSettings(apiSettings) {
  if (!apiSettings || typeof apiSettings !== 'object') return {};
  return apiSettings;
}

