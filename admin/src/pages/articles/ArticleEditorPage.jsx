import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import Input from '../../components/form/Input';
import Textarea from '../../components/form/Textarea';
import RichTextEditor from '../../components/form/RichTextEditor';
import Switch from '../../components/form/Switch';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import LoadingSpinner, { LoadingScreen } from '../../components/common/LoadingSpinner';
import MediaPickerModal from '../../components/media/MediaPickerModal';
import {
  ArrowLeft,
  Save,
  Eye,
  Image as ImageIcon,
  Check,
  Calendar,
  Sparkles,
  History,
  Link2,
  Globe,
  Search,
  AlertTriangle,
  CheckCircle,
  Clock,
  RotateCcw,
} from 'lucide-react';

export default function ArticleEditorPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  // Form State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [metaCanonical, setMetaCanonical] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');
  const [isPublished, setIsPublished] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Auxiliary State
  const [availableCategories, setAvailableCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Revisions & Link Checks State
  const [isRevisionsOpen, setIsRevisionsOpen] = useState(false);
  const [revisions, setRevisions] = useState([]);
  const [isLoadingRevisions, setIsLoadingRevisions] = useState(false);
  const [isRollingBack, setIsRollingBack] = useState(false);
  const [isLinkChecking, setIsLinkChecking] = useState(false);
  const [linkCheckResult, setLinkCheckResult] = useState(null);

  // Auto-slug generation from title
  const handleTitleChange = (val) => {
    setTitle(val);
    if (!isEditing || !slug) {
      const generated = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-');
      setSlug(generated);
    }
  };

  // Fetch initial data
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await api.get('/api/v1/categories');
        setAvailableCategories(res?.data || []);
      } catch {
        setAvailableCategories([]);
      }
    };

    const loadArticle = async () => {
      if (!isEditing) return;
      setIsLoading(true);
      try {
        const res = await api.get(`/api/v1/admin/articles/${id}`);
        const data = res?.data;
        if (data) {
          setTitle(data.title || '');
          setSlug(data.slug || '');
          setExcerpt(data.excerpt || '');
          setContent(data.body || data.content || '');
          setAuthorName(data.author_name || '');
          setFeaturedImage(data.cover_image_url || data.featured_image || '');
          setMetaTitle(data.seo_title || data.meta_title || '');
          setMetaDescription(data.seo_description || data.meta_description || '');
          setMetaCanonical(data.meta_canonical || '');
          setScheduledAt(data.scheduled_at ? data.scheduled_at.substring(0, 16) : '');
          setIsPublished(data.status === 'published');
          // Category IDs
          if (Array.isArray(data.categories)) {
            setSelectedCategories(data.categories.map((c) => (typeof c === 'object' ? c.id : c)));
          } else if (data.category_id) {
            setSelectedCategories([Number(data.category_id)]);
          }
        }
      } catch (err) {
        showError(err.message || 'Failed to load article');
        navigate('/admin/articles');
      } finally {
        setIsLoading(false);
      }
    };

    loadCategories();
    loadArticle();
  }, [id, isEditing, navigate, showError]);

  const toggleCategory = (catId) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((i) => i !== catId) : [...prev, catId]
    );
  };

  const fetchRevisions = async () => {
    if (!id) return;
    setIsLoadingRevisions(true);
    try {
      const res = await api.get(`/api/v1/admin/articles/${id}/revisions`);
      if (res?.data?.items) {
        setRevisions(res.data.items);
      }
    } catch (err) {
      showError(err.message || 'Failed to load revision snapshots.');
    } finally {
      setIsLoadingRevisions(false);
    }
  };

  const handleRollback = async (revId) => {
    if (!window.confirm('Restore this revision? Your current editor state will be safely snapshotted before rollback.')) return;
    setIsRollingBack(true);
    try {
      const res = await api.post(`/api/v1/admin/articles/${id}/revisions/${revId}/rollback`);
      showSuccess(res?.data?.message || 'Article successfully restored.');
      if (res?.data?.article) {
        const art = res.data.article;
        setTitle(art.title || '');
        setSlug(art.slug || '');
        setExcerpt(art.excerpt || '');
        setContent(art.body || art.content || '');
        setAuthorName(art.author_name || '');
        setFeaturedImage(art.cover_image_url || art.featured_image || '');
        setMetaTitle(art.seo_title || art.meta_title || '');
        setMetaDescription(art.seo_description || art.meta_description || '');
      }
      setIsRevisionsOpen(false);
      fetchRevisions();
    } catch (err) {
      showError(err.message || 'Failed to rollback article.');
    } finally {
      setIsRollingBack(false);
    }
  };

  const handleCheckLinks = async () => {
    if (!id) {
      showError('Please save the article before testing links.');
      return;
    }
    setIsLinkChecking(true);
    try {
      const res = await api.post(`/api/v1/admin/articles/${id}/check-links`);
      if (res?.data) {
        setLinkCheckResult(res.data);
        const missing = (res.data.links || []).filter((l) => l.status === 'missing_asset');
        if (missing.length > 0) {
          showError(`Link check completed: ${missing.length} missing asset reference(s) detected.`);
        } else {
          showSuccess(`Link health verified: All ${res.data.total_links || 0} link references are healthy.`);
        }
      }
    } catch (err) {
      showError(err.message || 'Link health check failed.');
    } finally {
      setIsLinkChecking(false);
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setFieldErrors({});

    const payload = {
      title,
      slug,
      excerpt,
      content,
      body: content,
      author_name: authorName,
      featured_image: featuredImage,
      cover_image_url: featuredImage,
      meta_title: metaTitle,
      seo_title: metaTitle,
      meta_description: metaDescription,
      seo_description: metaDescription,
      meta_canonical: metaCanonical,
      scheduled_at: scheduledAt || null,
      status: isPublished ? 'published' : 'draft',
      category_ids: selectedCategories,
    };

    setIsSaving(true);
    try {
      if (isEditing) {
        await api.put(`/api/v1/admin/articles/${id}`, payload);
        showSuccess('Article updated and revision snapshotted.');
      } else {
        const res = await api.post('/api/v1/admin/articles', payload);
        showSuccess('Article published successfully.');
        if (res?.data?.id) {
          navigate(`/admin/articles/${res.data.id}/edit`, { replace: true });
        } else {
          navigate('/admin/articles');
        }
      }
    } catch (err) {
      if (err.fields) {
        setFieldErrors(err.fields);
      }
      showError(err.message || 'Validation failed. Please review the errors.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen message="Loading article for editing..." />;
  }

  // Google Snippet Preview Values
  const serpTitle = metaTitle || title || 'Article Title';
  const serpDesc = metaDescription || excerpt || 'Read this corporate publication and carbon assurance update on the Alternate Green official portal.';
  const serpUrl = `https://alternategreen.com/insights/${slug || 'article-slug'}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: 1240, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Link to="/admin/articles" className="ag-btn ag-btn-secondary ag-btn-sm">
            <ArrowLeft size={16} />
            <span>Articles</span>
          </Link>
          <div>
            <h1 className="ag-h1" style={{ fontSize: '1.5rem', margin: 0 }}>
              {isEditing ? 'Edit Article' : 'Compose New Article'}
            </h1>
            {isEditing && (
              <span style={{ fontSize: '0.75rem', color: 'var(--ag-text-muted)' }}>
                Article #{id} • Slug: /{slug}
              </span>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          {isEditing && (
            <>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleCheckLinks}
                isLoading={isLinkChecking}
                icon={<Link2 size={14} />}
                title="Verify internal links and asset references"
              >
                Check Links
              </Button>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setIsRevisionsOpen(true);
                  fetchRevisions();
                }}
                icon={<History size={14} />}
                title="View version snapshots and rollback"
              >
                Revisions
              </Button>
            </>
          )}

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsPreviewOpen(true)}
            icon={<Eye size={14} />}
          >
            Draft Preview
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleSubmit}
            isLoading={isSaving}
            icon={<Save size={14} />}
          >
            {isPublished ? 'Publish Changes' : 'Save Draft'}
          </Button>
        </div>
      </div>

      {/* Broken Link Warning Banner */}
      {linkCheckResult && linkCheckResult.links?.some((l) => l.status === 'missing_asset') && (
        <div
          style={{
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.35)',
            color: '#ef4444',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--ag-radius-sm)',
            fontSize: '0.82rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={16} />
            <span>
              <strong>Broken Asset References:</strong> One or more media or image links inside the content body point to non-existent files.
            </span>
          </div>
          <button
            onClick={() => setLinkCheckResult(null)}
            style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 600 }}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Editor Body Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        gap: '1.5rem',
        alignItems: 'start',
      }}>
        {/* Left Column: Title, Excerpt, Rich Body, SEO */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="ag-card">
            <Input
              label="Article Title"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. Navigating Article 6 and Carbon Credit Verification in 2026"
              error={fieldErrors.title}
              required
            />

            <Input
              label="URL Slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="navigating-article-6-carbon-credit-verification"
              prefix="/"
              error={fieldErrors.slug}
              helpText="Normalized identifier used in public URLs."
              required
            />

            <Textarea
              label="Article Excerpt / Summary"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="A concise summary featured on index cards and preview headers..."
              rows={3}
              error={fieldErrors.excerpt}
            />
          </div>

          <div className="ag-card">
            <RichTextEditor
              label="Article Content Body"
              value={content}
              onChange={(val) => setContent(val)}
              error={fieldErrors.content}
              required
            />
          </div>

          {/* SEO & SERP Snippet Preview Box */}
          <div className="ag-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Search size={16} style={{ color: 'var(--ag-emerald-primary)' }} />
                <h3 className="ag-h3" style={{ margin: 0 }}>Google SERP Snippet Preview</h3>
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--ag-text-muted)' }}>Search Engine Appearance</span>
            </div>

            {/* Google SERP Card */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.65)',
                border: '1px solid var(--ag-border)',
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '1.25rem',
                fontFamily: 'arial, sans-serif',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    backgroundColor: 'var(--ag-forest-green)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    fontWeight: 700,
                  }}
                >
                  AG
                </div>
                <div style={{ fontSize: '0.78rem', color: '#202124' }} className="truncate">
                  {serpUrl}
                </div>
              </div>
              <div
                style={{
                  color: '#1a0dab',
                  fontSize: '1.1rem',
                  fontWeight: 500,
                  marginBottom: '4px',
                  cursor: 'pointer',
                  lineHeight: 1.3,
                }}
              >
                {serpTitle} | Alternate Green
              </div>
              <div style={{ color: '#4d5156', fontSize: '0.82rem', lineHeight: 1.4 }}>
                {serpDesc}
              </div>
            </div>

            {/* Meta Title Field with Counter */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <label className="ag-label">SEO Meta Title</label>
                <span
                  style={{
                    fontSize: '0.72rem',
                    color: metaTitle.length >= 45 && metaTitle.length <= 65 ? 'var(--ag-success)' : 'var(--ag-text-muted)',
                    fontWeight: 600,
                  }}
                >
                  {metaTitle.length}/60 characters {metaTitle.length >= 45 && metaTitle.length <= 65 ? '✓ Optimal' : ''}
                </span>
              </div>
              <Input
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder={title || 'Page Title | Alternate Green'}
                helpText="Recommended: 50–60 characters for optimal desktop & mobile display."
              />
            </div>

            {/* Meta Description Field with Counter */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <label className="ag-label">SEO Meta Description</label>
                <span
                  style={{
                    fontSize: '0.72rem',
                    color: metaDescription.length >= 130 && metaDescription.length <= 165 ? 'var(--ag-success)' : 'var(--ag-text-muted)',
                    fontWeight: 600,
                  }}
                >
                  {metaDescription.length}/160 characters {metaDescription.length >= 130 && metaDescription.length <= 165 ? '✓ Optimal' : ''}
                </span>
              </div>
              <Textarea
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Brief summary displayed on search results pages..."
                rows={2}
                maxLength={180}
                helpText="Recommended: 140–160 characters describing the article value proposition."
              />
            </div>

            <Input
              label="Canonical URL (Optional)"
              value={metaCanonical}
              onChange={(e) => setMetaCanonical(e.target.value)}
              placeholder="https://alternategreen.com/insights/..."
              helpText="Specify self-canonical or original authority source if syndicated."
            />
          </div>
        </div>

        {/* Right Sidebar: Publishing Settings, Image, Categories */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Status & Schedule Panel */}
          <div className="ag-card">
            <h3 className="ag-h3" style={{ marginBottom: '0.75rem' }}>Publication Workflow</h3>
            <Switch
              label={isPublished ? 'Published to Public' : 'Saved as Draft'}
              name="status"
              checked={isPublished}
              onChange={(val) => setIsPublished(val)}
              description={
                isPublished
                  ? 'Live and accessible on the public corporate site.'
                  : 'Staged in administrative draft mode.'
              }
            />

            <hr style={{ borderColor: 'var(--ag-border)', margin: '1rem 0' }} />

            <div style={{ marginBottom: '1rem' }}>
              <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>
                Scheduled Publishing Date (Optional)
              </label>
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="ag-input"
                style={{ width: '100%', fontSize: '0.85rem' }}
              />
              <span style={{ fontSize: '0.72rem', color: 'var(--ag-text-muted)', display: 'block', marginTop: 4 }}>
                Automatically release at a designated future date.
              </span>
            </div>

            <Input
              label="Author Name & Accreditation"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="e.g. Dr. Sarah Chen, Lead Carbon Auditor"
            />
          </div>

          {/* Featured Image Panel */}
          <div className="ag-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <h3 className="ag-h3">Featured Cover Image</h3>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsMediaPickerOpen(true)}
                icon={<ImageIcon size={14} />}
              >
                Choose
              </Button>
            </div>

            {featuredImage ? (
              <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid var(--ag-border)', position: 'relative' }}>
                <img
                  src={featuredImage}
                  alt="Featured cover"
                  style={{ width: '100%', height: 160, objectFit: 'cover' }}
                />
                <button
                  type="button"
                  onClick={() => setFeaturedImage('')}
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    background: 'rgba(0,0,0,0.7)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 4,
                    padding: '2px 6px',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                  }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <div
                onClick={() => setIsMediaPickerOpen(true)}
                style={{
                  height: 140,
                  border: '2px dashed var(--ag-border)',
                  borderRadius: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--ag-text-muted)',
                  gap: 6,
                }}
              >
                <ImageIcon size={24} />
                <span style={{ fontSize: '0.8rem' }}>Click to select media image</span>
              </div>
            )}
            <Input
              label="Image URL or Path"
              value={featuredImage}
              onChange={(e) => setFeaturedImage(e.target.value)}
              placeholder="/uploads/media/2026/..."
              style={{ marginTop: '0.75rem', marginBottom: 0 }}
            />
          </div>

          {/* Categories Panel */}
          <div className="ag-card">
            <h3 className="ag-h3" style={{ marginBottom: '0.75rem' }}>Content Categories</h3>
            {availableCategories.length === 0 ? (
              <p style={{ color: 'var(--ag-text-muted)', fontSize: '0.85rem' }}>No categories defined yet.</p>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {availableCategories.map((cat) => {
                  const isChecked = selectedCategories.includes(cat.id);
                  return (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => toggleCategory(cat.id)}
                      className={`ag-btn ag-btn-sm ${isChecked ? 'ag-btn-primary' : 'ag-btn-secondary'}`}
                      style={{ borderRadius: 9999, fontSize: '0.75rem', padding: '0.25rem 0.65rem' }}
                    >
                      {isChecked && <Check size={12} strokeWidth={3} />}
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Media Picker Modal */}
      <MediaPickerModal
        isOpen={isMediaPickerOpen}
        onClose={() => setIsMediaPickerOpen(false)}
        onSelect={(url) => setFeaturedImage(url)}
      />

      {/* Revisions History Drawer / Modal */}
      <Modal
        isOpen={isRevisionsOpen}
        onClose={() => setIsRevisionsOpen(false)}
        title="Article Revision History & 1-Click Rollback"
        size="lg"
      >
        <div>
          <p style={{ fontSize: '0.85rem', color: 'var(--ag-text-secondary)', marginBottom: '1rem' }}>
            Every update automatically creates an immutable snapshot. You can inspect previous versions and restore any historical state.
          </p>

          {isLoadingRevisions ? (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <LoadingSpinner size="md" />
              <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--ag-text-muted)' }}>
                Loading revision history...
              </div>
            </div>
          ) : revisions.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--ag-text-muted)' }}>
              No revisions recorded yet. Revisions are created automatically whenever published changes are saved.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '420px', overflowY: 'auto' }}>
              {revisions.map((rev) => (
                <div
                  key={rev.id}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.5)',
                    border: '1px solid var(--ag-border)',
                    borderRadius: '8px',
                    padding: '0.85rem 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--ag-text-primary)' }}>
                      {rev.title || 'Untitled Snapshot'}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--ag-text-muted)', marginTop: 2 }}>
                      <Clock size={12} />
                      <span>{new Date(rev.created_at).toLocaleString()}</span>
                      <span>•</span>
                      <span>By {rev.author_name || 'Admin'}</span>
                      {rev.revision_notes && (
                        <>
                          <span>•</span>
                          <span style={{ fontStyle: 'italic' }}>{rev.revision_notes}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleRollback(rev.id)}
                    isLoading={isRollingBack}
                    icon={<RotateCcw size={13} />}
                  >
                    Restore
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </Modal>

      {/* Styled Draft Preview Modal */}
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title={`Draft Preview: ${title || 'Untitled Article'}`}
        size="xl"
      >
        <div style={{
          backgroundColor: '#FAFDF8',
          color: '#173B2F',
          padding: '2rem',
          borderRadius: 12,
          maxWidth: 820,
          margin: '0 auto',
          boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        }}>
          {featuredImage && (
            <img
              src={featuredImage}
              alt={title}
              style={{ width: '100%', maxHeight: 360, objectFit: 'cover', borderRadius: 10, marginBottom: '1.5rem' }}
            />
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                backgroundColor: 'var(--ag-soft-sage)',
                color: 'var(--ag-emerald-primary)',
                padding: '2px 8px',
                borderRadius: 4,
              }}
            >
              {isPublished ? 'Published Article' : 'Draft Preview'}
            </span>
            <span style={{ fontSize: '0.8rem', color: '#64766B' }}>
              By {authorName || 'Alternate Green Technical Advisory'} &bull; {new Date().toLocaleDateString()}
            </span>
          </div>

          <h1 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#123D2E', marginBottom: '1rem', lineHeight: 1.25 }}>
            {title || 'Untitled Article'}
          </h1>

          {excerpt && (
            <p style={{ fontSize: '1.1rem', color: '#4A5B52', fontStyle: 'italic', marginBottom: '1.75rem', borderLeft: '3px solid var(--ag-accent-green)', paddingLeft: '1rem', lineHeight: 1.6 }}>
              {excerpt}
            </p>
          )}

          <hr style={{ borderColor: 'rgba(23, 100, 72, 0.15)', margin: '1.5rem 0' }} />

          <div
            dangerouslySetInnerHTML={{ __html: content || '<p style="color: #89968D;">No body text written yet.</p>' }}
            style={{ lineHeight: 1.8, fontSize: '1.05rem', color: '#273830' }}
          />
        </div>
      </Modal>
    </div>
  );
}