import React, { useState, useEffect } from 'react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import Button from '../../components/common/Button';
import Input from '../../components/form/Input';
import Textarea from '../../components/form/Textarea';
import Select from '../../components/form/Select';
import { Globe, Search, RefreshCw, FileText, CheckCircle2, Save } from 'lucide-react';

export default function SeoManagerPage() {
  const [activeTab, setActiveTab] = useState('global');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [sitemapData, setSitemapData] = useState(null);
  const [loadingSitemap, setLoadingSitemap] = useState(false);

  const [form, setForm] = useState({
    meta_title: '',
    meta_description: '',
    canonical_base: 'https://alternategreen.com',
    og_image: '/assets/images/og-share.jpg',
    robots_indexing: 'index, follow',
    google_analytics_id: '',
    sitemap_auto: true,
  });

  const { showSuccess, showError } = useNotification();

  const fetchSeoSettings = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/seo');
      if (res?.data) {
        setForm({
          meta_title: res.data.meta_title || '',
          meta_description: res.data.meta_description || '',
          canonical_base: res.data.canonical_base || 'https://alternategreen.com',
          og_image: res.data.og_image || '/assets/images/og-share.jpg',
          robots_indexing: res.data.robots_indexing || 'index, follow',
          google_analytics_id: res.data.google_analytics_id || '',
          sitemap_auto: res.data.sitemap_auto !== '0',
        });
      }
    } catch (err) {
      showError(err.message || 'Failed to fetch SEO settings');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchSitemap = async () => {
    setLoadingSitemap(true);
    try {
      const res = await api.get('/api/v1/admin/seo/sitemap-preview');
      setSitemapData(res?.data || null);
    } catch (err) {
      showError('Failed to generate sitemap preview');
    } finally {
      setLoadingSitemap(false);
    }
  };

  useEffect(() => {
    fetchSeoSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await api.put('/api/v1/admin/seo', form);
      showSuccess('Global SEO settings updated successfully.');
    } catch (err) {
      showError(err.message || 'Failed to save SEO settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="ag-page-container">
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">SEO & Metadata Manager</h1>
          <p className="ag-page-subtitle">
            Optimize search engine visibility, OpenGraph social previews, indexation rules, and automated XML sitemaps.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={`ag-tab-btn ${activeTab === 'global' ? 'active' : ''}`}
            onClick={() => setActiveTab('global')}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 6,
              border: activeTab === 'global' ? '1px solid #158F4D' : '1px solid #E7ECE8',
              background: activeTab === 'global' ? '#E8F5E9' : '#FFF',
              color: activeTab === 'global' ? '#158F4D' : '#555',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Global Meta Tags
          </button>
          <button
            className={`ag-tab-btn ${activeTab === 'sitemap' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('sitemap');
              if (!sitemapData) fetchSitemap();
            }}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 6,
              border: activeTab === 'sitemap' ? '1px solid #158F4D' : '1px solid #E7ECE8',
              background: activeTab === 'sitemap' ? '#E8F5E9' : '#FFF',
              color: activeTab === 'sitemap' ? '#158F4D' : '#555',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            XML Sitemap Preview
          </button>
        </div>
      </div>

      {activeTab === 'global' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem', marginTop: '1.5rem' }}>
          {/* Settings Form */}
          <div className="ag-card" style={{ padding: '1.5rem', background: '#FFF', borderRadius: 10, border: '1px solid #E7ECE8' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.2rem', color: '#172A22' }}>
              Search Engine Configuration
            </h3>
            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <Input
                label="Default Site Title Tag *"
                value={form.meta_title}
                onChange={(e) => setForm({ ...form, meta_title: e.target.value })}
                placeholder="Alternate Green | Carbon Offsetting & Environmental Audits"
                helperText="Recommended: 50-60 characters."
                required
              />

              <Textarea
                label="Default Meta Description *"
                value={form.meta_description}
                onChange={(e) => setForm({ ...form, meta_description: e.target.value })}
                rows={3}
                placeholder="Alternate Green provides accredited GHG validation..."
                helperText="Recommended: 120-160 characters."
                required
              />

              <Input
                label="Canonical Domain Base URL"
                value={form.canonical_base}
                onChange={(e) => setForm({ ...form, canonical_base: e.target.value })}
                placeholder="https://alternategreen.com"
              />

              <Input
                label="Default OpenGraph / Social Share Image URL"
                value={form.og_image}
                onChange={(e) => setForm({ ...form, og_image: e.target.value })}
                placeholder="/assets/images/og-share.jpg"
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <Select
                  label="Robots Indexing Directive"
                  value={form.robots_indexing}
                  onChange={(e) => setForm({ ...form, robots_indexing: e.target.value })}
                  options={[
                    { value: 'index, follow', label: 'Index, Follow (Recommended for Production)' },
                    { value: 'noindex, nofollow', label: 'Noindex, Nofollow (Staging / Private)' },
                    { value: 'index, nofollow', label: 'Index, Nofollow' },
                  ]}
                />
                <Input
                  label="Google Analytics / GA4 Measurement ID"
                  value={form.google_analytics_id}
                  onChange={(e) => setForm({ ...form, google_analytics_id: e.target.value })}
                  placeholder="G-XXXXXXXXXX"
                />
              </div>

              <div style={{ marginTop: '0.5rem' }}>
                <Button type="submit" variant="primary" disabled={isSaving}>
                  <Save size={16} /> {isSaving ? 'Saving...' : 'Save SEO Settings'}
                </Button>
              </div>
            </form>
          </div>

          {/* Real-time SERP Preview */}
          <div>
            <div className="ag-card" style={{ padding: '1.5rem', background: '#FFF', borderRadius: 10, border: '1px solid #E7ECE8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Search size={18} color="#158F4D" />
                <h4 style={{ margin: 0, fontWeight: 600, color: '#172A22' }}>Google SERP Snippet Preview</h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#78857E', marginBottom: '1rem' }}>
                How your website appears to potential proponents and clients in Google Search results:
              </p>

              <div
                style={{
                  padding: '1rem',
                  borderRadius: 8,
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  fontFamily: 'arial, sans-serif',
                }}
              >
                <div style={{ fontSize: '0.8rem', color: '#202124', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontWeight: 600 }}>Alternate Green</span>
                  <span style={{ color: '#5f6368' }}>{form.canonical_base || 'https://alternategreen.com'}</span>
                </div>
                <div
                  style={{
                    color: '#1a0dab',
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    margin: '4px 0',
                    lineHeight: 1.3,
                    cursor: 'pointer',
                  }}
                >
                  {form.meta_title || 'Alternate Green | Carbon Offsetting & Environmental Audits'}
                </div>
                <div style={{ color: '#4d5156', fontSize: '0.85rem', lineHeight: 1.4 }}>
                  {form.meta_description ||
                    'Alternate Green provides accredited GHG validation, ISO 14064 verification, and high-integrity carbon market advisory.'}
                </div>
              </div>

              <div style={{ marginTop: '1.5rem', padding: '0.75rem', borderRadius: 8, background: '#F0FDF4', border: '1px solid #DCFCE7' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#158F4D', fontWeight: 600, fontSize: '0.85rem' }}>
                  <CheckCircle2 size={16} /> Canonical Integrity Enforced
                </div>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', color: '#166534' }}>
                  All public routes dynamically render standard OpenGraph, Twitter Cards, and canonical link tags.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sitemap' && (
        <div style={{ marginTop: '1.5rem' }}>
          <div className="ag-card" style={{ padding: '1.5rem', background: '#FFF', borderRadius: 10, border: '1px solid #E7ECE8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: 0, fontWeight: 600, color: '#172A22' }}>
                  Generated XML Sitemap ({sitemapData?.total || 0} indexable URLs)
                </h3>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: '#78857E' }}>
                  Only live, published pages and editorial articles are included in the sitemap. Drafts are safely excluded.
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={fetchSitemap} disabled={loadingSitemap}>
                <RefreshCw size={14} className={loadingSitemap ? 'ag-spin' : ''} /> Refresh Sitemap
              </Button>
            </div>

            {loadingSitemap ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#78857E' }}>Generating sitemap hierarchy...</div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="ag-table" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #E7ECE8', color: '#78857E', fontSize: '0.8rem' }}>
                      <th style={{ padding: '0.75rem' }}>Indexed URL</th>
                      <th style={{ padding: '0.75rem' }}>Priority</th>
                      <th style={{ padding: '0.75rem' }}>Frequency</th>
                      <th style={{ padding: '0.75rem' }}>Last Modified</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(sitemapData?.entries || []).map((entry, idx) => (
                      <tr key={idx} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '0.85rem' }}>
                        <td style={{ padding: '0.75rem', fontFamily: 'monospace', color: '#158F4D' }}>{entry.url}</td>
                        <td style={{ padding: '0.75rem', fontWeight: 600 }}>{entry.priority}</td>
                        <td style={{ padding: '0.75rem', color: '#666' }}>{entry.changefreq}</td>
                        <td style={{ padding: '0.75rem', color: '#888' }}>{entry.lastmod || 'Live'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

