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
import { Plus, Edit2, Trash2, ArrowUp, ArrowDown } from 'lucide-react';

export default function NavigationListPage() {
  const [activeLocation, setActiveLocation] = useState('header'); // 'header' | 'footer_quick' | 'footer_legal'
  const [navItems, setNavItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [form, setForm] = useState({
    label: '',
    url: '',
    menu_location: 'header',
    target: '_self',
    sort_order: 1,
    is_active: 1,
  });

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchNavigation = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get(`/api/v1/admin/navigation?menu_location=${activeLocation}`);
      setNavItems(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch navigation items');
    } finally {
      setIsLoading(false);
    }
  }, [activeLocation, showError]);

  useEffect(() => {
    fetchNavigation();
  }, [fetchNavigation]);

  const openAddModal = () => {
    setEditingItem(null);
    setForm({
      label: '',
      url: '/',
      menu_location: activeLocation,
      target: '_self',
      sort_order: navItems.length + 1,
      is_active: 1,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setForm({
      label: item.label || '',
      url: item.url || '',
      menu_location: item.menu_location || activeLocation,
      target: item.target || '_self',
      sort_order: item.sort_order || 1,
      is_active: item.is_active ?? 1,
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editingItem) {
        await api.put(`/api/v1/admin/navigation/${editingItem.id}`, form);
        showSuccess('Navigation link updated.');
      } else {
        await api.post('/api/v1/admin/navigation', form);
        showSuccess('Navigation link created.');
      }
      setIsModalOpen(false);
      fetchNavigation();
    } catch (err) {
      showError(err.message || 'Failed to save navigation link');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/navigation/${itemToDelete.id}`);
      showSuccess('Navigation link deleted.');
      setItemToDelete(null);
      fetchNavigation();
    } catch (err) {
      showError(err.message || 'Failed to delete link');
    } finally {
      setIsDeleting(false);
    }
  };

  const columns = [
    {
      key: 'sort_order',
      label: 'Order',
      width: '70px',
      render: (item) => `#${item.sort_order}`,
    },
    {
      key: 'label',
      label: 'Menu Label',
      render: (item) => <strong style={{ color: 'var(--ag-text-primary, #19372A)' }}>{item.label}</strong>,
    },
    {
      key: 'url',
      label: 'Destination URL',
      render: (item) => (
        <span className="ag-mono" style={{ color: 'var(--ag-forest-green, #164B35)' }}>
          {item.url}
        </span>
      ),
    },
    {
      key: 'target',
      label: 'Window Target',
      width: '120px',
      render: (item) => item.target || '_self',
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
          {hasPermission('navigation.manage') && (
            <>
              <button
                onClick={() => openEditModal(item)}
                className="ag-btn-ghost"
                style={{ padding: 6, borderRadius: 4 }}
                title="Edit Link"
              >
                <Edit2 size={15} />
              </button>
              <button
                onClick={() => setItemToDelete(item)}
                className="ag-btn-ghost"
                style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
                title="Delete Link"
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
          <h1 className="ag-h1">Website Menus & Navigation</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Manage header dropdowns, footer quick links, and regulatory legal compliance routes.
          </p>
        </div>

        {hasPermission('navigation.manage') && (
          <Button variant="primary" icon={<Plus size={16} />} onClick={openAddModal}>
            Add Menu Item
          </Button>
        )}
      </div>

      {/* Location Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--ag-border)', paddingBottom: '0.75rem' }}>
        {[
          { key: 'header', label: 'Primary Header Menu' },
          { key: 'footer_quick', label: 'Footer Quick Links' },
          { key: 'footer_legal', label: 'Footer Legal & Policy' },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveLocation(tab.key)}
            className={`ag-btn ${activeLocation === tab.key ? 'ag-btn-primary' : 'ag-btn-secondary'} ag-btn-sm`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <DataTable
        columns={columns}
        data={navItems}
        isLoading={isLoading}
        emptyTitle="No menu items in this location"
        emptyMessage="Add items to populate links in this navigation menu."
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Navigation Item' : 'Add Navigation Item'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave} isLoading={isSaving}>
              Save Item
            </Button>
          </>
        }
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <Input
            label="Display Label"
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            placeholder="e.g. Services"
            required
          />

          <Input
            label="Target URL"
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            placeholder="/services or https://..."
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <Select
              label="Menu Location"
              value={form.menu_location}
              onChange={(e) => setForm({ ...form, menu_location: e.target.value })}
              options={[
                { value: 'header', label: 'Primary Header' },
                { value: 'footer_quick', label: 'Footer Quick' },
                { value: 'footer_legal', label: 'Footer Legal' },
              ]}
            />

            <Select
              label="Open Target"
              value={form.target}
              onChange={(e) => setForm({ ...form, target: e.target.value })}
              options={[
                { value: '_self', label: 'Same Window (_self)' },
                { value: '_blank', label: 'New Tab (_blank)' },
              ]}
            />

            <Input
              label="Order"
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value, 10) || 1 })}
            />
          </div>

          <Select
            label="Active Status"
            value={form.is_active}
            onChange={(e) => setForm({ ...form, is_active: parseInt(e.target.value, 10) })}
            options={[
              { value: 1, label: 'Active (Visible)' },
              { value: 0, label: 'Inactive (Hidden)' },
            ]}
          />
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Delete Navigation Link"
        message={`Are you sure you want to remove "${itemToDelete?.label}" from the menu?`}
      />
    </div>
  );
}
