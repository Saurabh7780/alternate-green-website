import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import Input from '../../components/form/Input';
import Textarea from '../../components/form/Textarea';
import Switch from '../../components/form/Switch';
import Select from '../../components/form/Select';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { LoadingScreen } from '../../components/common/LoadingSpinner';
import UnifiedSectionCard from '../../components/pageBuilder/UnifiedSectionCard';
import AddSectionModal from '../../components/pageBuilder/AddSectionModal';
import MediaPickerModal from '../../components/media/MediaPickerModal';
import {
  ArrowLeft,
  Save,
  Plus,
  ExternalLink,
  Layers,
  Settings,
  ChevronDown,
  ChevronUp,
  Search,
  CheckCircle2,
  AlertCircle,
  Eye,
  Globe,
  Sparkles,
} from 'lucide-react';

const SERVICE_SLUGS = [
  'services',
  'climate-change-carbon',
  'carbon-validation-verification',
  'esg-sustainability',
  'net-zero-decarbonization',
  'agriculture-fpo',
  'carbon-credits',
  'environmental-due-diligence',
  'energy-audits',
];

const getDisplayPath = (slug) => {
  if (!slug || slug === 'home') return '/';
  if (SERVICE_SLUGS.includes(slug) && slug !== 'services') {
    return `/services/${slug}`;
  }
  return `/${slug}`;
};

