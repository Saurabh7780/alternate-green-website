import React, { useState, useEffect } from 'react';
import { api } from '../../api/client';
import Modal from '../common/Modal';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import EmptyState from '../common/EmptyState';
import { UploadCloud, Search, Check, Image as ImageIcon } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export default function MediaPickerModal({ isOpen, onClose, onSelect, title = 'Select Media Asset' }) {
  const [mediaList, setMediaList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const { showSuccess, showError } = useNotification();

  const fetchMedia = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/media');
      setMediaList(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to load media');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchMedia();
      setSelectedItem(null);
    }
  }, [isOpen]);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('alt_text', file.name.replace(/\.[^/.]+$/, ''));

    setIsUploading(true);
    try {
      const res = await api.upload('/api/v1/admin/media', formData);
      showSuccess('Asset uploaded successfully');
      await fetchMedia();
      if (res?.data?.file_path) {
        setSelectedItem(res.data);
      }
    } catch (err) {
      showError(err.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const filtered = mediaList.filter((m) =>
    (m.filename || '').toLowerCase().includes(search.toLowerCase()) ||
    (m.alt_text || '').toLowerCase().includes(search.toLowerCase())
  );

  const handleConfirm = () => {
    if (selectedItem) {
      onSelect(selectedItem.file_path, selectedItem);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" disabled={!selectedItem} onClick={handleConfirm} icon={<Check size={16} />}>
            Use Selected Image
          </Button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Upload & Search Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: 260 }}>
            <Search size={15} color="var(--ag-text-dim)" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search uploaded files..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ag-input"
              style={{ paddingLeft: '2rem', height: 36, fontSize: '0.8125rem' }}
            />
          </div>

          <label className="ag-btn ag-btn-secondary ag-btn-sm" style={{ cursor: 'pointer', margin: 0 }}>
            <UploadCloud size={16} />
            <span>{isUploading ? 'Uploading...' : 'Upload New File'}</span>
            <input
              type="file"
              accept="image/png, image/jpeg, image/webp, image/svg+xml"
              onChange={handleFileUpload}
              disabled={isUploading}
              style={{ display: 'none' }}
            />
          </label>
        </div>

        {/* Media Grid */}
        <div style={{ minHeight: 280, maxHeight: 420, overflowY: 'auto' }}>
          {isLoading ? (
            <div style={{ padding: '3rem 0', textAlign: 'center' }}>
              <LoadingSpinner text="Fetching media items..." />
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={<ImageIcon size={24} />}
              title="No media assets"
              message="Upload photos, diagrams, or icons to use in your articles and pages."
            />
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
              gap: '0.75rem',
            }}>
              {filtered.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    style={{
                      border: '2px solid',
                      borderColor: isSelected ? 'var(--ag-primary)' : 'var(--ag-border)',
                      borderRadius: 'var(--ag-radius-sm)',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      backgroundColor: 'var(--ag-bg-surface-elevated)',
                      position: 'relative',
                      transition: 'all 0.15s ease',
                      boxShadow: isSelected ? '0 0 10px rgba(16, 185, 129, 0.3)' : 'none',
                    }}
                  >
                    <div style={{ height: 100, backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                      <img
                        src={item.file_path}
                        alt={item.alt_text || item.filename}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                    <div style={{ padding: '4px 6px', fontSize: '0.7rem', color: 'var(--ag-text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.filename}
                    </div>
                    {isSelected && (
                      <div style={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        backgroundColor: 'var(--ag-primary)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
