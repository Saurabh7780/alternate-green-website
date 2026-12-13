import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import Button from '../../components/common/Button';
import Input from '../../components/form/Input';
import Textarea from '../../components/form/Textarea';
import Modal from '../../components/common/Modal';
import { LoadingScreen } from '../../components/common/LoadingSpinner';
import { Save, Plus, Globe, Mail, Phone, MapPin, Share2, Shield } from 'lucide-react';

export default function SettingsPage() {
  const [settings, setSettings] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');
  const [newType, setNewType] = useState('string');
  const [isPublic, setIsPublic] = useState(1);

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchSettings = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/settings');
      setSettings(res?.data || {});
    } catch (err) {
      showError(err.message || 'Failed to load site settings');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const handleChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveAll = async (e) => {
    e?.preventDefault();
    setIsSaving(true);
    try {
      await api.put('/api/v1/admin/settings', { settings });
      showSuccess('All system configurations updated.');
    } catch (err) {
      showError(err.message || 'Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddCustomSetting = async (e) => {
    e.preventDefault();
    if (!newKey) return;
    try {
      await api.post('/api/v1/admin/settings', {
        key: newKey,
        value: newValue,
        type: newType,
        is_public: isPublic,
      });
      showSuccess(`Setting "${newKey}" created.`);
      setIsModalOpen(false);
      setNewKey('');
      setNewValue('');
      fetchSettings();
    } catch (err) {
      showError(err.message || 'Failed to create setting');
    }
  };

  if (isLoading) {
    return <LoadingScreen message="Loading system settings and dictionaries..." />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: 1000, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="ag-h1">Platform & Site Settings</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Global configurations controlling organization metadata, contact endpoints, and social channels.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {hasPermission('settings.manage') && (
            <>
              <Button
                variant="secondary"
                size="sm"
                icon={<Plus size={15} />}
                onClick={() => setIsModalOpen(true)}
              >
                Add Setting Key
              </Button>
              <Button
                variant="primary"
                onClick={handleSaveAll}
                isLoading={isSaving}
                icon={<Save size={15} />}
              >
                Save All Changes
              </Button>
            </>
          )}
        </div>
      </div>

      <form onSubmit={handleSaveAll} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Section 1: General Organization Info */}
        <div className="ag-card">
          <div className="ag-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Globe size={18} color="var(--ag-primary)" />
              <h3 className="ag-h3">Organization Identity</h3>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            <Input
              label="Platform Legal Name"
              value={settings.site_name || ''}
              onChange={(e) => handleChange('site_name', e.target.value)}
              placeholder="Alternate Green"
            />

            <Input
              label="Contact Email Address"
              value={settings.contact_email || ''}
              onChange={(e) => handleChange('contact_email', e.target.value)}
              placeholder="contact@alternategreen.com"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            <Input
              label="Official Contact Phone"
              value={settings.contact_phone || ''}
              onChange={(e) => handleChange('contact_phone', e.target.value)}
              placeholder="+91 11 4000 5000"
            />

            <Input
              label="Corporate Headquarters Address"
              value={settings.office_address || ''}
              onChange={(e) => handleChange('office_address', e.target.value)}
              placeholder="Aerocity, New Delhi, India"
            />
          </div>
        </div>

        {/* Section 2: Social Media & Channels */}
        <div className="ag-card">
          <div className="ag-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Share2 size={18} color="var(--ag-primary)" />
              <h3 className="ag-h3">Social & Professional Channels</h3>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            <Input
              label="LinkedIn Organization Profile"
              value={settings.social_linkedin || ''}
              onChange={(e) => handleChange('social_linkedin', e.target.value)}
              placeholder="https://linkedin.com/company/alternategreen"
            />

            <Input
              label="Twitter / X Handle or URL"
              value={settings.social_twitter || ''}
              onChange={(e) => handleChange('social_twitter', e.target.value)}
              placeholder="https://x.com/alternategreen"
            />
          </div>
        </div>

        {/* Section 3: Additional Public Custom Settings */}
        <div className="ag-card">
          <div className="ag-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={18} color="var(--ag-primary)" />
              <h3 className="ag-h3">Custom Parameters & Metrics</h3>
            </div>
          </div>

          {Object.keys(settings)
            .filter((k) => !['site_name', 'contact_email', 'contact_phone', 'office_address', 'social_linkedin', 'social_twitter'].includes(k))
            .map((key) => (
              <Input
                key={key}
                label={key.replace(/_/g, ' ').toUpperCase()}
                value={settings[key] || ''}
                onChange={(e) => handleChange(key, e.target.value)}
              />
            ))}
        </div>
      </form>

      {/* Add Custom Setting Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Custom Setting"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddCustomSetting}>
              Register Setting
            </Button>
          </>
        }
      >
        <form onSubmit={handleAddCustomSetting} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <Input
            label="Setting Key Identifier"
            value={newKey}
            onChange={(e) => setNewKey(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
            placeholder="e.g. banner_notice_text"
            required
            helpText="Lowercase alphanumeric with underscores."
          />

          <Textarea
            label="Initial Setting Value"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            rows={2}
          />
        </form>
      </Modal>
    </div>
  );
}
