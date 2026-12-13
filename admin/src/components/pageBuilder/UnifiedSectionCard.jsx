import React, { useState } from 'react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import Input from '../form/Input';
import Textarea from '../form/Textarea';
import Switch from '../form/Switch';
import {
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
  Image as ImageIcon,
  Link as LinkIcon,
  Plus,
  X,
  Eye,
  Code2,
  FileText,
  Layers,
  Sparkles,
  HelpCircle,
  UploadCloud,
  CheckCircle2,
} from 'lucide-react';

export default function UnifiedSectionCard({
  section,
  index,
  totalSections,
  isExpanded,
  onToggleExpand,
  onUpdate,
  onMove,
  onDuplicate,
  onDelete,
  onOpenMediaPicker,
}) {
  const [activeTab, setActiveTab] = useState('content'); // 'content' | 'preview' | 'json'
  const [jsonError, setJsonError] = useState(null);

  const rawContent = section.content || {};
  const content = typeof rawContent === 'string' ? JSON.parse(rawContent || '{}') : rawContent;

  const title = section.block_title || section.block_type || `Section #${index + 1}`;
  const type = section.block_type || 'custom';
  const isActive = section.is_active !== 0 && section.is_active !== false;

  // Normalized content fields
  const heading = content.heading || content.title || content.headline || '';
  const subheading = content.subheading || content.description || content.text || '';
  const badge = content.badge || content.eyebrow || '';
  const ctaText = content.cta_text || content.button_text || content.primary_btn_text || '';
  const ctaUrl = content.cta_url || content.button_url || content.primary_btn_url || '';
  const secondaryCtaText = content.secondary_cta_text || content.secondary_btn_text || '';
  const secondaryCtaUrl = content.secondary_cta_url || content.secondary_btn_url || '';
  const imageUrl = content.image_url || content.image || content.bg_image || '';
  const imageAlt = content.image_alt || content.alt || '';

  // Extract structured array if present (cards, items, faqs, steps, blocks, points, members, milestones, frameworks)
  const items = Array.isArray(content.items)
    ? content.items
    : Array.isArray(content.cards)
    ? content.cards
    : Array.isArray(content.members)
    ? content.members
    : Array.isArray(content.milestones)
    ? content.milestones
    : Array.isArray(content.frameworks)
    ? content.frameworks
    : Array.isArray(content.faqs)
    ? content.faqs
    : Array.isArray(content.steps)
    ? content.steps
    : Array.isArray(content.blocks)
    ? content.blocks
    : Array.isArray(content.points)
    ? content.points
    : null;

  const itemsKey = Array.isArray(content.items)
    ? 'items'
    : Array.isArray(content.cards)
    ? 'cards'
    : Array.isArray(content.members)
    ? 'members'
    : Array.isArray(content.milestones)
    ? 'milestones'
    : Array.isArray(content.frameworks)
    ? 'frameworks'
    : Array.isArray(content.faqs)
    ? 'faqs'
    : Array.isArray(content.steps)
    ? 'steps'
    : Array.isArray(content.blocks)
    ? 'blocks'
    : Array.isArray(content.points)
    ? 'points'
    : 'items';

  const getTypeStyle = (bType) => {
    switch (bType) {
      case 'hero': return { bg: '#EBF5EE', text: '#165B3B', border: '#D0E6D8' };
      case 'campaign': return { bg: '#F0FDF4', text: '#15803D', border: '#BBF7D0' };
      case 'roadmap': return { bg: '#F0F9FF', text: '#0369A1', border: '#BAE6FD' };
      case 'approach': return { bg: '#ECFDF5', text: '#047857', border: '#A7F3D0' };
      case 'benefits': return { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' };
      case 'services': return { bg: '#F7FEE7', text: '#4D7C0F', border: '#D9F99D' };
      case 'team': return { bg: '#EEF2FF', text: '#4338CA', border: '#C7D2FE' };
      case 'milestones': return { bg: '#FDF4FF', text: '#A21CAF', border: '#F5D0FE' };
      case 'standards':
      case 'frameworks': return { bg: '#F0FDF4', text: '#15803D', border: '#BBF7D0' };
      case 'why_us': return { bg: '#FEFCE8', text: '#A16207', border: '#FEF08A' };
      case 'testimonials': return { bg: '#F5F3FF', text: '#6D28D9', border: '#DDD6FE' };
      case 'insights': return { bg: '#FEF3C7', text: '#B45309', border: '#FDE68A' };
      case 'faq': return { bg: '#FDF2F8', text: '#BE185D', border: '#FBCFE8' };
      case 'sustainable_tomorrow': return { bg: '#E0F2FE', text: '#0284C7', border: '#BAE6FD' };
      case 'cta': return { bg: '#FFFBEB', text: '#B45309', border: '#FDE68A' };
      case 'validation_vs_verification': return { bg: '#F5F3FF', text: '#5B21B6', border: '#DDD6FE' };
      case 'statement': return { bg: '#F5F3FF', text: '#5B21B6', border: '#DDD6FE' };
      case 'intro': return { bg: '#EFF6FF', text: '#1E40AF', border: '#BFDBFE' };
      case 'cards':
      case 'solutions_grid': return { bg: '#F0FDF4', text: '#158F4D', border: '#BBF7D0' };
      case 'audit_lifecycle': return { bg: '#F0F9FF', text: '#0369A1', border: '#BAE6FD' };
      case 'how_we_work': return { bg: '#FEF3C7', text: '#B45309', border: '#FDE68A' };
      case 'core_areas_highlight': return { bg: '#FFF7ED', text: '#C2410C', border: '#FFEDD5' };
      case 'capabilities_bento': return { bg: '#F0FDF4', text: '#15803D', border: '#BBF7D0' };
      case 'industries': return { bg: '#ECFDF5', text: '#047857', border: '#A7F3D0' };
      case 'atacama_campaign': return { bg: '#ECFCCB', text: '#4D7C0F', border: '#D9F99D' };
      case 'portfolio_grid': return { bg: '#F0FDF4', text: '#15803D', border: '#BBF7D0' };
      case 'sustainability_feature': return { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' };
      case 'environmental_challenges': return { bg: '#ECFDF5', text: '#047857', border: '#A7F3D0' };
      case 'areas_of_engagement': return { bg: '#FEF3C7', text: '#B45309', border: '#FDE68A' };
      case 'journey_accordion': return { bg: '#F0F9FF', text: '#0369A1', border: '#BAE6FD' };
      case 'core_principles': return { bg: '#F5F3FF', text: '#6D28D9', border: '#DDD6FE' };
      case 'featured_topic': return { bg: '#FEF3C7', text: '#B45309', border: '#FDE68A' };
      case 'articles_grid': return { bg: '#F0FDF4', text: '#15803D', border: '#BBF7D0' };
      case 'contact_form': return { bg: '#EBF5EE', text: '#165B3B', border: '#D0E6D8' };
      case 'contact_info': return { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' };
      case 'engagement_process': return { bg: '#F0F9FF', text: '#0369A1', border: '#BAE6FD' };
      default: return { bg: '#F3F4F6', text: '#374151', border: '#E5E7EB' };
    }
  };

  const typeStyle = getTypeStyle(type);

  // Field update helpers
  const handleContentChange = (field, val) => {
    const updatedContent = { ...content, [field]: val };
    // Synchronize synonyms
    if (field === 'heading') {
      if ('title' in updatedContent) updatedContent.title = val;
      if ('headline' in updatedContent) updatedContent.headline = val;
    }
    if (field === 'subheading') {
      if ('description' in updatedContent) updatedContent.description = val;
      if ('text' in updatedContent) updatedContent.text = val;
    }
    if (field === 'badge') {
      if ('eyebrow' in updatedContent) updatedContent.eyebrow = val;
    }
    if (field === 'cta_text') {
      if ('button_text' in updatedContent) updatedContent.button_text = val;
      if ('primary_btn_text' in updatedContent) updatedContent.primary_btn_text = val;
    }
    if (field === 'cta_url') {
      if ('button_url' in updatedContent) updatedContent.button_url = val;
      if ('primary_btn_url' in updatedContent) updatedContent.primary_btn_url = val;
    }

    onUpdate({
      ...section,
      content: updatedContent,
    });
  };

  const handleJsonChange = (jsonStr) => {
    try {
      const parsed = JSON.parse(jsonStr);
      setJsonError(null);
      onUpdate({
        ...section,
        content: parsed,
      });
    } catch (err) {
      setJsonError(err.message);
    }
  };

  // Repeating items helpers
  const handleAddItem = () => {
    const currentList = items || [];
    let newItem = { title: 'New Item', desc: 'Description here' };
    if (type === 'faq') {
      newItem = { question: 'Frequently Asked Question?', answer: 'Detailed response here.' };
    } else if (type === 'audit_lifecycle' || type === 'steps') {
      newItem = {
        num: String(currentList.length + 1).padStart(2, '0'),
        badge: `Phase ${currentList.length + 1}`,
        title: 'New Phase',
        desc: 'Phase scope description.'
      };
    } else if (type === 'statistics') {
      newItem = { number: '100%', label: 'Metric Label', detail: 'Verification metric detail' };
    }

    const updated = [...currentList, newItem];
    onUpdate({
      ...section,
      content: { ...content, [itemsKey]: updated },
    });
  };

  const handleUpdateItem = (itemIdx, field, val) => {
    if (!items) return;
    const updated = [...items];
    updated[itemIdx] = { ...updated[itemIdx], [field]: val };
    onUpdate({
      ...section,
      content: { ...content, [itemsKey]: updated },
    });
  };

  const handleDeleteItem = (itemIdx) => {
    if (!items) return;
    const updated = items.filter((_, idx) => idx !== itemIdx);
    onUpdate({
      ...section,
      content: { ...content, [itemsKey]: updated },
    });
  };

  return (
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: 12,
        border: isExpanded ? '1px solid #165B3B' : '1px solid #E5E7EB',
        boxShadow: isExpanded ? '0 4px 20px rgba(22, 91, 59, 0.08)' : '0 1px 3px rgba(0, 0, 0, 0.03)',
        transition: 'all 0.2s ease',
        overflow: 'hidden',
        opacity: isActive ? 1 : 0.65,
      }}
    >
      {/* SECTION HEADER BAR */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 18px',
          background: isExpanded ? '#FAFBF8' : '#FFFFFF',
          borderBottom: isExpanded ? '1px solid #E5E7EB' : 'none',
          cursor: 'pointer',
          userSelect: 'none',
          gap: 12,
          flexWrap: 'wrap',
        }}
        onClick={onToggleExpand}
      >
        {/* Left: Reorder Controls & Section Identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 2 }} onClick={(e) => e.stopPropagation()}>
            <Button
              variant="ghost"
              size="sm"
              disabled={index === 0}
              onClick={() => onMove('up')}
              style={{ padding: 4, height: 26, width: 26, color: index === 0 ? '#CBD5E1' : '#4B5563' }}
              title="Move Section Up"
            >
              <ArrowUp size={14} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={index === totalSections - 1}
              onClick={() => onMove('down')}
              style={{ padding: 4, height: 26, width: 26, color: index === totalSections - 1 ? '#CBD5E1' : '#4B5563' }}
              title="Move Section Down"
            >
              <ArrowDown size={14} />
            </Button>
          </div>

          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              color: '#165B3B',
              backgroundColor: '#EFF6F2',
              padding: '2px 8px',
              borderRadius: 6,
              fontFamily: 'monospace',
            }}
          >
            #{index + 1}
          </span>

          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.9375rem', color: '#112F22', fontWeight: 600 }}>
                {title}
              </strong>
              <span
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  padding: '2px 7px',
                  borderRadius: 999,
                  backgroundColor: typeStyle.bg,
                  color: typeStyle.text,
                  border: `1px solid ${typeStyle.border}`,
                }}
              >
                {type}
              </span>
              {badge && (
                <span
                  style={{
                    fontSize: '0.6875rem',
                    color: '#4B5563',
                    background: '#F3F4F6',
                    padding: '2px 6px',
                    borderRadius: 4,
                    maxWidth: 160,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  pill: {badge}
                </span>
              )}
            </div>

            {heading && !isExpanded && (
              <div
                style={{
                  fontSize: '0.8125rem',
                  color: '#6B7280',
                  marginTop: 2,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  maxWidth: 420,
                }}
              >
                "{heading}"
              </div>
            )}
          </div>
        </div>

        {/* Right: Status Switch & Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} onClick={(e) => e.stopPropagation()}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginRight: 4 }}>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: isActive ? '#059669' : '#9CA3AF',
              }}
            >
              {isActive ? 'Active' : 'Hidden'}
            </span>
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => onUpdate({ ...section, is_active: e.target.checked ? 1 : 0 })}
              style={{
                accentColor: '#165B3B',
                width: 16,
                height: 16,
                cursor: 'pointer',
              }}
              title={isActive ? 'Section visible on public website' : 'Section hidden from public website'}
            />
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={onDuplicate}
            style={{ padding: '4px 8px', height: 28, color: '#4B5563' }}
            title="Duplicate this section"
          >
            <Copy size={14} />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            style={{ padding: '4px 8px', height: 28, color: '#DC2626' }}
            title="Delete this section"
          >
            <Trash2 size={14} />
          </Button>

          <button
            type="button"
            onClick={onToggleExpand}
            style={{
              background: 'none',
              border: 'none',
              padding: 4,
              cursor: 'pointer',
              color: '#165B3B',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {/* EXPANDED SECTION BODY */}
      {isExpanded && (
        <div style={{ padding: '18px 20px', borderTop: '1px solid #F3F4F6' }}>
          {/* Sub-tab Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, borderBottom: '1px solid #E5E7EB', paddingBottom: 10 }}>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                onClick={() => setActiveTab('content')}
                style={{
                  padding: '5px 12px',
                  borderRadius: 6,
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  border: 'none',
                  background: activeTab === 'content' ? '#165B3B' : 'transparent',
                  color: activeTab === 'content' ? '#FFFFFF' : '#4B5563',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <FileText size={14} /> Content Fields
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                style={{
                  padding: '5px 12px',
                  borderRadius: 6,
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  border: 'none',
                  background: activeTab === 'preview' ? '#165B3B' : 'transparent',
                  color: activeTab === 'preview' ? '#FFFFFF' : '#4B5563',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Eye size={14} /> Live Card Preview
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('json')}
                style={{
                  padding: '5px 12px',
                  borderRadius: 6,
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  border: 'none',
                  background: activeTab === 'json' ? '#165B3B' : 'transparent',
                  color: activeTab === 'json' ? '#FFFFFF' : '#4B5563',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Code2 size={14} /> Raw JSON
              </button>
            </div>

            <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>
              Type: <code style={{ color: '#165B3B', fontWeight: 600 }}>{type}</code>
            </div>
          </div>

          {/* TAB 1: VISUAL CONTENT FIELDS */}
          {activeTab === 'content' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              {/* Row 1: Section Title & Eyebrow Badge */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                <Input
                  label="Internal Section Label"
                  value={section.block_title || ''}
                  onChange={(e) => onUpdate({ ...section, block_title: e.target.value })}
                  placeholder="e.g. Hero Banner, Integrity Statement"
                  helpText="Identifier in the admin section list."
                />

                <Input
                  label="Badge Pill / Eyebrow Text (Optional)"
                  value={badge}
                  onChange={(e) => handleContentChange('badge', e.target.value)}
                  placeholder="e.g. CLIMATE & ENVIRONMENTAL CONSULTANCY"
                  helpText="Capsule pill displayed above the main headline."
                />
              </div>

              {/* Row 2: Main Headline */}
              <Input
                label="Main Section Heading / Title"
                value={heading}
                onChange={(e) => handleContentChange('heading', e.target.value)}
                placeholder="e.g. Comprehensive Climate & Carbon Advisory Solutions"
                helpText="Primary large headline of this section on the public website."
                required
              />

              {/* Row 3: Narrative Subheading / Paragraph */}
              <Textarea
                label="Section Subheading / Paragraph Description"
                value={subheading}
                onChange={(e) => handleContentChange('subheading', e.target.value)}
                placeholder="Supporting narrative, methodology overview, or paragraph text..."
                rows={3}
                helpText="Body paragraph or supporting text."
              />

              {/* Row 4: Image & Media Picker */}
              <div style={{ border: '1px solid #E5E7EB', borderRadius: 10, padding: 14, background: '#F9FAFB' }}>
                <label className="ag-form-label" style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: '0.8125rem' }}>
                  Section Media / Background Asset
                </label>

                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  {imageUrl ? (
                    <div style={{ position: 'relative', width: 80, height: 60, borderRadius: 8, overflow: 'hidden', border: '1px solid #CBD5E1', flexShrink: 0 }}>
                      <img
                        src={imageUrl}
                        alt={imageAlt || 'Section asset'}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <button
                        type="button"
                        onClick={() => handleContentChange('image_url', '')}
                        style={{
                          position: 'absolute',
                          top: 2,
                          right: 2,
                          background: 'rgba(0,0,0,0.6)',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: 999,
                          width: 18,
                          height: 18,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                        title="Remove image"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <div style={{ width: 80, height: 60, borderRadius: 8, border: '1px dashed #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFFFFF', color: '#9CA3AF' }}>
                      <ImageIcon size={22} />
                    </div>
                  )}

                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={<UploadCloud size={14} />}
                        onClick={() => onOpenMediaPicker(index, 'image_url')}
                      >
                        {imageUrl ? 'Replace Image' : 'Select from Media Library'}
                      </Button>
                      {imageUrl && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleContentChange('image_url', '')}
                          style={{ color: '#DC2626' }}
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#6B7280', fontFamily: 'monospace' }}>
                      {imageUrl || '(No media assigned to this section)'}
                    </div>
                  </div>

                  <div style={{ width: '100%', maxWidth: 280 }}>
                    <Input
                      label="Image Alt Text"
                      value={imageAlt}
                      onChange={(e) => handleContentChange('image_alt', e.target.value)}
                      placeholder="e.g. Field auditor checking telemetry"
                    />
                  </div>
                </div>
              </div>

              {/* Row 5: Action Buttons & CTAs */}
              <div style={{ border: '1px solid #E5E7EB', borderRadius: 10, padding: 14, background: '#FFFFFF' }}>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#112F22', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <LinkIcon size={14} color="#165B3B" />
                  <span>Call-To-Action & Link Controls</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                  <Input
                    label="Primary Button Text"
                    value={ctaText}
                    onChange={(e) => handleContentChange('cta_text', e.target.value)}
                    placeholder="e.g. Discuss Your Project"
                  />
                  <Input
                    label="Primary Button Destination URL"
                    value={ctaUrl}
                    onChange={(e) => handleContentChange('cta_url', e.target.value)}
                    placeholder="e.g. /contact or /services"
                  />
                  <Input
                    label="Secondary Button Text (Optional)"
                    value={secondaryCtaText}
                    onChange={(e) => handleContentChange('secondary_cta_text', e.target.value)}
                    placeholder="e.g. Explore Our Services"
                  />
                  <Input
                    label="Secondary Destination URL"
                    value={secondaryCtaUrl}
                    onChange={(e) => handleContentChange('secondary_cta_url', e.target.value)}
                    placeholder="e.g. /services"
                  />
                </div>
              </div>

              {/* Row 6: Repeating Structured Items (Cards / Steps / FAQs / Statistics) */}
              {items && (
                <div style={{ border: '1px solid #E5E7EB', borderRadius: 10, padding: 14, background: '#FAFBF8' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#112F22', textTransform: 'capitalize' }}>
                        Repeating Section Items ({items.length})
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>
                        Manage individual cards, FAQ items, process steps, or key metrics for this section.
                      </div>
                    </div>
                    <Button variant="secondary" size="sm" icon={<Plus size={14} />} onClick={handleAddItem}>
                      Add Item
                    </Button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {items.map((it, itIdx) => {
                      const itemTitle = it.title || it.question || it.number || it.name || `Item #${itIdx + 1}`;
                      const itemDesc = it.desc || it.description || it.answer || it.label || '';

                      return (
                        <div
                          key={itIdx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            padding: '10px 12px',
                            background: '#FFFFFF',
                            borderRadius: 8,
                            border: '1px solid #E5E7EB',
                            flexWrap: 'wrap',
                          }}
                        >
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#165B3B', minWidth: 20 }}>
                            #{itIdx + 1}
                          </span>

                          <div style={{ flex: 1, minWidth: 160 }}>
                            <input
                              type="text"
                              className="ag-input"
                              value={it.title || it.question || it.number || it.name || ''}
                              onChange={(e) => {
                                const key = it.question !== undefined ? 'question' : it.number !== undefined ? 'number' : it.name !== undefined ? 'name' : 'title';
                                handleUpdateItem(itIdx, key, e.target.value);
                              }}
                              placeholder="Title / Question / Metric..."
                              style={{ height: 32, fontSize: '0.8125rem', fontWeight: 600 }}
                            />
                          </div>

                          <div style={{ flex: 2, minWidth: 240 }}>
                            <input
                              type="text"
                              className="ag-input"
                              value={it.desc || it.description || it.answer || it.label || ''}
                              onChange={(e) => {
                                const key = it.answer !== undefined ? 'answer' : it.label !== undefined ? 'label' : it.description !== undefined ? 'description' : 'desc';
                                handleUpdateItem(itIdx, key, e.target.value);
                              }}
                              placeholder="Description / Answer / Label..."
                              style={{ height: 32, fontSize: '0.8125rem' }}
                            />
                          </div>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteItem(itIdx)}
                            style={{ color: '#DC2626', padding: 6, height: 32 }}
                            title="Delete item"
                          >
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: LIVE CARD MOCKUP PREVIEW */}
          {activeTab === 'preview' && (
            <div style={{ border: '1px dashed #CBD5E1', borderRadius: 12, padding: 24, background: '#FAFBF8' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em', color: '#6B7280', textTransform: 'uppercase', marginBottom: 12 }}>
                Live Visual Representation (Alternate Green Design System)
              </div>

              {badge && (
                <div style={{ marginBottom: 10 }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', color: '#165B3B', background: '#D1E9B6', padding: '4px 12px', borderRadius: 999, display: 'inline-block' }}>
                    {badge}
                  </span>
                </div>
              )}

              <h2 style={{ fontSize: '1.45rem', fontWeight: 700, color: '#123D2B', margin: '0 0 10px 0', lineHeight: 1.25 }}>
                {heading || '(No headline set for this section)'}
              </h2>

              <p style={{ fontSize: '0.9375rem', color: '#4B5563', margin: '0 0 16px 0', lineHeight: 1.6, maxWidth: 680 }}>
                {subheading || '(No supporting narrative set for this section)'}
              </p>

              {imageUrl && (
                <div style={{ marginBottom: 16, maxWidth: 440, borderRadius: 10, overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                  <img src={imageUrl} alt={imageAlt || 'Section asset'} style={{ width: '100%', display: 'block' }} />
                </div>
              )}

              {ctaText && (
                <div style={{ display: 'inline-block', fontSize: '0.8125rem', fontWeight: 600, color: '#FFFFFF', background: '#123D2B', padding: '8px 18px', borderRadius: 999 }}>
                  {ctaText} →
                </div>
              )}

              {items && items.length > 0 && (
                <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                  {items.slice(0, 4).map((it, idx) => (
                    <div key={idx} style={{ background: '#FFFFFF', padding: 12, borderRadius: 8, border: '1px solid #E5E7EB' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#123D2B' }}>
                        {it.title || it.question || it.number || `Item #${idx + 1}`}
                      </div>
                      <div style={{ fontSize: '0.78125rem', color: '#6B7280', marginTop: 4 }}>
                        {it.desc || it.description || it.answer || it.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: RAW JSON EDITOR */}
          {activeTab === 'json' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#112F22' }}>
                  Direct JSON Attributes
                </span>
                {jsonError && (
                  <span style={{ fontSize: '0.75rem', color: '#DC2626', fontWeight: 600 }}>
                    JSON Syntax Error: {jsonError}
                  </span>
                )}
              </div>
              <textarea
                className="ag-textarea"
                rows={12}
                defaultValue={JSON.stringify(content, null, 2)}
                onChange={(e) => handleJsonChange(e.target.value)}
                style={{ fontFamily: 'monospace', fontSize: '0.8125rem', background: '#FAFBF8' }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
