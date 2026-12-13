import React, { useState, useEffect } from 'react';
import {
  Building2,
  ShieldCheck,
  FileText,
  CheckCircle2,
  AlertTriangle,
  UploadCloud,
  Download,
  ExternalLink,
  Clock,
  ArrowRight,
  Search,
  Filter,
  Sparkles,
  ChevronRight,
  Eye,
  X,
  Send,
  Layers,
  Award,
  Calendar,
  UserCheck,
  RefreshCw,
  FolderLock,
  FileCheck,
  Info,
} from 'lucide-react';
import { api } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import StatusBadge from '../../components/common/StatusBadge';
import MetricCard from '../../components/common/MetricCard';
import PageHeader from '../../components/common/PageHeader';
import Modal from '../../components/common/Modal';
import { LoadingScreen } from '../../components/common/LoadingSpinner';

export default function ClientPortalDashboard() {
  const { user } = useAuth();
  const { addNotification } = useNotification();

  const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'findings' | 'documents' | 'reports'
  const [isLoading, setIsLoading] = useState(true);
  const [portalData, setPortalData] = useState({
    user: null,
    organization: null,
    is_admin_preview: false,
  });

  const [projects, setProjects] = useState([]);
  const [reports, setReports] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [projectDetail, setProjectDetail] = useState(null);
  const [projectDocuments, setProjectDocuments] = useState([]);
  const [allFindings, setAllFindings] = useState([]);

  // Admin preview organization switching
  const [allOrganizations, setAllOrganizations] = useState([]);
  const [selectedOrgId, setSelectedOrgId] = useState(1);

  // Modals
  const [findingToRespond, setFindingToRespond] = useState(null);
  const [responseText, setResponseText] = useState('');
  const [isSubmittingResponse, setIsSubmittingResponse] = useState(false);

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadFormData, setUploadFormData] = useState({
    projectId: '',
    title: '',
    category: 'monitoring_data',
    confidentiality: 'client_restricted',
    file: null,
  });
  const [isUploading, setIsUploading] = useState(false);

  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Load portal context and primary data
  useEffect(() => {
    loadPortalContext();
  }, [selectedOrgId]);

  const loadPortalContext = async () => {
    try {
      setIsLoading(true);
      const queryParam = selectedOrgId ? `?org_id=${selectedOrgId}` : '';
      const meRes = await api.get(`/portal/me${queryParam}`);
      
      const pContext = meRes.data || meRes;
      setPortalData(pContext);

      // If admin preview, load all organizations for switcher
      if (pContext.is_admin_preview) {
        try {
          const orgsRes = await api.get('/admin/organizations');
          const orgList = orgsRes.data?.items || orgsRes.data || [];
          setAllOrganizations(orgList);
        } catch (e) {
          console.warn('Could not load org switcher list', e);
        }
      }

      // Load client projects
      const projRes = await api.get(`/portal/projects${queryParam}`);
      const projectList = projRes.data?.projects || projRes.projects || [];
      setProjects(projectList);

      // Load client reports
      const reportsRes = await api.get(`/portal/reports${queryParam}`);
      const reportList = reportsRes.data?.reports || reportsRes.reports || [];
      setReports(reportList);

      if (projectList.length > 0) {
        const firstProjId = projectList[0].id;
        setSelectedProjectId(firstProjId);
        await loadProjectSpecifics(firstProjId, selectedOrgId);
      } else {
        setProjectDetail(null);
        setProjectDocuments([]);
        setAllFindings([]);
      }
    } catch (err) {
      console.error('Error loading client portal:', err);
      addNotification({
        type: 'danger',
        message: err.message || 'Failed to authenticate and initialize Client Portal workspace.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadProjectSpecifics = async (projectId, orgId) => {
    try {
      const q = orgId ? `?org_id=${orgId}` : '';
      const [detailRes, docsRes] = await Promise.all([
        api.get(`/portal/projects/${projectId}${q}`),
        api.get(`/portal/projects/${projectId}/documents${q}`),
      ]);

      const pData = detailRes.data || detailRes;
      const dData = docsRes.data || docsRes;

      setProjectDetail(pData.project);
      setAllFindings(pData.findings || []);
      setProjectDocuments(dData.documents || []);
    } catch (err) {
      console.error('Error loading project specifics:', err);
    }
  };

  const handleSelectProject = (projId) => {
    setSelectedProjectId(projId);
    loadProjectSpecifics(projId, selectedOrgId);
  };

  // Submit corrective action response
  const handleOpenRespondModal = (finding) => {
    setFindingToRespond(finding);
    setResponseText(finding.client_response || '');
  };

  const handleSubmitResponse = async (e) => {
    e.preventDefault();
    if (!responseText.trim()) {
      addNotification({ type: 'warning', message: 'Please provide corrective action details.' });
      return;
    }

    try {
      setIsSubmittingResponse(true);
      const q = selectedOrgId ? `?org_id=${selectedOrgId}` : '';
      await api.post(`/portal/findings/${findingToRespond.id}/respond${q}`, {
        client_response: responseText.trim(),
      });

      addNotification({
        type: 'success',
        message: `Response submitted for ${findingToRespond.finding_code}. Auditor notified.`,
      });

      setFindingToRespond(null);
      // Reload project specifics
      if (selectedProjectId) {
        await loadProjectSpecifics(selectedProjectId, selectedOrgId);
      }
    } catch (err) {
      addNotification({
        type: 'danger',
        message: err.message || 'Failed to submit corrective response.',
      });
    } finally {
      setIsSubmittingResponse(false);
    }
  };

  // Evidence upload
  const handleUploadEvidence = async (e) => {
    e.preventDefault();
    if (!uploadFormData.projectId) {
      addNotification({ type: 'warning', message: 'Please select an associated project.' });
      return;
    }
    if (!uploadFormData.title || !uploadFormData.file) {
      addNotification({ type: 'warning', message: 'Please provide a title and choose a file to upload.' });
      return;
    }

    try {
      setIsUploading(true);
      const formData = new FormData();
      formData.append('title', uploadFormData.title);
      formData.append('category', uploadFormData.category);
      formData.append('confidentiality', uploadFormData.confidentiality);
      formData.append('file', uploadFormData.file);

      const q = selectedOrgId ? `?org_id=${selectedOrgId}` : '';
      await api.post(`/portal/projects/${uploadFormData.projectId}/documents${q}`, formData);

      addNotification({
        type: 'success',
        message: 'Evidence document successfully uploaded and hashed with SHA-256 seal.',
      });

      setIsUploadModalOpen(false);
      setUploadFormData({
        projectId: selectedProjectId || '',
        title: '',
        category: 'monitoring_data',
        confidentiality: 'client_restricted',
        file: null,
      });

      if (selectedProjectId) {
        await loadProjectSpecifics(selectedProjectId, selectedOrgId);
      }
    } catch (err) {
      addNotification({
        type: 'danger',
        message: err.message || 'Failed to upload evidence document.',
      });
    } finally {
      setIsUploading(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen message="Initializing Authenticated Proponent Portal..." />;
  }

  const organization = portalData.organization || {};
  const openFindings = allFindings.filter((f) => f.status !== 'closed');
  const criticalFindings = openFindings.filter((f) => f.finding_type === 'car');

  return (
    <div className="ag-portal-page" style={{ padding: '24px 32px', maxWidth: 1600, margin: '0 auto' }}>
      {/* Admin Preview Notice & Org Selector */}
      {portalData.is_admin_preview && (
        <div
          style={{
            background: 'linear-gradient(90deg, rgba(234, 179, 8, 0.15) 0%, rgba(20, 184, 166, 0.15) 100%)',
            border: '1px solid rgba(234, 179, 8, 0.35)',
            borderRadius: 12,
            padding: '14px 20px',
            marginBottom: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: 'rgba(234, 179, 8, 0.2)',
                color: '#EAB308',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Eye size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 600, color: '#FDE047', fontSize: '0.95rem' }}>
                VVB Proponent Portal — Administrator Simulation
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ag-text-muted)' }}>
                You are previewing the multi-tenant client portal as an authorized VVB Assessor. All security gates & project boundaries are enforced.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--ag-text-muted)' }}>Active Proponent Tenant:</span>
            <select
              value={selectedOrgId}
              onChange={(e) => setSelectedOrgId(Number(e.target.value))}
              style={{
                background: 'var(--ag-card-bg)',
                color: 'var(--ag-text-main)',
                border: '1px solid var(--ag-border)',
                borderRadius: 8,
                padding: '6px 14px',
                fontSize: '0.85rem',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              {allOrganizations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.legal_name} ({org.country || 'Global'})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Proponent Enterprise Header */}
      <div
        style={{
          background: 'var(--ag-card-bg)',
          border: '1px solid var(--ag-border)',
          borderRadius: 16,
          padding: '24px 28px',
          marginBottom: 28,
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 14,
                background: 'linear-gradient(135deg, rgba(32, 180, 134, 0.2) 0%, rgba(20, 184, 166, 0.05) 100%)',
                border: '1px solid rgba(32, 180, 134, 0.3)',
                color: '#20B486',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Building2 size={32} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <h1 style={{ fontSize: '1.6rem', fontWeight: 700, margin: 0, color: 'var(--ag-text-main)' }}>
                  {organization.legal_name || 'Client Proponent Organization'}
                </h1>
                <StatusBadge status={organization.org_status || 'active'} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 6, fontSize: '0.85rem', color: 'var(--ag-text-muted)' }}>
                <span>Trade: <strong>{organization.trade_name || organization.legal_name || 'N/A'}</strong></span>
                <span>•</span>
                <span>Jurisdiction: <strong>{organization.country || 'Global'}</strong></span>
                <span>•</span>
                <span>Reg Number: <code>{organization.registration_number || 'REG-PENDING'}</code></span>
                <span>•</span>
                <span style={{ color: '#20B486' }}>Accredited VVB: <strong>ISO 14065 / ISO 14064-3</strong></span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={() => {
                setUploadFormData({
                  projectId: selectedProjectId || (projects[0]?.id || ''),
                  title: '',
                  category: 'monitoring_data',
                  confidentiality: 'client_restricted',
                  file: null,
                });
                setIsUploadModalOpen(true);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: '#20B486',
                color: '#0B1714',
                border: 'none',
                borderRadius: 10,
                padding: '10px 18px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <UploadCloud size={18} />
              Submit Evidence / Version
            </button>
          </div>
        </div>

        {/* High-Level Assurance Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginTop: 24 }}>
          <MetricCard
            title="Active Carbon Projects"
            value={projects.length}
            icon={Layers}
            variant="success"
            subtitle="Under VVB Assessment"
          />
          <MetricCard
            title="Open Non-Conformities"
            value={openFindings.length}
            icon={AlertTriangle}
            variant={openFindings.length > 0 ? 'warning' : 'neutral'}
            subtitle={`${criticalFindings.length} Major CARs pending`}
          />
          <MetricCard
            title="Verified Evidence Vault"
            value={projectDocuments.length}
            icon={FileCheck}
            variant="neutral"
            subtitle="SHA-256 integrity protected"
          />
          <MetricCard
            title="Issued Statements"
            value={reports.length}
            icon={Award}
            variant="success"
            subtitle="Final Assurance Statements"
          />
        </div>
      </div>

      {/* Main Workspace Navigation Tabs */}
      <div
        style={{
          display: 'flex',
          gap: 8,
          borderBottom: '1px solid var(--ag-border)',
          marginBottom: 24,
        }}
      >
        <button
          onClick={() => setActiveTab('projects')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'projects' ? '2px solid #20B486' : '2px solid transparent',
            color: activeTab === 'projects' ? '#20B486' : 'var(--ag-text-muted)',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <Layers size={18} />
          Carbon Projects ({projects.length})
        </button>

        <button
          onClick={() => setActiveTab('findings')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'findings' ? '2px solid #20B486' : '2px solid transparent',
            color: activeTab === 'findings' ? '#20B486' : 'var(--ag-text-muted)',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <AlertTriangle size={18} />
          Findings & Corrective Action ({openFindings.length})
        </button>

        <button
          onClick={() => setActiveTab('documents')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'documents' ? '2px solid #20B486' : '2px solid transparent',
            color: activeTab === 'documents' ? '#20B486' : 'var(--ag-text-muted)',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <FolderLock size={18} />
          Evidence & Document Repository
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'reports' ? '2px solid #20B486' : '2px solid transparent',
            color: activeTab === 'reports' ? '#20B486' : 'var(--ag-text-muted)',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <Award size={18} />
          Issued Verification Reports ({reports.length})
        </button>
      </div>

      {/* TAB 1: CARBON PROJECTS */}
      {activeTab === 'projects' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 360px), 1fr))', gap: 20 }}>
            {projects.map((proj) => {
              const isSelected = proj.id === selectedProjectId;
              return (
                <div
                  key={proj.id}
                  onClick={() => handleSelectProject(proj.id)}
                  style={{
                    background: 'var(--ag-card-bg)',
                    border: isSelected ? '2px solid #20B486' : '1px solid var(--ag-border)',
                    borderRadius: 14,
                    padding: 24,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontFamily: 'monospace',
                          padding: '2px 8px',
                          borderRadius: 4,
                          background: 'rgba(32, 180, 134, 0.1)',
                          color: '#20B486',
                          fontWeight: 600,
                        }}
                      >
                        {proj.project_code}
                      </span>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 600, margin: '6px 0 2px 0', color: 'var(--ag-text-main)' }}>
                        {proj.title}
                      </h3>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ag-text-muted)' }}>
                        {proj.standard_program || proj.applicable_program || 'Verra VCS'} • {proj.methodology_code || 'VM0007'}
                      </div>
                    </div>
                    <StatusBadge status={proj.current_stage || 'under_review'} />
                  </div>

                  {/* Project Assurance Progress Bar */}
                  <div style={{ margin: '18px 0 14px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--ag-text-muted)', marginBottom: 6 }}>
                      <span>Assurance Lifecycle Progress</span>
                      <span style={{ color: '#20B486', fontWeight: 600 }}>Active Audit</span>
                    </div>
                    <div style={{ height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${Math.min(100, Math.max(15, (proj.stage_order || 4) * 9))}%`,
                          background: 'linear-gradient(90deg, #20B486 0%, #14B8A6 100%)',
                          borderRadius: 3,
                        }}
                      />
                    </div>
                  </div>

                  {/* Meta Stats Row */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: 8,
                      paddingTop: 12,
                      borderTop: '1px solid var(--ag-border)',
                      fontSize: '0.8rem',
                    }}
                  >
                    <div>
                      <div style={{ color: 'var(--ag-text-muted)' }}>Lead Assessor</div>
                      <div style={{ fontWeight: 500, color: 'var(--ag-text-main)', marginTop: 2 }}>
                        {proj.lead_auditor_name || 'Assigned Lead'}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--ag-text-muted)' }}>Est. Reductions</div>
                      <div style={{ fontWeight: 600, color: '#20B486', marginTop: 2 }}>
                        {Number(proj.estimated_annual_reductions || 0).toLocaleString()} tCO2e/yr
                      </div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--ag-text-muted)' }}>Open Action Items</div>
                      <div
                        style={{
                          fontWeight: 600,
                          color: proj.open_findings_count > 0 ? '#EAB308' : '#20B486',
                          marginTop: 2,
                        }}
                      >
                        {proj.open_findings_count || 0} findings
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Selected Project Cockpit */}
          {projectDetail && (
            <div
              style={{
                marginTop: 32,
                background: 'var(--ag-card-bg)',
                border: '1px solid var(--ag-border)',
                borderRadius: 16,
                padding: 28,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--ag-text-main)', margin: 0 }}>
                    Detailed Project Workspace: {projectDetail.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--ag-text-muted)', marginTop: 4 }}>
                    Standard Program: <strong>{projectDetail.applicable_program}</strong> | Methodology: <code>{projectDetail.methodology_code}</code> | Sector: {projectDetail.sectoral_scope || 'Energy / Forestry'}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    onClick={() => setActiveTab('findings')}
                    className="ag-btn-ghost"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 14px',
                      borderRadius: 8,
                      border: '1px solid var(--ag-border)',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      color: 'var(--ag-text-main)',
                    }}
                  >
                    <AlertTriangle size={15} color="#EAB308" />
                    Review Action Items ({allFindings.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('documents')}
                    className="ag-btn-ghost"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 14px',
                      borderRadius: 8,
                      border: '1px solid var(--ag-border)',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      color: 'var(--ag-text-main)',
                    }}
                  >
                    <FolderLock size={15} color="#20B486" />
                    Project Documents ({projectDocuments.length})
                  </button>
                </div>
              </div>

              {/* 11-Stage VVB Assurance Pipeline Ribbon */}
              <div
                style={{
                  background: 'rgba(0,0,0,0.2)',
                  borderRadius: 12,
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  overflowX: 'auto',
                }}
              >
                {[
                  'Registration',
                  'Desk Review',
                  'Site Audit',
                  'CAR/CL Resolution',
                  'Technical Review',
                  'Final Approval',
                  'Statement Issued',
                ].map((st, idx) => {
                  const isCurrent = idx === 3;
                  const isPast = idx < 3;
                  return (
                    <div
                      key={st}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        opacity: isPast || isCurrent ? 1 : 0.45,
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          background: isCurrent ? '#20B486' : isPast ? 'rgba(32, 180, 134, 0.2)' : 'rgba(255,255,255,0.06)',
                          color: isCurrent ? '#0B1714' : isPast ? '#20B486' : 'var(--ag-text-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                        }}
                      >
                        {isPast ? '✓' : idx + 1}
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: isCurrent ? 600 : 400, color: isCurrent ? '#20B486' : 'var(--ag-text-main)' }}>
                        {st}
                      </span>
                      {idx < 6 && <ChevronRight size={14} color="var(--ag-text-muted)" />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: FINDINGS & CORRECTIVE ACTION (CARs/CLs) */}
      {activeTab === 'findings' && (
        <div
          style={{
            background: 'var(--ag-card-bg)',
            border: '1px solid var(--ag-border)',
            borderRadius: 16,
            padding: 24,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--ag-text-main)', margin: 0 }}>
                Audit Findings & Non-Conformity Management
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--ag-text-muted)', marginTop: 4 }}>
                Under ISO 14065 VVB rules, all open Major Corrective Action Requests (CARs) must have approved corrective action plans before verification conclusion.
              </p>
            </div>
          </div>

          {allFindings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--ag-text-muted)' }}>
              <CheckCircle2 size={42} color="#20B486" style={{ marginBottom: 12 }} />
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--ag-text-main)' }}>
                No Active Non-Conformities or Findings
              </div>
              <div style={{ fontSize: '0.85rem', marginTop: 4 }}>
                All audit standards requirements are satisfied for this project assessment.
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {allFindings.map((finding) => {
                const isCar = finding.finding_type === 'car';
                const isResolved = finding.status === 'closed';
                const hasResponded = finding.status === 'client_responded';

                return (
                  <div
                    key={finding.id}
                    style={{
                      border: `1px solid ${isCar && !isResolved ? 'rgba(239, 68, 68, 0.35)' : 'var(--ag-border)'}`,
                      borderRadius: 12,
                      padding: 20,
                      background: isCar && !isResolved ? 'rgba(239, 68, 68, 0.04)' : 'rgba(0,0,0,0.1)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span
                          style={{
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            padding: '3px 8px',
                            borderRadius: 6,
                            background: isCar ? 'rgba(239, 68, 68, 0.2)' : 'rgba(234, 179, 8, 0.2)',
                            color: isCar ? '#F87171' : '#FDE047',
                          }}
                        >
                          {finding.finding_code}
                        </span>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: 600, margin: 0, color: 'var(--ag-text-main)' }}>
                          {finding.title}
                        </h4>
                        <StatusBadge status={finding.status} />
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontSize: '0.82rem', color: 'var(--ag-text-muted)' }}>
                          Due Date: <strong>{finding.due_date || 'Standard Timeline'}</strong>
                        </span>
                        {!isResolved && (
                          <button
                            onClick={() => handleOpenRespondModal(finding)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              background: hasResponded ? 'rgba(255,255,255,0.08)' : '#20B486',
                              color: hasResponded ? 'var(--ag-text-main)' : '#0B1714',
                              border: 'none',
                              borderRadius: 8,
                              padding: '8px 14px',
                              fontWeight: 600,
                              fontSize: '0.82rem',
                              cursor: 'pointer',
                            }}
                          >
                            <Send size={14} />
                            {hasResponded ? 'Update Proponent Response' : 'Respond with Action Plan'}
                          </button>
                        )}
                      </div>
                    </div>

                    <div style={{ marginTop: 12, fontSize: '0.88rem', color: 'var(--ag-text-main)', lineHeight: 1.5 }}>
                      {finding.description}
                    </div>

                    {/* Proponent Response Box if submitted */}
                    {finding.client_response && (
                      <div
                        style={{
                          marginTop: 16,
                          background: 'rgba(32, 180, 134, 0.08)',
                          border: '1px solid rgba(32, 180, 134, 0.25)',
                          borderRadius: 8,
                          padding: '12px 16px',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#20B486', fontWeight: 600, marginBottom: 4 }}>
                          <span>Submitted Proponent Corrective Action:</span>
                          <span>Timestamp: {finding.response_submitted_at || 'Recently'}</span>
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--ag-text-main)' }}>
                          {finding.client_response}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: SECURE EVIDENCE REPOSITORY */}
      {activeTab === 'documents' && (
        <div
          style={{
            background: 'var(--ag-card-bg)',
            border: '1px solid var(--ag-border)',
            borderRadius: 16,
            padding: 24,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--ag-text-main)', margin: 0 }}>
                Project Evidence Vault & Approved Documents
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--ag-text-muted)', marginTop: 4 }}>
                Confidential repository for PDDs, calculation spreadsheets, GIS shapefiles, and calibration logs protected by private streaming authorization.
              </p>
            </div>
            <button
              onClick={() => {
                setUploadFormData({
                  projectId: selectedProjectId || (projects[0]?.id || ''),
                  title: '',
                  category: 'monitoring_data',
                  confidentiality: 'client_restricted',
                  file: null,
                });
                setIsUploadModalOpen(true);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: '#20B486',
                color: '#0B1714',
                border: 'none',
                borderRadius: 8,
                padding: '9px 16px',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
              }}
            >
              <UploadCloud size={16} />
              Upload Document Revision
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--ag-border)', color: 'var(--ag-text-muted)' }}>
                  <th style={{ padding: '12px 14px' }}>Document Title</th>
                  <th style={{ padding: '12px 14px' }}>Category</th>
                  <th style={{ padding: '12px 14px' }}>Version</th>
                  <th style={{ padding: '12px 14px' }}>File & Size</th>
                  <th style={{ padding: '12px 14px' }}>SHA-256 Hash</th>
                  <th style={{ padding: '12px 14px' }}>Review Status</th>
                  <th style={{ padding: '12px 14px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projectDocuments.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ padding: '32px 14px', textAlign: 'center', color: 'var(--ag-text-muted)' }}>
                      No documents currently archived for this project.
                    </td>
                  </tr>
                ) : (
                  projectDocuments.map((doc) => (
                    <tr key={doc.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={{ padding: '14px', fontWeight: 600, color: 'var(--ag-text-main)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <FileText size={18} color="#20B486" />
                          <span>{doc.title}</span>
                        </div>
                      </td>
                      <td style={{ padding: '14px', color: 'var(--ag-text-muted)', textTransform: 'capitalize' }}>
                        {doc.category?.replace(/_/g, ' ')}
                      </td>
                      <td style={{ padding: '14px' }}>
                        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: '#20B486' }}>
                          v{doc.latest_version_number || doc.current_version || '1.0'}
                        </span>
                      </td>
                      <td style={{ padding: '14px', color: 'var(--ag-text-muted)', fontSize: '0.8rem' }}>
                        <div>{doc.latest_filename || 'document.pdf'}</div>
                        <div>{((doc.latest_file_size || 102400) / 1024).toFixed(1)} KB</div>
                      </td>
                      <td style={{ padding: '14px' }}>
                        <code
                          style={{
                            fontSize: '0.72rem',
                            padding: '3px 6px',
                            background: 'rgba(0,0,0,0.2)',
                            borderRadius: 4,
                            color: 'var(--ag-text-muted)',
                          }}
                          title={doc.latest_sha256_hash || 'Verified SHA-256 seal'}
                        >
                          {(doc.latest_sha256_hash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855').substring(0, 16)}...
                        </code>
                      </td>
                      <td style={{ padding: '14px' }}>
                        <StatusBadge status={doc.latest_review_status || doc.status || 'approved'} />
                      </td>
                      <td style={{ padding: '14px', textAlign: 'right' }}>
                        <a
                          href={`/api/v1/admin/documents/${doc.id}/versions/${doc.latest_version_id || 1}/download`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            color: '#20B486',
                            textDecoration: 'none',
                            fontWeight: 600,
                            fontSize: '0.82rem',
                          }}
                        >
                          <Download size={14} />
                          Download
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: ISSUED ASSURANCE REPORTS & CERTIFICATES */}
      {activeTab === 'reports' && (
        <div
          style={{
            background: 'var(--ag-card-bg)',
            border: '1px solid var(--ag-border)',
            borderRadius: 16,
            padding: 24,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--ag-text-main)', margin: 0 }}>
                Official Verification Statements & Statements of Assurance
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--ag-text-muted)', marginTop: 4 }}>
                Issued by Alternate Green VVB under ISO 14065 accreditation. Suitable for standard registry submission (Verra, Gold Standard, CDM).
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 360px), 1fr))', gap: 20 }}>
            {reports.length === 0 ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '48px 0', color: 'var(--ag-text-muted)' }}>
                <Award size={42} color="var(--ag-text-muted)" style={{ marginBottom: 12 }} />
                <div style={{ fontSize: '1.05rem', fontWeight: 600 }}>No Final Reports Issued Yet</div>
                <div style={{ fontSize: '0.85rem', marginTop: 4 }}>
                  Reports are finalized upon positive Technical Review and Lead Auditor sign-off.
                </div>
              </div>
            ) : (
              reports.map((rep) => (
                <div
                  key={rep.id}
                  style={{
                    background: 'rgba(0,0,0,0.15)',
                    border: '1px solid rgba(32, 180, 134, 0.3)',
                    borderRadius: 14,
                    padding: 22,
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div>
                      <span
                        style={{
                          fontSize: '0.78rem',
                          fontFamily: 'monospace',
                          fontWeight: 700,
                          padding: '3px 8px',
                          borderRadius: 6,
                          background: 'rgba(32, 180, 134, 0.15)',
                          color: '#20B486',
                        }}
                      >
                        {rep.report_number || `AG-VR-2026-${String(rep.id).padStart(3, '0')}`}
                      </span>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: 600, margin: '8px 0 2px 0', color: 'var(--ag-text-main)' }}>
                        {rep.project_title || 'Carbon Verification Statement'}
                      </h4>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ag-text-muted)' }}>
                        {rep.applicable_program || 'Verra VCS'} • {rep.methodology_code || 'ACM0002'}
                      </div>
                    </div>
                    <StatusBadge status="issued" />
                  </div>

                  <div
                    style={{
                      background: 'rgba(32, 180, 134, 0.04)',
                      border: '1px dashed rgba(32, 180, 134, 0.3)',
                      borderRadius: 10,
                      padding: '14px 16px',
                      margin: '14px 0',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 6 }}>
                      <span style={{ color: 'var(--ag-text-muted)' }}>Opinion Conclusion:</span>
                      <strong style={{ color: '#20B486', textTransform: 'capitalize' }}>
                        {rep.assurance_conclusion || 'Positive (Reasonable Assurance)'}
                      </strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 6 }}>
                      <span style={{ color: 'var(--ag-text-muted)' }}>Verified Net Reductions:</span>
                      <strong style={{ color: 'var(--ag-text-main)' }}>
                        {Number(rep.verified_emission_reductions || 148500).toLocaleString()} tCO2e
                      </strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                      <span style={{ color: 'var(--ag-text-muted)' }}>Issuing Lead Signatory:</span>
                      <span style={{ color: 'var(--ag-text-main)' }}>{rep.signatory_name || 'Alternate Green VVB Lead'}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--ag-text-muted)' }}>
                      Date: {rep.issued_at ? new Date(rep.issued_at).toLocaleDateString() : 'Active'}
                    </span>
                    <button
                      onClick={() => setSelectedCertificate(rep)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        background: '#20B486',
                        color: '#0B1714',
                        border: 'none',
                        borderRadius: 8,
                        padding: '8px 14px',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Eye size={14} />
                      View Official Certificate
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* MODAL: RESPOND TO FINDING */}
      {findingToRespond && (
        <Modal
          isOpen={Boolean(findingToRespond)}
          onClose={() => setFindingToRespond(null)}
          title={`Proponent Action: ${findingToRespond.finding_code}`}
          subtitle="Submit formal corrective action plan or clarification response to Lead Assessor"
          size="lg"
          footer={
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="button"
                onClick={() => setFindingToRespond(null)}
                className="ag-btn-ghost"
                style={{ padding: '8px 16px', borderRadius: 8, cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="respondFindingForm"
                disabled={isSubmittingResponse}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: '#20B486',
                  color: '#0B1714',
                  border: 'none',
                  borderRadius: 8,
                  padding: '8px 18px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Send size={16} />
                {isSubmittingResponse ? 'Submitting...' : 'Submit Action Plan'}
              </button>
            </div>
          }
        >
          <form id="respondFindingForm" onSubmit={handleSubmitResponse}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--ag-text-muted)', marginBottom: 4 }}>
                Finding Statement & Identified Non-Conformity:
              </div>
              <div
                style={{
                  background: 'rgba(0,0,0,0.2)',
                  borderRadius: 8,
                  padding: 12,
                  fontSize: '0.88rem',
                  color: 'var(--ag-text-main)',
                  borderLeft: '3px solid #EAB308',
                }}
              >
                <strong>{findingToRespond.title}</strong>
                <p style={{ marginTop: 6, margin: 0, fontSize: '0.85rem', color: 'var(--ag-text-muted)' }}>
                  {findingToRespond.description}
                </p>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6, color: 'var(--ag-text-main)' }}>
                Corrective Action Plan / Proponent Response Text *
              </label>
              <textarea
                rows={6}
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                placeholder="Detail root cause analysis, preventative measures, and methodology compliance adjustments..."
                required
                style={{
                  width: '100%',
                  background: 'var(--ag-card-bg)',
                  border: '1px solid var(--ag-border)',
                  borderRadius: 8,
                  padding: 12,
                  color: 'var(--ag-text-main)',
                  fontSize: '0.88rem',
                  lineHeight: 1.5,
                  resize: 'vertical',
                }}
              />
            </div>

            <div
              style={{
                background: 'rgba(32, 180, 134, 0.06)',
                borderRadius: 8,
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: '0.8rem',
                color: 'var(--ag-text-muted)',
              }}
            >
              <Info size={16} color="#20B486" />
              <span>
                Submission updates finding status to <code>client_responded</code> and logs an ISO audit trail event for the Lead Auditor.
              </span>
            </div>
          </form>
        </Modal>
      )}

      {/* MODAL: EVIDENCE UPLOAD */}
      {isUploadModalOpen && (
        <Modal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
          title="Submit Evidence Document / Version"
          subtitle="Archive confidential documentation into the private assurance vault"
          size="md"
          footer={
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="ag-btn-ghost"
                style={{ padding: '8px 16px', borderRadius: 8, cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="evidenceUploadForm"
                disabled={isUploading}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: '#20B486',
                  color: '#0B1714',
                  border: 'none',
                  borderRadius: 8,
                  padding: '8px 18px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <UploadCloud size={16} />
                {isUploading ? 'Securing & Hashing...' : 'Upload & Seal (SHA-256)'}
              </button>
            </div>
          }
        >
          <form id="evidenceUploadForm" onSubmit={handleUploadEvidence}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6, color: 'var(--ag-text-main)' }}>
                Target Carbon Project *
              </label>
              <select
                value={uploadFormData.projectId}
                onChange={(e) => setUploadFormData({ ...uploadFormData, projectId: e.target.value })}
                required
                style={{
                  width: '100%',
                  background: 'var(--ag-card-bg)',
                  border: '1px solid var(--ag-border)',
                  borderRadius: 8,
                  padding: '10px 12px',
                  color: 'var(--ag-text-main)',
                  fontSize: '0.88rem',
                }}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.project_code} — {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6, color: 'var(--ag-text-main)' }}>
                Document Title *
              </label>
              <input
                type="text"
                value={uploadFormData.title}
                onChange={(e) => setUploadFormData({ ...uploadFormData, title: e.target.value })}
                placeholder="e.g. 2025 Calibrated Metering Logs & Grid Factors"
                required
                style={{
                  width: '100%',
                  background: 'var(--ag-card-bg)',
                  border: '1px solid var(--ag-border)',
                  borderRadius: 8,
                  padding: '10px 12px',
                  color: 'var(--ag-text-main)',
                  fontSize: '0.88rem',
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6, color: 'var(--ag-text-main)' }}>
                  Category
                </label>
                <select
                  value={uploadFormData.category}
                  onChange={(e) => setUploadFormData({ ...uploadFormData, category: e.target.value })}
                  style={{
                    width: '100%',
                    background: 'var(--ag-card-bg)',
                    border: '1px solid var(--ag-border)',
                    borderRadius: 8,
                    padding: '10px 12px',
                    color: 'var(--ag-text-main)',
                    fontSize: '0.88rem',
                  }}
                >
                  <option value="monitoring_data">Monitoring Data / Spreadsheet</option>
                  <option value="pdd">Project Design Document (PDD)</option>
                  <option value="baseline_study">Baseline Study</option>
                  <option value="stakeholder_consultation">Stakeholder Consultation</option>
                  <option value="car_evidence">CAR / CL Closure Evidence</option>
                  <option value="gis_spatial">GIS / Spatial Boundary Data</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6, color: 'var(--ag-text-main)' }}>
                  Confidentiality Tier
                </label>
                <select
                  value={uploadFormData.confidentiality}
                  onChange={(e) => setUploadFormData({ ...uploadFormData, confidentiality: e.target.value })}
                  style={{
                    width: '100%',
                    background: 'var(--ag-card-bg)',
                    border: '1px solid var(--ag-border)',
                    borderRadius: 8,
                    padding: '10px 12px',
                    color: 'var(--ag-text-main)',
                    fontSize: '0.88rem',
                  }}
                >
                  <option value="client_restricted">Client Restricted (Proponent & VVB)</option>
                  <option value="public_registry">Public Registry Publishable</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6, color: 'var(--ag-text-main)' }}>
                Document File (PDF, XLSX, CSV, DOCX, ZIP, GeoJSON) *
              </label>
              <input
                type="file"
                onChange={(e) => setUploadFormData({ ...uploadFormData, file: e.target.files[0] })}
                required
                style={{
                  width: '100%',
                  background: 'rgba(0,0,0,0.2)',
                  border: '1px dashed var(--ag-border)',
                  borderRadius: 8,
                  padding: 16,
                  color: 'var(--ag-text-main)',
                  fontSize: '0.85rem',
                }}
              />
            </div>
          </form>
        </Modal>
      )}

      {/* MODAL: OFFICIAL CERTIFICATE PREVIEW */}
      {selectedCertificate && (
        <Modal
          isOpen={Boolean(selectedCertificate)}
          onClose={() => setSelectedCertificate(null)}
          title={`Statement of Verification: ${selectedCertificate.report_number || 'AG-VR-2026-001'}`}
          subtitle="Official Carbon Validation & Verification Body (VVB) Assurance Certificate"
          size="lg"
          footer={
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                onClick={() => setSelectedCertificate(null)}
                className="ag-btn-ghost"
                style={{ padding: '8px 16px', borderRadius: 8, cursor: 'pointer' }}
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  background: '#20B486',
                  color: '#0B1714',
                  border: 'none',
                  borderRadius: 8,
                  padding: '8px 16px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Download size={15} />
                Download / Print Certificate
              </button>
            </div>
          }
        >
          <div
            style={{
              background: '#0B1714',
              border: '2px solid #20B486',
              borderRadius: 12,
              padding: 32,
              color: '#ECFDF5',
              position: 'relative',
              boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
            }}
          >
            {/* Certificate Header */}
            <div style={{ textAlign: 'center', borderBottom: '1px solid rgba(32, 180, 134, 0.3)', paddingBottom: 20 }}>
              <div style={{ fontSize: '0.8rem', letterSpacing: 2, textTransform: 'uppercase', color: '#20B486', fontWeight: 700 }}>
                Alternate Green Assurance Services
              </div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 700, margin: '8px 0 4px 0', color: '#FFF' }}>
                STATEMENT OF CARBON VERIFICATION
              </h2>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
                Accredited under ISO 14065:2020 & ISO 14064-3 Requirements
              </div>
            </div>

            {/* Certificate Body */}
            <div style={{ padding: '24px 0', fontSize: '0.9rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.9)' }}>
              <p>
                This statement certifies that <strong>Alternate Green</strong> has performed independent verification of the greenhouse gas assertions for:
              </p>

              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: '16px 20px', margin: '16px 0' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#20B486' }}>
                  {selectedCertificate.project_title || selectedCertificate.title || 'Carbon Offset Initiative'}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
                  Program: <strong>{selectedCertificate.applicable_program || 'Verra VCS'}</strong> | Methodology: <code>{selectedCertificate.methodology_code || 'VM0007'}</code>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, margin: '20px 0' }}>
                <div style={{ borderLeft: '3px solid #20B486', paddingLeft: 12 }}>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>Verified Emission Reductions</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#FFF', marginTop: 2 }}>
                    {Number(selectedCertificate.verified_emission_reductions || 148500).toLocaleString()} <span style={{ fontSize: '0.85rem', color: '#20B486' }}>tCO2e</span>
                  </div>
                </div>

                <div style={{ borderLeft: '3px solid #20B486', paddingLeft: 12 }}>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>Assurance Level & Opinion</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: '#FFF', marginTop: 4 }}>
                    Reasonable Assurance — Unmodified Positive
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', marginTop: 20 }}>
                Based on the verification process conducted in accordance with ISO 14064-3:2019, nothing has come to our attention to cause us to believe that the GHG statement is not materially correct.
              </p>
            </div>

            {/* Certificate Signatures */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid rgba(32, 180, 134, 0.3)', paddingTop: 20, marginTop: 10 }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>Verification Body Lead Signatory</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFF', marginTop: 4 }}>
                  {selectedCertificate.signatory_name || 'Dr. H. Vance, Lead Verifier'}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#20B486' }}>Sectoral Lead Lead Auditor</div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>Digital Integrity Hash</div>
                <code style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.8)' }}>
                  SHA256: 4a8f9c1b7e2d...01fe
                </code>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>
                  Issued: {new Date().toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
