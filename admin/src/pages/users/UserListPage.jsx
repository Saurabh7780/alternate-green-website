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
import Select from '../../components/form/Select';
import { Plus, Edit2, Trash2, Key, ShieldCheck } from 'lucide-react';

export default function UserListPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modals State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [resettingUser, setResettingUser] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);

  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Forms
  const [addForm, setAddForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'editor',
    status: 'active',
  });

  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    role: 'editor',
    status: 'active',
  });

  const [newPassword, setNewPassword] = useState('');

  const { user: currentUser, hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/users');
      setUsers(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch users');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await api.post('/api/v1/admin/users', addForm);
      showSuccess(`Administrator "${addForm.name}" created.`);
      setIsAddModalOpen(false);
      setAddForm({ name: '', email: '', password: '', role: 'editor', status: 'active' });
      fetchUsers();
    } catch (err) {
      showError(err.message || 'Failed to create administrator');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editingUser) return;

    setIsSaving(true);
    try {
      await api.put(`/api/v1/admin/users/${editingUser.id}`, editForm);
      showSuccess('User account updated.');
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      showError(err.message || 'Failed to update user account');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordResetSubmit = async (e) => {
    e.preventDefault();
    if (!resettingUser || !newPassword) return;

    setIsSaving(true);
    try {
      await api.patch(`/api/v1/admin/users/${resettingUser.id}/password`, { password: newPassword });
      showSuccess(`Password reset for ${resettingUser.name}.`);
      setResettingUser(null);
      setNewPassword('');
    } catch (err) {
      showError(err.message || 'Failed to reset password');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!userToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/users/${userToDelete.id}`);
      showSuccess('Administrator account deleted.');
      setUserToDelete(null);
      fetchUsers();
    } catch (err) {
      showError(err.message || 'Failed to delete user');
    } finally {
      setIsDeleting(false);
    }
  };

  const openEdit = (u) => {
    setEditingUser(u);
    setEditForm({
      name: u.name || '',
      email: u.email || '',
      role: u.role || 'editor',
      status: u.status || 'active',
    });
  };

  const filtered = users.filter((u) =>
    (u.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (u.email || '').toLowerCase().includes(search.toLowerCase()) ||
    (u.role || '').toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      key: 'name',
      label: 'Administrator',
      render: (item) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="ag-avatar">
            {item.name ? item.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #19372A)' }}>
              {item.name}
              {currentUser?.id === item.id && (
                <span style={{ marginLeft: 6, fontSize: '0.7rem', color: '#10b981', fontWeight: 700 }}>
                  (You)
                </span>
              )}
            </div>
            <span style={{ color: 'var(--ag-text-muted)', fontSize: '0.75rem' }}>{item.email}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Security Role',
      render: (item) => <Badge status={item.role} />,
    },
    {
      key: 'status',
      label: 'Status',
      width: '100px',
      render: (item) => <Badge status={item.status} />,
    },
    {
      key: 'last_login',
      label: 'Last Session Activity',
      render: (item) => item.last_login_at || 'Never',
    },
    {
      key: 'actions',
      label: 'Actions',
      width: '140px',
      align: 'right',
      render: (item) => {
        const isSelf = currentUser?.id === item.id;
        return (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
            {hasPermission('users.manage') && (
              <>
                <button
                  onClick={() => openEdit(item)}
                  className="ag-btn-ghost"
                  style={{ padding: 6, borderRadius: 4 }}
                  title="Edit Account"
                >
                  <Edit2 size={15} />
                </button>

                <button
                  onClick={() => setResettingUser(item)}
                  className="ag-btn-ghost"
                  style={{ padding: 6, borderRadius: 4, color: '#38bdf8' }}
                  title="Reset Password"
                >
                  <Key size={15} />
                </button>

                <button
                  onClick={() => setUserToDelete(item)}
                  disabled={isSelf}
                  className="ag-btn-ghost"
                  style={{ padding: 6, borderRadius: 4, color: isSelf ? 'var(--ag-text-dim)' : '#ef4444' }}
                  title={isSelf ? 'Cannot delete your own account' : 'Delete Account'}
                >
                  <Trash2 size={15} />
                </button>
              </>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="ag-h1">Administrator Accounts & Access Control</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Manage staff accounts, assign granular role-based privileges, and safeguard security controls.
          </p>
        </div>

        {hasPermission('users.manage') && (
          <Button variant="primary" icon={<Plus size={16} />} onClick={() => setIsAddModalOpen(true)}>
            Add Administrator
          </Button>
        )}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        isLoading={isLoading}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Filter administrators..."
        emptyTitle="No administrator records"
        emptyMessage="Add staff accounts to grant platform access."
      />

      {/* Add User Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Provision New Administrator"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddSubmit} isLoading={isSaving}>
              Create Account
            </Button>
          </>
        }
      >
        <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <Input
            label="Full Name"
            value={addForm.name}
            onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
            placeholder="e.g. Jane Editor"
            required
          />

          <Input
            label="Corporate Email Address"
            type="email"
            value={addForm.email}
            onChange={(e) => setAddForm({ ...addForm, email: e.target.value })}
            placeholder="editor@alternategreen.com"
            required
          />

          <Input
            label="Initial Password"
            type="password"
            value={addForm.password}
            onChange={(e) => setAddForm({ ...addForm, password: e.target.value })}
            placeholder="Minimum 8 characters"
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Select
              label="RBAC Role"
              value={addForm.role}
              onChange={(e) => setAddForm({ ...addForm, role: e.target.value })}
              options={[
                { value: 'super_admin', label: 'Super Admin (Full system access)' },
                { value: 'editor', label: 'Editor (Content, pages & media)' },
                { value: 'careers_manager', label: 'Careers Manager (Jobs & candidates)' },
              ]}
            />

            <Select
              label="Account Status"
              value={addForm.status}
              onChange={(e) => setAddForm({ ...addForm, status: e.target.value })}
              options={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive / Suspended' },
              ]}
            />
          </div>
        </form>
      </Modal>

      {/* Edit User Modal */}
      <Modal
        isOpen={!!editingUser}
        onClose={() => setEditingUser(null)}
        title="Edit Administrator Account"
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditingUser(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleEditSubmit} isLoading={isSaving}>
              Save Changes
            </Button>
          </>
        }
      >
        <form onSubmit={handleEditSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <Input
            label="Full Name"
            value={editForm.name}
            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
            required
          />

          <Input
            label="Corporate Email Address"
            type="email"
            value={editForm.email}
            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Select
              label="RBAC Role"
              value={editForm.role}
              onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
              options={[
                { value: 'super_admin', label: 'Super Admin' },
                { value: 'editor', label: 'Editor' },
                { value: 'careers_manager', label: 'Careers Manager' },
              ]}
            />

            <Select
              label="Account Status"
              value={editForm.status}
              onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
              options={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
              ]}
            />
          </div>
        </form>
      </Modal>

      {/* Password Reset Modal */}
      <Modal
        isOpen={!!resettingUser}
        onClose={() => {
          setResettingUser(null);
          setNewPassword('');
        }}
        title={`Reset Password: ${resettingUser?.name}`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setResettingUser(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handlePasswordResetSubmit} isLoading={isSaving}>
              Set New Password
            </Button>
          </>
        }
      >
        <form onSubmit={handlePasswordResetSubmit}>
          <Input
            label="New Administrator Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter secure new password..."
            required
          />
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!userToDelete}
        onClose={() => setUserToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Revoke Administrator Account"
        message={`Are you sure you want to delete administrator account "${userToDelete?.name}" (${userToDelete?.email})?`}
      />
    </div>
  );
}
