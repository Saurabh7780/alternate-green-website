import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import HomeFAQSection from '../components/earthood/HomeFAQSection';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import EarthoodFooter from '../components/earthood/EarthoodFooter';
import { apiClient } from '../api/client';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  FileQuestion,
  Loader2,
} from 'lucide-react';

/**
 * Generic CMS Page Renderer
 * Dynamically renders published pages from GET /api/v1/pages/:slug
 * Supports approved block components, metadata, and handles loading/error states cleanly.
 */
export default function CmsPageRenderer() {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    apiClient
      .get(`/api/v1/pages/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (!isMounted) return;
        const pageData = res?.data || res;
        setPage(pageData);

        // Update Document Title and Meta Description
        if (pageData?.seo_title || pageData?.title) {
          document.title = `${pageData.seo_title || pageData.title} | Alternate Green`;
        }
        if (pageData?.seo_description) {
          let metaDesc = document.querySelector('meta[name="description"]');
          if (!metaDesc) {
            metaDesc = document.createElement('meta');
            metaDesc.name = 'description';
            document.head.appendChild(metaDesc);
          }
          metaDesc.setAttribute('content', pageData.seo_description);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err.message || 'Page not found');
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const activeBlocks = (page?.blocks || [])
    .filter((b) => b.is_active !== 0 && b.is_active !== false)
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));

  return (
    <div style={styles.pageWrapper}>
      <EarthoodHeader />

      {loading ? (
        <div style={styles.stateContainer}>
          <Loader2 size={36} color="#185C43" className="spin-animation" style={{ animation: 'spin 1s linear infinite' }} />
          <p style={styles.stateText}>Loading page content...</p>
          <style>{`
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
          `}</style>
        </div>
      ) : error || !page ? (
        <div style={styles.stateContainer}>
          <div style={styles.errorIconWrap}>
            <FileQuestion size={40} color="#185C43" />
          </div>
          <h2 style={styles.errorTitle}>Page Not Found</h2>
          <p style={styles.errorDesc}>
            The page you requested ({slug ? `/${slug}` : ''}) is not published or does not exist.
          </p>
          <Link to="/" style={styles.returnHomeBtn}>
            <span>Return to Homepage</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      ) : (
        <main style={styles.mainContent}>
          {activeBlocks.length === 0 ? (
            <div style={styles.emptyContainer}>
              <h1 style={styles.emptyTitle}>{page.title}</h1>
              <p style={styles.emptySub}>No content sections have been published for this page yet.</p>
            </div>
          ) : (
            activeBlocks.map((block) => (
              <CmsBlock key={block.id || block.sort_order} block={block} />
            ))
          )}
        </main>
      )}

      {/* Frequently Asked Questions */}
      <HomeFAQSection />

      <EarthoodFinalCTA />
      <EarthoodFooter />
    </div>
  );
}

/**
 * Block Dispatcher
 */
function CmsBlock({ block }) {
  const type = block.block_type;
  const content = typeof block.content === 'string'
    ? JSON.parse(block.content || '{}')
    : (block.content || {});

  switch (type) {
    case 'hero':
    case 'hero_section':
      return <CmsHeroBlock content={content} />;
    case 'heading':
      return <CmsHeadingBlock content={content} />;
    case 'rich_text':
      return <CmsRichTextBlock content={content} />;
    case 'image':
      return <CmsImageBlock content={content} />;
    case 'image_text':
    case 'image_text_split':
      return <CmsImageTextSplitBlock content={content} />;
    case 'statistics':
    case 'stats':
      return <CmsStatisticsBlock content={content} />;
    case 'cards':
    case 'grid_cards':
      return <CmsCardsBlock content={content} />;
    case 'faq':
      return <CmsFaqBlock content={content} />;
    case 'cta':
      return <CmsCtaBlock content={content} />;
    default:
      return null;
  }
}

// 1. Hero Block
function CmsHeroBlock({ content }) {
  return (
    <section style={styles.heroSection}>
      <div style={styles.container}>
        {content.badge && (
          <div style={styles.heroBadge}>
            <ShieldCheck size={14} color="#42B883" />
            <span>{content.badge}</span>
          </div>
        )}
        <h1 style={styles.heroTitle}>{content.heading || content.title}</h1>
        {content.subheading && (
          <p style={styles.heroSubtitle}>{content.subheading}</p>
        )}
        {(content.primary_btn_text || content.secondary_btn_text) && (
          <div style={styles.heroButtonsRow}>
            {content.primary_btn_text && (
              <a href={content.primary_btn_url || '/contact'} style={styles.primaryBtn}>
                <span>{content.primary_btn_text}</span>
                <ArrowRight size={15} />
              </a>
            )}
            {content.secondary_btn_text && (
              <a href={content.secondary_btn_url || '/'} style={styles.secondaryBtn}>
                {content.secondary_btn_text}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// 2. Heading Block
function CmsHeadingBlock({ content }) {
  const align = content.align || 'center';
  return (
    <section style={{ ...styles.headingSection, textAlign: align }}>
      <div style={styles.container}>
        {content.eyebrow && (
          <span style={styles.eyebrowText}>{content.eyebrow}</span>
        )}
        <h2 style={{ ...styles.headingTitle, margin: align === 'center' ? '0 auto 12px auto' : '0 0 12px 0' }}>
          {content.title || content.heading}
        </h2>
        {content.description && (
          <p style={{ ...styles.headingDesc, margin: align === 'center' ? '0 auto' : '0' }}>
            {content.description}
          </p>
        )}
      </div>
    </section>
  );
}

// 3. Rich Text Block
function CmsRichTextBlock({ content }) {
  return (
    <section style={styles.richTextSection}>
      <div style={styles.narrowContainer}>
        <div
          className="cms-rich-html"
          dangerouslySetInnerHTML={{ __html: content.html || content.body || '' }}
          style={styles.richTextBody}
        />
      </div>
    </section>
  );
}

// 4. Image Block
function CmsImageBlock({ content }) {
  return (
    <section style={styles.imageSection}>
      <div style={styles.container}>
        {content.url && (
          <img
            src={content.url}
            alt={content.alt || 'CMS image'}
            style={styles.responsiveImage}
          />
        )}
        {content.caption && (
          <p style={styles.imageCaption}>{content.caption}</p>
        )}
      </div>
    </section>
  );
}

// 5. Image & Text Split Block
function CmsImageTextSplitBlock({ content }) {
  const isImageRight = content.image_position === 'right';
  return (
    <section style={styles.splitSection}>
      <div style={styles.container}>
        <div style={styles.splitGrid}>
          <div style={{ order: isImageRight ? 1 : 2 }}>
            {content.eyebrow && <span style={styles.eyebrowText}>{content.eyebrow}</span>}
            <h3 style={styles.splitHeading}>{content.heading || content.title}</h3>
            <p style={styles.splitText}>{content.text || content.description}</p>
            {content.btn_text && (
              <a href={content.btn_url || '/contact'} style={styles.primaryBtn}>
                <span>{content.btn_text}</span>
                <ArrowRight size={14} />
              </a>
            )}
          </div>
          <div style={{ order: isImageRight ? 2 : 1 }}>
            {content.image_url && (
              <img
                src={content.image_url}
                alt={content.heading || 'Section visual'}
                style={styles.splitImage}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// 6. Statistics Block
function CmsStatisticsBlock({ content }) {
  const stats = Array.isArray(content.stats) ? content.stats : [];
  return (
    <section style={styles.statsSection}>
      <div style={styles.container}>
        <div style={styles.statsGrid}>
          {stats.map((stat, i) => (
            <div key={i} style={styles.statItem}>
              <div style={styles.statValue}>{stat.value}</div>
              <div style={styles.statLabel}>{stat.label}</div>
              {stat.subtext && <div style={styles.statSub}>{stat.subtext}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 7. Cards Block
function CmsCardsBlock({ content }) {
  const cards = Array.isArray(content.cards) ? content.cards : [];
  return (
    <section style={styles.cardsSection}>
      <div style={styles.container}>
        {content.heading && <h3 style={styles.cardsHeading}>{content.heading}</h3>}
        <div style={styles.cardsGrid}>
          {cards.map((card, i) => (
            <div key={i} style={styles.cardItem}>
              <div style={styles.cardIconWrap}>
                <CheckCircle2 size={20} color="#185C43" />
              </div>
              <h4 style={styles.cardTitle}>{card.title}</h4>
              <p style={styles.cardDesc}>{card.description}</p>
              {card.link_url && (
                <a href={card.link_url} style={styles.cardLink}>
                  <span>{card.link_text || 'Learn more'}</span>
                  <ArrowRight size={13} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 8. FAQ Block
function CmsFaqBlock({ content }) {
  const faqs = Array.isArray(content.faqs) ? content.faqs : [];
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section style={styles.faqSection}>
      <div style={styles.narrowContainer}>
        {content.heading && <h3 style={styles.faqHeading}>{content.heading}</h3>}
        <div style={styles.faqList}>
          {faqs.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={i} style={styles.faqItem}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  style={styles.faqButton}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    color="#123D2B"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s ease',
                      flexShrink: 0,
                    }}
                  />
                </button>
                {isOpen && <div style={styles.faqAnswer}>{faq.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// 9. CTA Block
function CmsCtaBlock({ content }) {
  return (
    <section style={styles.ctaSection}>
      <div style={styles.container}>
        <div style={styles.ctaCard}>
          <h3 style={styles.ctaHeading}>{content.heading || 'Partner with Alternate Green'}</h3>
          <p style={styles.ctaSub}>
            {content.description || 'Connect with our accredited sustainability and carbon audit teams today.'}
          </p>
          <a href={content.btn_url || '/contact'} style={styles.ctaButton}>
            <span>{content.btn_text || 'Contact Us'}</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

const styles = {
  pageWrapper: {
    backgroundColor: '#FFFFFF',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    color: '#111827',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  narrowContainer: {
    maxWidth: '860px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  mainContent: {
    flex: '1 0 auto',
  },
  stateContainer: {
    minHeight: '50vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 20px',
    textAlign: 'center',
  },
  stateText: {
    marginTop: '16px',
    fontSize: '15px',
    color: '#66736A',
  },
  errorIconWrap: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: '#F0F8F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  errorTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#123D2B',
    marginBottom: '8px',
  },
  errorDesc: {
    fontSize: '14.5px',
    color: '#66736A',
    maxWidth: '460px',
    marginBottom: '28px',
    lineHeight: '1.5',
  },
  returnHomeBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    padding: '12px 24px',
    borderRadius: '999px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
  },
  emptyContainer: {
    padding: '100px 20px',
    textAlign: 'center',
  },
  emptyTitle: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#123D2B',
    marginBottom: '12px',
  },
  emptySub: {
    fontSize: '15px',
    color: '#66736A',
  },
  heroSection: {
    padding: '90px 0 60px 0',
    backgroundColor: '#FAFBF8',
    borderBottom: '1px solid #E3EAE4',
    textAlign: 'center',
  },
  heroBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #D1DCD3',
    color: '#185C43',
    fontSize: '11.5px',
    fontWeight: '700',
    letterSpacing: '0.06em',
    padding: '6px 14px',
    borderRadius: '999px',
    marginBottom: '20px',
  },
  heroTitle: {
    fontSize: 'clamp(32px, 4vw, 52px)',
    fontWeight: '800',
    color: '#123D2B',
    lineHeight: '1.14',
    letterSpacing: '-0.025em',
    maxWidth: '880px',
    margin: '0 auto 18px auto',
  },
  heroSubtitle: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#55655B',
    maxWidth: '680px',
    margin: '0 auto 32px auto',
  },
  heroButtonsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '14px',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    padding: '12px 26px',
    borderRadius: '999px',
    fontSize: '14px',
    fontWeight: '600',
    textDecoration: 'none',
  },
  secondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    color: '#123D2B',
    border: '1px solid #D1DCD3',
    padding: '12px 24px',
    borderRadius: '999px',
    fontSize: '14px',
    fontWeight: '600',
    textDecoration: 'none',
  },
  headingSection: {
    padding: '60px 0 20px 0',
  },
  eyebrowText: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#21865A',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    display: 'block',
    marginBottom: '8px',
  },
  headingTitle: {
    fontSize: 'clamp(26px, 3vw, 38px)',
    fontWeight: '700',
    color: '#123D2B',
    letterSpacing: '-0.02em',
    maxWidth: '760px',
  },
  headingDesc: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#55655B',
    maxWidth: '660px',
  },
  richTextSection: {
    padding: '40px 0',
  },
  richTextBody: {
    fontSize: '15.5px',
    lineHeight: '1.75',
    color: '#28362D',
  },
  imageSection: {
    padding: '40px 0',
  },
  responsiveImage: {
    width: '100%',
    maxHeight: '520px',
    objectFit: 'cover',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
  },
  imageCaption: {
    fontSize: '12.5px',
    color: '#77857C',
    textAlign: 'center',
    marginTop: '10px',
    fontStyle: 'italic',
  },
  splitSection: {
    padding: '60px 0',
  },
  splitGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
    gap: '48px',
    alignItems: 'center',
  },
  splitHeading: {
    fontSize: 'clamp(24px, 2.8vw, 34px)',
    fontWeight: '700',
    color: '#123D2B',
    margin: '10px 0 16px 0',
    lineHeight: '1.2',
  },
  splitText: {
    fontSize: '15px',
    lineHeight: '1.65',
    color: '#55655B',
    marginBottom: '24px',
  },
  splitImage: {
    width: '100%',
    height: '360px',
    objectFit: 'cover',
    borderRadius: '20px',
    border: '1px solid #E3EAE4',
  },
  statsSection: {
    padding: '50px 0',
    backgroundColor: '#FAFBF8',
    borderTop: '1px solid #E3EAE4',
    borderBottom: '1px solid #E3EAE4',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '32px',
    textAlign: 'center',
  },
  statItem: {
    padding: '16px',
  },
  statValue: {
    fontSize: '40px',
    fontWeight: '800',
    color: '#185C43',
    lineHeight: '1.1',
    letterSpacing: '-0.02em',
  },
  statLabel: {
    fontSize: '14.5px',
    fontWeight: '600',
    color: '#123D2B',
    marginTop: '6px',
  },
  statSub: {
    fontSize: '12px',
    color: '#77857C',
    marginTop: '4px',
  },
  cardsSection: {
    padding: '60px 0',
  },
  cardsHeading: {
    fontSize: 'clamp(24px, 2.8vw, 34px)',
    fontWeight: '700',
    color: '#123D2B',
    textAlign: 'center',
    marginBottom: '40px',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
  },
  cardItem: {
    backgroundColor: '#FFFFFF',
    border: '1px solid #E3EAE4',
    borderRadius: '20px',
    padding: '28px',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.04)',
  },
  cardIconWrap: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    backgroundColor: '#F0F8F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  cardTitle: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#123D2B',
    marginBottom: '8px',
  },
  cardDesc: {
    fontSize: '13.5px',
    lineHeight: '1.6',
    color: '#55655B',
    marginBottom: '16px',
  },
  cardLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: '#185C43',
    fontSize: '13px',
    fontWeight: '600',
    textDecoration: 'none',
  },
  faqSection: {
    padding: '60px 0',
  },
  faqHeading: {
    fontSize: 'clamp(24px, 2.8vw, 34px)',
    fontWeight: '700',
    color: '#123D2B',
    textAlign: 'center',
    marginBottom: '32px',
  },
  faqList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  faqItem: {
    border: '1px solid #E3EAE4',
    borderRadius: '14px',
    overflow: 'hidden',
    backgroundColor: '#FAFBF8',
  },
  faqButton: {
    width: '100%',
    padding: '18px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    background: 'none',
    border: 'none',
    color: '#123D2B',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    textAlign: 'left',
  },
  faqAnswer: {
    padding: '0 20px 20px 20px',
    fontSize: '14px',
    lineHeight: '1.65',
    color: '#55655B',
  },
  ctaSection: {
    padding: '50px 0',
  },
  ctaCard: {
    backgroundColor: '#123D2B',
    borderRadius: '24px',
    padding: '56px 40px',
    textAlign: 'center',
    color: '#FFFFFF',
    boxShadow: '0 16px 40px rgba(18, 61, 43, 0.2)',
  },
  ctaHeading: {
    fontSize: 'clamp(26px, 3.2vw, 38px)',
    fontWeight: '700',
    marginBottom: '14px',
  },
  ctaSub: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#BDE8D0',
    maxWidth: '600px',
    margin: '0 auto 28px auto',
  },
  ctaButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#42B883',
    color: '#123D2B',
    padding: '14px 28px',
    borderRadius: '999px',
    fontSize: '14.5px',
    fontWeight: '700',
    textDecoration: 'none',
  },
};
