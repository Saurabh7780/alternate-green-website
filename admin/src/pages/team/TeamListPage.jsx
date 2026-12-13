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
import { Plus, Edit2, Trash2, Image as ImageIcon } from 'lucide-react';

export default function TeamListPage() {
  const [team, setTeam] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [memberToDelete, setMemberToDelete] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    role: '',
    type: 'leadership',
    bio: '',
    photo_url: '',
    linkedin_url: '',
    sort_order: 1,
    is_active: 1,
  });

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchTeam = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/team');
      setTeam(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch team members');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchTeam();
  }, [fetchTeam]);

  const openAddModal = () => {
    setEditingMember(null);
    setForm({
      name: '',
      role: '',
      type: 'leadership',
      bio: '',
      photo_url: '',
      linkedin_url: '',
      sort_order: team.length + 1,
      is_active: 1,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingMember(item);
    setForm({
      name: item.name || '',
      role: item.role || '',
      type: item.type || 'leadership',
      bio: item.bio || '',
      photo_url: item.photo_url || '',
      linkedin_url: item.linkedin_url || '',
      sort_order: item.sort_order || 1,
      is_active: item.is_active ?? 1,
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editingMember) {
        await api.put(`/api/v1/admin/team/${editingMember.id}`, form);
        showSuccess('Team member updated.');
      } else {
        await api.post('/api/v1/admin/team', form);
        showSuccess('Team member registered.');
      }
      setIsModalOpen(false);
      fetchTeam();
    } catch (err) {
      showError(err.message || 'Failed to save team member');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!memberToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/team/${memberToDelete.id}`);
      showSuccess('Team member removed.');
      setMemberToDelete(null);
      fetchTeam();
    } catch (err) {
      showError(err.message || 'Failed to remove member');
    } finally {
      setIsDeleting(false);
    }
  };

  const filtered = team.filter((m) =>
    (m.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (m.role || '').toLowerCase().includes(search.toLowerCase()) ||
    (m.type || '').toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      key: 'name',
      label: 'Member',
      render: (item) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            overflow: 'hidden',
            backgroundColor: 'var(--ag-bg-surface-elevated)',
            border: '1px solid var(--ag-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.85rem',
            color: 'var(--ag-primary-text)',
            fontWeight: 700,
          }}>
            {item.photo_url ? (
              <img src={item.photo_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              item.name.charAt(0)
            )}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #19372A)' }}>{item.name}</div>
            <span style={{ color: 'var(--ag-text-muted)', fontSize: '0.75rem' }}>{item.role}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'type',
      label: 'Organization Division',
      render: (item) => <Badge text={item.type.replace('_', ' ')} />,
    },
    {
      key: 'sort_order',
      label: 'Order',
      width: '80px',
      render: (item) => `#${item.sort_order || 1}`,
    },
    {
      key: 'is_active',
      label: 'Status',
      width: '100px',
      render: (item) => <Badge status={item.is_active ? 'active' : 'inactive'} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      width: '120px',
      align: 'right',
      render: (item) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
          {hasPermission('team.manage') && (
            <>
              <button
                onClick={() => openEditModal(item)}
                className="ag-btn-ghost"
                style={{ padding: 6, borderRadius: 4 }}
                title="Edit Member"
              >
                <Edit2 size={15} />
              </button>
              <button
                onClick={() => setMemberToDelete(item)}
                className="ag-btn-ghost"
                style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
                title="Delete Member"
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
          <h1 className="ag-h1">Leadership, Auditors & Advisors</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Manage the executive team, committee heads, technical auditors, and scientific advisory board.
          </p>
        </div>

        {hasPermission('team.manage') && (
          <Button variant="primary" icon={<Plus size={16} />} onClick={openAddModal}>
            Add Member
          </Button>
        )}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        isLoading={isLoading}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Filter team..."
        emptyTitle="No team members registered"
        emptyMessage="Add leaders and validators to your team roster."
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMember ? 'Edit Team Member' : 'Add Team Member'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave} isLoading={isSaving}>
              Save Member
            </Button>
          </>
        }
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <Input
              label="Professional Role / Title"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              placeholder="e.g. Chief Sustainability Officer"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Select
              label="Division / Type"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              options={[
                { value: 'leadership', label: 'Executive Leadership' },
                { value: 'committee_head', label: 'Committee Head' },
                { value: 'auditor', label: 'Technical Carbon Auditor' },
                { value: 'advisor', label: 'Scientific Advisor' },
              ]}
            />
            <Input
              label="LinkedIn Profile URL"
              value={form.linkedin_url}
              onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
              placeholder="https://linkedin.com/in/..."
            />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
            <Input
              label="Profile Photo URL"
              value={form.photo_url}
              onChange={(e) => setForm({ ...form, photo_url: e.target.value })}
              style={{ flex: 1, margin: 0 }}
            />
            <Button variant="secondary" onClick={() => setIsMediaPickerOpen(true)} icon={<ImageIcon size={14} />}>
              Browse
            </Button>
          </div>

          <Textarea
            label="Biography"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            rows={3}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Sort Order"
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value, 10) || 1 })}
            />
            <Select
              label="Active Status"
              value={form.is_active}
              onChange={(e) => setForm({ ...form, is_active: parseInt(e.target.value, 10) })}
              options={[
                { value: 1, label: 'Active (Visible publicly)' },
                { value: 0, label: 'Inactive (Hidden)' },
              ]}
            />
          </div>
        </form>
      </Modal>

      <MediaPickerModal
        isOpen={isMediaPickerOpen}
        onClose={() => setIsMediaPickerOpen(false)}
        onSelect={(url) => setForm({ ...form, photo_url: url })}
      />

      <ConfirmDialog
        isOpen={!!memberToDelete}
        onClose={() => setMemberToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Remove Team Member"
        message={`Are you sure you want to remove "${memberToDelete?.name}"?`}
      />
    </div>
  );
}
