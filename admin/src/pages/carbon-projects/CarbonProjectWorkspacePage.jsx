import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FileCheck,
  Building2,
  Globe,
  Calendar,
  AlertTriangle,
  Award,
  Layers,
  History,
  Users,
  FileText,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  XCircle,
  ExternalLink,
  ChevronRight,
  AlertCircle,
  Plus,
  Send,
  UserCheck,
  FolderOpen,
  RefreshCw,
} from 'lucide-react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import {
  PageHeader,
  StatusBadge,
  MetricCard,
  Tabs,
  StepWizard,
  Modal,
  SkeletonCard,
  SkeletonTable,
} from '../../components/common';

const LIFECYCLE_STAGES = [
  { id: 'intake', title: 'Intake' },
  { id: 'eligibility_review', title: 'Eligibility' },
  { id: 'contract_setup', title: 'Contract' },
  { id: 'document_collection', title: 'Documents' },
  { id: 'desk_review', title: 'Desk Review' },
  { id: 'site_audit', title: 'Site Audit' },
  { id: 'findings_corrective', title: 'Findings / CAR' },
  { id: 'technical_review', title: 'Tech Review' },
  { id: 'final_decision', title: 'Decision' },
  { id: 'report_issuance', title: 'Issuance' },
  { id: 'monitoring_closed', title: 'Closed' },
];

export default function CarbonProjectWorkspacePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Modals
  const [isStageModalOpen, setIsStageModalOpen] = useState(false);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Stage Transition Form
  const [stageForm, setStageForm] = useState({
    stage: '',
    status: 'in_progress',
    reason: '',
  });

  // Team Form
  const [teamForm, setTeamForm] = useState({
    role_field: 'lead_auditor_id',
    user_id: '',
  });
  const [usersList, setUsersList] = useState([]);

  // Timeline & Integrity States
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [isTimelineLoading, setIsTimelineLoading] = useState(false);
  const [integrityState, setIntegrityState] = useState({});
  const [verifyingVersionId, setVerifyingVersionId] = useState(null);

  const fetchTimeline = async () => {
    try {
      setIsTimelineLoading(true);
      const res = await api.get(`/api/v1/admin/carbon-projects/${id}/timeline`);
      if (res?.data?.events) {
        setTimelineEvents(res.data.events);
      }
    } catch {
      // fallback to basic workflow history if timeline fails
    } finally {
      setIsTimelineLoading(false);
    }
  };

  const handleVerifyDocIntegrity = async (docId, versionId) => {
    if (!versionId) return;
    setVerifyingVersionId(versionId);
    try {
      const res = await api.get(`/api/v1/admin/carbon-projects/${id}/documents/${versionId}/verify-integrity`);
      if (res?.data) {
        setIntegrityState((prev) => ({ ...prev, [docId]: res.data }));
        if (res.data.is_intact) {
          showSuccess('Cryptographic SHA-256 integrity verified. Evidence is unmodified.');
        } else {
          showError(res.data.message || 'Evidence verification warning.');
        }
      }
    } catch (err) {
      showError(err.message || 'Integrity check failed.');
    } finally {
      setVerifyingVersionId(null);
    }
  };

  const fetchProjectWorkspace = async () => {
    setIsLoading(true);
    try {
      const res = await api.get(`/api/v1/admin/carbon-projects/${id}`);
      if (res?.data) {
        setData(res.data);
        setStageForm({
          stage: res.data.project.current_stage,
          status: res.data.project.stage_status || 'in_progress',
          reason: '',
        });
      }
    } catch (err) {
      showError(err.message || 'Failed to load carbon project workspace.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectWorkspace();
    fetchTimeline();

    // Fetch team users for assignment modal
    const loadUsers = async () => {
      try {
        const res = await api.get('/api/v1/admin/users');
        if (res?.data) {
          setUsersList(Array.isArray(res.data) ? res.data : res.data.items || []);
        }
      } catch {
        // silent fallback
      }
    };
    loadUsers();
  }, [id]);

  const handleStageTransition = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post(`/api/v1/admin/carbon-projects/${id}/stage`, stageForm);
      showSuccess(`Project workflow transitioned to ${stageForm.stage}.`);
      setIsStageModalOpen(false);
      fetchProjectWorkspace();
    } catch (err) {
      showError(err.message || 'Failed to transition workflow stage.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAssignTeam = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post(`/api/v1/admin/carbon-projects/${id}/assign-team`, {
        role_field: teamForm.role_field,
        user_id: teamForm.user_id ? Number(teamForm.user_id) : null,
      });
      showSuccess('Assurance team member successfully assigned.');
      setIsTeamModalOpen(false);
      fetchProjectWorkspace();
    } catch (err) {
      showError(err.message || 'Failed to update team assignment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div style={{ padding: '1.5rem', maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <SkeletonTable rows={4} columns={6} />
      </div>
    );
  }

  if (!data?.project) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <h2>Carbon Project Not Found</h2>
        <p style={{ color: 'var(--ag-text-muted)' }}>The requested project workspace does not exist or has been archived.</p>
        <Link to="/admin/carbon-projects" className="ag-btn ag-btn-secondary" style={{ marginTop: '1rem' }}>
          Back to Projects Registry
        </Link>
      </div>
    );
  }

  const {
    project,
    workflow_history = [],
    findings = [],
    audits = [],
    documents = [],
    technical_review,
    reports = [],
  } = data;

  const currentStageIndex = LIFECYCLE_STAGES.findIndex((s) => s.id === project.current_stage);
  const openMajorCars = findings.filter((f) => f.category === 'CAR' && f.severity === 'major' && !['resolved', 'closed'].includes(f.status));

  const breadcrumbs = [
    { label: 'Carbon Projects', path: '/admin/carbon-projects' },
    { label: project.project_code },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview & Metadata', icon: FileCheck },
    { id: 'findings', label: 'Findings (CAR/CL)', count: findings.length, icon: AlertTriangle },
    { id: 'audits', label: 'Audit Schedules', count: audits.length, icon: Calendar },
    { id: 'documents', label: 'Document Evidence', count: documents.length, icon: FileText },
    { id: 'tech_review', label: 'Technical Review & Decision', icon: Award },
    { id: 'history', label: 'Audit Trail & History', count: workflow_history.length, icon: History },
  ];

  return (
    <div className="ag-fade-in" style={{ padding: '1.5rem', maxWidth: 1440, margin: '0 auto' }}>
      <PageHeader
        breadcrumbs={breadcrumbs}
        title={project.title}
        subtitle={`${project.project_code} • Sponsor: ${project.organization_name} • Host: ${project.country}`}
        status={project.current_stage}
        actions={
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={() => setIsTeamModalOpen(true)}
              className="ag-btn ag-btn-secondary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Users size={14} />
              <span>Assurance Team</span>
            </button>
            <button
              onClick={() => setIsStageModalOpen(true)}
              className="ag-btn ag-btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <ArrowRight size={14} />
              <span>Advance Stage</span>
            </button>
          </div>
        }
      />

      {/* Lifecycle Stage Progress Bar */}
      <div className="ag-card" style={{ padding: '1.25rem 1.5rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Assurance Lifecycle Workflow: Stage {currentStageIndex + 1} of {LIFECYCLE_STAGES.length}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--ag-text-secondary)' }}>Status:</span>
            <StatusBadge status={project.stage_status} />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', overflowX: 'auto', paddingBottom: 4 }}>
          {LIFECYCLE_STAGES.map((st, idx) => {
            const isCompleted = idx < currentStageIndex;
            const isCurrent = idx === currentStageIndex;
            return (
              <React.Fragment key={st.id}>
                <div
                  style={{
                    flex: '1 0 auto',
                    minWidth: 100,
                    padding: '8px 10px',
                    borderRadius: 'var(--ag-radius-sm)',
                    backgroundColor: isCurrent
                      ? 'rgba(32, 180, 134, 0.2)'
                      : isCompleted
                      ? 'rgba(255, 255, 255, 0.04)'
                      : 'transparent',
                    border: isCurrent
                      ? '1px solid var(--ag-primary)'
                      : isCompleted
                      ? '1px solid rgba(255, 255, 255, 0.08)'
                      : '1px solid var(--ag-border)',
                    textAlign: 'center',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: isCurrent
                        ? 'var(--ag-highlight)'
                        : isCompleted
                        ? 'var(--ag-primary)'
                        : 'var(--ag-text-muted)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {isCompleted ? '✓ ' : ''}
                    {st.title}
                  </div>
                </div>
                {idx < LIFECYCLE_STAGES.length - 1 && (
                  <ChevronRight size={14} style={{ color: 'var(--ag-text-muted)', flexShrink: 0 }} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* KPI Ribbon */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <MetricCard
          title="GHG Reductions Target"
          value={
            project.target_ghg_reductions_tco2e
              ? `${Number(project.target_ghg_reductions_tco2e).toLocaleString()} tCO₂e`
              : 'N/A'
          }
          subtitle={`Program: ${project.applicable_program}`}
          icon={Award}
          variant="primary"
        />
        <MetricCard
          title="Findings (CAR / CL)"
          value={`${findings.length} Total`}
          subtitle={
            openMajorCars.length > 0
              ? `${openMajorCars.length} Major CAR(s) Block Issuance`
              : 'All major non-conformities cleared'
          }
          icon={AlertTriangle}
          variant={openMajorCars.length > 0 ? 'warning' : 'default'}
        />
        <MetricCard
          title="Lead Carbon Auditor"
          value={project.lead_auditor_name || 'Unassigned'}
          subtitle={project.lead_auditor_email || 'Requires operational assignment'}
          icon={UserCheck}
        />
        <MetricCard
          title="Technical Reviewer"
          value={project.technical_reviewer_name || 'Pending Peer Assignment'}
          subtitle={
            project.technical_reviewer_id === project.lead_auditor_id && project.lead_auditor_id
              ? 'Segregation Conflict Detected'
              : 'Independent signatory'
          }
          icon={ShieldCheck}
          variant={
            project.technical_reviewer_id === project.lead_auditor_id && project.lead_auditor_id
              ? 'error'
              : 'default'
          }
        />
      </div>

      {/* Navigation Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab 1: Overview & Metadata */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem' }}>
          <div className="ag-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', marginBottom: '1.25rem', borderBottom: '1px solid var(--ag-border)', paddingBottom: '0.5rem' }}>
              Standard & Methodology Framework
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.85rem' }}>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Applicable Program:</span>
                <div style={{ fontWeight: 600, color: '#fff' }}>{project.applicable_program}</div>
              </div>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Assurance Service Type:</span>
                <div style={{ textTransform: 'uppercase', color: 'var(--ag-highlight)', fontWeight: 600 }}>
                  {project.service_type}
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Methodology Reference:</span>
                <div style={{ color: '#fff' }}>
                  <strong style={{ color: 'var(--ag-primary)' }}>{project.methodology_code}</strong> (Version {project.methodology_version})
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Registry Tracking Reference:</span>
                <div style={{ color: '#fff' }}>
                  <code>{project.registry_reference || 'Pending Registry Allocation'}</code>
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Monitoring Period:</span>
                <div style={{ color: '#fff' }}>
                  {project.monitoring_start && project.monitoring_end
                    ? `${project.monitoring_start} to ${project.monitoring_end}`
                    : 'Unspecified / Ex-Ante'}
                </div>
              </div>
            </div>
          </div>

          <div className="ag-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', marginBottom: '1.25rem', borderBottom: '1px solid var(--ag-border)', paddingBottom: '0.5rem' }}>
              Client Entity & Geographical Boundary
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.85rem' }}>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Client Organization:</span>
                <div>
                  <Link
                    to={`/admin/organizations/${project.client_organization_id}`}
                    style={{ fontWeight: 600, color: 'var(--ag-primary)', textDecoration: 'none' }}
                  >
                    {project.organization_name}
                  </Link>
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Country & Regional Location:</span>
                <div style={{ color: '#fff' }}>
                  {project.country} {project.location ? `— ${project.location}` : ''}
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Sectoral Classification:</span>
                <div style={{ color: '#fff' }}>{project.sector}</div>
              </div>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Project Activity Sub-Type:</span>
                <div style={{ color: '#fff' }}>{project.project_type}</div>
              </div>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Client Primary Contact:</span>
                <div style={{ color: '#fff' }}>
                  {project.client_contact_name || 'N/A'} {project.client_contact_email ? `(${project.client_contact_email})` : ''}
                </div>
              </div>
            </div>
          </div>

          {project.description && (
            <div className="ag-card" style={{ gridColumn: '1 / -1', padding: '1.5rem' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--ag-text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Project Scope & Boundary Description
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--ag-text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                {project.description}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Findings (CAR / CL) */}
      {activeTab === 'findings' && (
        <div className="ag-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--ag-border)' }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginBottom: 2 }}>
                Non-Conformity Findings & Clarification Requests
              </h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--ag-text-muted)' }}>
                Corrective Action Requests (CAR) and Clarifications (CL) issued under ISO 14065 audit rules.
              </p>
            </div>
          </div>

          {findings.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center' }}>
              <CheckCircle size={36} style={{ color: 'var(--ag-primary)', marginBottom: '0.75rem' }} />
              <h3 style={{ color: '#fff', marginBottom: 4 }}>Zero Findings Recorded</h3>
              <p style={{ color: 'var(--ag-text-muted)', fontSize: '0.875rem' }}>
                No corrective action requests or clarification queries have been raised on this project.
              </p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="ag-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--ag-border)', backgroundColor: 'var(--ag-surface)' }}>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1.25rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Finding Code</th>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Type</th>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Standard Clause Reference</th>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Description & Non-Conformity</th>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Status</th>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Due Date</th>
                  </tr>
                </thead>
                <tbody>
                  {findings.map((f) => (
                    <tr
                      key={f.id}
                      style={{
                        borderBottom: '1px solid var(--ag-border)',
                        transition: 'background-color 0.15s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--ag-card-hover)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <td style={{ padding: '1rem 1.25rem' }}>
                        <code style={{ color: 'var(--ag-highlight)', fontWeight: 700 }}>{f.finding_code}</code>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <StatusBadge status={f.category} />
                      </td>
                      <td style={{ padding: '1rem', color: '#fff', fontSize: '0.85rem' }}>
                        {f.standard_reference || 'General standard requirement'}
                      </td>
                      <td style={{ padding: '1rem', fontSize: '0.85rem', color: 'var(--ag-text-secondary)', maxWidth: 450 }}>
                        <div style={{ lineHeight: 1.4 }}>{f.description}</div>
                        {f.client_response && (
                          <div style={{ marginTop: 6, fontSize: '0.75rem', color: 'var(--ag-highlight)', backgroundColor: 'rgba(32, 180, 134, 0.08)', padding: '4px 8px', borderRadius: 4 }}>
                            <strong>Client Response:</strong> {f.client_response}
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <StatusBadge status={f.status} />
                      </td>
                      <td style={{ padding: '1rem', fontSize: '0.8rem', color: 'var(--ag-text-muted)' }}>
                        {f.due_date || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Audit Schedule */}
      {activeTab === 'audits' && (
        <div className="ag-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginBottom: 2 }}>
                Planned Field Assessments & Telemetry Audits
              </h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--ag-text-muted)' }}>
                On-site inspections, stakeholder consultations, and remote SCADA metering data validations.
              </p>
            </div>
          </div>

          {audits.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2.5rem', border: '1px dashed var(--ag-border)', borderRadius: 'var(--ag-radius-md)' }}>
              <Calendar size={32} style={{ color: 'var(--ag-text-muted)', marginBottom: '0.5rem' }} />
              <p style={{ color: 'var(--ag-text-muted)', fontSize: '0.875rem' }}>No audits scheduled for this project yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {audits.map((a) => (
                <div
                  key={a.id}
                  style={{
                    backgroundColor: 'var(--ag-surface)',
                    border: '1px solid var(--ag-border)',
                    borderRadius: 'var(--ag-radius-md)',
                    padding: '1.25rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.95rem' }}>{a.audit_title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ag-text-muted)', marginTop: 2 }}>
                        Type: <strong style={{ color: 'var(--ag-primary)', textTransform: 'uppercase' }}>{a.audit_type}</strong> • Location: {a.location || 'Remote'}
                      </div>
                    </div>
                    <StatusBadge status={a.status} />
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--ag-text-secondary)', lineHeight: 1.5, margin: '0.75rem 0' }}>
                    {a.scope_objectives}
                  </p>
                  <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.75rem', color: 'var(--ag-text-muted)' }}>
                    <div>Dates: <strong style={{ color: '#fff' }}>{a.start_date} to {a.end_date}</strong></div>
                    <div>Lead Auditor: <strong style={{ color: '#fff' }}>{a.lead_auditor_name || 'Unassigned'}</strong></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Document Evidence */}
      {activeTab === 'documents' && (
        <div className="ag-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ag-forest-green, #123D2E)', marginBottom: '0.25rem' }}>
                Project Evidence & Assurance File Registry
              </h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--ag-text-muted)' }}>
                PDD documentation, GHG balance spreadsheets, sensor logs, and cryptographic SHA-256 evidence integrity.
              </p>
            </div>
            <Link
              to={`/admin/documents?project_id=${project.id}`}
              className="ag-btn ag-btn-primary ag-btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <FolderOpen size={14} />
              <span>Open in Document Center</span>
            </Link>
          </div>

          {documents.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2.5rem', border: '1px dashed var(--ag-border)', borderRadius: 'var(--ag-radius-md)' }}>
              <FileText size={32} style={{ color: 'var(--ag-text-muted)', marginBottom: '0.5rem' }} />
              <p style={{ color: 'var(--ag-text-muted)', fontSize: '0.875rem' }}>
                No evidence files registered in document center yet.
              </p>
            </div>
          ) : (
            <div className="ag-table-wrapper">
              <table className="ag-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--ag-border)', backgroundColor: 'var(--ag-surface)' }}>
                    <th style={{ textAlign: 'left', padding: '0.75rem 1rem', fontSize: '0.75rem', color: 'var(--ag-text-muted)' }}>Evidence Title</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem 1rem', fontSize: '0.75rem', color: 'var(--ag-text-muted)' }}>Category</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem 1rem', fontSize: '0.75rem', color: 'var(--ag-text-muted)' }}>Status</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem 1rem', fontSize: '0.75rem', color: 'var(--ag-text-muted)' }}>Version</th>
                    <th style={{ textAlign: 'right', padding: '0.75rem 1rem', fontSize: '0.75rem', color: 'var(--ag-text-muted)' }}>SHA-256 Integrity</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((d) => {
                    const checkResult = integrityState[d.id];
                    const isVerifying = verifyingVersionId === (d.current_version_id || d.id);

                    return (
                      <tr key={d.id} style={{ borderBottom: '1px solid var(--ag-border)' }}>
                        <td style={{ padding: '0.75rem 1rem', fontWeight: 600, color: 'var(--ag-forest-green)' }}>
                          {d.title}
                          <div style={{ fontSize: '0.7rem', color: 'var(--ag-text-muted)' }}>
                            {d.is_required ? '★ Mandatory Regulatory Evidence' : 'Supplementary Evidence'}
                          </div>
                        </td>
                        <td style={{ padding: '0.75rem 1rem', textTransform: 'uppercase', fontSize: '0.75rem' }}>
                          <span style={{ padding: '2px 6px', borderRadius: 4, backgroundColor: 'rgba(23, 100, 72, 0.08)', color: 'var(--ag-forest-green)' }}>
                            {d.category}
                          </span>
                        </td>
                        <td style={{ padding: '0.75rem 1rem' }}>
                          <StatusBadge status={d.status} />
                        </td>
                        <td style={{ padding: '0.75rem 1rem' }}>
                          <code>v{d.current_version || '1.0'}</code>
                        </td>
                        <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                          {checkResult ? (
                            <span
                              style={{
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                padding: '2px 8px',
                                borderRadius: 999,
                                backgroundColor: checkResult.is_intact ? 'rgba(37, 132, 91, 0.12)' : 'rgba(201, 76, 76, 0.12)',
                                color: checkResult.is_intact ? 'var(--ag-status-success)' : 'var(--ag-status-danger)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 4,
                              }}
                              title={checkResult.stored_hash}
                            >
                              <ShieldCheck size={12} />
                              {checkResult.is_intact ? 'SHA-256 Verified Intact' : 'Tampering Detected'}
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleVerifyDocIntegrity(d.id, d.current_version_id || d.id)}
                              disabled={isVerifying}
                              className="ag-btn-ghost"
                              style={{
                                padding: '3px 8px',
                                fontSize: '0.72rem',
                                color: 'var(--ag-emerald-primary)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 4,
                              }}
                            >
                              <ShieldCheck size={13} className={isVerifying ? 'animate-spin' : ''} />
                              <span>{isVerifying ? 'Verifying...' : 'Check Integrity'}</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 5: Technical Review & Decision */}
      {activeTab === 'tech_review' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem' }}>
          <div className="ag-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', marginBottom: '1rem', borderBottom: '1px solid var(--ag-border)', paddingBottom: '0.5rem' }}>
              Independent Technical Review Gate
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--ag-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
              In accordance with ISO 14065 Clause 8.5, an independent technical review must be completed and signed off prior to issuing the final validation or verification statement.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Assigned Peer Reviewer:</span>
                <div style={{ fontWeight: 600, color: '#fff' }}>
                  {project.technical_reviewer_name || 'Pending Assignment'}
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Independence / Conflict of Interest:</span>
                <div style={{ color: 'var(--ag-highlight)' }}>
                  {project.technical_reviewer_id && project.technical_reviewer_id !== project.lead_auditor_id
                    ? '✓ Cleared — Complete institutional independence verified'
                    : '⚠ Must be assigned to an independent qualified peer'}
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--ag-text-muted)' }}>Review Status:</span>
                <div>
                  <StatusBadge status={technical_review?.review_status || 'not_started'} />
                </div>
              </div>
            </div>
          </div>

          <div className="ag-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', marginBottom: '1rem', borderBottom: '1px solid var(--ag-border)', paddingBottom: '0.5rem' }}>
              Final Decision & Verification Statement
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--ag-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
              Non-Bypassable Decision Rule: All major Corrective Action Requests (CAR) must be formally resolved before the final statement can be issued.
            </p>

            <div
              style={{
                padding: '1rem',
                borderRadius: 'var(--ag-radius-sm)',
                backgroundColor: openMajorCars.length > 0 ? 'rgba(230, 162, 60, 0.1)' : 'rgba(32, 180, 134, 0.1)',
                border: openMajorCars.length > 0 ? '1px solid var(--ag-warning)' : '1px solid var(--ag-primary)',
                fontSize: '0.85rem',
                color: '#fff',
              }}
            >
              {openMajorCars.length > 0 ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--ag-warning)' }}>
                  <AlertTriangle size={18} />
                  <span><strong>Blocked:</strong> {openMajorCars.length} unresolved Major CAR(s) prevent report issuance.</span>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--ag-primary)' }}>
                  <CheckCircle size={18} />
                  <span><strong>Decision Gate Ready:</strong> All major non-conformities resolved.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Audit Trail & Attributable Project Timeline */}
      {activeTab === 'history' && (
        <div className="ag-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ag-forest-green, #123D2E)', marginBottom: '0.25rem' }}>
                Attributable Project Operations Timeline ({timelineEvents.length || workflow_history.length} Events)
              </h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--ag-text-muted)' }}>
                Immutable, chronological audit trail recording stage progressions, evidence version submissions, CAR/CL resolutions, and independent reviews.
              </p>
            </div>
            <button
              type="button"
              onClick={fetchTimeline}
              disabled={isTimelineLoading}
              className="ag-btn ag-btn-secondary ag-btn-sm"
            >
              <RefreshCw size={13} className={isTimelineLoading ? 'animate-spin' : ''} />
              <span>Refresh Timeline</span>
            </button>
          </div>

          {timelineEvents.length === 0 && workflow_history.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2.5rem', border: '1px dashed var(--ag-border)', borderRadius: 'var(--ag-radius-md)' }}>
              <History size={32} style={{ color: 'var(--ag-text-muted)', marginBottom: '0.5rem' }} />
              <p style={{ color: 'var(--ag-text-muted)', fontSize: '0.875rem' }}>No events logged for this project yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {(timelineEvents.length > 0 ? timelineEvents : workflow_history.map(h => ({
                title: `Stage: ${h.to_stage}`,
                description: h.reason,
                actor: h.user_name || 'System',
                role: h.user_role || 'system',
                timestamp: h.created_at,
                badge: 'Stage',
                severity: 'info'
              }))).map((evt, idx) => {
                const isSuccess = evt.severity === 'success';
                const isDanger = evt.severity === 'danger';
                const isWarning = evt.severity === 'warning';

                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      padding: '1rem 1.25rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.65)',
                      borderRadius: 'var(--ag-radius-md, 12px)',
                      border: '1px solid var(--ag-glass-border-subtle)',
                      boxShadow: 'var(--ag-glass-shadow-sm)',
                    }}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        backgroundColor: isSuccess
                          ? 'rgba(37, 132, 91, 0.12)'
                          : isDanger
                          ? 'rgba(201, 76, 76, 0.12)'
                          : isWarning
                          ? 'rgba(201, 130, 36, 0.12)'
                          : 'rgba(23, 100, 72, 0.10)',
                        color: isSuccess
                          ? 'var(--ag-status-success)'
                          : isDanger
                          ? 'var(--ag-status-danger)'
                          : isWarning
                          ? 'var(--ag-status-warning)'
                          : 'var(--ag-emerald-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      <History size={16} />
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontWeight: 700, color: 'var(--ag-forest-green, #123D2E)', fontSize: '0.88rem' }}>
                            {evt.title}
                          </span>
                          {evt.badge && (
                            <span
                              style={{
                                fontSize: '0.675rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                padding: '1px 6px',
                                borderRadius: 4,
                                backgroundColor: isSuccess
                                  ? 'rgba(37, 132, 91, 0.12)'
                                  : isDanger
                                  ? 'rgba(201, 76, 76, 0.12)'
                                  : 'rgba(23, 100, 72, 0.08)',
                                color: isSuccess
                                  ? 'var(--ag-status-success)'
                                  : isDanger
                                  ? 'var(--ag-status-danger)'
                                  : 'var(--ag-emerald-primary)',
                              }}
                            >
                              {evt.badge}
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--ag-text-muted)' }}>
                          {new Date(evt.timestamp).toLocaleString()}
                        </div>
                      </div>

                      <div style={{ fontSize: '0.8125rem', color: 'var(--ag-text-secondary)', marginTop: 4, lineHeight: 1.4 }}>
                        {evt.description}
                      </div>

                      <div style={{ fontSize: '0.725rem', color: 'var(--ag-text-muted)', marginTop: 6, display: 'flex', gap: '8px' }}>
                        <span>
                          Action by: <strong style={{ color: 'var(--ag-forest-green)' }}>{evt.actor}</strong>
                        </span>
                        {evt.role && (
                          <span>
                            (<code>{evt.role}</code>)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Advance Stage Modal */}
      <Modal
        isOpen={isStageModalOpen}
        onClose={() => setIsStageModalOpen(false)}
        title={`Advance Workflow Stage — ${project.project_code}`}
      >
        <form onSubmit={handleStageTransition} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Target Lifecycle Stage</label>
            <select
              className="ag-select"
              value={stageForm.stage}
              onChange={(e) => setStageForm({ ...stageForm, stage: e.target.value })}
            >
              {LIFECYCLE_STAGES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title} ({s.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Stage Status</label>
            <select
              className="ag-select"
              value={stageForm.status}
              onChange={(e) => setStageForm({ ...stageForm, status: e.target.value })}
            >
              <option value="in_progress">In Progress</option>
              <option value="pending_client">Pending Client Response</option>
              <option value="under_review">Under Active Review</option>
              <option value="approved">Approved & Verified</option>
              <option value="revisions_requested">Revisions Requested</option>
              <option value="on_hold">On Operational Hold</option>
            </select>
          </div>

          <div>
            <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>
              Transition Audit Rationale <span style={{ color: 'var(--ag-error)' }}>*</span>
            </label>
            <textarea
              required
              rows={3}
              className="ag-textarea"
              placeholder="State the technical justification for transitioning to this lifecycle stage..."
              value={stageForm.reason}
              onChange={(e) => setStageForm({ ...stageForm, reason: e.target.value })}
            />
          </div>

          {/* Stage Gate Readiness Checklist */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid var(--ag-border)',
            borderRadius: 'var(--ag-radius-md)',
            padding: '0.85rem 1rem',
          }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--ag-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              ISO 14065 Stage Compliance Readiness
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.8rem' }}>
              {/* Gate 1: Major CARs */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: openMajorCars.length === 0 ? 'var(--ag-success)' : (['final_decision', 'report_issuance'].includes(stageForm.stage) ? 'var(--ag-error)' : 'var(--ag-text-secondary)') }}>
                {openMajorCars.length === 0 ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
                <span>
                  Major Non-Conformities: {openMajorCars.length === 0 ? 'All 0 Major CARs resolved' : `${openMajorCars.length} Major CAR(s) open (blocks Final Decision)`}
                </span>
              </div>

              {/* Gate 2: Site Audits */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: audits.length > 0 ? 'var(--ag-success)' : (stageForm.stage === 'findings_corrective' ? 'var(--ag-error)' : 'var(--ag-text-secondary)') }}>
                {audits.length > 0 ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
                <span>
                  Site Audit Missions: {audits.length > 0 ? `${audits.length} audit mission(s) scheduled or completed` : 'No site audits logged (required before CAR phase)'}
                </span>
              </div>

              {/* Gate 3: Technical Review */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: (technical_review?.status === 'approved' && technical_review?.conflict_of_interest_cleared) ? 'var(--ag-success)' : (stageForm.stage === 'final_decision' ? 'var(--ag-error)' : 'var(--ag-text-secondary)') }}>
                {(technical_review?.status === 'approved' && technical_review?.conflict_of_interest_cleared) ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
                <span>
                  Peer Technical Review: {technical_review?.status === 'approved' && technical_review?.conflict_of_interest_cleared ? 'Approved with signed conflict clearance' : 'Pending independent sign-off (required for Final Decision)'}
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button
              type="button"
              className="ag-btn ag-btn-secondary"
              onClick={() => setIsStageModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || (openMajorCars.length > 0 && ['final_decision', 'report_issuance'].includes(stageForm.stage))}
              className="ag-btn ag-btn-primary"
            >
              {isSubmitting ? 'Recording Transition...' : 'Execute Stage Transition'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Assign Team Modal */}
      <Modal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        title="Assign Assurance Team Member"
      >
        {(() => {
          const selectedUserId = teamForm.user_id ? Number(teamForm.user_id) : null;
          const leadAuditorId = project?.lead_auditor_id ? Number(project.lead_auditor_id) : null;
          const techReviewerId = project?.technical_reviewer_id ? Number(project.technical_reviewer_id) : null;
          const decisionMakerId = project?.decision_maker_id ? Number(project.decision_maker_id) : null;

          let segregationConflict = null;
          if (selectedUserId) {
            if (teamForm.role_field === 'technical_reviewer_id' && selectedUserId === leadAuditorId) {
              segregationConflict = 'ISO 14065 Segregation Violation: This user is already assigned as Lead Carbon Auditor on this project. An auditor cannot independently review their own validation.';
            } else if (teamForm.role_field === 'lead_auditor_id' && selectedUserId === techReviewerId) {
              segregationConflict = 'ISO 14065 Segregation Violation: This user is currently the Independent Technical Reviewer on this project. They cannot be assigned as Lead Auditor concurrently.';
            } else if (teamForm.role_field === 'decision_maker_id' && selectedUserId === leadAuditorId) {
              segregationConflict = 'Governance Conflict: The Lead Carbon Auditor cannot serve as Final Decision Signatory on the same assurance engagement.';
            }
          }

          return (
            <form onSubmit={handleAssignTeam} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Assurance Role Slot</label>
                <select
                  className="ag-select"
                  value={teamForm.role_field}
                  onChange={(e) => setTeamForm({ ...teamForm, role_field: e.target.value })}
                >
                  <option value="lead_auditor_id">Lead Carbon Auditor</option>
                  <option value="technical_reviewer_id">Independent Technical Reviewer</option>
                  <option value="decision_maker_id">Final Decision Signatory</option>
                  <option value="project_manager_id">Assurance Project Manager</option>
                </select>
              </div>

              <div>
                <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Team Member</label>
                <select
                  className="ag-select"
                  value={teamForm.user_id}
                  onChange={(e) => setTeamForm({ ...teamForm, user_id: e.target.value })}
                >
                  <option value="">-- Unassign / Clear Slot --</option>
                  {usersList.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.role}) — {u.email}
                    </option>
                  ))}
                </select>
              </div>

              {segregationConflict && (
                <div
                  style={{
                    backgroundColor: 'rgba(239, 68, 68, 0.12)',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    color: '#ef4444',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--ag-radius-sm)',
                    fontSize: '0.82rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    lineHeight: 1.4,
                  }}
                >
                  <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Conflict of Interest Detected</strong>
                    <div style={{ marginTop: 2 }}>{segregationConflict}</div>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
                <button
                  type="button"
                  className="ag-btn ag-btn-secondary"
                  onClick={() => setIsTeamModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || Boolean(segregationConflict)}
                  className="ag-btn ag-btn-primary"
                >
                  {isSubmitting ? 'Saving...' : 'Confirm Assignment'}
                </button>
              </div>
            </form>
          );
        })()}
      </Modal>
    </div>
  );
}