export default function PageEditorPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  // Page Settings State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [template, setTemplate] = useState('default');
  const [isPublished, setIsPublished] = useState(false);

  // Sections State
  const [blocks, setBlocks] = useState([]);
  const [expandedSections, setExpandedSections] = useState(new Set([0])); // First block expanded by default
  const [sectionSearch, setSectionSearch] = useState('');

  // UI & Loading States
  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAddSectionOpen, setIsAddSectionOpen] = useState(false);
  const [sectionToDelete, setSectionToDelete] = useState(null);

  // Media Picker State
  const [mediaPickerState, setMediaPickerState] = useState({
    isOpen: false,
    blockIndex: null,
    field: 'image_url',
  });

  // Track initial data to detect changes
  const initialDataLoadedRef = useRef(false);

  // Load Page & Sections
  const loadPage = useCallback(async () => {
    if (!isEditing) return;
    setIsLoading(true);
    try {
      const res = await api.get(`/api/v1/admin/pages/${id}`);
      const data = res?.data;
      if (data) {
        setTitle(data.title || '');
        setSlug(data.slug || '');
        setSeoTitle(data.seo_title || data.meta_title || '');
        setSeoDescription(data.seo_description || data.meta_description || '');
        setTemplate(data.template || 'default');
        setIsPublished(data.status === 'published');

        const loadedBlocks = (Array.isArray(data.blocks) ? data.blocks : []).map((b, i) => ({
          ...b,
          content: typeof b.content === 'string' ? JSON.parse(b.content || '{}') : (b.content || {}),
          sort_order: b.sort_order !== undefined ? Number(b.sort_order) : i + 1,
          is_active: b.is_active !== undefined ? Number(b.is_active) : 1,
        }));

        loadedBlocks.sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
        setBlocks(loadedBlocks);
        setIsDirty(false);
        initialDataLoadedRef.current = true;
      }
    } catch (err) {
      showError(err.message || 'Failed to load page');
      navigate('/admin/pages');
    } finally {
      setIsLoading(false);
    }
  }, [id, isEditing, navigate, showError]);

  useEffect(() => {
    loadPage();
  }, [loadPage]);

  // Window beforeunload warning when dirty
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
        return e.returnValue;
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  // Helper to mark dirty
  const markDirty = () => {
    if (initialDataLoadedRef.current) {
      setIsDirty(true);
    }
  };

  // Section Management Handlers
  const handleToggleExpand = (index) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const handleExpandAll = () => {
    const all = new Set(blocks.map((_, i) => i));
    setExpandedSections(all);
  };

  const handleCollapseAll = () => {
    setExpandedSections(new Set());
  };

  const handleUpdateSection = (index, updatedSection) => {
    const newBlocks = [...blocks];
    newBlocks[index] = updatedSection;
    setBlocks(newBlocks);
    markDirty();
  };

  const handleMoveSection = (index, direction) => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= blocks.length) return;

    const copy = [...blocks];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;

    // Recalculate sort order
    const updated = copy.map((b, i) => ({ ...b, sort_order: i + 1 }));
    setBlocks(updated);

    // Adjust expanded set indices
    setExpandedSections((prev) => {
      const next = new Set();
      prev.forEach((idx) => {
        if (idx === index) next.add(targetIndex);
        else if (idx === targetIndex) next.add(index);
        else next.add(idx);
      });
      return next;
    });

    markDirty();
  };

  const handleDuplicateSection = (index) => {
    const source = blocks[index];
    const sourceContent = typeof source.content === 'object' ? JSON.parse(JSON.stringify(source.content)) : {};

    const copy = {
      ...source,
      id: null, // New record
      block_title: `${source.block_title || source.block_type} (Copy)`,
      content: sourceContent,
      sort_order: index + 2,
    };

    const newBlocks = [...blocks];
    newBlocks.splice(index + 1, 0, copy);

    // Re-index sort order
    const reindexed = newBlocks.map((b, i) => ({ ...b, sort_order: i + 1 }));
    setBlocks(reindexed);

    // Auto expand the duplicate
    setExpandedSections((prev) => new Set([...prev, index + 1]));
    markDirty();
    showSuccess(`Section duplicated as "#${index + 2}".`);
  };

  const handleDeleteSectionConfirm = () => {
    if (sectionToDelete === null) return;
    const newBlocks = blocks.filter((_, idx) => idx !== sectionToDelete);
    const reindexed = newBlocks.map((b, i) => ({ ...b, sort_order: i + 1 }));
    setBlocks(reindexed);
    setSectionToDelete(null);
    markDirty();
    showSuccess('Section removed from page layout.');
  };

  const handleAddSection = (newSectionData) => {
    const newSection = {
      ...newSectionData,
      id: null,
      sort_order: blocks.length + 1,
    };
    const newBlocks = [...blocks, newSection];
    setBlocks(newBlocks);
    setExpandedSections((prev) => new Set([...prev, newBlocks.length - 1]));
    markDirty();
    showSuccess(`Added "${newSection.block_title}" to page.`);
  };

  // Media Picker Handler
  const handleOpenMediaPicker = (blockIndex, field) => {
    setMediaPickerState({
      isOpen: true,
      blockIndex,
      field,
    });
  };

  const handleMediaSelect = (filePath, mediaItem) => {
    if (mediaPickerState.blockIndex !== null) {
      const index = mediaPickerState.blockIndex;
      const targetBlock = { ...blocks[index] };
      const content = { ...(targetBlock.content || {}) };

      content[mediaPickerState.field] = filePath;
      if (mediaItem?.alt_text && !content.image_alt) {
        content.image_alt = mediaItem.alt_text;
      }

      targetBlock.content = content;
      const newBlocks = [...blocks];
      newBlocks[index] = targetBlock;
      setBlocks(newBlocks);
      markDirty();
      showSuccess('Media asset applied to section.');
    }
    setMediaPickerState({ isOpen: false, blockIndex: null, field: 'image_url' });
  };

  // Atomic Save Handler
  const handleSave = async () => {
    if (!title.trim()) {
      showError('Page title is required.');
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        title: title.trim(),
        slug: slug.trim(),
        seo_title: seoTitle.trim(),
        seo_description: seoDescription.trim(),
        template,
        status: isPublished ? 'published' : 'draft',
        blocks: blocks.map((b, i) => ({
          id: b.id || null,
          block_type: b.block_type || 'custom',
          block_title: b.block_title || b.block_type || `Section ${i + 1}`,
          content: b.content || {},
          sort_order: i + 1,
          is_active: b.is_active !== undefined ? Number(b.is_active) : 1,
        })),
      };

      let pageId = id;
      if (isEditing) {
        await api.put(`/api/v1/admin/pages/${id}`, payload);
      } else {
        const res = await api.post('/api/v1/admin/pages', payload);
        pageId = res?.data?.id;
      }

      showSuccess(`Page "${title}" and all ${blocks.length} sections saved successfully!`);
      setIsDirty(false);

      if (!isEditing && pageId) {
        navigate(`/admin/pages/${pageId}/edit`, { replace: true });
      } else {
        // Refresh to get any newly generated block IDs
        await loadPage();
      }
    } catch (err) {
      showError(err.message || 'Failed to save page changes.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleBackNavigation = () => {
    if (isDirty) {
      if (window.confirm('You have unsaved changes. Discard and return to Pages?')) {
        navigate('/admin/pages');
      }
    } else {
      navigate('/admin/pages');
    }
  };

  if (isLoading) {
    return <LoadingScreen message="Loading page architecture and section content..." />;
  }

  const livePath = getDisplayPath(slug);
  const liveUrl = `http://localhost:5173${livePath === '/' ? '' : livePath}`;

  const filteredBlocks = blocks.filter((b) => {
    const q = sectionSearch.toLowerCase();
    const bTitle = (b.block_title || '').toLowerCase();
    const bType = (b.block_type || '').toLowerCase();
    const heading = ((b.content?.heading || b.content?.title || '')).toLowerCase();
    return bTitle.includes(q) || bType.includes(q) || heading.includes(q);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingBottom: '4rem' }}>
      {/* STICKY TOP CONTROLS HEADER */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid #E5E7EB',
          padding: '12px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        {/* Left: Back & Page Identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleBackNavigation}
            className="ag-btn-ghost"
            style={{ padding: '6px 10px', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 6 }}
            title="Return to Pages list"
          >
            <ArrowLeft size={16} />
            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Pages</span>
          </button>

          <div style={{ height: 20, width: 1, background: '#E5E7EB' }} />

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#112F22', margin: 0 }}>
                {title || 'New Page'}
              </h1>
              <span style={{ fontSize: '0.75rem', color: '#6B7280', fontFamily: 'monospace' }}>
                {livePath}
              </span>
              {isDirty && (
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: '#B45309',
                    background: '#FEF3C7',
                    border: '1px solid #FDE68A',
                    padding: '2px 8px',
                    borderRadius: 999,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: '#D97706' }} />
                  Unsaved Edits
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Actions (Live Link, Settings, Publish Toggle, Save Button) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {isEditing && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="ag-btn ag-btn-secondary ag-btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5, textDecoration: 'none' }}
              title="Open public website in new tab"
            >
              <ExternalLink size={14} />
              <span>View Live Page</span>
            </a>
          )}

          <Button
            variant={isSettingsOpen ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            icon={<Settings size={14} />}
          >
            {isSettingsOpen ? 'Hide Page Settings' : 'Page Settings & SEO'}
          </Button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: '#F3F4F6', borderRadius: 8 }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: isPublished ? '#059669' : '#6B7280' }}>
              {isPublished ? 'Published' : 'Draft'}
            </span>
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => {
                setIsPublished(e.target.checked);
                markDirty();
              }}
              style={{ accentColor: '#165B3B', width: 16, height: 16, cursor: 'pointer' }}
              title={isPublished ? 'Page is published and accessible live' : 'Page is saved as draft'}
            />
          </div>

          <Button
            variant="primary"
            onClick={handleSave}
            isLoading={isSaving}
            icon={<Save size={15} />}
            style={{ fontWeight: 600, padding: '7px 18px' }}
          >
            Save Changes
          </Button>
        </div>
      </div>

      {/* PAGE SETTINGS & SEO DRAWER */}
      {isSettingsOpen && (
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 12,
            border: '1px solid #165B3B',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E5E7EB', paddingBottom: 10 }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#112F22', margin: 0 }}>
                Page Configuration & Search Engine Optimization
              </h3>
              <p style={{ fontSize: '0.75rem', color: '#6B7280', margin: '2px 0 0 0' }}>
                Meta titles, descriptions, routing slugs, and layout templates.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsSettingsOpen(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280' }}
            >
              <ChevronUp size={18} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            <Input
              label="Page Title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                markDirty();
              }}
              placeholder="e.g. ESG & Sustainability Advisory"
              required
            />

            <Input
              label="URL Route Slug"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                markDirty();
              }}
              placeholder="e.g. esg-sustainability"
              prefix="/"
              required
              helpText="Determines the public route on the website."
            />

            <Select
              label="Page Template Layout"
              value={template}
              onChange={(e) => {
                setTemplate(e.target.value);
                markDirty();
              }}
              options={[
                { value: 'default', label: 'Default Modular CMS' },
                { value: 'service', label: 'Service & Assurance Template' },
                { value: 'about', label: 'Company & About Template' },
                { value: 'contact', label: 'Contact & Inquiry Template' },
                { value: 'blog', label: 'Editorial & Knowledge Hub' },
                { value: 'corporate', label: 'Corporate Careers Template' },
                { value: 'product', label: 'Product & Platform Template' },
                { value: 'showcase', label: 'Sections Showcase Template' },
              ]}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
            <Input
              label="SEO Meta Title"
              value={seoTitle}
              onChange={(e) => {
                setSeoTitle(e.target.value);
                markDirty();
              }}
              placeholder="e.g. ESG Advisory | Alternate Green"
              helpText="Rendered in search engine results and browser tab."
            />

            <Textarea
              label="SEO Meta Description"
              value={seoDescription}
              onChange={(e) => {
                setSeoDescription(e.target.value);
                markDirty();
              }}
              placeholder="Summarize the core climate integrity and technical auditing purpose..."
              rows={2}
              helpText="Used by search crawlers and social share cards."
            />
          </div>
        </div>
      )}

      {/* SECTIONS MANAGER TOOLBAR */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 12,
          border: '1px solid #E5E7EB',
          padding: '12px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        {/* Left: Count & Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Layers size={18} color="#165B3B" />
            <strong style={{ fontSize: '0.9375rem', color: '#112F22' }}>
              Page Sections ({blocks.length})
            </strong>
          </div>

          <div style={{ position: 'relative', width: 240 }}>
            <Search size={14} color="#9CA3AF" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Filter sections..."
              value={sectionSearch}
              onChange={(e) => setSectionSearch(e.target.value)}
              className="ag-input"
              style={{ paddingLeft: '2rem', height: 32, fontSize: '0.78125rem' }}
            />
          </div>
        </div>

        {/* Right: Expand/Collapse All & Add Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button variant="ghost" size="sm" onClick={handleExpandAll} style={{ fontSize: '0.78125rem' }}>
            Expand All
          </Button>
          <Button variant="ghost" size="sm" onClick={handleCollapseAll} style={{ fontSize: '0.78125rem' }}>
            Collapse All
          </Button>

          <Button
            variant="primary"
            size="sm"
            icon={<Plus size={15} />}
            onClick={() => setIsAddSectionOpen(true)}
          >
            Add Section
          </Button>
        </div>
      </div>

      {/* SECTIONS LIST (ACCORDION STACK) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filteredBlocks.length === 0 ? (
          <div
            style={{
              padding: '3.5rem 1.5rem',
              textAlign: 'center',
              background: '#FFFFFF',
              borderRadius: 12,
              border: '1px dashed #CBD5E1',
            }}
          >
            <Sparkles size={32} color="#165B3B" style={{ margin: '0 auto 12px auto' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#112F22', margin: '0 0 6px 0' }}>
              {sectionSearch ? 'No sections match your filter' : 'No sections assigned to this page yet'}
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#6B7280', margin: '0 0 16px 0' }}>
              {sectionSearch
                ? 'Try clearing your search term.'
                : 'Click below to choose from pre-configured section templates (Hero Banner, Mission, Solutions, CTA).'}
            </p>
            <Button
              variant="primary"
              size="sm"
              icon={<Plus size={15} />}
              onClick={() => setIsAddSectionOpen(true)}
            >
              Add First Section
            </Button>
          </div>
        ) : (
          filteredBlocks.map((block, idx) => {
            // Find true index in master blocks array
            const masterIdx = blocks.findIndex((b) => b === block);
            const isExpanded = expandedSections.has(masterIdx);

            return (
              <UnifiedSectionCard
                key={block.id || `block_${masterIdx}`}
                section={block}
                index={masterIdx}
                totalSections={blocks.length}
                isExpanded={isExpanded}
                onToggleExpand={() => handleToggleExpand(masterIdx)}
                onUpdate={(updated) => handleUpdateSection(masterIdx, updated)}
                onMove={(direction) => handleMoveSection(masterIdx, direction)}
                onDuplicate={() => handleDuplicateSection(masterIdx)}
                onDelete={() => setSectionToDelete(masterIdx)}
                onOpenMediaPicker={(bIdx, field) => handleOpenMediaPicker(masterIdx, field)}
              />
            );
          })
        )}
      </div>

      {/* BOTTOM STICKY SAVE BAR */}
      <div
        style={{
          position: 'fixed',
          bottom: 20,
          right: 32,
          zIndex: 50,
          background: '#112F22',
          color: '#FFFFFF',
          borderRadius: 999,
          padding: '8px 16px 8px 22px',
          boxShadow: '0 10px 30px rgba(17, 47, 34, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8125rem' }}>
          {isDirty ? (
            <>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: '#F59E0B' }} />
              <span>You have unsaved changes</span>
            </>
          ) : (
            <>
              <CheckCircle2 size={15} color="#10B981" />
              <span>All changes saved to database</span>
            </>
          )}
        </div>

        <Button
          variant="primary"
          onClick={handleSave}
          isLoading={isSaving}
          icon={<Save size={14} />}
          style={{
            background: isDirty ? '#10B981' : '#165B3B',
            color: '#FFFFFF',
            border: 'none',
            padding: '6px 16px',
            fontSize: '0.8125rem',
            fontWeight: 700,
          }}
        >
          Save Changes
        </Button>
      </div>

      {/* ADD SECTION MODAL */}
      <AddSectionModal
        isOpen={isAddSectionOpen}
        onClose={() => setIsAddSectionOpen(false)}
        onAddSection={handleAddSection}
      />

      {/* MEDIA PICKER MODAL */}
      <MediaPickerModal
        isOpen={mediaPickerState.isOpen}
        onClose={() => setMediaPickerState({ isOpen: false, blockIndex: null, field: 'image_url' })}
        onSelect={handleMediaSelect}
        title="Select Image Asset for Section"
      />

      {/* DELETE CONFIRMATION DIALOG */}
      <ConfirmDialog
        isOpen={sectionToDelete !== null}
        onClose={() => setSectionToDelete(null)}
        onConfirm={handleDeleteSectionConfirm}
        title="Delete Page Section"
        message={`Are you sure you want to remove section "${blocks[sectionToDelete]?.block_title || blocks[sectionToDelete]?.block_type || ''}" from this page? This will take effect when you save the page.`}
        confirmText="Remove Section"
        variant="danger"
      />
    </div>
  );
}
