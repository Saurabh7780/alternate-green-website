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
import { Plus, Edit2, Trash2, Globe, EyeOff, Image as ImageIcon, ExternalLink, Star } from 'lucide-react';

export default function ProjectListPage() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);

  // Form Fields matching backend API schema
  const [form, setForm] = useState({
    title: '',
    slug: '',
    category: 'Renewable Energy',
    country: 'Global / Multi-region',
    project_description: '',
    methodology: 'ACM0002 / AMS-I.D',
    applicable_standards: 'VCS / Gold Standard / ISO 14064',
    impact_metrics: 'Verified Emission Reductions',
    image_url: '/images/alternate-green/aerial_clean_renewable.jpg',
    is_featured: 0,
    sort_order: 1,
    status: 'published',
  });

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/projects');
      setProjects(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const openAddModal = () => {
    setEditingProject(null);
    setForm({
      title: '',
      slug: '',
      category: 'Renewable Energy',
      country: 'India',
      project_description: '',
      methodology: 'ACM0002 Grid-Connected Electricity Generation',
      applicable_standards: 'VCS / Verra, Gold Standard, ISO 14064-2',
      impact_metrics: '250,000 tCO2e / annum',
      image_url: '/images/alternate-green/aerial_clean_renewable.jpg',
      is_featured: 0,
      sort_order: projects.length + 1,
      status: 'published',
    });
    setIsModalOpen(true);
  };

  const openEditModal = async (item) => {
    setEditingProject(item);
    setIsModalOpen(true);
    try {
      const res = await api.get(`/api/v1/admin/projects/${item.id}`);
      const data = res?.data || item;
      setForm({
        title: data.title || '',
        slug: data.slug || '',
        category: data.category || 'Renewable Energy',
        country: data.country || '',
        project_description: data.project_description || data.description || '',
        methodology: data.methodology || '',
        applicable_standards: data.applicable_standards || data.standard || '',
        impact_metrics: data.impact_metrics || data.reduction || '',
        image_url: data.image_url || data.image || '/images/alternate-green/aerial_clean_renewable.jpg',
        is_featured: data.is_featured ? 1 : 0,
        sort_order: data.sort_order || 1,
        status: data.status || 'published',
      });
    } catch (err) {
      setForm({
        title: item.title || '',
        slug: item.slug || '',
        category: item.category || 'Renewable Energy',
        country: item.country || '',
        project_description: item.project_description || item.description || '',
        methodology: item.methodology || '',
        applicable_standards: item.applicable_standards || item.standard || '',
        impact_metrics: item.impact_metrics || item.reduction || '',
        image_url: item.image_url || item.image || '/images/alternate-green/aerial_clean_renewable.jpg',
        is_featured: item.is_featured ? 1 : 0,
        sort_order: item.sort_order || 1,
        status: item.status || 'published',
      });
    }
  };

  const handleTitleChange = (val) => {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: !editingProject
        ? val.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
        : prev.slug,
    }));
  };

  const handleMediaSelect = (media) => {
    if (media?.file_url) {
      setForm((prev) => ({ ...prev, image_url: media.file_url }));
    }
    setIsMediaPickerOpen(false);
  };

  const handleSave = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!form.title.trim()) {
      showError('Project title is required.');
      return;
    }
    if (!form.project_description.trim()) {
      showError('Project description is required.');
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        category: form.category.trim() || 'Renewable Energy',
        country: form.country.trim() || 'Global',
        project_description: form.project_description.trim(),
        methodology: form.methodology.trim() || 'ACM0002',
        applicable_standards: form.applicable_standards.trim() || 'ISO 14064-2 / VCS',
        impact_metrics: form.impact_metrics.trim() || 'Verified Reductions',
        image_url: form.image_url.trim() || '/images/alternate-green/aerial_clean_renewable.jpg',
        is_featured: form.is_featured ? 1 : 0,
        sort_order: parseInt(form.sort_order, 10) || 1,
        status: form.status || 'published',
      };

      if (editingProject) {
        await api.put(`/api/v1/admin/projects/${editingProject.id}`, payload);
        showSuccess(`Project "${form.title}" updated.`);
      } else {
        await api.post('/api/v1/admin/projects', payload);
        showSuccess(`Project "${form.title}" created successfully.`);
      }
      setIsModalOpen(false);
      fetchProjects();
    } catch (err) {
      showError(err.message || 'Failed to save project');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTogglePublish = async (item) => {
    const newStatus = item.status === 'published' ? 'draft' : 'published';
    try {
      await api.post(`/api/v1/admin/projects/${item.id}/publish`, { status: newStatus });
      showSuccess(`Project "${item.title}" is now ${newStatus}.`);
      fetchProjects();
    } catch (err) {
      showError(err.message || 'Failed to update project status');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!projectToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/projects/${projectToDelete.id}`);
      showSuccess(`Project "${projectToDelete.title}" deleted.`);
      setProjectToDelete(null);
      fetchProjects();
    } catch (err) {
      showError(err.message || 'Failed to delete project');
    } finally {
      setIsDeleting(false);
    }
  };

  const filtered = projects.filter((p) =>
    (p.title || '').toLowerCase().includes(search.toLowerCase()) ||
    (p.category || '').toLowerCase().includes(search.toLowerCase()) ||
    (p.country || '').toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      key: 'title',
      label: 'Project Title & Standards',
      render: (item) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #19372A)', display: 'flex', alignItems: 'center', gap: 6 }}>
            {item.title}
            {item.is_featured ? <Star size={13} color="#F59E0B" fill="#F59E0B" /> : null}
          </div>
          <span style={{ color: 'var(--ag-text-muted)', fontSize: '0.75rem' }}>
            {item.applicable_standards || item.standard || `/${item.slug}`}
          </span>
        </div>
      ),
    },
    {
      key: 'category',
      label: 'Sector Category',
      render: (item) => (
        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: '#185C43',
            background: '#F0F8F2',
            border: '1px solid #D5E7DB',
            borderRadius: '999px',
            padding: '3px 10px',
          }}
        >
          {item.category || 'General'}
        </span>
      ),
    },
    {
      key: 'country',
      label: 'Country / Region',
      render: (item) => item.country || 'Global',
    },
    {
      key: 'status',
      label: 'Status',
      width: '120px',
      render: (item) => <Badge status={item.status} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      width: '150px',
      align: 'right',
      render: (item) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
          {hasPermission('projects.publish') && (
            <button
              onClick={() => handleTogglePublish(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4, color: item.status === 'published' ? '#f59e0b' : '#10b981' }}
              title={item.status === 'published' ? 'Unpublish' : 'Publish'}
            >
              {item.status === 'published' ? <EyeOff size={15} /> : <Globe size={15} />}
            </button>
          )}

          {hasPermission('projects.write') && (
            <button
              onClick={() => openEditModal(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
              title="Edit Project"
            >
              <Edit2 size={15} />
            </button>
          )}

          {hasPermission('projects.delete') && (
            <button
              onClick={() => setProjectToDelete(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
              title="Delete Project"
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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="ag-h1">Verified Projects Portfolio</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Manage published environmental project categories, case studies, methodologies, and impact metrics.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <a
            href="http://localhost:5173/projects"
            target="_blank"
            rel="noreferrer"
            className="ag-btn ag-btn-outline"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none' }}
          >
            <ExternalLink size={14} />
            <span>View Live Page</span>
          </a>

          {hasPermission('projects.write') && (
            <Button variant="primary" icon={<Plus size={16} />} onClick={openAddModal}>
              Add Project
            </Button>
          )}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        isLoading={isLoading}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Filter projects by title, sector, country..."
        emptyTitle="No projects registered"
        emptyMessage="Add your first verified environmental project case study."
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProject ? `Edit Project: ${form.title || 'Untitled'}` : 'Add New Verified Project'}
        size="lg"
        footer={
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', width: '100%' }}>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)} disabled={isSaving}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave} isLoading={isSaving}>
              {editingProject ? 'Save Changes' : 'Create Project'}
            </Button>
          </div>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '14px' }}>
            <Input
              label="Project Title *"
              value={form.title}
              onChange={handleTitleChange}
              placeholder="e.g. 150 MW Solar PV Clean Energy Project"
              required
            />
            <Input
              label="Slug (URL identifier) *"
              value={form.slug}
              onChange={(val) => setForm((prev) => ({ ...prev, slug: val }))}
              placeholder="solar-energy-renewable-power"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
            <Select
              label="Sector Category *"
              value={form.category}
              onChange={(val) => setForm((prev) => ({ ...prev, category: val }))}
              options={[
                { value: 'Renewable Energy', label: 'Renewable Energy' },
                { value: 'Nature-Based Solutions', label: 'Nature-Based Solutions' },
                { value: 'Agriculture & Forestry', label: 'Agriculture & Forestry' },
                { value: 'Industrial Efficiency', label: 'Industrial Efficiency' },
                { value: 'Carbon Management', label: 'Carbon Management' },
                { value: 'Environmental Assessment', label: 'Environmental Assessment' },
              ]}
            />
            <Input
              label="Country / Region *"
              value={form.country}
              onChange={(val) => setForm((prev) => ({ ...prev, country: val }))}
              placeholder="e.g. India / Gujarat"
              required
            />
            <Select
              label="Publication Status"
              value={form.status}
              onChange={(val) => setForm((prev) => ({ ...prev, status: val }))}
              options={[
                { value: 'published', label: 'Published' },
                { value: 'draft', label: 'Draft' },
                { value: 'archived', label: 'Archived' },
              ]}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <Input
              label="Methodology Code *"
              value={form.methodology}
              onChange={(val) => setForm((prev) => ({ ...prev, methodology: val }))}
              placeholder="e.g. ACM0002 / AMS-I.D"
              required
            />
            <Input
              label="Applicable Standards *"
              value={form.applicable_standards}
              onChange={(val) => setForm((prev) => ({ ...prev, applicable_standards: val }))}
              placeholder="e.g. VCS / Verra, Gold Standard, ISO 14064-2"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '14px' }}>
            <Input
              label="Impact Metrics / Reductions *"
              value={form.impact_metrics}
              onChange={(val) => setForm((prev) => ({ ...prev, impact_metrics: val }))}
              placeholder="e.g. 250,000 tCO2e / annum"
              required
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 24 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '13.5px', fontWeight: 600, color: '#19372A' }}>
                <input
                  type="checkbox"
                  checked={Boolean(form.is_featured)}
                  onChange={(e) => setForm((prev) => ({ ...prev, is_featured: e.target.checked ? 1 : 0 }))}
                  style={{ width: 16, height: 16, accentColor: '#185C43' }}
                />
                Feature in Portfolio Hero
              </label>
            </div>
          </div>

          <Textarea
            label="Project Description *"
            value={form.project_description}
            onChange={(val) => setForm((prev) => ({ ...prev, project_description: val }))}
            placeholder="Detailed overview of project baseline, scope, environmental additionality, and technical findings..."
            rows={4}
            required
          />

          {/* Featured Image */}
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#19372A', marginBottom: 6 }}>
              Project Image URL *
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                className="ag-input"
                style={{ flex: 1, padding: '8px 12px', borderRadius: 8, border: '1px solid #D5E7DB' }}
                value={form.image_url}
                onChange={(e) => setForm((prev) => ({ ...prev, image_url: e.target.value }))}
                placeholder="/images/alternate-green/aerial_clean_renewable.jpg or Unsplash URL"
                required
              />
              <Button variant="outline" icon={<ImageIcon size={14} />} onClick={() => setIsMediaPickerOpen(true)}>
                Media Picker
              </Button>
            </div>
            {form.image_url && (
              <div style={{ marginTop: 8, width: 120, height: 75, borderRadius: 8, overflow: 'hidden', border: '1px solid #E3EAE4' }}>
                <img
                  src={form.image_url}
                  alt="Preview"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
            )}
          </div>
        </div>
      </Modal>

      {/* Media Picker Modal */}
      <MediaPickerModal
        isOpen={isMediaPickerOpen}
        onClose={() => setIsMediaPickerOpen(false)}
        onSelect={handleMediaSelect}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(projectToDelete)}
        title="Delete Project Case Study"
        message={`Are you sure you want to delete "${projectToDelete?.title}"? This cannot be undone.`}
        confirmLabel="Delete Project"
        variant="danger"
        isLoading={isDeleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setProjectToDelete(null)}
      />
    </div>
  );
}
