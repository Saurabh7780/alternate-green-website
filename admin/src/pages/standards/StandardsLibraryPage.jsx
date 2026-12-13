import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Layers,
  Search,
  Filter,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Plus,
  Compass,
  FileText,
  Globe,
  Tag,
  Activity,
  Award,
  Sparkles,
} from 'lucide-react';
import { api } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import StatusBadge from '../../components/common/StatusBadge';
import MetricCard from '../../components/common/MetricCard';
import PageHeader from '../../components/common/PageHeader';
import Modal from '../../components/common/Modal';
import { LoadingScreen } from '../../components/common/LoadingSpinner';

export default function StandardsLibraryPage() {
  const { hasPermission } = useAuth();
  const { addNotification } = useNotification();

  const [isLoading, setIsLoading] = useState(true);
  const [standards, setStandards] = useState([]);
  const [methodologies, setMethodologies] = useState([]);
  const [activeTab, setActiveTab] = useState('methodologies'); // 'methodologies' | 'standards'

  // Filters
  const [selectedStandardId, setSelectedStandardId] = useState('');
  const [selectedScope, setSelectedScope] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Register Modal
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    standard_id: '',
    code: '',
    title: '',
    sectoral_scope: 'Scope 14: AFOLU',
    version: '1.0',
    monitoring_frequency: 'Annual',
    additionality_tool: '',
    baseline_approach: '',
    reference_url: '',
    applicability_summary: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [stdRes, methRes] = await Promise.all([
        api.get('/admin/standards'),
        api.get('/admin/methodologies'),
      ]);

      const stdList = stdRes.data?.items || stdRes.items || [];
      const methList = methRes.data?.items || methRes.items || [];

      setStandards(Array.isArray(stdList) ? stdList : []);
      setMethodologies(Array.isArray(methList) ? methList : []);
      if (stdList.length > 0 && !formData.standard_id) {
        setFormData((prev) => ({ ...prev, standard_id: stdList[0].id }));
      }
    } catch (err) {
      console.error('Failed to load standards reference data:', err);
      addNotification({
        type: 'danger',
        message: err.message || 'Failed to load standards repository.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterMethodology = async (e) => {
    e.preventDefault();
    if (!formData.code || !formData.title || !formData.standard_id) {
      addNotification({ type: 'warning', message: 'Please fill in all mandatory fields.' });
      return;
    }

    try {
      setIsSubmitting(true);
      await api.post('/admin/methodologies', formData);
      addNotification({
        type: 'success',
        message: `Methodology ${formData.code} registered in VVB Matrix.`,
      });
      setIsRegisterModalOpen(false);
      setFormData({
        standard_id: standards[0]?.id || '',
        code: '',
        title: '',
        sectoral_scope: 'Scope 14: AFOLU',
        version: '1.0',
        monitoring_frequency: 'Annual',
        additionality_tool: '',
        baseline_approach: '',
        reference_url: '',
        applicability_summary: '',
      });
      loadData();
    } catch (err) {
      addNotification({
        type: 'danger',
        message: err.message || 'Failed to register methodology.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen message="Loading Standards & Methodologies Reference Matrix..." />;
  }

  // Filter methodologies
  const filteredMethodologies = methodologies.filter((m) => {
    if (selectedStandardId && String(m.standard_id) !== String(selectedStandardId)) {
      return false;
    }
    if (selectedScope && m.sectoral_scope !== selectedScope) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const codeMatch = m.code?.toLowerCase().includes(q);
      const titleMatch = m.title?.toLowerCase().includes(q);
      const scopeMatch = m.sectoral_scope?.toLowerCase().includes(q);
      if (!codeMatch && !titleMatch && !scopeMatch) return false;
    }
    return true;
  });

  const uniqueScopes = Array.from(new Set(methodologies.map((m) => m.sectoral_scope).filter(Boolean)));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Standards & Methodologies Reference Matrix"
        subtitle="Authoritative repository of international greenhouse gas crediting programs, baseline methodologies, and ISO 14065 accreditation scopes."
        breadcrumbs={[
          { label: 'Admin', href: '/admin/dashboard' },
          { label: 'Standards & Methodologies' },
        ]}
        actions={
          hasPermission('standards.manage') && (
            <button
              onClick={() => setIsRegisterModalOpen(true)}
              className="btn btn-primary"
            >
              <Plus size={16} />
              Register Methodology
            </button>
          )
        }
      />

      {/* High-Level Standards Overview Metrics */}
      <div className="ag-metric-grid">
        <MetricCard
          title="Accredited Standards"
          value={standards.length.toString()}
          icon={Award}
          subtitle="Verra, Gold Standard, CDM, GCC, ISO"
        />
        <MetricCard
          title="Approved Methodologies"
          value={methodologies.length.toString()}
          icon={BookOpen}
          subtitle="Across 6 Sectoral Scopes"
        />
        <MetricCard
          title="Sectoral Scopes"
          value={uniqueScopes.length.toString()}
          icon={Layers}
          subtitle="Energy, AFOLU, Blue Carbon, Waste"
        />
        <MetricCard
          title="Accreditation Framework"
          value="ISO 14065"
          icon={ShieldCheck}
          subtitle="VVB Validation & Verification Body"
        />
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: 8,
          borderBottom: '1px solid var(--ag-border-default)',
          paddingBottom: 2,
        }}
      >
        <button
          onClick={() => setActiveTab('methodologies')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'methodologies' ? '3px solid var(--ag-forest-green)' : '3px solid transparent',
            color: activeTab === 'methodologies' ? 'var(--ag-forest-green)' : 'var(--ag-text-secondary)',
            fontWeight: activeTab === 'methodologies' ? 700 : 500,
            cursor: 'pointer',
            fontSize: '14px',
            transition: 'all 0.15s ease',
          }}
        >
          <BookOpen size={18} />
          Methodology Catalog ({methodologies.length})
        </button>

        <button
          onClick={() => setActiveTab('standards')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'standards' ? '3px solid var(--ag-forest-green)' : '3px solid transparent',
            color: activeTab === 'standards' ? 'var(--ag-forest-green)' : 'var(--ag-text-secondary)',
            fontWeight: activeTab === 'standards' ? 700 : 500,
            cursor: 'pointer',
            fontSize: '14px',
            transition: 'all 0.15s ease',
          }}
        >
          <Award size={18} />
          Accredited Programs & Frameworks ({standards.length})
        </button>
      </div>

      {/* TAB 1: METHODOLOGIES CATALOG */}
      {activeTab === 'methodologies' && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="ag-card" style={{ padding: '16px 20px' }}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-80">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ag-text-muted)]" />
                <input
                  type="text"
                  placeholder="Search methodology code, title, or scope..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="ag-input w-full pl-10"
                />
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
                <select
                  value={selectedStandardId}
                  onChange={(e) => setSelectedStandardId(e.target.value)}
                  className="ag-select text-xs"
                >
                  <option value="">All Standards</option>
                  {standards.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code} — {s.name}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedScope}
                  onChange={(e) => setSelectedScope(e.target.value)}
                  className="ag-select text-xs"
                >
                  <option value="">All Sectoral Scopes</option>
                  {uniqueScopes.map((scope) => (
                    <option key={scope} value={scope}>
                      {scope}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Methodology Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredMethodologies.length === 0 ? (
              <div className="col-span-full text-center py-12 text-[var(--ag-text-muted)]">
                <BookOpen size={42} className="mx-auto mb-3 opacity-50 text-[var(--ag-forest-green)]" />
                <div className="text-base font-semibold text-[var(--ag-text-primary)]">No methodologies match your filters.</div>
              </div>
            ) : (
              filteredMethodologies.map((meth) => (
                <div
                  key={meth.id}
                  className="ag-card flex flex-col justify-between"
                  style={{ padding: '24px' }}
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className="font-mono text-xs font-bold px-2 py-0.5 rounded"
                          style={{
                            background: 'var(--ag-surface-soft)',
                            color: 'var(--ag-forest-green)',
                            border: '1px solid var(--ag-border-subtle)',
                          }}
                        >
                          {meth.code}
                        </span>
                        <span
                          className="text-xs font-semibold px-2 py-0.5 rounded"
                          style={{
                            background: 'var(--ag-bg-secondary)',
                            color: 'var(--ag-text-secondary)',
                            border: '1px solid var(--ag-border-subtle)',
                          }}
                        >
                          {meth.standard_code || 'Standard'}
                        </span>
                        <span className="text-xs text-[var(--ag-text-muted)]">
                          v{meth.version}
                        </span>
                      </div>
                      <StatusBadge status={meth.status || 'active'} />
                    </div>

                    <h4 className="text-base font-bold text-[var(--ag-text-primary)] mb-2">
                      {meth.title}
                    </h4>

                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold mb-3" style={{ color: 'var(--ag-forest-green)' }}>
                      <Tag size={13} />
                      {meth.sectoral_scope}
                    </div>

                    <p className="text-xs text-[var(--ag-text-secondary)] leading-relaxed mb-4">
                      {meth.applicability_summary}
                    </p>

                    {/* Criteria Details */}
                    <div
                      className="p-3.5 rounded-xl text-xs space-y-2 mb-4"
                      style={{ background: 'var(--ag-surface-soft)', border: '1px solid var(--ag-border-subtle)' }}
                    >
                      <div className="flex justify-between">
                        <span className="text-[var(--ag-text-muted)] font-medium">Baseline Approach:</span>
                        <span className="font-semibold text-[var(--ag-text-primary)]">
                          {meth.baseline_approach || 'Dynamic Model / FREL'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--ag-text-muted)] font-medium">Additionality Tool:</span>
                        <span className="font-semibold text-[var(--ag-text-primary)]">
                          {meth.additionality_tool || 'Standardized Matrix'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--ag-text-muted)] font-medium">Monitoring Cycle:</span>
                        <span className="font-semibold text-[var(--ag-forest-green)]">
                          {meth.monitoring_frequency || 'Annual'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t text-xs" style={{ borderColor: 'var(--ag-border-subtle)' }}>
                    <div className="text-[var(--ag-text-muted)]">
                      Active Projects: <strong className="text-[var(--ag-text-primary)]">{meth.active_projects_count || 1}</strong>
                    </div>
                    {meth.reference_url && (
                      <a
                        href={meth.reference_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 font-semibold hover:underline"
                        style={{ color: 'var(--ag-forest-green)' }}
                      >
                        Official Spec <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: STANDARDS & ACCREDITATION FRAMEWORKS */}
      {activeTab === 'standards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {standards.map((std) => (
            <div
              key={std.id}
              className="ag-card flex flex-col justify-between"
              style={{ padding: '24px' }}
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span
                      className="font-mono text-xs font-bold px-2 py-0.5 rounded"
                      style={{
                        background: 'var(--ag-surface-soft)',
                        color: 'var(--ag-forest-green)',
                        border: '1px solid var(--ag-border-subtle)',
                      }}
                    >
                      {std.code}
                    </span>
                    <h3 className="text-base font-bold text-[var(--ag-text-primary)] mt-2 mb-1">
                      {std.name}
                    </h3>
                    <div className="text-xs text-[var(--ag-text-muted)]">
                      Governing Body: <strong className="text-[var(--ag-text-secondary)]">{std.governing_body}</strong> • Edition: {std.documentation_version || 'Active'}
                    </div>
                  </div>
                  <StatusBadge status={std.accreditation_status || 'active'} />
                </div>

                <p className="text-xs text-[var(--ag-text-secondary)] leading-relaxed my-3">
                  {std.description}
                </p>
              </div>

              <div
                className="flex justify-between items-center pt-3 border-t text-xs"
                style={{ borderColor: 'var(--ag-border-subtle)' }}
              >
                <div className="text-[var(--ag-text-muted)]">
                  Methodologies on File: <strong className="text-[var(--ag-forest-green)]">{std.methodologies_count || 0}</strong>
                </div>
                {std.official_url && (
                  <a
                    href={std.official_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 font-semibold hover:underline"
                    style={{ color: 'var(--ag-forest-green)' }}
                  >
                    Registry Portal <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: REGISTER METHODOLOGY */}
      {isRegisterModalOpen && (
        <Modal
          isOpen={isRegisterModalOpen}
          onClose={() => setIsRegisterModalOpen(false)}
          title="Register Carbon Methodology"
          subtitle="Add an accredited calculation methodology to the Alternate Green VVB matrix"
          maxWidth="max-w-2xl"
        >
          <form onSubmit={handleRegisterMethodology} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                  Governing Standard *
                </label>
                <select
                  value={formData.standard_id}
                  onChange={(e) => setFormData({ ...formData, standard_id: e.target.value })}
                  required
                  className="ag-select w-full"
                >
                  {standards.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code} — {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                  Methodology Code *
                </label>
                <input
                  type="text"
                  placeholder="e.g. VM0044 or ACM0006"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  required
                  className="ag-input w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                Methodology Title *
              </label>
              <input
                type="text"
                placeholder="e.g. Methodology for Biochar Utilization in Agricultural Soils"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="ag-input w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                  Sectoral Scope *
                </label>
                <select
                  value={formData.sectoral_scope}
                  onChange={(e) => setFormData({ ...formData, sectoral_scope: e.target.value })}
                  className="ag-select w-full"
                >
                  <option value="Scope 14: AFOLU">Scope 14: AFOLU (Forestry & Agriculture)</option>
                  <option value="Scope 14: AFOLU (Blue Carbon)">Scope 14: AFOLU (Blue Carbon / Coastal)</option>
                  <option value="Scope 1: Energy (Renewable)">Scope 1: Energy (Renewable)</option>
                  <option value="Scope 3: Energy Demand">Scope 3: Energy Demand & Cookstoves</option>
                  <option value="Scope 13: Waste & Agriculture">Scope 13: Waste & Biogas</option>
                  <option value="Scope 4: Manufacturing Industries">Scope 4: Manufacturing & Industrial</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                  Monitoring Cycle
                </label>
                <select
                  value={formData.monitoring_frequency}
                  onChange={(e) => setFormData({ ...formData, monitoring_frequency: e.target.value })}
                  className="ag-select w-full"
                >
                  <option value="Annual">Annual Verification Audit</option>
                  <option value="Biennial">Biennial / Multi-year Cycle</option>
                  <option value="Continuous Telemetry">Continuous SCADA / Telemetry</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                  Baseline Determination Approach
                </label>
                <input
                  type="text"
                  placeholder="e.g. Combined Margin (OM/BM) or FREL"
                  value={formData.baseline_approach}
                  onChange={(e) => setFormData({ ...formData, baseline_approach: e.target.value })}
                  className="ag-input w-full"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                  Additionality Demonstration Tool
                </label>
                <input
                  type="text"
                  placeholder="e.g. CDM Tool 01 (Investment Analysis)"
                  value={formData.additionality_tool}
                  onChange={(e) => setFormData({ ...formData, additionality_tool: e.target.value })}
                  className="ag-input w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                Official Documentation URL
              </label>
              <input
                type="url"
                placeholder="https://verra.org/methodologies/..."
                value={formData.reference_url}
                onChange={(e) => setFormData({ ...formData, reference_url: e.target.value })}
                className="ag-input w-full"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5 text-[var(--ag-text-secondary)]">
                Applicability Summary & Criteria
              </label>
              <textarea
                rows={3}
                placeholder="Summarize project boundaries, eligible feedstock/activities, and exclusion rules..."
                value={formData.applicability_summary}
                onChange={(e) => setFormData({ ...formData, applicability_summary: e.target.value })}
                className="ag-textarea w-full"
              />
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t" style={{ borderColor: 'var(--ag-border-subtle)' }}>
              <button
                type="button"
                onClick={() => setIsRegisterModalOpen(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
              >
                <Plus size={16} />
                {isSubmitting ? 'Registering...' : 'Add to Assurance Matrix'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
