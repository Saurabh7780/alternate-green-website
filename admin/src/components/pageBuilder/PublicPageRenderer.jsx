import React, { useState } from 'react';
import { ChevronDown, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function PublicPageRenderer({ page, blocks = [] }) {
  const activeBlocks = [...blocks]
    .filter((b) => b.is_active !== 0 && b.is_active !== false)
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));

  return (
    <div className="ag-cms-page-wrapper" style={{
      backgroundColor: '#030706',
      color: '#f8fafc',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      minHeight: '100%',
      borderRadius: 'var(--ag-radius-md)',
      overflow: 'hidden',
      border: '1px solid var(--ag-border)',
    }}>
      {/* Simulation Header Notice */}
      <div style={{
        padding: '0.5rem 1rem',
        backgroundColor: '#0a1613',
        borderBottom: '1px solid #162a24',
        fontSize: '0.75rem',
        color: '#34d399',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <span>Live CMS Public Simulation Mode &bull; {page?.title || 'Untitled Page'}</span>
        <span style={{ color: '#94a3b8' }}>/{page?.slug || 'page'}</span>
      </div>

      {activeBlocks.length === 0 ? (
        <div style={{ padding: '4rem 2rem', textAlign: 'center', color: '#94a3b8' }}>
          <h3>No content blocks configured for this page yet.</h3>
          <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>Add blocks from the Page Builder to construct your layout.</p>
        </div>
      ) : (
        activeBlocks.map((block) => (
          <BlockComponent key={block.id || block.block_key} block={block} />
        ))
      )}
    </div>
  );
}

function BlockComponent({ block }) {
  const type = block.block_type;
  const content = typeof block.content === 'string' ? JSON.parse(block.content || '{}') : (block.content || {});

  switch (type) {
    case 'hero':
    case 'hero_section':
      return <HeroBlock content={content} />;
    case 'heading':
      return <HeadingBlock content={content} />;
    case 'rich_text':
      return <RichTextBlock content={content} />;
    case 'image':
      return <ImageBlock content={content} />;
    case 'image_text':
    case 'image_text_split':
      return <ImageTextSplitBlock content={content} />;
    case 'statistics':
      return <StatisticsBlock content={content} />;
    case 'cards':
      return <CardsBlock content={content} />;
    case 'faq':
      return <FaqBlock content={content} />;
    case 'cta':
      return <CtaBlock content={content} />;
    default:
      return (
        <div style={{ padding: '2rem', borderBottom: '1px dashed #1e293b' }}>
          <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Unknown block type: {type}</p>
        </div>
      );
  }
}

// 1. Hero Block
function HeroBlock({ content }) {
  return (
    <section style={{
      position: 'relative',
      padding: '5rem 2rem 4rem 2rem',
      background: content.bg_image
        ? `linear-gradient(rgba(3, 7, 6, 0.85), rgba(3, 7, 6, 0.95)), url(${content.bg_image}) center/cover no-repeat`
        : 'linear-gradient(180deg, #061410 0%, #030706 100%)',
      textAlign: 'center',
      borderBottom: '1px solid #162a24',
    }}>
      {content.badge && (
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 12px',
          borderRadius: 9999,
          backgroundColor: 'rgba(16, 185, 129, 0.15)',
          color: '#34d399',
          fontSize: '0.8rem',
          fontWeight: 600,
          marginBottom: '1.25rem',
          border: '1px solid rgba(16, 185, 129, 0.3)',
        }}>
          <ShieldCheck size={14} />
          <span>{content.badge}</span>
        </div>
      )}
      <h1 style={{
        fontSize: '2.5rem',
        fontWeight: 800,
        color: '#ffffff',
        lineHeight: 1.2,
        maxWidth: 860,
        margin: '0 auto 1rem auto',
        letterSpacing: '-0.02em',
      }}>
        {content.heading || content.title || 'Empowering Climate Action'}
      </h1>
      {content.subheading && (
        <p style={{
          fontSize: '1.15rem',
          color: '#94a3b8',
          maxWidth: 680,
          margin: '0 auto 2rem auto',
          lineHeight: 1.6,
        }}>
          {content.subheading}
        </p>
      )}
      {(content.primary_btn_text || content.secondary_btn_text) && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          {content.primary_btn_text && (
            <a
              href={content.primary_btn_url || '#'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '0.75rem 1.5rem',
                borderRadius: 8,
                backgroundColor: '#10b981',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.95rem',
              }}
            >
              <span>{content.primary_btn_text}</span>
              <ArrowRight size={16} />
            </a>
          )}
          {content.secondary_btn_text && (
            <a
              href={content.secondary_btn_url || '#'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.75rem 1.5rem',
                borderRadius: 8,
                backgroundColor: '#162220',
                color: '#f8fafc',
                fontWeight: 600,
                fontSize: '0.95rem',
                border: '1px solid #1e2f2b',
              }}
            >
              {content.secondary_btn_text}
            </a>
          )}
        </div>
      )}
    </section>
  );
}

