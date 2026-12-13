import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../form/Input';
import Select from '../form/Select';
import Textarea from '../form/Textarea';
import RichTextEditor from '../form/RichTextEditor';
import MediaPickerModal from '../media/MediaPickerModal';
import { Plus, Trash2, Image as ImageIcon } from 'lucide-react';

export default function BlockEditorModal({
  isOpen,
  onClose,
  block,
  onSave,
}) {
  const [blockKey, setBlockKey] = useState('');
  const [blockType, setBlockType] = useState('hero');
  const [sortOrder, setSortOrder] = useState(1);
  const [content, setContent] = useState({});
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);
  const [activeMediaTarget, setActiveMediaTarget] = useState(null);

  useEffect(() => {
    if (block) {
      setBlockKey(block.block_key || '');
      setBlockType(block.block_type || 'hero');
      setSortOrder(block.sort_order || 1);
      const parsed = typeof block.content === 'string' ? JSON.parse(block.content || '{}') : (block.content || {});
      setContent(parsed);
    } else {
      setBlockKey(`block_${Date.now().toString().slice(-4)}`);
      setBlockType('hero');
      setSortOrder(1);
      setContent({});
    }
  }, [block, isOpen]);

  const updateContentField = (field, value) => {
    setContent((prev) => ({ ...prev, [field]: value }));
  };

  const handleMediaSelect = (url) => {
    if (activeMediaTarget) {
      updateContentField(activeMediaTarget, url);
    }
  };

  const openMediaPicker = (targetField) => {
    setActiveMediaTarget(targetField);
    setIsMediaPickerOpen(true);
  };

  const handleSave = () => {
    onSave({
      ...(block || {}),
      block_key: blockKey,
      block_type: blockType,
      sort_order: parseInt(sortOrder, 10) || 1,
      content,
      is_active: block?.is_active ?? 1,
    });
    onClose();
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={block ? `Edit Block: ${block.block_key}` : 'Add New Content Block'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Save Block
            </Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Top Meta Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 120px', gap: '1rem' }}>
            <Input
              label="Block Key / Identifier"
              value={blockKey}
              onChange={(e) => setBlockKey(e.target.value)}
              required
              helpText="Unique internal key (e.g. hero_main, stats_grid)"
            />

            <Select
              label="Block Type"
              value={blockType}
              onChange={(e) => setBlockType(e.target.value)}
              options={[
                { value: 'hero', label: 'Hero Section' },
                { value: 'contact_form', label: 'Contact Hero & Form' },
                { value: 'contact_info', label: 'Contact Info & Office Location' },
                { value: 'engagement_process', label: 'Engagement Process (3 Steps)' },
                { value: 'heading', label: 'Section Heading' },
                { value: 'rich_text', label: 'Rich Text' },
                { value: 'image', label: 'Single Image' },
                { value: 'image_text', label: 'Image + Text Split' },
                { value: 'statistics', label: 'Key Metrics / Stats' },
                { value: 'cards', label: 'Cards / Grid' },
                { value: 'faq', label: 'Accordion FAQs' },
                { value: 'cta', label: 'Call To Action (CTA)' },
              ]}
            />

            <Input
              label="Sort Order"
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            />
          </div>

          <hr style={{ borderColor: 'var(--ag-border)', margin: '0.5rem 0' }} />

          {/* Dynamic Content Form Based on blockType */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600 }}>
              Block Content Configuration
            </h4>

            {/* HERO */}
            {blockType === 'hero' && (
              <>
                <Input
                  label="Badge / Eyebrow Text"
                  value={content.badge || ''}
                  onChange={(e) => updateContentField('badge', e.target.value)}
                  placeholder="e.g. ISO 14064 Accredited Carbon Verification"
                />
                <Input
                  label="Main Heading"
                  value={content.heading || ''}
                  onChange={(e) => updateContentField('heading', e.target.value)}
                  placeholder="e.g. Accelerating Industrial Net-Zero"
                  required
                />
                <Textarea
                  label="Subheading Description"
                  value={content.subheading || ''}
                  onChange={(e) => updateContentField('subheading', e.target.value)}
                  rows={2}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <Input
                    label="Primary Button Text"
                    value={content.primary_btn_text || ''}
                    onChange={(e) => updateContentField('primary_btn_text', e.target.value)}
                  />
                  <Input
                    label="Primary Button URL"
                    value={content.primary_btn_url || ''}
                    onChange={(e) => updateContentField('primary_btn_url', e.target.value)}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <Input
                    label="Secondary Button Text"
                    value={content.secondary_btn_text || ''}
                    onChange={(e) => updateContentField('secondary_btn_text', e.target.value)}
                  />
                  <Input
                    label="Secondary Button URL"
                    value={content.secondary_btn_url || ''}
                    onChange={(e) => updateContentField('secondary_btn_url', e.target.value)}
                  />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
                  <Input
                    label="Background Image URL (Optional)"
                    value={content.bg_image || ''}
                    onChange={(e) => updateContentField('bg_image', e.target.value)}
                    style={{ flex: 1, margin: 0 }}
                  />
                  <Button variant="secondary" onClick={() => openMediaPicker('bg_image')} icon={<ImageIcon size={14} />}>
                    Select
                  </Button>
                </div>
              </>
            )}

            {/* HEADING */}
            {blockType === 'heading' && (
              <>
                <Input
                  label="Eyebrow Tag"
                  value={content.eyebrow || ''}
                  onChange={(e) => updateContentField('eyebrow', e.target.value)}
                  placeholder="e.g. METHODOLOGY & RIGOR"
                />
                <Input
                  label="Section Title"
                  value={content.title || ''}
                  onChange={(e) => updateContentField('title', e.target.value)}
                  placeholder="e.g. Our Carbon Verification Framework"
                  required
                />
                <Textarea
                  label="Description"
                  value={content.description || ''}
                  onChange={(e) => updateContentField('description', e.target.value)}
                  rows={2}
                />
                <Select
                  label="Text Alignment"
                  value={content.align || 'center'}
                  onChange={(e) => updateContentField('align', e.target.value)}
                  options={[
                    { value: 'center', label: 'Centered' },
                    { value: 'left', label: 'Left Aligned' },
                  ]}
                />
              </>
            )}

            {/* RICH TEXT */}
            {blockType === 'rich_text' && (
              <RichTextEditor
                label="Rich Text HTML"
                value={content.html || content.body || ''}
                onChange={(html) => updateContentField('html', html)}
              />
            )}

            {/* IMAGE */}
            {blockType === 'image' && (
              <>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
                  <Input
                    label="Image URL"
                    value={content.url || ''}
                    onChange={(e) => updateContentField('url', e.target.value)}
                    required
                    style={{ flex: 1, margin: 0 }}
                  />
                  <Button variant="secondary" onClick={() => openMediaPicker('url')} icon={<ImageIcon size={14} />}>
                    Browse Media
                  </Button>
                </div>
                <Input
                  label="Alternative Text"
                  value={content.alt || ''}
                  onChange={(e) => updateContentField('alt', e.target.value)}
                />
                <Input
                  label="Caption"
                  value={content.caption || ''}
                  onChange={(e) => updateContentField('caption', e.target.value)}
                />
                <Select
                  label="Display Layout"
                  value={content.layout || 'contained'}
                  onChange={(e) => updateContentField('layout', e.target.value)}
                  options={[
                    { value: 'contained', label: 'Contained (Max 1000px)' },
                    { value: 'full', label: 'Full Width (100%)' },
                  ]}
                />
              </>
            )}

            {/* IMAGE + TEXT SPLIT */}
            {blockType === 'image_text' && (
              <>
                <Input
                  label="Eyebrow"
                  value={content.eyebrow || ''}
                  onChange={(e) => updateContentField('eyebrow', e.target.value)}
                />
                <Input
                  label="Heading"
                  value={content.heading || ''}
                  onChange={(e) => updateContentField('heading', e.target.value)}
                  required
                />
                <Textarea
                  label="Body Text"
                  value={content.text || ''}
                  onChange={(e) => updateContentField('text', e.target.value)}
                  rows={4}
                />
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
                  <Input
                    label="Image URL"
                    value={content.image_url || ''}
                    onChange={(e) => updateContentField('image_url', e.target.value)}
                    style={{ flex: 1, margin: 0 }}
                  />
                  <Button variant="secondary" onClick={() => openMediaPicker('image_url')} icon={<ImageIcon size={14} />}>
                    Browse
                  </Button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <Select
                    label="Image Position"
                    value={content.image_position || 'right'}
                    onChange={(e) => updateContentField('image_position', e.target.value)}
                    options={[
                      { value: 'right', label: 'Image on Right' },
                      { value: 'left', label: 'Image on Left' },
                    ]}
                  />
                  <Input
                    label="Button Text"
                    value={content.btn_text || ''}
                    onChange={(e) => updateContentField('btn_text', e.target.value)}
                  />
                </div>
              </>
            )}

            {/* STATISTICS */}
            {blockType === 'statistics' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ag-text-muted)' }}>Stats Items</span>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<Plus size={14} />}
                    onClick={() => {
                      const list = Array.isArray(content.stats) ? [...content.stats] : [];
                      list.push({ value: '100+', label: 'Metric Name', subtext: '' });
                      updateContentField('stats', list);
                    }}
                  >
                    Add Stat
                  </Button>
                </div>
                {(content.stats || []).map((st, idx) => (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1fr 40px', gap: '0.5rem', marginBottom: '0.5rem', alignItems: 'center' }}>
                    <input
                      className="ag-input"
                      placeholder="Value (e.g. 2.5M)"
                      value={st.value}
                      onChange={(e) => {
                        const copy = [...content.stats];
                        copy[idx].value = e.target.value;
                        updateContentField('stats', copy);
                      }}
                    />
                    <input
                      className="ag-input"
                      placeholder="Label"
                      value={st.label}
                      onChange={(e) => {
                        const copy = [...content.stats];
                        copy[idx].label = e.target.value;
                        updateContentField('stats', copy);
                      }}
                    />
                    <input
                      className="ag-input"
                      placeholder="Subtext (optional)"
                      value={st.subtext}
                      onChange={(e) => {
                        const copy = [...content.stats];
                        copy[idx].subtext = e.target.value;
                        updateContentField('stats', copy);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const copy = content.stats.filter((_, i) => i !== idx);
                        updateContentField('stats', copy);
                      }}
                      className="ag-btn-ghost"
                      style={{ color: '#ef4444' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* CARDS */}
            {blockType === 'cards' && (
              <div>
                <Input
                  label="Section Title (Optional)"
                  value={content.heading || ''}
                  onChange={(e) => updateContentField('heading', e.target.value)}
                />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '1rem 0 0.5rem 0' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ag-text-muted)' }}>Cards</span>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<Plus size={14} />}
                    onClick={() => {
                      const list = Array.isArray(content.cards) ? [...content.cards] : [];
                      list.push({ title: 'New Card', description: '', icon_name: 'CheckCircle2', link_url: '' });
                      updateContentField('cards', list);
                    }}
                  >
                    Add Card
                  </Button>
                </div>
                {(content.cards || []).map((card, idx) => (
                  <div key={idx} style={{ padding: '0.75rem', backgroundColor: 'var(--ag-bg-surface)', border: '1px solid var(--ag-border)', borderRadius: 8, marginBottom: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <strong style={{ fontSize: '0.85rem', color: '#fff' }}>Card #{idx + 1}</strong>
                      <button
                        type="button"
                        onClick={() => {
                          const copy = content.cards.filter((_, i) => i !== idx);
                          updateContentField('cards', copy);
                        }}
                        className="ag-btn-ghost"
                        style={{ color: '#ef4444', padding: 2 }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <input
                        className="ag-input"
                        placeholder="Card Title"
                        value={card.title}
                        onChange={(e) => {
                          const copy = [...content.cards];
                          copy[idx].title = e.target.value;
                          updateContentField('cards', copy);
                        }}
                      />
                      <input
                        className="ag-input"
                        placeholder="Link URL (e.g. /services)"
                        value={card.link_url}
                        onChange={(e) => {
                          const copy = [...content.cards];
                          copy[idx].link_url = e.target.value;
                          updateContentField('cards', copy);
                        }}
                      />
                    </div>
                    <textarea
                      className="ag-textarea"
                      placeholder="Card description text..."
                      rows={2}
                      value={card.description}
                      onChange={(e) => {
                        const copy = [...content.cards];
                        copy[idx].description = e.target.value;
                        updateContentField('cards', copy);
                      }}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* FAQ */}
            {blockType === 'faq' && (
              <div>
                <Input
                  label="FAQ Section Heading"
                  value={content.heading || ''}
                  onChange={(e) => updateContentField('heading', e.target.value)}
                />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '1rem 0 0.5rem 0' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ag-text-muted)' }}>Questions & Answers</span>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<Plus size={14} />}
                    onClick={() => {
                      const list = Array.isArray(content.faqs) ? [...content.faqs] : [];
                      list.push({ question: 'What is the auditing timeline?', answer: '' });
                      updateContentField('faqs', list);
                    }}
                  >
                    Add FAQ
                  </Button>
                </div>
                {(content.faqs || []).map((faq, idx) => (
                  <div key={idx} style={{ padding: '0.75rem', backgroundColor: 'var(--ag-bg-surface)', border: '1px solid var(--ag-border)', borderRadius: 8, marginBottom: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                      <input
                        className="ag-input"
                        placeholder="Question"
                        value={faq.question}
                        onChange={(e) => {
                          const copy = [...content.faqs];
                          copy[idx].question = e.target.value;
                          updateContentField('faqs', copy);
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const copy = content.faqs.filter((_, i) => i !== idx);
                          updateContentField('faqs', copy);
                        }}
                        className="ag-btn-ghost"
                        style={{ color: '#ef4444', marginLeft: 6 }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <textarea
                      className="ag-textarea"
                      placeholder="Answer text..."
                      rows={2}
                      value={faq.answer}
                      onChange={(e) => {
                        const copy = [...content.faqs];
                        copy[idx].answer = e.target.value;
                        updateContentField('faqs', copy);
                      }}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* CTA */}
            {blockType === 'cta' && (
              <>
                <Input
                  label="Headline"
                  value={content.heading || ''}
                  onChange={(e) => updateContentField('heading', e.target.value)}
                  placeholder="e.g. Ready to begin your carbon audit?"
                  required
                />
                <Textarea
                  label="Description"
                  value={content.description || ''}
                  onChange={(e) => updateContentField('description', e.target.value)}
                  rows={2}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <Input
                    label="Button Text"
                    value={content.btn_text || ''}
                    onChange={(e) => updateContentField('btn_text', e.target.value)}
                    placeholder="Contact Us"
                  />
                  <Input
                    label="Button Target URL"
                    value={content.btn_url || ''}
                    onChange={(e) => updateContentField('btn_url', e.target.value)}
                    placeholder="/contact"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </Modal>

      <MediaPickerModal
        isOpen={isMediaPickerOpen}
        onClose={() => setIsMediaPickerOpen(false)}
        onSelect={handleMediaSelect}
      />
    </>
  );
}
