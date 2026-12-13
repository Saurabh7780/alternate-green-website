import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import DataTable from '../../components/common/DataTable';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Input from '../../components/form/Input';
import Textarea from '../../components/form/Textarea';
import Switch from '../../components/form/Switch';
import Select from '../../components/form/Select';
import {
  Layers,
  Copy,
  Eye,
  EyeOff,
  Edit3,
  Trash2,
  ArrowUp,
  ArrowDown,
  ExternalLink,
  Save,
  Plus,
  Sparkles,
  FileText,
  Search,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SECTION_TEMPLATES = [
  {
    type: 'hero',
    name: 'Hero Banner',
    description: 'Prominent top viewport hero with headline, badge pill, summary, and CTA buttons.',
    defaultContent: {
      badge: 'CLIMATE INTEGRITY & ASSURANCE',
      heading: 'Defending Climate Integrity with Rigorous Carbon Assurance',
      subheading: 'Technical assessment and greenhouse gas validation supporting credible climate action across compliance and voluntary registries.',
      cta_text: 'Explore Assurance Services',
      cta_url: '/services',
    },
  },
  {
    type: 'statement',
    name: 'Statement / Mission',
    description: 'High-impact central statement with supporting narrative and evidence-led focus.',
    defaultContent: {
      badge: 'OUR COMMITMENT',
      heading: 'Methodological Precision That Withstands Global Scrutiny',
      subheading: 'Every verification statement is backed by empirical measurements, on-site sampling, and independent review.',
      cta_text: 'Learn About Our Approach',
      cta_url: '/about',
    },
  },
  {
    type: 'intro',
    name: 'Introduction / Overview',
    description: 'Structured introduction with eyebrow badge, bold headline, and contextual paragraph.',
    defaultContent: {
      badge: 'TECHNICAL EXCELLENCE',
      heading: 'Comprehensive Environmental & Carbon Advisory Solutions',
      subheading: 'Supporting project developers and corporate sustainability leaders with accredited methodologies and audit-ready documentation.',
    },
  },
  {
    type: 'cta',
    name: 'Call To Action (CTA)',
    description: 'Closing call to action with consultation prompt and dual action buttons.',
    defaultContent: {
      eyebrow: "LET'S BUILD A SUSTAINABLE FUTURE",
      heading: 'Ready to Advance Your Climate Initiatives?',
      description: 'Discuss your project feasibility, emissions baseline, or audit schedule with our accredited technical specialists.',
      primary_btn_text: 'Discuss Your Project',
      primary_btn_url: '/contact',
      secondary_btn_text: 'Explore All Services',
      secondary_btn_url: '/services',
    },
  },
  {
    type: 'custom',
    name: 'Custom Content Section',
    description: 'Flexible block for custom headings, paragraphs, and structured attributes.',
    defaultContent: {
      badge: 'ALTERNATE GREEN',
      heading: 'Custom Section Headline',
      subheading: 'Add your custom supporting description and structured content here.',
    },
  },
];

export default function SectionManagerPage() {
  const [sections, setSections] = useState([]);
  const [pages, setPages] = useState([]);
  const [selectedPageId, setSelectedPageId] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sectionToDelete, setSectionToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDuplicating, setIsDuplicating] = useState(false);

  // Quick Edit Modal State
  const [editingSection, setEditingSection] = useState(null);
  const [editFormData, setEditFormData] = useState({
    block_title: '',
    heading: '',
    subheading: '',
    badge: '',
    cta_text: '',
    cta_url: '',
    is_active: 1,
    raw_json: '',
  });
  const [showRawJson, setShowRawJson] = useState(false);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  // Add Section Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addFormData, setAddFormData] = useState({
    page_id: '',
    block_type: 'hero',
    block_title: '',
    badge: '',
    heading: '',
    subheading: '',
    cta_text: '',
    cta_url: '',
    is_active: 1,
  });
  const [isCreatingSection, setIsCreatingSection] = useState(false);

  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();

  const fetchPages = useCallback(async () => {
    try {
      const res = await api.get('/api/v1/admin/pages');
      const pageList = res?.data || [];
      setPages(pageList);
      if (pageList.length > 0 && !addFormData.page_id) {
        setAddFormData((prev) => ({ ...prev, page_id: pageList[0].id }));
      }
    } catch (err) {
      // silently handle
    }
  }, [addFormData.page_id]);

  const fetchSections = useCallback(async () => {
    setIsLoading(true);
    try {
      const url = selectedPageId
        ? `/api/v1/admin/sections?page_id=${selectedPageId}`
        : '/api/v1/admin/sections';
      const res = await api.get(url);
      setSections(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch page sections');
    } finally {
      setIsLoading(false);
    }
  }, [selectedPageId, showError]);

  useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  useEffect(() => {
    fetchSections();
  }, [fetchSections]);

  const handleOpenEdit = (item) => {
    const rawContent = item.content || {};
    const content = typeof rawContent === 'string' ? JSON.parse(rawContent || '{}') : rawContent;

    setEditingSection(item);
    setEditFormData({
      block_title: item.block_title || '',
      heading: content.heading || content.title || content.headline || '',
      subheading: content.subheading || content.description || content.text || '',
      badge: content.badge || content.eyebrow || '',
      cta_text: content.cta_text || content.button_text || content.primary_btn_text || '',
      cta_url: content.cta_url || content.button_url || content.primary_btn_url || '',
      is_active: item.is_active ? 1 : 0,
      raw_json: JSON.stringify(content, null, 2),
    });
    setShowRawJson(false);
  };

  const handleSaveEdit = async () => {
    if (!editingSection) return;
    setIsSavingEdit(true);

    try {
      let finalContent = {};

      if (showRawJson) {
        try {
          finalContent = JSON.parse(editFormData.raw_json || '{}');
        } catch (e) {
          showError('Invalid JSON format in raw content field: ' + e.message);
          setIsSavingEdit(false);
          return;
        }
      } else {
        const rawContent = editingSection.content || {};
        const existingContent = typeof rawContent === 'string' ? JSON.parse(rawContent || '{}') : rawContent;
        finalContent = { ...existingContent };

        if ('headline' in finalContent) {
          finalContent.headline = editFormData.heading;
        } else if ('title' in finalContent && !('heading' in finalContent)) {
          finalContent.title = editFormData.heading;
        } else {
          finalContent.heading = editFormData.heading;
        }

        if ('text' in finalContent && !('subheading' in finalContent)) {
          finalContent.text = editFormData.subheading;
        } else if ('description' in finalContent && !('subheading' in finalContent)) {
          finalContent.description = editFormData.subheading;
        } else {
          finalContent.subheading = editFormData.subheading;
        }

        if ('eyebrow' in finalContent && !('badge' in finalContent)) {
          finalContent.eyebrow = editFormData.badge;
        } else if (editFormData.badge || 'badge' in finalContent) {
          finalContent.badge = editFormData.badge;
        }

        if ('button_text' in finalContent) {
          finalContent.button_text = editFormData.cta_text;
        } else if (editFormData.cta_text || 'cta_text' in finalContent) {
          finalContent.cta_text = editFormData.cta_text;
        }

        if ('button_url' in finalContent) {
          finalContent.button_url = editFormData.cta_url;
        } else if (editFormData.cta_url || 'cta_url' in finalContent) {
          finalContent.cta_url = editFormData.cta_url;
        }
      }

      const payload = {
        block_title: editFormData.block_title,
        block_type: editingSection.block_type,
        content: finalContent,
        is_active: editFormData.is_active ? 1 : 0,
        sort_order: editingSection.sort_order,
      };

      await api.put(`/api/v1/admin/sections/${editingSection.id}`, payload);
      showSuccess(`Section "${editFormData.block_title || editingSection.block_type}" updated successfully! Changes are live on the website.`);
      setEditingSection(null);
      fetchSections();
    } catch (err) {
      showError(err.message || 'Failed to update section content');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleOpenAdd = () => {
    const template = SECTION_TEMPLATES[0];
    setAddFormData({
      page_id: selectedPageId || (pages[0]?.id ? String(pages[0].id) : ''),
      block_type: template.type,
      block_title: template.name,
      badge: template.defaultContent.badge || template.defaultContent.eyebrow || '',
      heading: template.defaultContent.heading || '',
      subheading: template.defaultContent.subheading || template.defaultContent.description || '',
      cta_text: template.defaultContent.cta_text || template.defaultContent.primary_btn_text || '',
      cta_url: template.defaultContent.cta_url || template.defaultContent.primary_btn_url || '',
      is_active: 1,
    });
    setIsAddModalOpen(true);
  };

  const handleTemplateSelect = (type) => {
    const template = SECTION_TEMPLATES.find((t) => t.type === type) || SECTION_TEMPLATES[0];
    setAddFormData((prev) => ({
      ...prev,
      block_type: template.type,
      block_title: template.name,
      badge: template.defaultContent.badge || template.defaultContent.eyebrow || '',
      heading: template.defaultContent.heading || '',
      subheading: template.defaultContent.subheading || template.defaultContent.description || '',
      cta_text: template.defaultContent.cta_text || template.defaultContent.primary_btn_text || '',
      cta_url: template.defaultContent.cta_url || template.defaultContent.primary_btn_url || '',
    }));
  };

  const handleCreateSection = async () => {
    if (!addFormData.page_id) {
      showError('Please select a target page.');
      return;
    }
    if (!addFormData.heading) {
      showError('Please enter a section heading.');
      return;
    }

    setIsCreatingSection(true);
    try {
      const pageSections = sections.filter((s) => String(s.page_id) === String(addFormData.page_id));
      const nextSort = pageSections.length > 0
        ? Math.max(...pageSections.map((s) => Number(s.sort_order) || 0)) + 1
        : 1;

      const content = {
        badge: addFormData.badge,
        heading: addFormData.heading,
        subheading: addFormData.subheading,
      };
      if (addFormData.cta_text) {
        content.cta_text = addFormData.cta_text;
        content.cta_url = addFormData.cta_url;
      }

      const payload = {
        block_type: addFormData.block_type,
        block_title: addFormData.block_title || addFormData.heading,
        content,
        sort_order: nextSort,
        is_active: addFormData.is_active ? 1 : 0,
      };

      await api.post(`/api/v1/admin/pages/${addFormData.page_id}/blocks`, payload);
      showSuccess(`Section "${addFormData.block_title}" added successfully!`);
      setIsAddModalOpen(false);
      fetchSections();
    } catch (err) {
      showError(err.message || 'Failed to create section');
    } finally {
      setIsCreatingSection(false);
    }
  };

  const handleToggleStatus = async (item) => {
    try {
      const res = await api.post(`/api/v1/admin/sections/${item.id}/toggle-status`, {});
      showSuccess(res?.message || 'Section status updated.');
      fetchSections();
    } catch (err) {
      showError(err.message || 'Failed to toggle section visibility');
    }
  };

  const handleDuplicate = async (item) => {
    setIsDuplicating(true);
    try {
      await api.post(`/api/v1/admin/sections/${item.id}/duplicate`, {});
      showSuccess(`Section "${item.block_title || item.block_type}" duplicated.`);
      fetchSections();
    } catch (err) {
      showError(err.message || 'Failed to duplicate section');
    } finally {
      setIsDuplicating(false);
    }
  };

  const handleDelete = async () => {
    if (!sectionToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/pages/${sectionToDelete.page_id}/blocks/${sectionToDelete.id}`);
      showSuccess('Section removed from page.');
      setSectionToDelete(null);
      fetchSections();
    } catch (err) {
      showError(err.message || 'Failed to delete section');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleMoveOrder = async (item, direction) => {
    const pageItems = sections
      .filter((s) => s.page_id === item.page_id)
      .sort((a, b) => a.sort_order - b.sort_order);

    const currentIndex = pageItems.findIndex((s) => s.id === item.id);
    if (currentIndex === -1) return;

    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= pageItems.length) return;

    const currentItem = pageItems[currentIndex];
    const targetItem = pageItems[targetIndex];

    const currentOrder = currentItem.sort_order;
    const targetOrder = targetItem.sort_order;

    try {
      await api.post('/api/v1/admin/sections/reorder', {
        orders: [
          { id: currentItem.id, sort_order: targetOrder },
          { id: targetItem.id, sort_order: currentOrder },
        ],
      });
      showSuccess('Section order updated.');
      fetchSections();
    } catch (err) {
      showError(err.message || 'Failed to reorder sections');
    }
  };

  const filteredSections = sections.filter((s) => {
    const q = search.toLowerCase();
    const content = typeof s.content === 'object' && s.content ? s.content : {};
    const heading = (content.heading || content.title || content.headline || '').toLowerCase();
    const text = (content.subheading || content.description || content.text || '').toLowerCase();

    return (
      (s.block_title && s.block_title.toLowerCase().includes(q)) ||
      (s.block_type && s.block_type.toLowerCase().includes(q)) ||
      (s.page_title && s.page_title.toLowerCase().includes(q)) ||
      heading.includes(q) ||
      text.includes(q)
    );
  });

  const getSectionBadgeColor = (type) => {
    switch (type) {
      case 'hero': return { bg: '#EBF5EE', text: '#165B3B', border: '#D0E6D8' };
      case 'statement': return { bg: '#F5F3FF', text: '#5B21B6', border: '#DDD6FE' };
      case 'intro': return { bg: '#EFF6FF', text: '#1E40AF', border: '#BFDBFE' };
      case 'cta': return { bg: '#FFFBEB', text: '#B45309', border: '#FDE68A' };
      case 'faq': return { bg: '#FDF2F8', text: '#9D174D', border: '#FBCFE8' };
      default: return { bg: '#F3F4F6', text: '#374151', border: '#E5E7EB' };
    }
  };

  const columns = [
    {
      key: 'title',
      label: 'Section Title & Content Preview',
      render: (row) => {
        const rawContent = row.content || {};
        const content = typeof rawContent === 'string' ? JSON.parse(rawContent || '{}') : rawContent;
        const headingText = content.heading || content.title || content.headline || '';
        const badgeText = content.badge || content.eyebrow || '';
        const typeStyle = getSectionBadgeColor(row.block_type);

        return (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', padding: '4px 0' }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: typeStyle.bg,
                color: typeStyle.text,
                border: `1px solid ${typeStyle.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: 2,
              }}
            >
              <Layers size={18} />
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#132E22' }}>
                  {row.block_title || row.block_type}
                </span>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    padding: '2px 8px',
                    borderRadius: 999,
                    backgroundColor: typeStyle.bg,
                    color: typeStyle.text,
                    border: `1px solid ${typeStyle.border}`,
                  }}
                >
                  {row.block_type}
                </span>
                {badgeText && (
                  <span
                    style={{
                      fontSize: '0.6875rem',
                      fontWeight: 600,
                      color: '#4B5563',
                      backgroundColor: '#F3F4F6',
                      padding: '2px 7px',
                      borderRadius: 4,
                    }}
                  >
                    pill: {badgeText}
                  </span>
                )}
              </div>
              {headingText ? (
                <div
                  style={{
                    fontSize: '0.8125rem',
                    color: '#4A5B52',
                    marginTop: 4,
                    lineHeight: 1.45,
                    maxWidth: 480,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                  title={headingText}
                >
                  "{headingText}"
                </div>
              ) : (
                <div style={{ fontSize: '0.75rem', color: '#9CA3AF', marginTop: 3, fontStyle: 'italic' }}>
                  (No custom headline configured)
                </div>
              )}
            </div>
          </div>
        );
      },
    },
    {
      key: 'page',
      label: 'Target Page',
      width: '180px',
      render: (row) => {
        const livePath = row.page_slug === 'home' ? '/' : `/${row.page_slug || ''}`;
        const fullLiveUrl = `http://localhost:5173${livePath}`;

        return (
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1A382B' }}>
              {row.page_title || 'Generic Page'}
            </div>
            <a
              href={fullLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '0.78125rem',
                color: '#165B3B',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                marginTop: 2,
                textDecoration: 'none',
              }}
              title="Open public page in new tab"
            >
              <span style={{ fontFamily: 'monospace' }}>{livePath}</span>
              <ExternalLink size={12} />
            </a>
          </div>
        );
      },
    },
    {
      key: 'status',
      label: 'Status',
      width: '100px',
      render: (row) => (
        <Badge variant={row.is_active ? 'success' : 'neutral'}>
          {row.is_active ? 'Active' : 'Hidden'}
        </Badge>
      ),
    },
    {
      key: 'order',
      label: 'Sort Order',
      width: '110px',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ fontWeight: 600, minWidth: 22, textAlign: 'center', color: '#132E22' }}>
            {row.sort_order}
          </span>
          <Button
            variant="ghost"
            size="sm"
            style={{ padding: 4, height: 26, width: 26 }}
            onClick={() => handleMoveOrder(row, 'up')}
            title="Move Section Up"
          >
            <ArrowUp size={13} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            style={{ padding: 4, height: 26, width: 26 }}
            onClick={() => handleMoveOrder(row, 'down')}
            title="Move Section Down"
          >
            <ArrowDown size={13} />
          </Button>
        </div>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      width: '240px',
      align: 'right',
      render: (row) => (
        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleOpenEdit(row)}
            title="Edit Section Content & Text"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', fontSize: '0.8rem', fontWeight: 600 }}
          >
            <Edit3 size={13} />
            <span>Quick Edit</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(`/admin/pages/${row.page_id}/edit`)}
            title="Open in Unified Page Editor"
            style={{ color: '#165B3B' }}
          >
            <Layers size={15} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleToggleStatus(row)}
            title={row.is_active ? 'Hide Section from live site' : 'Show Section on live site'}
          >
            {row.is_active ? <EyeOff size={15} color="#55645A" /> : <Eye size={15} color="#165B3B" />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDuplicate(row)}
            title="Duplicate Section"
            disabled={isDuplicating}
          >
            <Copy size={15} color="#55645A" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSectionToDelete(row)}
            title="Delete Section"
          >
            <Trash2 size={15} color="#DC2626" />
          </Button>
        </div>
      ),
    },
  ];

  const totalSections = sections.length;
  const activeSections = sections.filter((s) => s.is_active).length;

  return (
    <div className="ag-page-container">
      {/* Header */}
      <div className="ag-page-header" style={{ marginBottom: '1.25rem' }}>
        <div>
          <h1 className="ag-page-title" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#112F22' }}>
            Section Manager
          </h1>
          <p className="ag-page-subtitle" style={{ color: '#55645A', fontSize: '0.875rem' }}>
            Configure headings, text descriptions, buttons, reorder, duplicate, and toggle website sections live.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <Button variant="secondary" onClick={() => navigate('/admin/pages')}>
            <Layers size={15} /> Open Page Builder
          </Button>
          <Button variant="primary" onClick={handleOpenAdd} icon={<Plus size={16} />}>
            Add New Section
          </Button>
        </div>
      </div>

      {/* Unified Workflow Callout Banner */}
      <div
        style={{
          background: '#EFF6F2',
          border: '1px solid #D0E6D8',
          borderRadius: 12,
          padding: '12px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: '1.25rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Sparkles size={18} color="#165B3B" />
          <span style={{ fontSize: '0.875rem', color: '#112F22', fontWeight: 500 }}>
            <strong>Unified Page & Section Workflow:</strong> You can now manage and edit all sections directly inside each page under <strong>Pages & Visual Page Builder</strong> in their live visual order.
          </span>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => navigate('/admin/pages')}
          style={{ fontSize: '0.8rem' }}
        >
          Open Pages & Builder
        </Button>
      </div>

      {/* Stats Summary Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '1.25rem',
        }}
      >
        <div style={{ background: '#FFFFFF', padding: '14px 18px', borderRadius: 12, border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#EFF6F2', color: '#165B3B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Layers size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Total Sections</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111827' }}>{totalSections}</div>
          </div>
        </div>

        <div style={{ background: '#FFFFFF', padding: '14px 18px', borderRadius: 12, border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#ECFDF5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Active on Website</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#059669' }}>{activeSections}</div>
          </div>
        </div>

        <div style={{ background: '#FFFFFF', padding: '14px 18px', borderRadius: 12, border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#F3F4F6', color: '#4B5563', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Filter size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Showing Filtered</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111827' }}>{filteredSections.length}</div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div style={{ display: 'flex', gap: '0.875rem', marginBottom: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', maxWidth: 360, width: '100%' }}>
          <Search size={16} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="ag-input"
            placeholder="Search by title, headline, type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.25rem', width: '100%', height: 38 }}
          />
        </div>

        <select
          className="ag-select"
          value={selectedPageId}
          onChange={(e) => setSelectedPageId(e.target.value)}
          style={{ maxWidth: 280, width: '100%', height: 38 }}
        >
          <option value="">All Website Pages ({pages.length})</option>
          {pages.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title} (/{p.slug})
            </option>
          ))}
        </select>

        {selectedPageId && (
          <Button variant="ghost" size="sm" onClick={() => setSelectedPageId('')} style={{ fontSize: '0.8rem' }}>
            Clear Page Filter
          </Button>
        )}
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={filteredSections}
        isLoading={isLoading}
        emptyTitle="No sections match your filter"
        emptyMessage="Try selecting another page or clearing your search query."
      />

      {/* Quick Edit Section Modal */}
      {editingSection && (
        <Modal
          isOpen={!!editingSection}
          onClose={() => setEditingSection(null)}
          title={`Edit Section: ${editingSection.block_title || editingSection.block_type}`}
          size="lg"
          footer={
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '1rem', flexWrap: 'wrap' }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(`/admin/pages/${editingSection.page_id}/edit`)}
              >
                <Layers size={14} /> Full Page Builder
              </Button>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Button variant="secondary" onClick={() => setEditingSection(null)}>
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={handleSaveEdit}
                  isLoading={isSavingEdit}
                  icon={<Save size={15} />}
                >
                  Save & Apply Changes
                </Button>
              </div>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ padding: '10px 14px', background: 'rgba(23, 100, 72, 0.06)', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#123D2E' }}>
                  Target Page: {editingSection.page_title} (/{editingSection.page_slug})
                </span>
                <span style={{ fontSize: '0.75rem', color: '#586B60', marginLeft: 10 }}>
                  Block Type: <code>{editingSection.block_type}</code>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowRawJson(!showRawJson)}
                style={{ fontSize: '0.75rem', fontWeight: 600, color: '#165B3B', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
              >
                {showRawJson ? 'Switch to Visual Form Fields' : 'Switch to Raw JSON Editor'}
              </button>
            </div>

            {!showRawJson ? (
              <>
                {/* Live Section Card Preview */}
                <div style={{ border: '1px dashed #CBD5E1', borderRadius: 12, padding: '16px', background: '#FAFBF8' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em', color: '#6B7280', textTransform: 'uppercase', marginBottom: 8 }}>
                    Live Website Visual Preview
                  </div>
                  {editFormData.badge && (
                    <div style={{ marginBottom: 6 }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.08em', color: '#165B3B', background: '#D1E9B6', padding: '3px 10px', borderRadius: 999, display: 'inline-block' }}>
                        {editFormData.badge}
                      </span>
                    </div>
                  )}
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#123D2B', margin: '0 0 6px 0', lineHeight: 1.3 }}>
                    {editFormData.heading || '(Headline will appear here)'}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#4B5563', margin: '0 0 10px 0', lineHeight: 1.5 }}>
                    {editFormData.subheading || '(Supporting text and narrative will appear here)'}
                  </p>
                  {editFormData.cta_text && (
                    <div style={{ display: 'inline-block', fontSize: '0.75rem', fontWeight: 600, color: '#FFFFFF', background: '#123D2B', padding: '6px 14px', borderRadius: 999 }}>
                      {editFormData.cta_text} →
                    </div>
                  )}
                </div>

                <Input
                  label="Section Title / Internal Label"
                  value={editFormData.block_title}
                  onChange={(e) => setEditFormData({ ...editFormData, block_title: e.target.value })}
                  placeholder="e.g. Hero Banner, Integrity Statement"
                  helpText="Displayed in the Section Manager and Page Builder for identification."
                  required
                />

                <Input
                  label="Badge / Eyebrow Pill Text (Optional)"
                  value={editFormData.badge}
                  onChange={(e) => setEditFormData({ ...editFormData, badge: e.target.value })}
                  placeholder="e.g. ACCREDITED VVB / WHO WE ARE"
                  helpText="Small pill or tag above the main heading."
                />

                <Input
                  label="Section Main Heading"
                  value={editFormData.heading}
                  onChange={(e) => setEditFormData({ ...editFormData, heading: e.target.value })}
                  placeholder="e.g. Accelerating Net-Zero Through Rigorous Carbon Assurance"
                  helpText="Primary headline rendered in large typography."
                  required
                />

                <Textarea
                  label="Section Subheading / Description / Paragraph"
                  value={editFormData.subheading}
                  onChange={(e) => setEditFormData({ ...editFormData, subheading: e.target.value })}
                  placeholder="Supporting text, paragraph, or mission statement..."
                  rows={4}
                  helpText="Supporting text or description rendered below the main heading."
                />

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                  <Input
                    label="Call To Action Button Text"
                    value={editFormData.cta_text}
                    onChange={(e) => setEditFormData({ ...editFormData, cta_text: e.target.value })}
                    placeholder="e.g. Explore Assurance Services"
                  />
                  <Input
                    label="Button Destination URL / Route"
                    value={editFormData.cta_url}
                    onChange={(e) => setEditFormData({ ...editFormData, cta_url: e.target.value })}
                    placeholder="e.g. /services or /contact"
                  />
                </div>

                <Switch
                  label={editFormData.is_active ? 'Section Visible on Website' : 'Section Hidden from Website'}
                  checked={Boolean(editFormData.is_active)}
                  onChange={(val) => setEditFormData({ ...editFormData, is_active: val ? 1 : 0 })}
                  description="When enabled, this section renders on the public page for visitors."
                />
              </>
            ) : (
              <div>
                <Textarea
                  label="Raw JSON Block Content"
                  value={editFormData.raw_json}
                  onChange={(e) => setEditFormData({ ...editFormData, raw_json: e.target.value })}
                  rows={14}
                  style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
                  helpText="Directly edit all JSON attributes for this block (headings, lists, cards, statistics, images)."
                />
              </div>
            )}
          </div>
        </Modal>
      )}

      {/* Add New Section Modal */}
      {isAddModalOpen && (
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Add New Website Section"
          size="lg"
          footer={
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', width: '100%' }}>
              <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleCreateSection}
                isLoading={isCreatingSection}
                icon={<Plus size={16} />}
              >
                Create Section
              </Button>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div>
                <label className="ag-form-label" style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>
                  Target Page <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <select
                  className="ag-select"
                  value={addFormData.page_id}
                  onChange={(e) => setAddFormData({ ...addFormData, page_id: e.target.value })}
                  style={{ width: '100%' }}
                  required
                >
                  <option value="">Select Target Page...</option>
                  {pages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} (/{p.slug})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="ag-form-label" style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>
                  Section Type Preset
                </label>
                <select
                  className="ag-select"
                  value={addFormData.block_type}
                  onChange={(e) => handleTemplateSelect(e.target.value)}
                  style={{ width: '100%' }}
                >
                  {SECTION_TEMPLATES.map((tmpl) => (
                    <option key={tmpl.type} value={tmpl.type}>
                      {tmpl.name} ({tmpl.type})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <Input
              label="Internal Section Label"
              value={addFormData.block_title}
              onChange={(e) => setAddFormData({ ...addFormData, block_title: e.target.value })}
              placeholder="e.g. Hero Section, Services Grid, Audit CTA"
              required
            />

            <Input
              label="Badge / Eyebrow Text"
              value={addFormData.badge}
              onChange={(e) => setAddFormData({ ...addFormData, badge: e.target.value })}
              placeholder="e.g. ACCREDITED CARBON ADVISORY"
            />

            <Input
              label="Section Main Headline"
              value={addFormData.heading}
              onChange={(e) => setAddFormData({ ...addFormData, heading: e.target.value })}
              placeholder="e.g. Defending Climate Integrity with Rigorous Carbon Assurance"
              required
            />

            <Textarea
              label="Section Paragraph / Supporting Description"
              value={addFormData.subheading}
              onChange={(e) => setAddFormData({ ...addFormData, subheading: e.target.value })}
              rows={3}
              placeholder="Supporting narrative or contextual description..."
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <Input
                label="CTA Button Text (Optional)"
                value={addFormData.cta_text}
                onChange={(e) => setAddFormData({ ...addFormData, cta_text: e.target.value })}
                placeholder="e.g. Discuss Your Project"
              />
              <Input
                label="CTA Destination URL"
                value={addFormData.cta_url}
                onChange={(e) => setAddFormData({ ...addFormData, cta_url: e.target.value })}
                placeholder="e.g. /contact or /services"
              />
            </div>

            <Switch
              label="Publish Section Immediately"
              checked={Boolean(addFormData.is_active)}
              onChange={(val) => setAddFormData({ ...addFormData, is_active: val ? 1 : 0 })}
              description="When checked, the new section will immediately be active on the target public page."
            />
          </div>
        </Modal>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!sectionToDelete}
        onClose={() => setSectionToDelete(null)}
        onConfirm={handleDelete}
        title="Delete Page Section"
        message={`Are you sure you want to delete the section "${sectionToDelete?.block_title || sectionToDelete?.block_type}" from "${sectionToDelete?.page_title}"? This action cannot be undone.`}
        confirmText="Delete Section"
        variant="danger"
        isLoading={isDeleting}
      />
    </div>
  );
}
