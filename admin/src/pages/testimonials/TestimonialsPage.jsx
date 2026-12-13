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
import Select from '../../components/form/Select';
import MediaPickerModal from '../../components/media/MediaPickerModal';
import { Plus, Edit2, Trash2, Star, Quote, Image as ImageIcon } from 'lucide-react';

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);

  const [form, setForm] = useState({
    client_name: '',
    designation: '',
    company: '',
    content: '',
    rating: 5,
    avatar_url: '',
    status: 'published',
    sort_order: 1,
    is_featured: false,
  });

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchTestimonials = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/testimonials');
      setTestimonials(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch testimonials');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  const openAddModal = () => {
    setEditingItem(null);
    setForm({
      client_name: '',
      designation: '',
      company: '',
      content: '',
      rating: 5,
      avatar_url: '',
      status: 'published',
      sort_order: testimonials.length + 1,
      is_featured: false,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setForm({
      client_name: item.client_name || '',
      designation: item.designation || '',
      company: item.company || '',
      content: item.content || '',
      rating: item.rating || 5,
      avatar_url: item.avatar_url || '',
      status: item.status || 'published',
      sort_order: item.sort_order || 1,
      is_featured: !!item.is_featured,
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editingItem) {
        await api.put(`/api/v1/admin/testimonials/${editingItem.id}`, form);
        showSuccess('Testimonial updated successfully.');
      } else {
        await api.post('/api/v1/admin/testimonials', form);
        showSuccess('Testimonial published.');
      }
      setIsModalOpen(false);
      fetchTestimonials();
    } catch (err) {
      showError(err.message || 'Failed to save testimonial');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/testimonials/${itemToDelete.id}`);
      showSuccess('Testimonial removed.');
      setItemToDelete(null);
      fetchTestimonials();
    } catch (err) {
      showError(err.message || 'Failed to delete testimonial');
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredTestimonials = testimonials.filter((t) => {
    const q = search.toLowerCase();
    return (
      (t.client_name && t.client_name.toLowerCase().includes(q)) ||
      (t.company && t.company.toLowerCase().includes(q)) ||
      (t.content && t.content.toLowerCase().includes(q))
    );
  });

  const columns = [
    {
      header: 'Client / Organization',
      accessor: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {row.avatar_url ? (
            <img
              src={row.avatar_url}
              alt={row.client_name}
              style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }}
            />
          ) : (
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'var(--ag-primary-mint, #E8F5E9)',
                color: 'var(--ag-primary-green, #158F4D)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                fontSize: '0.85rem',
              }}
            >
              {row.client_name ? row.client_name[0] : 'C'}
            </div>
          )}
          <div>
            <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #172A22)' }}>
              {row.client_name}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--ag-text-muted, #78857E)' }}>
              {row.designation ? `${row.designation}, ` : ''}{row.company || ''}
            </div>
          </div>
        </div>
      ),
    },
    {
      header: 'Testimonial Quote',
      accessor: (row) => (
        <div style={{ maxWidth: 380, fontSize: '0.85rem', color: 'var(--ag-text-secondary, #4B5A52)', fontStyle: 'italic' }}>
          "{row.content && row.content.length > 100 ? `${row.content.substring(0, 100)}...` : row.content}"
        </div>
      ),
    },
    {
      header: 'Rating',
      accessor: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 2, color: '#F59E0B' }}>
          {[...Array(row.rating || 5)].map((_, i) => (
            <Star key={i} size={14} fill="#F59E0B" />
          ))}
        </div>
      ),
    },
    {
      header: 'Status',
      accessor: (row) => (
        <Badge variant={row.status === 'published' ? 'success' : 'neutral'}>
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Order',
      accessor: 'sort_order',
    },
    {
      header: 'Actions',
      accessor: (row) => (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => openEditModal(row)} title="Edit Testimonial">
            <Edit2 size={15} />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setItemToDelete(row)} title="Delete Testimonial">
            <Trash2 size={15} color="var(--ag-error, #D32F2F)" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="ag-page-container">
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Client Testimonials</h1>
          <p className="ag-page-subtitle">
            Manage institutional endorsements, audit commendations, and partner testimonials.
          </p>
        </div>
        <Button variant="primary" onClick={openAddModal}>
          <Plus size={16} /> Add Testimonial
        </Button>
      </div>

      <div style={{ margin: '1rem 0' }}>
        <input
          type="text"
          className="ag-input"
          placeholder="Search testimonials by client, company or quotation..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 360 }}
        />
      </div>

      <DataTable
        columns={columns}
        data={filteredTestimonials}
        isLoading={isLoading}
        emptyMessage="No testimonials found. Click 'Add Testimonial' to register a new quote."
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Client Testimonial' : 'Add Client Testimonial'}
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Input
            label="Client Full Name *"
            value={form.client_name}
            onChange={(e) => setForm({ ...form, client_name: e.target.value })}
            placeholder="e.g. Dr. Aris Thorne"
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Designation / Title"
              value={form.designation}
              onChange={(e) => setForm({ ...form, designation: e.target.value })}
              placeholder="e.g. Chief Sustainability Officer"
            />
            <Input
              label="Company / Project Proponent"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              placeholder="e.g. Nordic Biofuels AS"
            />
          </div>

          <Textarea
            label="Testimonial Quote *"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            rows={4}
            placeholder="Enter the client's endorsement or audit satisfaction quote..."
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Select
              label="Star Rating"
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
              options={[
                { value: 5, label: '5 Stars (Exceptional)' },
                { value: 4, label: '4 Stars (Very Good)' },
                { value: 3, label: '3 Stars (Good)' },
              ]}
            />
            <Select
              label="Publication Status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              options={[
                { value: 'published', label: 'Published (Visible on site)' },
                { value: 'draft', label: 'Draft (Hidden)' },
                { value: 'archived', label: 'Archived' },
              ]}
            />
          </div>

          <div>
            <label className="ag-label" style={{ display: 'block', marginBottom: '0.4rem' }}>
              Avatar / Client Photo URL
            </label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                className="ag-input"
                value={form.avatar_url}
                onChange={(e) => setForm({ ...form, avatar_url: e.target.value })}
                placeholder="https://... or select from Media Library"
                style={{ flex: 1 }}
              />
              <Button type="button" variant="outline" onClick={() => setIsMediaPickerOpen(true)}>
                <ImageIcon size={15} /> Select Media
              </Button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
            <Input
              label="Display Sort Order"
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
              style={{ width: 120 }}
            />
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.2rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
              />
              <span style={{ fontSize: '0.9rem', color: 'var(--ag-text-primary)' }}>Feature on homepage</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={isSaving}>
              {isSaving ? 'Saving...' : editingItem ? 'Save Changes' : 'Create Testimonial'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Media Picker Modal */}
      <MediaPickerModal
        isOpen={isMediaPickerOpen}
        onClose={() => setIsMediaPickerOpen(false)}
        onSelect={(asset) => {
          setForm({ ...form, avatar_url: asset.url || asset.path });
          setIsMediaPickerOpen(false);
        }}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={handleDelete}
        title="Delete Testimonial"
        message={`Are you sure you want to permanently delete the testimonial from "${itemToDelete?.client_name}"? This action cannot be undone.`}
        confirmText="Delete"
        variant="danger"
        isLoading={isDeleting}
      />
    </div>
  );
}