// 2. Heading Block
function HeadingBlock({ content }) {
  const align = content.align || 'center';
  return (
    <section style={{ padding: '3.5rem 2rem 2rem 2rem', textAlign: align }}>
      {content.eyebrow && (
        <span style={{
          color: '#10b981',
          textTransform: 'uppercase',
          fontSize: '0.75rem',
          fontWeight: 700,
          letterSpacing: '0.1em',
          display: 'block',
          marginBottom: '0.5rem',
        }}>
          {content.eyebrow}
        </span>
      )}
      <h2 style={{
        fontSize: '2rem',
        fontWeight: 700,
        color: '#fff',
        letterSpacing: '-0.01em',
        maxWidth: align === 'center' ? 700 : '100%',
        margin: align === 'center' ? '0 auto 0.75rem auto' : '0 0 0.75rem 0',
      }}>
        {content.title || content.heading}
      </h2>
      {content.description && (
        <p style={{
          color: '#94a3b8',
          fontSize: '1rem',
          maxWidth: align === 'center' ? 640 : '100%',
          margin: align === 'center' ? '0 auto' : '0',
          lineHeight: 1.6,
        }}>
          {content.description}
        </p>
      )}
    </section>
  );
}

// 3. Rich Text Block
function RichTextBlock({ content }) {
  return (
    <section style={{ padding: '2.5rem 2rem', maxWidth: 860, margin: '0 auto' }}>
      <div
        dangerouslySetInnerHTML={{ __html: content.html || content.body || '' }}
        style={{
          lineHeight: 1.8,
          fontSize: '1.05rem',
          color: '#cbd5e1',
        }}
      />
    </section>
  );
}

// 4. Image Block
function ImageBlock({ content }) {
  return (
    <section style={{ padding: '2.5rem 2rem', maxWidth: content.layout === 'full' ? '100%' : 1000, margin: '0 auto', textAlign: 'center' }}>
      {content.url && (
        <img
          src={content.url}
          alt={content.alt || 'Content image'}
          style={{ width: '100%', maxHeight: 520, objectFit: 'cover', borderRadius: 12, border: '1px solid #1e2f2b' }}
        />
      )}
      {content.caption && (
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '0.5rem', fontStyle: 'italic' }}>
          {content.caption}
        </p>
      )}
    </section>
  );
}

