import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import DataTable from '../../components/common/DataTable';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import {
  Plus,
  Edit2,
  Trash2,
  Globe,
  EyeOff,
  Layers,
  ExternalLink,
  Search,
  CheckCircle2,
  Filter,
  FileText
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

const CORE_SLUGS = ['home', 'about', 'contact'];

const getDisplayPath = (slug) => {
  if (!slug || slug === 'home') return '/';
  if (SERVICE_SLUGS.includes(slug) && slug !== 'services') {
    return `/services/${slug}`;
  }
  return `/${slug}`;
};

const getLiveUrl = (slug) => {
  const path = getDisplayPath(slug);
  return `http://localhost:5173${path === '/' ? '' : path}`;
};

const getPageCategory = (slug) => {
  if (SERVICE_SLUGS.includes(slug)) {
    return { label: 'Service', color: '#165B3B', bg: '#EBF5EE', border: '#D0E6D8' };
  }
  if (CORE_SLUGS.includes(slug)) {
    return { label: 'Core Page', color: '#1E40AF', bg: '#EFF6FF', border: '#BFDBFE' };
  }
  return { label: 'Content Hub', color: '#5B21B6', bg: '#F5F3FF', border: '#DDD6FE' };
};

export default function PageListPage() {
  const [pages, setPages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [pageToDelete, setPageToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();

  const fetchPages = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/pages');
      setPages(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch pages');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleTogglePublish = async (page) => {
    const newStatus = page.status === 'published' ? 'draft' : 'published';
    try {
      await api.patch(`/api/v1/admin/pages/${page.id}/publish`, { status: newStatus });
      showSuccess(`Page "${page.title}" is now ${newStatus}.`);
      fetchPages();
    } catch (err) {
      showError(err.message || 'Failed to update page status');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!pageToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/pages/${pageToDelete.id}`);
      showSuccess('Page and all its content blocks deleted successfully.');
      setPageToDelete(null);
      fetchPages();
    } catch (err) {
      showError(err.message || 'Failed to delete page');
    } finally {
      setIsDeleting(false);
    }
  };

  const filtered = pages.filter((p) => {
    const q = search.toLowerCase();
    const matchesSearch =
      (p.title || '').toLowerCase().includes(q) ||
      (p.slug || '').toLowerCase().includes(q);

    if (!matchesSearch) return false;

    if (categoryFilter === 'ALL') return true;
    if (categoryFilter === 'CORE') return CORE_SLUGS.includes(p.slug);
    if (categoryFilter === 'SERVICES') return SERVICE_SLUGS.includes(p.slug);
    if (categoryFilter === 'CONTENT') return !CORE_SLUGS.includes(p.slug) && !SERVICE_SLUGS.includes(p.slug);

    return true;
  });

  const totalPages = pages.length;
  const publishedPages = pages.filter((p) => p.status === 'published').length;
  const totalBlocks = pages.reduce((acc, p) => acc + (Number(p.blocks_count) || 0), 0);

  const columns = [
    {
      key: 'title',
      label: 'Page Title & Public Route',
      render: (item) => {
        const cat = getPageCategory(item.slug);
        const displayPath = getDisplayPath(item.slug);
        const liveUrl = getLiveUrl(item.slug);

        return (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '4px 0' }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 9,
                background: cat.bg,
                color: cat.color,
                border: `1px solid ${cat.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: 2,
              }}
            >
              <FileText size={17} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontWeight: 600, color: '#132E22', fontSize: '0.9375rem' }}>
                  {item.title}
                </span>
                <span
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    padding: '2px 7px',
                    borderRadius: 999,
                    backgroundColor: cat.bg,
                    color: cat.color,
                    border: `1px solid ${cat.border}`,
                  }}
                >
                  {cat.label}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                <span className="ag-mono" style={{ color: '#586B60', fontSize: '0.75rem' }}>
                  {displayPath}
                </span>
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#165B3B', display: 'inline-flex', alignItems: 'center', gap: 3, textDecoration: 'none' }}
                  title="Open live website page in new tab"
                >
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        );
      },
    },
    {
      key: 'status',
      label: 'Status',
      width: '120px',
      render: (item) => <Badge status={item.status} />,
    },
    {
      key: 'blocks_count',
      label: 'Content Blocks',
      width: '150px',
      render: (item) => {
        const count = item.blocks_count !== undefined && item.blocks_count !== null
          ? Number(item.blocks_count)
          : Array.isArray(item.blocks)
          ? item.blocks.length
          : 0;

        return (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: count > 0 ? '#165B3B' : '#9CA3AF',
              background: count > 0 ? '#EFF6F2' : '#F3F4F6',
              padding: '3px 10px',
              borderRadius: 999,
            }}
          >
            <Layers size={13} color={count > 0 ? '#165B3B' : '#9CA3AF'} />
            <span>{count} {count === 1 ? 'block' : 'blocks'}</span>
          </span>
        );
      },
    },
    {
      key: 'updated_at',
      label: 'Last Modified',
      width: '140px',
      render: (item) => (
        <span style={{ fontSize: '0.8125rem', color: '#6B7280' }}>
          {item.updated_at ? item.updated_at.substring(0, 10) : '—'}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      width: '180px',
      align: 'right',
      render: (item) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 6 }}>
          {hasPermission('pages.write') && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(`/admin/pages/${item.id}/edit`)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 11px', fontSize: '0.8125rem', fontWeight: 600 }}
              title="Open Unified Page & Section Editor"
            >
              <Edit2 size={13} />
              <span>Edit Page</span>
            </Button>
          )}

          {hasPermission('pages.publish') && (
            <button
              onClick={() => handleTogglePublish(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 6, color: item.status === 'published' ? '#D97706' : '#059669' }}
              title={item.status === 'published' ? 'Unpublish to Draft' : 'Publish Page'}
            >
              {item.status === 'published' ? <EyeOff size={16} /> : <Globe size={16} />}
            </button>
          )}

          {hasPermission('pages.delete') && (
            <button
              onClick={() => setPageToDelete(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 6, color: '#DC2626' }}
              title="Delete Page"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="ag-h1" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#112F22' }}>
            Pages & Visual Page Builder
          </h1>
          <p className="ag-subtext" style={{ marginTop: 2, color: '#55645A', fontSize: '0.875rem' }}>
            Construct and organize modular CMS pages with reusable content blocks.
          </p>
        </div>

        {hasPermission('pages.write') && (
          <Link to="/admin/pages/new">
            <Button variant="primary" icon={<Plus size={16} />}>
              Create New Page
            </Button>
          </Link>
        )}
      </div>

      {/* Stats Summary Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
        }}
      >
        <div style={{ background: '#FFFFFF', padding: '14px 18px', borderRadius: 12, border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#EFF6F2', color: '#165B3B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Total Pages</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111827' }}>{totalPages}</div>
          </div>
        </div>

        <div style={{ background: '#FFFFFF', padding: '14px 18px', borderRadius: 12, border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#ECFDF5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Live & Published</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#059669' }}>{publishedPages}</div>
          </div>
        </div>

        <div style={{ background: '#FFFFFF', padding: '14px 18px', borderRadius: 12, border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#F5F3FF', color: '#6D28D9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Layers size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Total Content Blocks</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#6D28D9' }}>{totalBlocks}</div>
          </div>
        </div>
      </div>

      {/* Category Filter Pills & Search */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {[
            { id: 'ALL', label: `All Pages (${pages.length})` },
            { id: 'CORE', label: `Core Pages (${pages.filter(p => CORE_SLUGS.includes(p.slug)).length})` },
            { id: 'SERVICES', label: `Services & Assurance (${pages.filter(p => SERVICE_SLUGS.includes(p.slug)).length})` },
            { id: 'CONTENT', label: `Content Hubs (${pages.filter(p => !CORE_SLUGS.includes(p.slug) && !SERVICE_SLUGS.includes(p.slug)).length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                fontSize: '0.8125rem',
                fontWeight: 600,
                border: categoryFilter === tab.id ? '1px solid #165B3B' : '1px solid #E5E7EB',
                backgroundColor: categoryFilter === tab.id ? '#165B3B' : '#FFFFFF',
                color: categoryFilter === tab.id ? '#FFFFFF' : '#4B5563',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', width: 280, maxWidth: '100%' }}>
          <Search
            size={16}
            color="#9CA3AF"
            style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pages by title or slug..."
            className="ag-input"
            style={{ paddingLeft: '2rem', height: 36, fontSize: '0.8125rem', width: '100%' }}
          />
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={filtered}
        isLoading={isLoading}
        emptyTitle="No pages found"
        emptyMessage="Try adjusting your filter tab or search keywords."
      />

      <ConfirmDialog
        isOpen={!!pageToDelete}
        onClose={() => setPageToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Delete CMS Page"
        message={`Are you sure you want to delete page "${pageToDelete?.title}"? All attached layout blocks will be permanently removed.`}
      />
    </div>
  );
}
