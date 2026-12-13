import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import DataTable from '../../components/common/DataTable';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Input from '../../components/form/Input';
import Textarea from '../../components/form/Textarea';
import { Plus, Edit2, Trash2, Tag } from 'lucide-react';

export default function CategoryListPage() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [form, setForm] = useState({ name: '', slug: '', description: '' });

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/categories');
      setCategories(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to load categories');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const openAddModal = () => {
    setEditingCategory(null);
    setForm({ name: '', slug: '', description: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingCategory(item);
    setForm({
      name: item.name || '',
      slug: item.slug || '',
      description: item.description || '',
    });
    setIsModalOpen(true);
  };

  const handleNameChange = (val) => {
    setForm((prev) => ({
      ...prev,
      name: val,
      slug: !editingCategory
        ? val.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
        : prev.slug,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editingCategory) {
        await api.put(`/api/v1/admin/categories/${editingCategory.id}`, form);
        showSuccess('Category updated.');
      } else {
        await api.post('/api/v1/admin/categories', form);
        showSuccess('Category created.');
      }
      setIsModalOpen(false);
      fetchCategories();
    } catch (err) {
      showError(err.message || 'Failed to save category');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!categoryToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/categories/${categoryToDelete.id}`);
      showSuccess('Category removed.');
      setCategoryToDelete(null);
      fetchCategories();
    } catch (err) {
      showError(err.message || 'Failed to delete category');
    } finally {
      setIsDeleting(false);
    }
  };

  const filtered = categories.filter((c) =>
    (c.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (c.slug || '').toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      key: 'name',
      label: 'Category Name & Slug',
      render: (item) => (
        <div>
          <div style={{ fontWeight: 600, color: '#fff' }}>{item.name}</div>
          <span className="ag-mono" style={{ color: 'var(--ag-text-dim)', fontSize: '0.75rem' }}>
            /{item.slug}
          </span>
        </div>
      ),
    },
    {
      key: 'description',
      label: 'Description',
      render: (item) => item.description || '—',
    },
    {
      key: 'article_count',
      label: 'Articles',
      width: '100px',
      render: (item) => `${item.article_count || 0} articles`,
    },
    {
      key: 'actions',
      label: 'Actions',
      width: '120px',
      align: 'right',
      render: (item) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
          {hasPermission('categories.manage') && (
            <>
              <button
                onClick={() => openEditModal(item)}
                className="ag-btn-ghost"
                style={{ padding: 6, borderRadius: 4 }}
                title="Edit Category"
              >
                <Edit2 size={15} />
              </button>
              <button
                onClick={() => setCategoryToDelete(item)}
                className="ag-btn-ghost"
                style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
                title="Delete Category"
              >
                <Trash2 size={15} />
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="ag-h1">Content & Taxonomy Categories</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Organize insights and articles across carbon markets, climate policy, and technical validation topics.
          </p>
        </div>

        {hasPermission('categories.manage') && (
          <Button variant="primary" icon={<Plus size={16} />} onClick={openAddModal}>
            Add Category
          </Button>
        )}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        isLoading={isLoading}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Filter categories..."
        emptyTitle="No categories created"
        emptyMessage="Add categories to classify research publications and articles."
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCategory ? 'Edit Category' : 'Create New Category'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave} isLoading={isSaving}>
              Save Category
            </Button>
          </>
        }
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <Input
            label="Category Name"
            value={form.name}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="e.g. Carbon Markets"
            required
          />

          <Input
            label="URL Slug"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            prefix="/"
            placeholder="carbon-markets"
            required
          />

          <Textarea
            label="Category Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Voluntary and compliance carbon trading mechanisms..."
            rows={3}
          />
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!categoryToDelete}
        onClose={() => setCategoryToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Delete Category"
        message={`Are you sure you want to delete category "${categoryToDelete?.name}"?`}
      />
    </div>
  );
}
