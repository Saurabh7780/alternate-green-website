import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import DataTable from '../../components/common/DataTable';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { Plus, Edit2, Trash2, Globe, EyeOff, ExternalLink } from 'lucide-react';

export default function ArticleListPage() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalItems: 0, perPage: 15 });
  const [articleToDelete, setArticleToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();

  const fetchArticles = useCallback(async (page = 1, searchQuery = search, status = statusFilter) => {
    setIsLoading(true);
    try {
      let query = `?page=${page}&per_page=15`;
      if (searchQuery) query += `&search=${encodeURIComponent(searchQuery)}`;
      if (status !== 'all') query += `&status=${status}`;

      const res = await api.get(`/api/v1/admin/articles${query}`);
      setArticles(res?.data || []);
      if (res?.meta) {
        setPagination({
          currentPage: res.meta.page,
          totalPages: res.meta.total_pages,
          totalItems: res.meta.total,
          perPage: res.meta.per_page,
        });
      }
    } catch (err) {
      showError(err.message || 'Failed to fetch articles');
    } finally {
      setIsLoading(false);
    }
  }, [search, statusFilter, showError]);

  useEffect(() => {
    fetchArticles(1, search, statusFilter);
  }, [fetchArticles, statusFilter]);

  const handleSearchChange = (val) => {
    setSearch(val);
    fetchArticles(1, val, statusFilter);
  };

  const handleTogglePublish = async (article) => {
    const newStatus = article.status === 'published' ? 'draft' : 'published';
    try {
      await api.patch(`/api/v1/admin/articles/${article.id}/publish`, { status: newStatus });
      showSuccess(`Article is now ${newStatus}.`);
      fetchArticles(pagination.currentPage);
    } catch (err) {
      showError(err.message || 'Failed to update article status');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!articleToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/articles/${articleToDelete.id}`);
      showSuccess('Article deleted successfully.');
      setArticleToDelete(null);
      fetchArticles(pagination.currentPage);
    } catch (err) {
      showError(err.message || 'Failed to delete article');
    } finally {
      setIsDeleting(false);
    }
  };

  const columns = [
    {
      key: 'title',
      label: 'Article Title & Slug',
      render: (item) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #19372A)' }}>{item.title}</div>
          <span className="ag-mono" style={{ color: 'var(--ag-text-secondary, #65776A)', fontSize: '0.75rem' }}>
            /{item.slug}
          </span>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      width: '120px',
      render: (item) => <Badge status={item.status} />,
    },
    {
      key: 'author_name',
      label: 'Author',
      width: '150px',
      render: (item) => item.author_name || 'Alternate Green',
    },
    {
      key: 'published_at',
      label: 'Publication Date',
      width: '150px',
      render: (item) => (item.published_at ? item.published_at.substring(0, 10) : '—'),
    },
    {
      key: 'actions',
      label: 'Actions',
      width: '160px',
      align: 'right',
      render: (item) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
          {/* Public Link if Published */}
          {item.status === 'published' && (
            <a
              href={`/insights/${item.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4, color: 'var(--ag-text-dim)' }}
              title="View on Public Site"
            >
              <ExternalLink size={14} />
            </a>
          )}

          {/* Toggle Publish */}
          {hasPermission('articles.publish') && (
            <button
              onClick={() => handleTogglePublish(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4, color: item.status === 'published' ? '#f59e0b' : '#10b981' }}
              title={item.status === 'published' ? 'Unpublish to Draft' : 'Publish Article'}
            >
              {item.status === 'published' ? <EyeOff size={15} /> : <Globe size={15} />}
            </button>
          )}

          {/* Edit */}
          {hasPermission('articles.write') && (
            <button
              onClick={() => navigate(`/admin/articles/${item.id}/edit`)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
              title="Edit Article"
            >
              <Edit2 size={15} />
            </button>
          )}

          {/* Delete */}
          {hasPermission('articles.delete') && (
            <button
              onClick={() => setArticleToDelete(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
              title="Delete Article"
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="ag-h1">Articles & Research Insights</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Manage editorial thought leadership, ESG whitepapers, and market briefings.
          </p>
        </div>

        {hasPermission('articles.write') && (
          <Link to="/admin/articles/new">
            <Button variant="primary" icon={<Plus size={16} />}>
              Create Article
            </Button>
          </Link>
        )}
      </div>

      {/* Filter Slot */}
      <DataTable
        columns={columns}
        data={articles}
        isLoading={isLoading}
        searchQuery={search}
        onSearchChange={handleSearchChange}
        searchPlaceholder="Search articles by title..."
        filterSlot={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="ag-select"
            style={{ width: 140, height: 36, fontSize: '0.8125rem' }}
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
            <option value="archived">Archived</option>
          </select>
        }
        pagination={{
          currentPage: pagination.currentPage,
          totalPages: pagination.totalPages,
          totalItems: pagination.totalItems,
          perPage: pagination.perPage,
          onPageChange: (p) => fetchArticles(p),
        }}
        emptyTitle="No articles found"
        emptyMessage="Create your first article or adjust search parameters."
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!articleToDelete}
        onClose={() => setArticleToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Delete Article"
        message={`Are you sure you want to delete "${articleToDelete?.title}"? This cannot be undone.`}
      />
    </div>
  );
}