// 5. Image & Text Split Block
function ImageTextSplitBlock({ content }) {
  const isImageRight = content.image_position === 'right';
  return (
    <section style={{ padding: '3.5rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        gap: '3rem',
        alignItems: 'center',
      }}>
        {/* Content Side */}
        <div style={{ order: isImageRight ? 1 : 2 }}>
          {content.eyebrow && (
            <span style={{ color: '#10b981', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {content.eyebrow}
            </span>
          )}
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', margin: '0.5rem 0 1rem 0', lineHeight: 1.3 }}>
            {content.heading || content.title}
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            {content.text || content.description}
          </p>
          {content.btn_text && (
            <a
              href={content.btn_url || '#'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '0.65rem 1.25rem',
                borderRadius: 8,
                backgroundColor: '#10b981',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.875rem',
              }}
            >
              <span>{content.btn_text}</span>
              <ArrowRight size={15} />
            </a>
          )}
        </div>

        {/* Image Side */}
        <div style={{ order: isImageRight ? 2 : 1 }}>
          {content.image_url && (
            <img
              src={content.image_url}
              alt={content.heading || 'Section graphic'}
              style={{ width: '100%', height: 360, objectFit: 'cover', borderRadius: 12, border: '1px solid #1e2f2b' }}
            />
          )}
        </div>
      </div>
    </section>
  );
}

// 6. Statistics Block
function StatisticsBlock({ content }) {
  const stats = Array.isArray(content.stats) ? content.stats : [];
  return (
    <section style={{ padding: '3.5rem 2rem', borderTop: '1px solid #162a24', borderBottom: '1px solid #162a24', backgroundColor: '#060d0b' }}>
      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '2rem',
        textAlign: 'center',
      }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ padding: '1rem' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#34d399', letterSpacing: '-0.02em' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginTop: '0.25rem' }}>
              {stat.label}
            </div>
            {stat.subtext && (
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.25rem' }}>
                {stat.subtext}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// 7. Cards Block
function CardsBlock({ content }) {
  const cards = Array.isArray(content.cards) ? content.cards : [];
  return (
    <section style={{ padding: '3.5rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
      {content.heading && (
        <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', textAlign: 'center', marginBottom: '2.5rem' }}>
          {content.heading}
        </h3>
      )}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
      }}>
        {cards.map((card, i) => (
          <div
            key={i}
            style={{
              backgroundColor: '#0f1715',
              border: '1px solid #1e2f2b',
              borderRadius: 12,
              padding: '1.75rem',
              transition: 'transform 0.2s, border-color 0.2s',
            }}
          >
            {card.icon_name && (
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 8,
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#34d399',
                marginBottom: '1rem',
              }}>
                <CheckCircle2 size={22} />
              </div>
            )}
            <h4 style={{ fontSize: '1.15rem', fontWeight: 600, color: '#fff', marginBottom: '0.5rem' }}>
              {card.title}
            </h4>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: card.link_url ? '1rem' : 0 }}>
              {card.description}
            </p>
            {card.link_url && (
              <a
                href={card.link_url}
                style={{ color: '#34d399', fontSize: '0.85rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <span>{card.link_text || 'Learn more'}</span>
                <ArrowRight size={13} />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// 8. FAQ Block
function FaqBlock({ content }) {
  const faqs = Array.isArray(content.faqs) ? content.faqs : [];
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section style={{ padding: '3.5rem 2rem', maxWidth: 840, margin: '0 auto' }}>
      {content.heading && (
        <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', textAlign: 'center', marginBottom: '2rem' }}>
          {content.heading}
        </h3>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              style={{
                backgroundColor: '#0f1715',
                border: '1px solid #1e2f2b',
                borderRadius: 8,
                overflow: 'hidden',
              }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                style={{
                  width: '100%',
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'none',
                  border: 'none',
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={18}
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.2s',
                    color: '#94a3b8',
                  }}
                />
              </button>
              {isOpen && (
                <div style={{ padding: '0 1.25rem 1.25rem 1.25rem', color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// 9. CTA Banner Block
function CtaBlock({ content }) {
  return (
    <section style={{
      margin: '3rem 2rem',
      padding: '3.5rem 2rem',
      borderRadius: 16,
      background: 'linear-gradient(135deg, #092019 0%, #051410 100%)',
      border: '1px solid #1e3a32',
      textAlign: 'center',
    }}>
      <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#fff', marginBottom: '0.75rem' }}>
        {content.heading || 'Ready to Accelerate Your Sustainability Roadmap?'}
      </h3>
      <p style={{ color: '#94a3b8', fontSize: '1.05rem', maxWidth: 640, margin: '0 auto 1.75rem auto', lineHeight: 1.6 }}>
        {content.description || 'Schedule a strategy consultation with our certified climate risk and carbon auditors.'}
      </p>
      {content.btn_text && (
        <a
          href={content.btn_url || '/contact'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '0.75rem 1.75rem',
            borderRadius: 8,
            backgroundColor: '#10b981',
            color: '#fff',
            fontWeight: 700,
            fontSize: '0.95rem',
            boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)',
          }}
        >
          <span>{content.btn_text}</span>
          <ArrowRight size={16} />
        </a>
      )}
    </section>
  );
}
