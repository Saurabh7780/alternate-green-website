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
import { Plus, Edit2, Trash2, Building2 } from 'lucide-react';

const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Hybrid', 'Remote'];

// The API uses sector / employment_type / application_deadline; the UI uses department / type / deadline.
const fromApi = (j) => ({
  ...j,
  department: j.department ?? j.sector ?? '',
  type: j.type ?? j.employment_type ?? 'Full-time',
  deadline: j.deadline ?? j.application_deadline ?? null,
});

const toApi = (form) => ({
  title: form.title,
  slug: form.slug,
  sector: form.department,
  location: form.location,
  employment_type: form.type,
  application_deadline: form.deadline || null,
  status: form.status,
  description: form.description,
  requirements: form.requirements,
});

export default function JobListPage() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [jobToDelete, setJobToDelete] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [form, setForm] = useState({
    title: '',
    slug: '',
    department: '',
    location: '',
    type: 'Full-time',
    deadline: '',
    status: 'open',
    description: '',
    requirements: '',
  });

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchJobs = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/jobs');
      setJobs((res?.data || []).map(fromApi));
    } catch (err) {
      showError(err.message || 'Failed to fetch job postings');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const openAddModal = () => {
    setEditingJob(null);
    setForm({
      title: '',
      slug: '',
      department: 'Carbon Auditing',
      location: 'New Delhi / Remote',
      type: 'Full-time',
      deadline: '',
      status: 'open',
      description: '',
      requirements: '',
    });
    setIsModalOpen(true);
  };

  const openEditModal = async (listItem) => {
    // The list endpoint omits description/requirements, so load the full record first.
    let item = listItem;
    try {
      const res = await api.get(`/api/v1/admin/jobs/${listItem.id}`);
      if (res?.data) item = fromApi(res.data);
    } catch (err) {
      showError(err.message || 'Failed to load job details');
      return;
    }
    setEditingJob(item);
    setForm({
      title: item.title || '',
      slug: item.slug || '',
      department: item.department || '',
      location: item.location || '',
      type: EMPLOYMENT_TYPES.includes(item.type) ? item.type : 'Full-time',
      deadline: item.deadline ? item.deadline.substring(0, 10) : '',
      status: item.status || 'open',
      description: item.description || '',
      requirements: item.requirements || '',
    });
    setIsModalOpen(true);
  };

  const handleTitleChange = (val) => {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: !editingJob
        ? val.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
        : prev.slug,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editingJob) {
        await api.put(`/api/v1/admin/jobs/${editingJob.id}`, toApi(form));
        showSuccess('Job opening updated.');
      } else {
        await api.post('/api/v1/admin/jobs', toApi(form));
        showSuccess('Job vacancy posted.');
      }
      setIsModalOpen(false);
      fetchJobs();
    } catch (err) {
      showError(err.message || 'Failed to save job posting');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!jobToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/jobs/${jobToDelete.id}`);
      showSuccess('Job opening deleted.');
      setJobToDelete(null);
      fetchJobs();
    } catch (err) {
      showError(err.message || 'Failed to delete job opening');
    } finally {
      setIsDeleting(false);
    }
  };

  const filtered = jobs.filter((j) =>
    (j.title || '').toLowerCase().includes(search.toLowerCase()) ||
    (j.department || '').toLowerCase().includes(search.toLowerCase()) ||
    (j.location || '').toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      key: 'title',
      label: 'Role & Department',
      render: (item) => (
        <div>
          <div style={{ fontWeight: 600, color: '#fff' }}>{item.title}</div>
          <span style={{ color: 'var(--ag-text-muted)', fontSize: '0.75rem' }}>
            {item.department || 'General'} &bull; {item.location || 'Remote'}
          </span>
        </div>
      ),
    },
    {
      key: 'type',
      label: 'Employment Type',
      render: (item) => <Badge text={item.type || '—'} />,
    },
    {
      key: 'deadline',
      label: 'Application Deadline',
      render: (item) => (item.deadline ? item.deadline.substring(0, 10) : 'Open'),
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
      width: '120px',
      align: 'right',
      render: (item) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
          {hasPermission('careers.manage') && (
            <>
              <button
                onClick={() => openEditModal(item)}
                className="ag-btn-ghost"
                style={{ padding: 6, borderRadius: 4 }}
                title="Edit Vacancy"
              >
                <Edit2 size={15} />
              </button>
              <button
                onClick={() => setJobToDelete(item)}
                className="ag-btn-ghost"
                style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
                title="Delete Vacancy"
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
          <h1 className="ag-h1">Careers & Talent Opportunities</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Maintain professional job vacancies for climate validators, carbon analysts, and sustainability strategists.
          </p>
        </div>

        {hasPermission('careers.manage') && (
          <Button variant="primary" icon={<Plus size={16} />} onClick={openAddModal}>
            Post New Job
          </Button>
        )}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        isLoading={isLoading}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Filter vacancies..."
        emptyTitle="No job openings posted"
        emptyMessage="Create a new career opening to accept candidate applications."
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingJob ? 'Edit Career Opening' : 'Post New Career Opening'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave} isLoading={isSaving}>
              Save Job
            </Button>
          </>
        }
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Job Position Title"
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. Lead Carbon Project Validator"
              required
            />
            <Input
              label="URL Slug"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              prefix="/"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <Input
              label="Sector / Department"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              placeholder="Auditing & Validation"
            />
            <Input
              label="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="New Delhi / Remote"
            />
            <Select
              label="Employment Type"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              options={EMPLOYMENT_TYPES.map((t) => ({ value: t, label: t }))}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Application Deadline"
              type="date"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            />
            <Select
              label="Status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              options={[
                { value: 'open', label: 'Open (Accepting applications)' },
                { value: 'closed', label: 'Closed' },
                { value: 'draft', label: 'Draft' },
              ]}
            />
          </div>

          <Textarea
            label="Role Responsibilities & Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={4}
            placeholder="Key responsibilities and day-to-day deliverables..."
          />

          <Textarea
            label="Candidate Qualifications & Requirements"
            value={form.requirements}
            onChange={(e) => setForm({ ...form, requirements: e.target.value })}
            rows={3}
            placeholder="Degree, ISO certifications, and years of auditing experience..."
          />
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!jobToDelete}
        onClose={() => setJobToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Delete Job Opening"
        message={`Are you sure you want to delete "${jobToDelete?.title}"?`}
      />
    </div>
  );
}
