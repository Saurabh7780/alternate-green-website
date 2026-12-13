import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import HomeFAQSection from '../components/earthood/HomeFAQSection';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import EarthoodFooter from '../components/earthood/EarthoodFooter';
import { getArticleBySlug, getAllPublishedArticles } from '../data/articlesData';
import {
  ChevronRight,
  Clock,
  Calendar,
  Bookmark,
  Share2,
  Check,
  Copy,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Quote,
  Info,
  CheckCircle2,
  Tag,
  AlertCircle,
  Mail,
  List,
  Compass,
} from 'lucide-react';

function LinkedInIcon({ size = 15, color = '#185C43' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TwitterXIcon({ size = 14, color = '#185C43' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function InsightDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorStatus, setErrorStatus] = useState(null); // 'not-found' | 'unpublished' | 'error' | null
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Fetch article data (supports dynamic PHP/MySQL CMS API + local fallback)
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setErrorStatus(null);

    // Scroll to top upon navigation
    window.scrollTo({ top: 0, behavior: 'instant' });

    getArticleBySlug(slug)
      .then((data) => {
        if (!isMounted) return;
        if (!data) {
          setErrorStatus('not-found');
          setArticle(null);
        } else if (data.published === false) {
          setErrorStatus('unpublished');
          setArticle(null);
        } else {
          setArticle(data);
          setErrorStatus(null);
        }
      })
      .catch(() => {
        if (!isMounted) return;
        setErrorStatus('error');
        setArticle(null);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  // Update dynamic SEO Metadata (title, meta description, OG tags)
  useEffect(() => {
    if (!article) return;

    const pageTitle = article.seoTitle || `${article.title} — Alternate Green`;
    document.title = pageTitle;

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = article.seoDescription || article.excerpt;

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.href;

    // Open Graph Title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.content = pageTitle;

    // Open Graph Image
    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.head.appendChild(ogImage);
    }
    ogImage.content = article.image || '';

    return () => {
      // Revert to default site title when leaving
      document.title =
        'Alternate Green — Building a More Sustainable Future Through Verified Climate Action';
    };
  }, [article]);

  // Track Reading Progress & Active Heading for Table of Contents
  useEffect(() => {
    if (!article || !article.toc) return;

    const handleScroll = () => {
      // Calculate overall scroll progress
      const totalHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(Math.round(progress));
      }

      // Check which heading is currently in viewport
      const headingElements = article.toc
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      const scrollPosition = window.scrollY + 200;
      let currentActive = '';

      for (let i = 0; i < headingElements.length; i++) {
        const el = headingElements[i];
        if (el.offsetTop <= scrollPosition) {
          currentActive = el.id;
        }
      }
      setActiveHeadingId(currentActive || (article.toc[0] ? article.toc[0].id : ''));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [article]);

  // Check and sync bookmarked status
  useEffect(() => {
    if (!article) return;
    try {
      const saved = JSON.parse(localStorage.getItem('ag_saved_articles') || '[]');
      setIsBookmarked(saved.includes(article.id || article.slug));
    } catch {
      // Ignore local storage errors
    }
  }, [article]);

  const toggleBookmark = () => {
    if (!article) return;
    const articleKey = article.id || article.slug;
    try {
      const saved = JSON.parse(localStorage.getItem('ag_saved_articles') || '[]');
      let updated;
      if (saved.includes(articleKey)) {
        updated = saved.filter((id) => id !== articleKey);
        setIsBookmarked(false);
      } else {
        updated = [...saved, articleKey];
        setIsBookmarked(true);
      }
      localStorage.setItem('ag_saved_articles', JSON.stringify(updated));
    } catch {
      setIsBookmarked(!isBookmarked);
    }
  };

  const handleShareClick = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 3000);
    }
  };

  const scrollToHeading = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Related articles calculation
  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const all = getAllPublishedArticles();

    // First try predefined relatedSlugs
    if (article.relatedSlugs && article.relatedSlugs.length > 0) {
      const matched = article.relatedSlugs
        .map((s) => all.find((a) => a.slug === s || a.id === s))
        .filter(Boolean)
        .slice(0, 3);
      if (matched.length > 0) return matched;
    }

    // Otherwise match by same category, excluding current
    const sameCategory = all.filter(
      (a) =>
        a.slug !== article.slug &&
        a.id !== article.id &&
        a.category.toLowerCase() === article.category.toLowerCase()
    );

    if (sameCategory.length >= 3) {
      return sameCategory.slice(0, 3);
    }

    // Fill with remaining published articles
    const others = all.filter(
      (a) =>
        a.slug !== article.slug &&
        a.id !== article.id &&
        !sameCategory.some((item) => item.slug === a.slug)
    );

    return [...sameCategory, ...others].slice(0, 3);
  }, [article]);

  return (
    <div style={styles.page}>
      {/* Universal Website Header */}
      <EarthoodHeader />

      {/* ========================================================
          MANDATORY BOXED CONTAINER (max-width: 1280px centered)
          Preserves the exact boxed structure of Alternate Green!
         ======================================================== */}
      <main style={styles.boxedContainer} className="insights-boxed-container">
        {/* ---------------- STATE 1: LOADING SKELETON ---------------- */}
        {loading && (
          <div style={styles.loadingContainer}>
            <div style={styles.loadingBreadcrumbSkeleton} />
            <div style={styles.loadingBadgeSkeleton} />
            <div style={styles.loadingTitleSkeleton} />
            <div style={styles.loadingTitleSkeleton2} />
            <div style={styles.loadingMetaRowSkeleton} />
            <div style={styles.loadingImageSkeleton} />
            <div style={styles.loadingBodyRowSkeleton}>
              <div style={styles.loadingTextSkeleton} />
              <div style={styles.loadingSidebarSkeleton} />
            </div>
          </div>
        )}

        {/* ---------------- STATE 2: ERROR / 404 / UNPUBLISHED ---------------- */}
        {!loading && errorStatus && (
          <div style={styles.notFoundCard}>
            <div style={styles.notFoundIconCircle}>
              <AlertCircle size={32} color="#185C43" />
            </div>
            <h1 style={styles.notFoundTitle}>
              {errorStatus === 'unpublished'
                ? 'Article Unpublished'
                : errorStatus === 'not-found'
                ? 'Article Not Found'
                : 'Unable to Load Article'}
            </h1>
            <p style={styles.notFoundSubtitle}>
              {errorStatus === 'unpublished'
                ? 'This article is currently in draft mode or has been unpublished by the editorial team.'
                : errorStatus === 'not-found'
                ? `We could not locate an article matching "${slug}". It may have been moved, renamed, or updated.`
                : 'An unexpected connection error occurred while retrieving this insight.'}
            </p>
            <div style={styles.notFoundActions}>
              <button
                type="button"
                onClick={() => navigate('/blog')}
                style={styles.backToInsightsBtn}
              >
                <ArrowLeft size={16} />
                <span>Return to Blog</span>
              </button>
              <Link to="/" style={styles.returnHomeLink}>
                Visit Homepage
              </Link>
            </div>
          </div>
        )}

        {/* ---------------- STATE 3: FULL EDITORIAL ARTICLE ---------------- */}
        {!loading && article && (
          <article style={styles.articleRoot}>
            {/* ---------------- ARTICLE HEADER ---------------- */}
            <header style={styles.articleHeader}>
              {/* Breadcrumb Navigation: Home → Insights → Category */}
              <nav aria-label="Breadcrumb" style={styles.breadcrumbNav}>
                <Link to="/" style={styles.breadcrumbLink}>
                  Home
                </Link>
                <ChevronRight size={13} color="#8E9892" style={styles.breadcrumbSeparator} />
                <Link to="/blog" style={styles.breadcrumbLink}>
                  Blog
                </Link>
                <ChevronRight size={13} color="#8E9892" style={styles.breadcrumbSeparator} />
                <span style={styles.breadcrumbCurrent}>{article.category}</span>
              </nav>

              {/* Category Badge & Featured Pill */}
              <div style={styles.badgeRow}>
                <span style={styles.categoryBadge}>{article.category}</span>
                {article.badge && (
                  <span style={styles.featuredBadge}>
                    <Sparkles size={12} color="#D97706" style={{ marginRight: 4 }} />
                    {article.badge}
                  </span>
                )}
              </div>

              {/* Large, Readable Editorial Title */}
              <h1 style={styles.articleTitle}>{article.title}</h1>

              {/* Short Excerpt / Lead Paragraph */}
              {article.excerpt && (
                <p style={styles.articleExcerptLead}>{article.excerpt}</p>
              )}

              {/* Author & Publication Metadata Row */}
              <div style={styles.metadataRow}>
                {/* Author Info */}
                <div style={styles.authorMetaLeft}>
                  {article.author?.avatar ? (
                    <img
                      src={article.author.avatar}
                      alt={article.author.name}
                      style={styles.authorAvatar}
                    />
                  ) : (
                    <div style={styles.authorAvatarFallback}>
                      {(article.author?.name || 'A')[0]}
                    </div>
                  )}
                  <div>
                    <div style={styles.authorNameWrap}>
                      <span style={styles.authorName}>{article.author?.name || 'Alternate Green Editorial'}</span>
                      {article.author?.role && (
                        <span style={styles.authorRole}> • {article.author.role}</span>
                      )}
                    </div>
                    <div style={styles.dateAndReadTime}>
                      <span style={styles.metaItem}>
                        <Calendar size={13} color="#8E9892" style={{ marginRight: 4 }} />
                        Published {article.date}
                        {article.updatedDate && (
                          <span style={styles.updatedDate}> • Updated {article.updatedDate}</span>
                        )}
                      </span>
                      <span style={styles.metaBullet}>•</span>
                      <span style={styles.metaItem}>
                        <Clock size={13} color="#8E9892" style={{ marginRight: 4 }} />
                        {article.readTime || '6 min read'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Interactive Action Controls (Save & Share) */}
                <div style={styles.actionsRight}>
                  {/* Save Article Button */}
                  <button
                    type="button"
                    onClick={toggleBookmark}
                    style={{
                      ...styles.actionBtn,
                      ...(isBookmarked ? styles.actionBtnActive : {}),
                    }}
                    aria-label={isBookmarked ? 'Remove bookmark' : 'Save article'}
                    title={isBookmarked ? 'Saved to Reading List' : 'Save Article'}
                  >
                    <Bookmark
                      size={15}
                      color={isBookmarked ? '#21865A' : '#185C43'}
                      fill={isBookmarked ? '#21865A' : 'none'}
                    />
                    <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                  </button>

                  {/* Share Article Button */}
                  <div style={styles.shareWrap}>
                    <button
                      type="button"
                      onClick={handleShareClick}
                      style={styles.actionBtn}
                      aria-label="Share article"
                      title="Copy link to clipboard"
                    >
                      {copySuccess ? (
                        <>
                          <Check size={15} color="#21865A" />
                          <span style={{ color: '#21865A' }}>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 size={15} color="#185C43" />
                          <span>Share</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </header>

            {/* ---------------- FEATURED IMAGE CONTAINER ---------------- */}
            {article.image && (
              <figure style={styles.featuredImgFigure}>
                <div style={styles.featuredImgWrapper}>
                  <img
                    src={article.image}
                    alt={article.title}
                    style={styles.featuredImg}
                    onError={(e) => {
                      // Graceful missing image fallback
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                {article.imageCaption && (
                  <figcaption style={styles.featuredImgCaption}>
                    {article.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* ---------------- 2-COLUMN EDITORIAL CONTENT LAYOUT ---------------- */}
            <div style={styles.editorialGrid} className="insight-detail-grid">
              {/* ===================================================
                  COLUMN 1: MAIN ARTICLE CONTENT (760–820px)
                 =================================================== */}
              <div style={styles.articleMainCol} className="insight-main-col">
                {/* Content Renderer: Safe structured rendering */}
                <div style={styles.proseContainer} className="article-prose">
                  {article.sections && article.sections.length > 0 ? (
                    article.sections.map((section, idx) => {
                      if (section.type === 'heading2') {
                        return (
                          <h2
                            key={idx}
                            id={section.id}
                            style={styles.proseH2}
                            className="prose-heading-anchor"
                          >
                            {section.text}
                          </h2>
                        );
                      }

                      if (section.type === 'heading3') {
                        return (
                          <h3
                            key={idx}
                            id={section.id}
                            style={styles.proseH3}
                            className="prose-heading-anchor"
                          >
                            {section.text}
                          </h3>
                        );
                      }

                      if (section.type === 'paragraph') {
                        return (
                          <p key={idx} style={styles.proseParagraph}>
                            {section.text}
                          </p>
                        );
                      }

                      if (section.type === 'blockquote') {
                        return (
                          <blockquote key={idx} style={styles.proseBlockquote}>
                            <div style={styles.quoteIconWrap}>
                              <Quote size={20} color="#21865A" />
                            </div>
                            <p style={styles.blockquoteText}>“{section.quote}”</p>
                            {(section.author || section.role) && (
                              <cite style={styles.blockquoteCite}>
                                — {section.author}
                                {section.role && (
                                  <span style={styles.blockquoteRole}>, {section.role}</span>
                                )}
                              </cite>
                            )}
                          </blockquote>
                        );
                      }

                      if (section.type === 'callout') {
                        return (
                          <div key={idx} style={styles.proseCallout}>
                            <div style={styles.calloutHeader}>
                              <Info size={17} color="#185C43" />
                              <strong style={styles.calloutTitle}>{section.title}</strong>
                            </div>
                            <p style={styles.calloutText}>{section.text}</p>
                          </div>
                        );
                      }

                      if (section.type === 'list') {
                        return section.ordered ? (
                          <ol key={idx} style={styles.proseOrderedList}>
                            {section.items.map((item, itemIdx) => (
                              <li key={itemIdx} style={styles.proseOrderedListItem}>
                                <span style={styles.orderedListNumber}>
                                  {String(itemIdx + 1).padStart(2, '0')}
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ol>
                        ) : (
                          <ul key={idx} style={styles.proseUnorderedList}>
                            {section.items.map((item, itemIdx) => (
                              <li key={itemIdx} style={styles.proseListItem}>
                                <CheckCircle2
                                  size={16}
                                  color="#21865A"
                                  style={styles.listCheckIcon}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        );
                      }

                      if (section.type === 'image') {
                        return (
                          <figure key={idx} style={styles.proseInlineFigure}>
                            <img
                              src={section.src}
                              alt={section.alt || ''}
                              style={styles.proseInlineImg}
                            />
                            {section.caption && (
                              <figcaption style={styles.featuredImgCaption}>
                                {section.caption}
                              </figcaption>
                            )}
                          </figure>
                        );
                      }

                      return null;
                    })
                  ) : article.content && article.content.includes('<') ? (
                    <div
                      className="article-rich-html"
                      style={styles.proseParagraph}
                      dangerouslySetInnerHTML={{ __html: article.content }}
                    />
                  ) : (
                    /* Fallback to simple paragraph splitter if raw text is provided */
                    (article.content || '').split('\n\n').map((para, pIdx) => (
                      <p key={pIdx} style={styles.proseParagraph}>
                        {para}
                      </p>
                    ))
                  )}
                </div>

                {/* ---------------- POST-ARTICLE FOOTER CONTROLS ---------------- */}
                <div style={styles.articlePostControls}>
                  {/* Share controls row */}
                  <div style={styles.postShareRow}>
                    <span style={styles.postShareLabel}>Share this article:</span>
                    <div style={styles.postShareIcons}>
                      <button
                        type="button"
                        onClick={handleShareClick}
                        style={styles.shareIconBtn}
                        aria-label="Copy article link"
                        title="Copy Link"
                      >
                        <Copy size={15} color="#185C43" />
                      </button>
                      <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                          window.location.href
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.shareIconBtn}
                        aria-label="Share on LinkedIn"
                        title="LinkedIn"
                      >
                        <LinkedInIcon size={15} color="#185C43" />
                      </a>
                      <a
                        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                          window.location.href
                        )}&text=${encodeURIComponent(article.title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.shareIconBtn}
                        aria-label="Share on X"
                        title="X / Twitter"
                      >
                        <TwitterXIcon size={14} color="#185C43" />
                      </a>
                      <a
                        href={`mailto:?subject=${encodeURIComponent(
                          article.title
                        )}&body=${encodeURIComponent(window.location.href)}`}
                        style={styles.shareIconBtn}
                        aria-label="Share via Email"
                        title="Email"
                      >
                        <Mail size={15} color="#185C43" />
                      </a>
                    </div>
                  </div>

                  {/* Tags Pills */}
                  {article.tags && article.tags.length > 0 && (
                    <div style={styles.articleTagsRow}>
                      <div style={styles.tagsLabel}>
                        <Tag size={14} color="#8E9892" />
                        <span>Topics:</span>
                      </div>
                      <div style={styles.tagsList}>
                        {article.tags.map((tag) => (
                          <Link
                            key={tag}
                            to={`/insights?search=${encodeURIComponent(tag)}`}
                            style={styles.tagPill}
                          >
                            #{tag}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Author Bio Box */}
                  {article.author && (
                    <div style={styles.authorBioCard}>
                      {article.author.avatar ? (
                        <img
                          src={article.author.avatar}
                          alt={article.author.name}
                          style={styles.authorBioAvatar}
                        />
                      ) : (
                        <div style={styles.authorBioAvatarFallback}>
                          {(article.author.name || 'A')[0]}
                        </div>
                      )}
                      <div style={styles.authorBioInfo}>
                        <div style={styles.authorBioHeader}>
                          <div>
                            <h4 style={styles.authorBioName}>{article.author.name}</h4>
                            <div style={styles.authorBioRole}>
                              {article.author.role || 'Senior Environmental Specialist'}
                            </div>
                          </div>
                          <span style={styles.authorVerifiedBadge}>
                            <CheckCircle2 size={13} color="#21865A" />
                            Verified Expert
                          </span>
                        </div>
                        <p style={styles.authorBioText}>
                          {article.author.bio ||
                            'Dedicated environmental assurance specialist working on validated carbon credits, net-zero compliance, and scientific sustainability reporting at Alternate Green.'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ===================================================
                  COLUMN 2: STICKY SIDEBAR (240–280px)
                 =================================================== */}
              <aside style={styles.sidebarCol} className="insight-sidebar-col">
                <div style={styles.stickySidebarContent} className="insight-sticky-sidebar">
                  {/* 1. Reading Progress Card */}
                  <div style={styles.sidebarCard}>
                    <div style={styles.sidebarCardHeader}>
                      <Compass size={16} color="#21865A" />
                      <span style={styles.sidebarCardTitle}>Reading Progress</span>
                      <span style={styles.progressPercent}>{scrollProgress}%</span>
                    </div>
                    <div style={styles.progressBarTrack}>
                      <div
                        style={{
                          ...styles.progressBarFill,
                          width: `${scrollProgress}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* 2. Table of Contents */}
                  {article.toc && article.toc.length > 0 && (
                    <div style={styles.sidebarCard}>
                      <div style={styles.sidebarCardHeader}>
                        <List size={16} color="#21865A" />
                        <span style={styles.sidebarCardTitle}>Table of Contents</span>
                      </div>
                      <nav style={styles.tocNav}>
                        {article.toc.map((item, itemIdx) => {
                          const isActive = activeHeadingId === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => scrollToHeading(item.id)}
                              style={{
                                ...styles.tocItemBtn,
                                ...(isActive ? styles.tocItemBtnActive : {}),
                              }}
                            >
                              <span style={styles.tocItemNumber}>0{itemIdx + 1}</span>
                              <span style={styles.tocItemTitle}>{item.title}</span>
                            </button>
                          );
                        })}
                      </nav>
                    </div>
                  )}

                  {/* 3. Quick Assistance / Service Advisory Box */}
                  <div style={styles.sidebarAdvisoryCard}>
                    <div style={styles.advisoryHeader}>
                      <Sparkles size={16} color="#42B883" />
                      <span style={styles.advisoryTitle}>Need Carbon Assurance?</span>
                    </div>
                    <p style={styles.advisoryDesc}>
                      Our accredited technical team provides end-to-end validation for Verra, Gold Standard, and GCC carbon projects.
                    </p>
                    <Link to="/contact" style={styles.advisoryBtn}>
                      <span>Consult with our Experts</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>

            {/* ---------------- SECTION: RELATED ARTICLES (3-COLUMN BOXED) ---------------- */}
            {relatedArticles.length > 0 && (
              <section style={styles.relatedSection}>
                <div style={styles.relatedHeaderRow}>
                  <div>
                    <span style={styles.relatedEyebrow}>CONTINUE READING</span>
                    <h2 style={styles.relatedTitle}>Related Insights</h2>
                  </div>
                  <Link to="/blog" style={styles.relatedViewAllLink}>
                    <span>View All Articles</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div style={styles.relatedGrid} className="insight-related-grid">
                  {relatedArticles.map((rel) => (
                    <div
                      key={rel.slug || rel.id}
                      style={styles.relatedCard}
                      className="article-card-hover"
                      onClick={() => navigate(`/blog/${rel.slug || rel.id}`)}
                    >
                      <div style={styles.relatedImgWrap}>
                        <img
                          src={rel.image}
                          alt={rel.title}
                          style={styles.relatedImg}
                          className="article-img-zoom"
                        />
                      </div>
                      <div style={styles.relatedCardBody}>
                        <span style={styles.relatedCategory}>{rel.category}</span>
                        <h3 style={styles.relatedCardTitle}>{rel.title}</h3>
                        <p style={styles.relatedExcerpt}>{rel.excerpt}</p>
                        <div style={styles.relatedFooter}>
                          <span style={styles.relatedReadTime}>
                            <Clock size={12} style={{ marginRight: 4 }} />
                            {rel.readTime || '6 min read'}
                          </span>
                          <span style={styles.relatedReadLink}>
                            <span>Read Article</span>
                            <ArrowRight size={12} />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ---------------- SECTION: RESTRAINED BOXED CTA PANEL ---------------- */}
            <section style={styles.restrainedCtaCard} className="insight-cta-card">
              <div style={styles.ctaContentCol}>
                <span style={styles.ctaEyebrow}>ACCREDITED ENVIRONMENTAL ASSURANCE</span>
                <h3 style={styles.ctaHeading}>
                  Turn Climate Commitments into Verified Impact
                </h3>
                <p style={styles.ctaDesc}>
                  Whether you are developing biological carbon removal projects, preparing for CSRD disclosures, or seeking third-party validation under ISO 14064, Alternate Green provides rigorous global assurance.
                </p>
                <div style={styles.ctaButtonsRow}>
                  <Link to="/contact" style={styles.ctaPrimaryBtn}>
                    <span>Speak with a Lead Auditor</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link to="/services" style={styles.ctaSecondaryBtn}>
                    Explore Our Services
                  </Link>
                </div>
              </div>
            </section>
          </article>
        )}
      </main>

      {/* Frequently Asked Questions */}
      <HomeFAQSection />

      {/* Final Consultation CTA */}
      <EarthoodFinalCTA />

      {/* Universal Website Footer */}
      <EarthoodFooter />
    </div>
  );
}

// ==========================================
// STYLES (Strictly Boxed, Inter Typography)
// ==========================================
const styles = {
  page: {
    backgroundColor: '#FAFBF8',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Outfit", "Inter", -apple-system, sans-serif',
    color: '#111827',
    overflowX: 'clip',
  },

  /* ----------------------------------------------------
     MANDATORY BOXED CONTAINER
     Strictly 1280px centered. Never edge-to-edge!
     ---------------------------------------------------- */
  boxedContainer: {
    width: '100%',
    maxWidth: '1240px',
    marginInline: 'auto',
    paddingInline: '24px',
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    marginTop: '16px',
    marginBottom: '72px',
  },

  articleRoot: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
  },

  /* ---------------- ARTICLE HEADER ---------------- */
  articleHeader: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E3EAE4',
    padding: '36px 40px',
    boxShadow: '0 4px 20px rgba(18, 61, 43, 0.03)',
    display: 'flex',
    flexDirection: 'column',
  },
  breadcrumbNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '20px',
    fontSize: '12.5px',
    flexWrap: 'wrap',
  },
  breadcrumbLink: {
    color: '#66736A',
    fontWeight: '500',
    transition: 'color 0.15s ease',
  },
  breadcrumbSeparator: {
    flexShrink: 0,
  },
  breadcrumbCurrent: {
    color: '#185C43',
    fontWeight: '600',
  },
  badgeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '16px',
  },
  categoryBadge: {
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    padding: '5px 14px',
    borderRadius: '9999px',
    textTransform: 'uppercase',
  },
  featuredBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    border: '1px solid #FDE68A',
    color: '#92400E',
    fontSize: '10.5px',
    fontWeight: '700',
    letterSpacing: '0.06em',
    padding: '4px 12px',
    borderRadius: '9999px',
  },
  articleTitle: {
    fontSize: 'clamp(28px, 3.2vw, 42px)',
    fontWeight: '800',
    lineHeight: 1.2,
    letterSpacing: '-0.03em',
    color: '#111827',
    marginBottom: '18px',
    maxWidth: '960px',
  },
  articleExcerptLead: {
    fontSize: '16px',
    lineHeight: 1.6,
    color: '#4B5563',
    marginBottom: '26px',
    maxWidth: '880px',
    fontWeight: '400',
  },
  metadataRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '20px',
    flexWrap: 'wrap',
    paddingTop: '20px',
    borderTop: '1px solid #EDF3EE',
  },
  authorMetaLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  authorAvatar: {
    width: '46px',
    height: '46px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #E3EAE4',
  },
  authorAvatarFallback: {
    width: '46px',
    height: '46px',
    borderRadius: '50%',
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    fontWeight: '700',
  },
  authorNameWrap: {
    fontSize: '14.5px',
    marginBottom: '4px',
  },
  authorName: {
    fontWeight: '700',
    color: '#111827',
  },
  authorRole: {
    color: '#71717A',
    fontWeight: '450',
  },
  dateAndReadTime: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    color: '#71717A',
    flexWrap: 'wrap',
  },
  metaItem: {
    display: 'inline-flex',
    alignItems: 'center',
  },
  updatedDate: {
    color: '#66736A',
    fontStyle: 'italic',
  },
  metaBullet: {
    color: '#CBD5E1',
  },
  actionsRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  actionBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '8px 16px',
    borderRadius: '9999px',
    backgroundColor: '#FAFBF8',
    border: '1px solid #E3EAE4',
    color: '#185C43',
    fontSize: '12.5px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  actionBtnActive: {
    backgroundColor: '#F0F8F2',
    borderColor: '#BDE8D0',
    color: '#21865A',
  },
  shareWrap: {
    position: 'relative',
  },

  /* ---------------- FEATURED IMAGE ---------------- */
  featuredImgFigure: {
    margin: 0,
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E3EAE4',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(18, 61, 43, 0.03)',
  },
  featuredImgWrapper: {
    width: '100%',
    aspectRatio: '16 / 9',
    maxHeight: '520px',
    overflow: 'hidden',
    backgroundColor: '#EDF3EE',
  },
  featuredImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  featuredImgCaption: {
    padding: '12px 24px',
    fontSize: '12px',
    color: '#8E9892',
    fontStyle: 'italic',
    borderTop: '1px solid #F0F8F2',
    backgroundColor: '#FFFFFF',
  },

  /* ---------------- 2-COLUMN EDITORIAL GRID ---------------- */
  editorialGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 280px',
    gap: '36px',
    alignItems: 'start',
  },
  articleMainCol: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E3EAE4',
    padding: '44px 48px',
    boxShadow: '0 4px 20px rgba(18, 61, 43, 0.03)',
  },
  proseContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  proseParagraph: {
    fontSize: '15.5px',
    lineHeight: 1.75,
    color: '#374151',
    letterSpacing: '-0.01em',
  },
  proseH2: {
    fontSize: '24px',
    fontWeight: '700',
    lineHeight: 1.3,
    color: '#111827',
    marginTop: '28px',
    marginBottom: '8px',
    letterSpacing: '-0.025em',
    paddingTop: '8px',
  },
  proseH3: {
    fontSize: '19px',
    fontWeight: '700',
    lineHeight: 1.35,
    color: '#111827',
    marginTop: '20px',
    marginBottom: '6px',
    letterSpacing: '-0.02em',
  },
  proseBlockquote: {
    margin: '16px 0',
    padding: '24px 28px',
    backgroundColor: '#F8FAF8',
    borderLeft: '4px solid #21865A',
    borderRadius: '0 16px 16px 0',
    position: 'relative',
  },
  quoteIconWrap: {
    marginBottom: '8px',
    opacity: 0.8,
  },
  blockquoteText: {
    fontSize: '16px',
    fontStyle: 'italic',
    lineHeight: 1.6,
    color: '#111827',
    fontWeight: '500',
    marginBottom: '10px',
  },
  blockquoteCite: {
    fontSize: '13px',
    color: '#4B5563',
    fontWeight: '600',
    fontStyle: 'normal',
    display: 'block',
  },
  blockquoteRole: {
    color: '#71717A',
    fontWeight: '400',
  },
  proseCallout: {
    margin: '12px 0',
    padding: '20px 24px',
    backgroundColor: '#F0F8F2',
    border: '1px solid #D1E7D8',
    borderRadius: '16px',
  },
  calloutHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px',
  },
  calloutTitle: {
    fontSize: '14px',
    color: '#123D2B',
    fontWeight: '700',
  },
  calloutText: {
    fontSize: '14.5px',
    lineHeight: 1.65,
    color: '#2A4333',
    margin: 0,
  },
  proseOrderedList: {
    margin: '12px 0',
    padding: 0,
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  proseOrderedListItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    fontSize: '15.5px',
    lineHeight: 1.7,
    color: '#2A362E',
  },
  orderedListNumber: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '26px',
    height: '26px',
    borderRadius: '8px',
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    fontSize: '11px',
    fontWeight: '700',
    flexShrink: 0,
    marginTop: '2px',
    border: '1px solid #D1E7D8',
    fontVariantNumeric: 'tabular-nums',
  },
  proseUnorderedList: {
    margin: '10px 0',
    listStyle: 'none',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  proseListItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    fontSize: '15px',
    lineHeight: 1.7,
    color: '#2A362E',
  },
  listCheckIcon: {
    flexShrink: 0,
    marginTop: '4px',
  },
  proseInlineFigure: {
    margin: '20px 0',
    borderRadius: '18px',
    overflow: 'hidden',
    border: '1px solid #E3EAE4',
  },
  proseInlineImg: {
    width: '100%',
    height: 'auto',
    display: 'block',
  },

  /* ---------------- POST-ARTICLE CONTROLS ---------------- */
  articlePostControls: {
    marginTop: '40px',
    paddingTop: '32px',
    borderTop: '1px solid #EDF3EE',
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  postShareRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    flexWrap: 'wrap',
  },
  postShareLabel: {
    fontSize: '13.5px',
    fontWeight: '650',
    color: '#123D2B',
  },
  postShareIcons: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  shareIconBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#FAFBF8',
    border: '1px solid #E3EAE4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  articleTagsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  tagsLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12.5px',
    fontWeight: '600',
    color: '#8E9892',
  },
  tagsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  tagPill: {
    fontSize: '12px',
    fontWeight: '550',
    color: '#185C43',
    backgroundColor: '#F0F8F2',
    border: '1px solid #EDF3EE',
    padding: '5px 12px',
    borderRadius: '9999px',
    transition: 'all 0.15s ease',
  },
  authorBioCard: {
    backgroundColor: '#FAFBF8',
    borderRadius: '18px',
    border: '1px solid #EDF3EE',
    padding: '24px',
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-start',
  },
  authorBioAvatar: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    objectFit: 'cover',
    flexShrink: 0,
    border: '2px solid #E3EAE4',
  },
  authorBioAvatarFallback: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    fontWeight: '700',
    flexShrink: 0,
  },
  authorBioInfo: {
    flex: 1,
  },
  authorBioHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '12px',
    marginBottom: '8px',
  },
  authorBioName: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#123D2B',
    margin: 0,
  },
  authorBioRole: {
    fontSize: '12.5px',
    color: '#66736A',
  },
  authorVerifiedBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: '11px',
    fontWeight: '600',
    color: '#21865A',
    backgroundColor: '#FFFFFF',
    border: '1px solid #D1E7D8',
    padding: '3px 9px',
    borderRadius: '9999px',
  },
  authorBioText: {
    fontSize: '13px',
    lineHeight: 1.6,
    color: '#4E6054',
    margin: 0,
  },

  /* ---------------- STICKY SIDEBAR ---------------- */
  sidebarCol: {
    position: 'sticky',
    top: '24px',
  },
  stickySidebarContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  sidebarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
    padding: '20px',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.02)',
  },
  sidebarCardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
  },
  sidebarCardTitle: {
    fontSize: '13.5px',
    fontWeight: '700',
    color: '#123D2B',
    flex: 1,
  },
  progressPercent: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#21865A',
  },
  progressBarTrack: {
    width: '100%',
    height: '6px',
    backgroundColor: '#EDF3EE',
    borderRadius: '9999px',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#21865A',
    borderRadius: '9999px',
    transition: 'width 0.12s linear',
  },
  tocNav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  tocItemBtn: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    padding: '8px 10px',
    borderRadius: '8px',
    textAlign: 'left',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    transition: 'all 0.15s ease',
  },
  tocItemBtnActive: {
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    fontWeight: '600',
  },
  tocItemNumber: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#8E9892',
    fontVariantNumeric: 'tabular-nums',
    marginTop: '2px',
  },
  tocItemTitle: {
    fontSize: '12.5px',
    lineHeight: 1.45,
    color: '#4E6054',
  },
  sidebarAdvisoryCard: {
    backgroundColor: '#0E3524',
    borderRadius: '20px',
    padding: '24px 20px',
    color: '#FFFFFF',
    border: '1px solid rgba(66, 184, 131, 0.2)',
    boxShadow: '0 8px 24px rgba(14, 53, 36, 0.2)',
  },
  advisoryHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px',
  },
  advisoryTitle: {
    fontSize: '14.5px',
    fontWeight: '700',
    color: '#FFFFFF',
  },
  advisoryDesc: {
    fontSize: '12px',
    lineHeight: 1.5,
    color: '#BDE8D0',
    marginBottom: '16px',
  },
  advisoryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#21865A',
    color: '#FFFFFF',
    padding: '8px 16px',
    borderRadius: '9999px',
    fontSize: '12px',
    fontWeight: '600',
    transition: 'background-color 0.15s ease',
  },

  /* ---------------- RELATED ARTICLES ---------------- */
  relatedSection: {
    marginTop: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  relatedHeaderRow: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: '16px',
    flexWrap: 'wrap',
  },
  relatedEyebrow: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#185C43',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: '4px',
  },
  relatedTitle: {
    fontSize: '24px',
    fontWeight: '700',
    letterSpacing: '-0.02em',
    color: '#123D2B',
  },
  relatedViewAllLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#21865A',
  },
  relatedGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
  },
  relatedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.03)',
    transition: 'transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease',
  },
  relatedImgWrap: {
    width: '100%',
    aspectRatio: '16 / 9',
    overflow: 'hidden',
    backgroundColor: '#EDF3EE',
  },
  relatedImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.35s ease',
  },
  relatedCardBody: {
    padding: '20px 20px 18px 20px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  relatedCategory: {
    fontSize: '10.5px',
    fontWeight: '700',
    letterSpacing: '0.07em',
    color: '#21865A',
    textTransform: 'uppercase',
    marginBottom: '6px',
  },
  relatedCardTitle: {
    fontSize: '15px',
    fontWeight: '700',
    lineHeight: 1.35,
    color: '#123D2B',
    marginBottom: '8px',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  relatedExcerpt: {
    fontSize: '12.5px',
    lineHeight: 1.5,
    color: '#66736A',
    marginBottom: '16px',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  relatedFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    paddingTop: '12px',
    borderTop: '1px solid #F0F8F2',
  },
  relatedReadTime: {
    fontSize: '11px',
    color: '#8E9892',
    display: 'inline-flex',
    alignItems: 'center',
  },
  relatedReadLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '11.5px',
    fontWeight: '600',
    color: '#185C43',
  },

  /* ---------------- RESTRAINED BOXED CTA PANEL ---------------- */
  restrainedCtaCard: {
    backgroundColor: '#0E3524',
    borderRadius: '24px',
    border: '1px solid rgba(66, 184, 131, 0.24)',
    padding: '44px 40px',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 12px 36px rgba(14, 53, 36, 0.22)',
  },
  ctaContentCol: {
    maxWidth: '720px',
  },
  ctaEyebrow: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.12em',
    color: '#42B883',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: '10px',
  },
  ctaHeading: {
    fontSize: 'clamp(22px, 2.4vw, 32px)',
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 1.25,
    letterSpacing: '-0.025em',
    marginBottom: '14px',
  },
  ctaDesc: {
    fontSize: '14px',
    lineHeight: 1.6,
    color: '#BDE8D0',
    marginBottom: '26px',
  },
  ctaButtonsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    flexWrap: 'wrap',
  },
  ctaPrimaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#21865A',
    color: '#FFFFFF',
    padding: '11px 24px',
    borderRadius: '9999px',
    fontSize: '13.5px',
    fontWeight: '600',
    boxShadow: '0 4px 16px rgba(33, 134, 90, 0.3)',
    transition: 'background-color 0.15s ease',
  },
  ctaSecondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.24)',
    color: '#FFFFFF',
    padding: '11px 22px',
    borderRadius: '9999px',
    fontSize: '13.5px',
    fontWeight: '550',
    transition: 'all 0.15s ease',
  },

  /* ---------------- SKELETON / NOT FOUND STATES ---------------- */
  loadingContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E3EAE4',
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  loadingBreadcrumbSkeleton: {
    width: '180px',
    height: '16px',
    backgroundColor: '#EDF3EE',
    borderRadius: '6px',
  },
  loadingBadgeSkeleton: {
    width: '110px',
    height: '24px',
    backgroundColor: '#EDF3EE',
    borderRadius: '9999px',
  },
  loadingTitleSkeleton: {
    width: '80%',
    height: '38px',
    backgroundColor: '#EDF3EE',
    borderRadius: '8px',
  },
  loadingTitleSkeleton2: {
    width: '55%',
    height: '38px',
    backgroundColor: '#EDF3EE',
    borderRadius: '8px',
  },
  loadingMetaRowSkeleton: {
    width: '320px',
    height: '42px',
    backgroundColor: '#EDF3EE',
    borderRadius: '20px',
  },
  loadingImageSkeleton: {
    width: '100%',
    aspectRatio: '16 / 9',
    backgroundColor: '#EDF3EE',
    borderRadius: '20px',
    marginTop: '10px',
  },
  loadingBodyRowSkeleton: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 280px',
    gap: '32px',
    marginTop: '10px',
  },
  loadingTextSkeleton: {
    height: '280px',
    backgroundColor: '#EDF3EE',
    borderRadius: '16px',
  },
  loadingSidebarSkeleton: {
    height: '220px',
    backgroundColor: '#EDF3EE',
    borderRadius: '16px',
  },

  notFoundCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E3EAE4',
    padding: '72px 32px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 4px 20px rgba(18, 61, 43, 0.03)',
  },
  notFoundIconCircle: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: '#F0F8F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  notFoundTitle: {
    fontSize: '26px',
    fontWeight: '700',
    color: '#123D2B',
    marginBottom: '10px',
  },
  notFoundSubtitle: {
    fontSize: '15px',
    color: '#66736A',
    maxWidth: '520px',
    lineHeight: 1.6,
    marginBottom: '28px',
  },
  notFoundActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  backToInsightsBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#123D2B',
    color: '#FFFFFF',
    padding: '10px 22px',
    borderRadius: '9999px',
    fontSize: '13.5px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  returnHomeLink: {
    color: '#185C43',
    fontSize: '13.5px',
    fontWeight: '600',
  },
};
