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
import {
  Plus,
  Edit2,
  Trash2,
  Globe,
  EyeOff,
  ExternalLink,
  Layers,
  Award,
  HelpCircle,
  Settings,
  X
} from 'lucide-react';

export default function ServiceListPage() {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [editingService, setEditingService] = useState(null);
  const [serviceToDelete, setServiceToDelete] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  // Form State with Full Service Structure
  const [form, setForm] = useState({
    title: '',
    slug: '',
    badge: '',
    summary: '',
    icon_name: 'ShieldCheck',
    sort_order: 1,
    status: 'published',
    seo_title: '',
    seo_description: '',
    steps: [],
    standards: [],
    faqs: [],
  });

  const { hasPermission } = useAuth();
  const { showSuccess, showError } = useNotification();

  const fetchServices = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/v1/admin/services');
      setServices(res?.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch services');
    } finally {
      setIsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const openAddModal = () => {
    setEditingService(null);
    setActiveTab('general');
    setForm({
      title: '',
      slug: '',
      badge: 'ENVIRONMENTAL ASSURANCE',
      summary: '',
      icon_name: 'ShieldCheck',
      sort_order: services.length + 1,
      status: 'published',
      seo_title: '',
      seo_description: '',
      steps: [
        { num: '01', badge: 'Phase 01', title: 'Scope & Boundary Assessment', desc: 'Define project boundaries and identify applicable methodology standards.' },
        { num: '02', badge: 'Phase 02', title: 'Data & Telemetry Review', desc: 'Verify baseline assumptions, metering evidence, and monitoring logs.' },
        { num: '03', badge: 'Phase 03', title: 'Technical Evaluation', desc: 'Perform structured assessment of calculations and supporting records.' },
      ],
      standards: [
        { name: 'ISO 14064-3', desc: 'Specification with guidance for the verification and validation of greenhouse gas statements.' },
        { name: 'VCS / Verra', desc: 'Verified Carbon Standard methodology compliance and additionality evaluation.' },
      ],
      faqs: [
        { q: 'What documentation is required to initiate this service?', a: 'Project design documents, monitoring plans, baseline calculations, and relevant ownership records.' },
      ],
    });
    setIsModalOpen(true);
  };

  const openEditModal = async (item) => {
    setEditingService(item);
    setActiveTab('general');
    setIsModalOpen(true);
    setLoadingDetails(true);

    try {
      const res = await api.get(`/api/v1/admin/services/${item.id}`);
      const data = res?.data || item;
      setForm({
        title: data.title || '',
        slug: data.slug || '',
        badge: data.badge || '',
        summary: data.summary || '',
        icon_name: data.icon_name || 'ShieldCheck',
        sort_order: data.sort_order || 1,
        status: data.status || 'published',
        seo_title: data.seo_title || '',
        seo_description: data.seo_description || '',
        steps: Array.isArray(data.steps) ? data.steps : [],
        standards: Array.isArray(data.standards) ? data.standards : [],
        faqs: Array.isArray(data.faqs) ? data.faqs : [],
      });
    } catch (err) {
      showError('Failed to load full service details. Showing basic info.');
      setForm({
        title: item.title || '',
        slug: item.slug || '',
        badge: item.badge || '',
        summary: item.summary || '',
        icon_name: item.icon_name || 'ShieldCheck',
        sort_order: item.sort_order || 1,
        status: item.status || 'published',
        seo_title: item.seo_title || '',
        seo_description: item.seo_description || '',
        steps: [],
        standards: [],
        faqs: [],
      });
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleTitleChange = (val) => {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: !editingService
        ? val.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
        : prev.slug,
    }));
  };

  // Step Management
  const addStep = () => {
    const nextIdx = form.steps.length + 1;
    const numStr = nextIdx < 10 ? `0${nextIdx}` : `${nextIdx}`;
    setForm((prev) => ({
      ...prev,
      steps: [
        ...prev.steps,
        { num: numStr, badge: `Phase ${numStr}`, title: '', desc: '' },
      ],
    }));
  };

  const updateStep = (index, field, value) => {
    setForm((prev) => {
      const updated = [...prev.steps];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, steps: updated };
    });
  };

  const removeStep = (index) => {
    setForm((prev) => ({
      ...prev,
      steps: prev.steps.filter((_, i) => i !== index),
    }));
  };

  // Standards Management
  const addStandard = () => {
    setForm((prev) => ({
      ...prev,
      standards: [...prev.standards, { name: '', desc: '' }],
    }));
  };

  const updateStandard = (index, field, value) => {
    setForm((prev) => {
      const updated = [...prev.standards];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, standards: updated };
    });
  };

  const removeStandard = (index) => {
    setForm((prev) => ({
      ...prev,
      standards: prev.standards.filter((_, i) => i !== index),
    }));
  };

  // FAQs Management
  const addFaq = () => {
    setForm((prev) => ({
      ...prev,
      faqs: [...prev.faqs, { q: '', a: '' }],
    }));
  };

  const updateFaq = (index, field, value) => {
    setForm((prev) => {
      const updated = [...prev.faqs];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, faqs: updated };
    });
  };

  const removeFaq = (index) => {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index),
    }));
  };

  const handleSave = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!form.title.trim()) {
      showError('Service title is required.');
      return;
    }
    if (!form.summary.trim()) {
      showError('Service summary / overview description is required.');
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        badge: form.badge.trim() || 'ENVIRONMENTAL ADVISORY',
        summary: form.summary.trim(),
        icon_name: form.icon_name || 'ShieldCheck',
        sort_order: parseInt(form.sort_order, 10) || 1,
        status: form.status || 'published',
        seo_title: form.seo_title.trim() || form.title.trim(),
        seo_description: form.seo_description.trim() || form.summary.trim(),
        steps: form.steps,
        standards: form.standards,
        faqs: form.faqs,
      };

      if (editingService) {
        await api.put(`/api/v1/admin/services/${editingService.id}`, payload);
        showSuccess(`Service "${form.title}" updated successfully.`);
      } else {
        await api.post('/api/v1/admin/services', payload);
        showSuccess(`Service "${form.title}" created successfully.`);
      }
      setIsModalOpen(false);
      fetchServices();
    } catch (err) {
      showError(err.message || 'Failed to save service.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTogglePublish = async (item) => {
    const newStatus = item.status === 'published' ? 'draft' : 'published';
    try {
      await api.post(`/api/v1/admin/services/${item.id}/publish`, { status: newStatus });
      showSuccess(`Service "${item.title}" status set to ${newStatus}.`);
      fetchServices();
    } catch (err) {
      showError(err.message || 'Failed to update service status');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!serviceToDelete) return;
    setIsDeleting(true);
    try {
      await api.delete(`/api/v1/admin/services/${serviceToDelete.id}`);
      showSuccess(`Service "${serviceToDelete.title}" removed.`);
      setServiceToDelete(null);
      fetchServices();
    } catch (err) {
      showError(err.message || 'Failed to delete service');
    } finally {
      setIsDeleting(false);
    }
  };

  const filtered = services.filter(
    (s) =>
      (s.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (s.badge || '').toLowerCase().includes(search.toLowerCase()) ||
      (s.slug || '').toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      key: 'title',
      label: 'Service Name & Slug',
      render: (item) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #19372A)' }}>{item.title}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
            <span className="ag-mono" style={{ color: 'var(--ag-text-secondary, #65776A)', fontSize: '0.75rem' }}>
              /services/{item.slug}
            </span>
            <a
              href={`http://localhost:5173/services/${item.slug}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#21865A', display: 'inline-flex', alignItems: 'center' }}
              title="Preview Live Page"
            >
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      ),
    },
    {
      key: 'badge',
      label: 'Category Badge',
      render: (item) => (
        <span
          style={{
            display: 'inline-block',
            fontSize: '11px',
            fontWeight: 700,
            color: '#185C43',
            background: '#F0F8F2',
            border: '1px solid #D5E7DB',
            borderRadius: '999px',
            padding: '3px 10px',
            letterSpacing: '0.04em',
          }}
        >
          {item.badge || 'ADVISORY'}
        </span>
      ),
    },
    {
      key: 'sort_order',
      label: 'Order',
      width: '80px',
      render: (item) => `#${item.sort_order || 1}`,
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
          {hasPermission('services.publish') && (
            <button
              onClick={() => handleTogglePublish(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4, color: item.status === 'published' ? '#f59e0b' : '#10b981' }}
              title={item.status === 'published' ? 'Unpublish' : 'Publish'}
            >
              {item.status === 'published' ? <EyeOff size={15} /> : <Globe size={15} />}
            </button>
          )}

          {hasPermission('services.write') && (
            <button
              onClick={() => openEditModal(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4 }}
              title="Edit Service Structure"
            >
              <Edit2 size={15} />
            </button>
          )}

          {hasPermission('services.delete') && (
            <button
              onClick={() => setServiceToDelete(item)}
              className="ag-btn-ghost"
              style={{ padding: 6, borderRadius: 4, color: '#ef4444' }}
              title="Delete Service"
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
          <h1 className="ag-h1">Services & Sub-Services Manager</h1>
          <p className="ag-subtext" style={{ marginTop: 2 }}>
            Manage environmental services, assessment methodologies, and dynamic sub-service page structures.
          </p>
        </div>

        {hasPermission('services.write') && (
          <Button variant="primary" icon={<Plus size={16} />} onClick={openAddModal}>
            Add New Service
          </Button>
        )}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        isLoading={isLoading}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Filter services by name, badge, or slug..."
        emptyTitle="No services registered"
        emptyMessage="Add your first environmental consultancy practice."
      />

      {/* Full Structure Service Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingService ? `Edit Service: ${form.title || 'Untitled'}` : 'Add New Service & Sub-Service Page'}
        size="lg"
        footer={
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', width: '100%' }}>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)} disabled={isSaving}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave} isLoading={isSaving}>
              {editingService ? 'Save Changes' : 'Create Service Page'}
            </Button>
          </div>
        }
      >
        {loadingDetails ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#65776A' }}>
            Loading complete service structure...
          </div>
        ) : (
          <div>
            {/* Tabs Navigation */}
            <div
              style={{
                display: 'flex',
                gap: '8px',
                borderBottom: '1px solid #E3EAE4',
                paddingBottom: '12px',
                marginBottom: '20px',
                flexWrap: 'wrap',
              }}
            >
              {[
                { id: 'general', label: '1. General Info', icon: Settings },
                { id: 'steps', label: `2. Process Steps (${form.steps.length})`, icon: Layers },
                { id: 'standards', label: `3. Standards (${form.standards.length})`, icon: Award },
                { id: 'faqs', label: `4. FAQs (${form.faqs.length})`, icon: HelpCircle },
                { id: 'seo', label: '5. SEO & Meta', icon: Globe },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: 'none',
                      backgroundColor: isActive ? '#123D2B' : '#F0F8F2',
                      color: isActive ? '#FFFFFF' : '#185C43',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <Icon size={14} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: GENERAL INFO */}
            {activeTab === 'general' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '14px' }}>
                  <Input
                    label="Service Title *"
                    value={form.title}
                    onChange={handleTitleChange}
                    placeholder="e.g. Water Stewardship & Footprint Assurance"
                    required
                  />
                  <Input
                    label="Slug (URL Path) *"
                    value={form.slug}
                    onChange={(val) => setForm((prev) => ({ ...prev, slug: val }))}
                    placeholder="water-stewardship"
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
                  <Input
                    label="Category Badge"
                    value={form.badge}
                    onChange={(val) => setForm((prev) => ({ ...prev, badge: val }))}
                    placeholder="e.g. WATER ASSURANCE"
                  />
                  <Input
                    label="Sort Order"
                    type="number"
                    value={form.sort_order}
                    onChange={(val) => setForm((prev) => ({ ...prev, sort_order: val }))}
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

                <Textarea
                  label="Service Summary / Description *"
                  value={form.summary}
                  onChange={(val) => setForm((prev) => ({ ...prev, summary: val }))}
                  placeholder="Comprehensive description of the service scope, technical approach, and environmental deliverables..."
                  rows={4}
                  required
                />
              </div>
            )}

            {/* TAB 2: PROCESS STEPS */}
            {activeTab === 'steps' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <p style={{ margin: 0, fontSize: '13px', color: '#55645A' }}>
                    Define the structured assessment roadmap or steps for this service:
                  </p>
                  <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={addStep}>
                    Add Step
                  </Button>
                </div>

                {form.steps.length === 0 ? (
                  <div style={{ padding: '24px', textAlign: 'center', background: '#F8FAF6', borderRadius: '12px', border: '1px dashed #D5E7DB' }}>
                    <p style={{ margin: 0, color: '#65776A', fontSize: '13px' }}>No steps added yet. Click &quot;Add Step&quot; above to create a process roadmap.</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {form.steps.map((st, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: '#FFFFFF',
                          border: '1px solid #E3EAE4',
                          borderRadius: '12px',
                          padding: '14px',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                          <span style={{ fontWeight: 700, fontSize: '12px', color: '#185C43', textTransform: 'uppercase' }}>
                            Step {st.num || idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeStep(idx)}
                            style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: 4 }}
                            title="Remove step"
                          >
                            <X size={15} />
                          </button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '80px 140px 1fr', gap: 10, marginBottom: 8 }}>
                          <Input
                            placeholder="01"
                            value={st.num || ''}
                            onChange={(val) => updateStep(idx, 'num', val)}
                          />
                          <Input
                            placeholder="Phase 01"
                            value={st.badge || ''}
                            onChange={(val) => updateStep(idx, 'badge', val)}
                          />
                          <Input
                            placeholder="Step Title (e.g. Scoping & Methodology Review)"
                            value={st.title || ''}
                            onChange={(val) => updateStep(idx, 'title', val)}
                          />
                        </div>
                        <Textarea
                          placeholder="Step description outlining technical scope, data collection, and assessment activities..."
                          value={st.desc || ''}
                          onChange={(val) => updateStep(idx, 'desc', val)}
                          rows={2}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: STANDARDS & FRAMEWORKS */}
            {activeTab === 'standards' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <p style={{ margin: 0, fontSize: '13px', color: '#55645A' }}>
                    Specify applicable global frameworks, ISO protocols, or registry standards:
                  </p>
                  <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={addStandard}>
                    Add Standard
                  </Button>
                </div>

                {form.standards.length === 0 ? (
                  <div style={{ padding: '24px', textAlign: 'center', background: '#F8FAF6', borderRadius: '12px', border: '1px dashed #D5E7DB' }}>
                    <p style={{ margin: 0, color: '#65776A', fontSize: '13px' }}>No standards added yet. Click &quot;Add Standard&quot; to align with global criteria.</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {form.standards.map((std, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: '#FFFFFF',
                          border: '1px solid #E3EAE4',
                          borderRadius: '12px',
                          padding: '14px',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                          <span style={{ fontWeight: 700, fontSize: '12px', color: '#185C43' }}>
                            Standard #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeStandard(idx)}
                            style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: 4 }}
                          >
                            <X size={15} />
                          </button>
                        </div>
                        <div style={{ marginBottom: 8 }}>
                          <Input
                            placeholder="Standard Name (e.g. ISO 14064-2 / VCS VM0007)"
                            value={std.name || ''}
                            onChange={(val) => updateStandard(idx, 'name', val)}
                          />
                        </div>
                        <Textarea
                          placeholder="Summary of how this standard applies to this service..."
                          value={std.desc || ''}
                          onChange={(val) => updateStandard(idx, 'desc', val)}
                          rows={2}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: FAQS */}
            {activeTab === 'faqs' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <p style={{ margin: 0, fontSize: '13px', color: '#55645A' }}>
                    Address common questions clients and auditors ask about this service:
                  </p>
                  <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={addFaq}>
                    Add FAQ
                  </Button>
                </div>

                {form.faqs.length === 0 ? (
                  <div style={{ padding: '24px', textAlign: 'center', background: '#F8FAF6', borderRadius: '12px', border: '1px dashed #D5E7DB' }}>
                    <p style={{ margin: 0, color: '#65776A', fontSize: '13px' }}>No FAQs added. Click &quot;Add FAQ&quot; to add informative answers.</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {form.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: '#FFFFFF',
                          border: '1px solid #E3EAE4',
                          borderRadius: '12px',
                          padding: '14px',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                          <span style={{ fontWeight: 700, fontSize: '12px', color: '#185C43' }}>
                            FAQ #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFaq(idx)}
                            style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: 4 }}
                          >
                            <X size={15} />
                          </button>
                        </div>
                        <div style={{ marginBottom: 8 }}>
                          <Input
                            placeholder="Question (e.g. How long does the verification timeline typically take?)"
                            value={faq.q || ''}
                            onChange={(val) => updateFaq(idx, 'q', val)}
                          />
                        </div>
                        <Textarea
                          placeholder="Clear and informative answer..."
                          value={faq.a || ''}
                          onChange={(val) => updateFaq(idx, 'a', val)}
                          rows={2}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: SEO & META */}
            {activeTab === 'seo' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <Input
                  label="SEO Title Tag"
                  value={form.seo_title}
                  onChange={(val) => setForm((prev) => ({ ...prev, seo_title: val }))}
                  placeholder="e.g. Water Footprint Assurance Services | Alternate Green"
                />
                <Textarea
                  label="Meta Description"
                  value={form.seo_description}
                  onChange={(val) => setForm((prev) => ({ ...prev, seo_description: val }))}
                  placeholder="Brief search snippet description (150-160 characters recommended)..."
                  rows={3}
                />
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(serviceToDelete)}
        title="Delete Environmental Service"
        message={`Are you sure you want to remove "${serviceToDelete?.title}"? This will also remove its sub-service page.`}
        confirmLabel="Delete Service"
        variant="danger"
        isLoading={isDeleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setServiceToDelete(null)}
      />
    </div>
  );
}
