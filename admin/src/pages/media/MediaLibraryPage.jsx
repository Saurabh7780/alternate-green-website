import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Input from '../../components/form/Input';
import {
  UploadCloud,
  Search,
  Trash2,
  Edit2,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Check,
  Grid,
  List as ListIcon,
} from 'lucide-react';

export default function MediaLibraryPage() {
  const [mediaList, setMediaList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const [activeMedia, setActiveMedia] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editAltText, setEditAltText] = useState('');
  const [mediaToDelete, setMediaToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchMedia = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/media');
      setMediaList(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch media assets');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchMedia();
  }, [fetchMedia]);

  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);
        formData.append('alt_text', file.name.replace(/\.[^/.]+$/, ''));
        await api.upload('/api/v1/admin/media', formData);
      }
      showSuccess(`Successfully uploaded ${files.length} asset(s).`);
      fetchMedia();
    } catch (err) {
      showError(err.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const openEditModal = (item) => {
    setActiveMedia(item);
    setEditAltText(item.alt_text || '');
    setIsEditModalOpen(true);
  };

  const handleUpdateAltText = async () => {
    if (!activeMedia) return;
    try {
      await api.put(`/api/v1/admin/media/${activeMedia.id}`, { alt_text: editAltText });
      showSuccess('Asset metadata updated.');
      setIsEditModalOpen(false);
      fetchMedia();
    } catch (err) {
      showError(err.message || 'Failed to update metadata');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!mediaToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/media/${mediaToDelete.id}`);
      showSuccess('Media asset and physical file deleted.');
      setMediaToDelete(null);
      fetchMedia();
    } catch (err) {
      showError(err.message || 'Failed to delete media asset');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCopyUrl = (item) => {
    navigator.clipboard.writeText(item.file_path);
    setCopiedId(item.id);
    showSuccess('Asset URL copied to clipboard.');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filtered = mediaList.filter((m) =>
    (m.filename || '').toLowerCase().includes(search.toLowerCase()) ||
    (m.alt_text || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="ag-h1">Media Asset Library</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Central repository for diagrams, project imagery, logos, and verification documents.
          </p>
        </div>

        {hasPermission('media.write') && (
          <label className="ag-btn ag-btn-primary" style={{ cursor: 'pointer', margin: 0 }}>
            <UploadCloud size={16} />
            <span>{isUploading ? 'Uploading Assets...' : 'Upload Media Files'}</span>
            <input
              type="file"
              multiple
              accept="image/png, image/jpeg, image/webp, image/svg+xml, application/pdf"
              onChange={handleFileUpload}
              disabled={isUploading}
              style={{ display: 'none' }}
            />
          </label>
        )}
      </div>

      {/* Toolbar: Search & View Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: 280 }}>
          <Search size={15} color="var(--ag-text-dim)" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search assets by filename or alt text..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ag-input"
            style={{ paddingLeft: '2rem', height: 36, fontSize: '0.8125rem' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`ag-btn ${viewMode === 'grid' ? 'ag-btn-secondary' : 'ag-btn-ghost'} ag-btn-sm`}
            title="Grid View"
          >
            <Grid size={15} />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`ag-btn ${viewMode === 'list' ? 'ag-btn-secondary' : 'ag-btn-ghost'} ag-btn-sm`}
            title="List View"
          >
            <ListIcon size={15} />
          </button>
        </div>
      </div>

      {/* Media Content */}
      {isLoading ? (
        <div style={{ padding: '4rem 0', textAlign: 'center' }}>
          <LoadingSpinner text="Loading media repository..." />
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<ImageIcon size={24} />}
          title="Media library is empty"
          message="Upload photos, project galleries, or PDFs to make them available across the platform."
        />
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1rem',
        }}>
          {filtered.map((item) => (
            <div
              key={item.id}
              className="ag-card ag-card-hover"
              style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{
                height: 140,
                backgroundColor: '#050a09',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative',
              }}>
                <img
                  src={item.file_path}
                  alt={item.alt_text || item.filename}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>

              <div style={{ padding: '0.75rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #19372A)', fontSize: '0.8125rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.filename}
                  </div>
                  <div style={{ color: 'var(--ag-text-secondary, #65776A)', fontSize: '0.7rem', marginTop: 2 }}>
                    {item.mime_type} &bull; {(item.file_size ? `${Math.round(item.file_size / 1024)} KB` : '—')}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid var(--ag-border)' }}>
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(item)}
                    className="ag-btn-ghost"
                    style={{ padding: 4, borderRadius: 4, color: copiedId === item.id ? '#10b981' : 'var(--ag-text-muted)' }}
                    title="Copy Image URL"
                  >
                    {copiedId === item.id ? <Check size={14} /> : <Copy size={14} />}
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {hasPermission('media.write') && (
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="ag-btn-ghost"
                        style={{ padding: 4, borderRadius: 4 }}
                        title="Edit Alt Text"
                      >
                        <Edit2 size={14} />
                      </button>
                    )}

                    {hasPermission('media.delete') && (
                      <button
                        type="button"
                        onClick={() => setMediaToDelete(item)}
                        className="ag-btn-ghost"
                        style={{ padding: 4, borderRadius: 4, color: '#ef4444' }}
                        title="Delete File"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="ag-table-container">
          <table className="ag-table">
            <thead>
              <tr>
                <th style={{ width: 60 }}>Preview</th>
                <th>Filename</th>
                <th>Alt Text</th>
                <th>Size</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div style={{ width: 40, height: 40, borderRadius: 6, overflow: 'hidden', backgroundColor: '#000' }}>
                      <img src={item.file_path} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #19372A)' }}>{item.filename}</div>
                    <span className="ag-mono" style={{ fontSize: '0.7rem', color: 'var(--ag-text-muted, #849387)' }}>
                      {item.file_path}
                    </span>
                  </td>
                  <td>{item.alt_text || '—'}</td>
                  <td>{item.file_size ? `${Math.round(item.file_size / 1024)} KB` : '—'}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
                      <button
                        onClick={() => handleCopyUrl(item)}
                        className="ag-btn-ghost"
                        style={{ padding: 6, borderRadius: 4 }}
                        title="Copy URL"
                      >
                        <Copy size={14} />
                      </button>
                      <button
                        onClick={() => openEditModal(item)}
                        className="ag-btn-ghost"
                        style={{ padding: 6, borderRadius: 4 }}
                        title="Edit Metadata"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => setMediaToDelete(item)}
                        className="ag-btn-ghost"
                        style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
                        title="Delete File"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Alt Text Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Asset Metadata"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleUpdateAltText}>
              Save Metadata
            </Button>
          </>
        }
      >
        {activeMedia && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ textAlign: 'center', backgroundColor: '#000', borderRadius: 8, padding: '1rem' }}>
              <img
                src={activeMedia.file_path}
                alt=""
                style={{ maxHeight: 200, maxWidth: '100%', objectFit: 'contain' }}
              />
            </div>
            <Input
              label="Accessibility Alt Text"
              value={editAltText}
              onChange={(e) => setEditAltText(e.target.value)}
              placeholder="Descriptive image explanation for screen readers..."
              helpText="Used for SEO and screen-reader accessibility."
            />
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!mediaToDelete}
        onClose={() => setMediaToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Delete Media Asset"
        message={`Are you sure you want to delete "${mediaToDelete?.filename}"? This will physically unlink the file from disk storage.`}
      />
    </div>
  );
}
