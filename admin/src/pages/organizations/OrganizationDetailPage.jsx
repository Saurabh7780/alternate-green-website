import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  ArrowLeft,
  Briefcase,
  Users,
  Globe,
  Mail,
  Phone,
  ShieldCheck,
  Calendar,
  ExternalLink,
  Plus,
  KeyRound,
  FileCheck,
  Edit,
} from 'lucide-react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import {
  PageHeader,
  StatusBadge,
  MetricCard,
  Tabs,
  Modal,
  SkeletonCard,
  SkeletonTable,
} from '../../components/common';

export default function OrganizationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState('projects');

  // Modals
  const [isProvisionModalOpen, setIsProvisionModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Provision Form
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    password: '',
    position: '',
    is_primary_contact: false,
    can_sign_documents: false,
    can_submit_evidence: true,
  });

  // Edit Org Form
  const [orgForm, setOrgForm] = useState({});

  const fetchOrganization = async () => {
    setIsLoading(true);
    try {
      const res = await api.get(`/api/v1/admin/organizations/${id}`);
      if (res?.data) {
        setData(res.data);
        setOrgForm(res.data.organization || {});
      }
    } catch (err) {
      showError(err.message || 'Failed to load organization profile.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganization();
  }, [id]);

  const handleProvisionUser = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post(`/api/v1/admin/organizations/${id}/users`, userForm);
      showSuccess(`Portal user "${userForm.email}" successfully provisioned.`);
      setIsProvisionModalOpen(false);
      setUserForm({
        name: '',
        email: '',
        password: '',
        position: '',
        is_primary_contact: false,
        can_sign_documents: false,
        can_submit_evidence: true,
      });
      fetchOrganization();
    } catch (err) {
      showError(err.message || 'Failed to provision portal user.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditOrg = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.put(`/api/v1/admin/organizations/${id}`, orgForm);
      showSuccess('Organization profile updated.');
      setIsEditModalOpen(false);
      fetchOrganization();
    } catch (err) {
      showError(err.message || 'Failed to update organization.');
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
        <SkeletonTable rows={4} columns={5} />
      </div>
    );
  }

  if (!data?.organization) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <h2>Client Organization Not Found</h2>
        <p style={{ color: 'var(--ag-text-muted)' }}>The requested organization entity does not exist or has been removed.</p>
        <Link to="/admin/organizations" className="ag-btn ag-btn-secondary" style={{ marginTop: '1rem' }}>
          Back to Organizations
        </Link>
      </div>
    );
  }

  const { organization: org, projects = [], client_users = [] } = data;

  const breadcrumbs = [
    { label: 'Client Organizations', path: '/admin/organizations' },
    { label: org.legal_name },
  ];

  const tabs = [
    { id: 'projects', label: 'Assurance Projects', count: projects.length, icon: Briefcase },
    { id: 'users', label: 'Portal Users & Contacts', count: client_users.length, icon: Users },
    { id: 'profile', label: 'Corporate Entity Profile', icon: Building2 },
  ];

  return (
    <div className="ag-fade-in" style={{ padding: '1.5rem', maxWidth: 1400, margin: '0 auto' }}>
      <PageHeader
        breadcrumbs={breadcrumbs}
        title={org.legal_name}
        subtitle={org.trade_name ? `Operating trade name: ${org.trade_name}` : `Client Entity ID: #${org.id}`}
        status={org.status}
        actions={
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="ag-btn ag-btn-secondary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Edit size={14} />
              <span>Edit Details</span>
            </button>
            <button
              onClick={() => setIsProvisionModalOpen(true)}
              className="ag-btn ag-btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <KeyRound size={14} />
              <span>Provision Portal User</span>
            </button>
          </div>
        }
      />

      {/* KPI Cards Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <MetricCard
          title="Carbon Assurance Projects"
          value={projects.length}
          subtitle="Registered verification & validation engagements"
          icon={Briefcase}
          variant="primary"
        />
        <MetricCard
          title="Authorized Portal Users"
          value={client_users.length}
          subtitle="Client contacts with active workspace credentials"
          icon={Users}
        />
        <MetricCard
          title="Country of Jurisdiction"
          value={org.country}
          subtitle={org.city ? `City: ${org.city}` : 'National entity'}
          icon={Globe}
        />
        <MetricCard
          title="Registration Reference"
          value={org.registration_number || 'N/A'}
          subtitle={`Status: ${org.status?.toUpperCase()}`}
          icon={ShieldCheck}
        />
      </div>

      {/* Navigation Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab 1: Carbon Assurance Projects */}
      {activeTab === 'projects' && (
        <div className="ag-card" style={{ padding: 0, overflow: 'hidden' }}>
          {projects.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center' }}>
              <Briefcase size={36} style={{ color: 'var(--ag-text-muted)', marginBottom: '0.75rem' }} />
              <h3 style={{ color: 'var(--ag-forest-green, #164B35)', marginBottom: 4 }}>No Carbon Projects Registered</h3>
              <p style={{ color: 'var(--ag-text-muted)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                This organization has not yet initiated any validation or verification engagements.
              </p>
              <Link to="/admin/carbon-projects/new" className="ag-btn ag-btn-primary ag-btn-sm">
                Register New Project for {org.legal_name}
              </Link>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="ag-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--ag-border)', backgroundColor: 'var(--ag-surface)' }}>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1.25rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Project Code & Title</th>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Program & Methodology</th>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Service Type</th>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Lifecycle Stage</th>
                    <th style={{ textAlign: 'right', padding: '0.85rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Target GHG</th>
                    <th style={{ textAlign: 'left', padding: '0.85rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Lead Auditor</th>
                    <th style={{ textAlign: 'right', padding: '0.85rem 1.25rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ag-text-muted)', textTransform: 'uppercase' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((proj) => (
                    <tr
                      key={proj.id}
                      style={{
                        borderBottom: '1px solid var(--ag-border)',
                        transition: 'background-color 0.15s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--ag-card-hover)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <td style={{ padding: '1rem 1.25rem' }}>
                        <Link
                          to={`/admin/carbon-projects/${proj.id}`}
                          style={{
                            fontWeight: 600,
                            color: 'var(--ag-forest-green, #164B35)',
                            textDecoration: 'none',
                          }}
                        >
                          <code style={{ color: 'var(--ag-fresh-green, #5BA873)', marginRight: '0.5rem' }}>{proj.project_code}</code>
                          <div>{proj.title}</div>
                        </Link>
                        <div style={{ fontSize: '0.75rem', color: 'var(--ag-text-muted)', marginTop: 2 }}>
                          {proj.sector} • {proj.project_type}
                        </div>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <div style={{ fontWeight: 500, color: 'var(--ag-text-primary, #19372A)' }}>{proj.applicable_program}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--ag-forest-green, #164B35)', marginTop: 2 }}>
                          {proj.methodology_code}
                        </div>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span
                          style={{
                            textTransform: 'uppercase',
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            padding: '3px 8px',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(255, 255, 255, 0.06)',
                            color: 'var(--ag-text-secondary)',
                          }}
                        >
                          {proj.service_type}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <StatusBadge status={proj.current_stage} />
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 600, color: 'var(--ag-forest-green, #164B35)' }}>
                        {proj.target_ghg_reductions_tco2e
                          ? `${Number(proj.target_ghg_reductions_tco2e).toLocaleString()} tCO₂e`
                          : '—'}
                      </td>
                      <td style={{ padding: '1rem', color: 'var(--ag-text-secondary)' }}>
                        {proj.lead_auditor_name || <span style={{ color: 'var(--ag-text-muted)' }}>Unassigned</span>}
                      </td>
                      <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                        <Link
                          to={`/admin/carbon-projects/${proj.id}`}
                          className="ag-btn ag-btn-secondary ag-btn-sm"
                        >
                          Open Workspace
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Portal Users & Contacts */}
      {activeTab === 'users' && (
        <div className="ag-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ag-forest-green, #164B35)', marginBottom: 2 }}>
                Authorized Client Portal Users
              </h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--ag-text-muted)' }}>
                Individuals permitted to access the client portal, upload project evidence, and submit finding responses.
              </p>
            </div>
            <button
              onClick={() => setIsProvisionModalOpen(true)}
              className="ag-btn ag-btn-primary ag-btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Plus size={14} />
              <span>Add Portal User</span>
            </button>
          </div>

          {client_users.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', border: '1px dashed var(--ag-border-default, #DDE7DA)', borderRadius: 'var(--ag-radius-md)' }}>
              <Users size={32} style={{ color: 'var(--ag-text-muted)', marginBottom: '0.5rem' }} />
              <p style={{ color: 'var(--ag-text-muted)', fontSize: '0.875rem' }}>
                No portal users provisioned yet. Create a user to enable client portal access.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1rem' }}>
              {client_users.map((cu) => (
                <div
                  key={cu.id}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--ag-border-default, #DDE7DA)',
                    borderRadius: 'var(--ag-radius-md)',
                    padding: '1.25rem',
                    boxShadow: 'var(--ag-shadow-xs)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #19372A)', fontSize: '0.95rem' }}>{cu.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ag-text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: 2 }}>
                        <Mail size={12} />
                        <span>{cu.email}</span>
                      </div>
                    </div>
                    {Boolean(cu.is_primary_contact) && (
                      <span
                        style={{
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          backgroundColor: 'rgba(32, 180, 134, 0.15)',
                          color: 'var(--ag-primary)',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          textTransform: 'uppercase',
                        }}
                      >
                        Primary Contact
                      </span>
                    )}
                  </div>

                  {cu.position && (
                    <div style={{ fontSize: '0.825rem', color: 'var(--ag-text-secondary)', marginBottom: '0.75rem' }}>
                      Position: <strong>{cu.position}</strong>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', paddingTop: '0.75rem', borderTop: '1px solid var(--ag-border)', fontSize: '0.75rem' }}>
                    <span style={{ color: cu.can_sign_documents ? 'var(--ag-highlight)' : 'var(--ag-text-muted)' }}>
                      {cu.can_sign_documents ? '✓ Can Sign Documents' : '✗ No Signing Authority'}
                    </span>
                    <span>•</span>
                    <span style={{ color: cu.can_submit_evidence ? 'var(--ag-primary)' : 'var(--ag-text-muted)' }}>
                      {cu.can_submit_evidence ? '✓ Evidence Uploads' : '✗ Read Only'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Corporate Entity Profile */}
      {activeTab === 'profile' && (
        <div className="ag-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ag-forest-green, #164B35)', marginBottom: '1rem', borderBottom: '1px solid var(--ag-border-default, #DDE7DA)', paddingBottom: '0.5rem' }}>
                Legal & Registration Information
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                <div>
                  <span style={{ color: 'var(--ag-text-muted)' }}>Full Legal Name:</span>
                  <div style={{ fontWeight: 600, color: 'var(--ag-text-primary, #19372A)' }}>{org.legal_name}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--ag-text-muted)' }}>Trade / Brand Name:</span>
                  <div style={{ color: 'var(--ag-text-primary, #19372A)' }}>{org.trade_name || '—'}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--ag-text-muted)' }}>Official Registry / Company Number:</span>
                  <div style={{ color: 'var(--ag-text-primary, #19372A)' }}><code>{org.registration_number || '—'}</code></div>
                </div>
                <div>
                  <span style={{ color: 'var(--ag-text-muted)' }}>Country of Domicile:</span>
                  <div style={{ color: 'var(--ag-text-primary, #19372A)' }}>{org.country}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--ag-text-muted)' }}>Registered Address:</span>
                  <div style={{ color: 'var(--ag-text-primary, #19372A)' }}>{org.address || '—'}</div>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ag-forest-green, #164B35)', marginBottom: '1rem', borderBottom: '1px solid var(--ag-border-default, #DDE7DA)', paddingBottom: '0.5rem' }}>
                Contact & Website
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                <div>
                  <span style={{ color: 'var(--ag-text-muted)' }}>Corporate Website:</span>
                  <div>
                    {org.website ? (
                      <a href={org.website} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ag-highlight)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <span>{org.website}</span>
                        <ExternalLink size={12} />
                      </a>
                    ) : '—'}
                  </div>
                </div>
                <div>
                  <span style={{ color: 'var(--ag-text-muted)' }}>Primary Contact Person:</span>
                  <div style={{ color: 'var(--ag-text-primary, #19372A)' }}>{org.primary_contact_name || '—'}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--ag-text-muted)' }}>Primary Contact Email:</span>
                  <div style={{ color: 'var(--ag-text-primary, #19372A)' }}>{org.primary_contact_email || '—'}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--ag-text-muted)' }}>Primary Contact Phone:</span>
                  <div style={{ color: 'var(--ag-text-primary, #19372A)' }}>{org.primary_contact_phone || '—'}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--ag-text-muted)' }}>Onboarding Date:</span>
                  <div style={{ color: 'var(--ag-text-primary, #19372A)' }}>{new Date(org.created_at).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          </div>

          {org.internal_notes && (
            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--ag-border)' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--ag-text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Internal Compliance & Risk Notes
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--ag-text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-wrap', backgroundColor: 'var(--ag-surface)', padding: '1rem', borderRadius: 'var(--ag-radius-sm)', border: '1px solid var(--ag-border)' }}>
                {org.internal_notes}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Provision Portal User Modal */}
      <Modal
        isOpen={isProvisionModalOpen}
        onClose={() => setIsProvisionModalOpen(false)}
        title={`Provision Portal Access — ${org.legal_name}`}
      >
        <form onSubmit={handleProvisionUser} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>
              Contact Full Name <span style={{ color: 'var(--ag-error)' }}>*</span>
            </label>
            <input
              type="text"
              required
              className="ag-input"
              placeholder="e.g. Alastair Campbell"
              value={userForm.name}
              onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
            />
          </div>

          <div>
            <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>
              Business Email Address <span style={{ color: 'var(--ag-error)' }}>*</span>
            </label>
            <input
              type="email"
              required
              className="ag-input"
              placeholder="alastair@verdant-highlands.example"
              value={userForm.email}
              onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
            />
          </div>

          <div>
            <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>
              Initial Password <span style={{ color: 'var(--ag-error)' }}>*</span>
            </label>
            <input
              type="password"
              required
              minLength={8}
              className="ag-input"
              placeholder="Minimum 8 characters"
              value={userForm.password}
              onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
            />
          </div>

          <div>
            <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Corporate Position / Title</label>
            <input
              type="text"
              className="ag-input"
              placeholder="e.g. Sustainability Director"
              value={userForm.position}
              onChange={(e) => setUserForm({ ...userForm, position: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--ag-text-primary, #19372A)', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={userForm.is_primary_contact}
                onChange={(e) => setUserForm({ ...userForm, is_primary_contact: e.target.checked })}
              />
              <span>Designate as Primary Entity Contact</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--ag-text-primary, #19372A)', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={userForm.can_sign_documents}
                onChange={(e) => setUserForm({ ...userForm, can_sign_documents: e.target.checked })}
              />
              <span>Authorized to Sign Official Verification Disclosures</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--ag-text-primary, #19372A)', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={userForm.can_submit_evidence}
                onChange={(e) => setUserForm({ ...userForm, can_submit_evidence: e.target.checked })}
              />
              <span>Authorized to Submit Finding Evidence & Documents</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
            <button
              type="button"
              className="ag-btn ag-btn-secondary"
              onClick={() => setIsProvisionModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ag-btn ag-btn-primary"
            >
              {isSubmitting ? 'Provisioning...' : 'Provision Portal Credentials'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Organization Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Organization Profile"
        size="lg"
      >
        <form onSubmit={handleEditOrg} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Legal Entity Name</label>
              <input
                type="text"
                required
                className="ag-input"
                value={orgForm.legal_name || ''}
                onChange={(e) => setOrgForm({ ...orgForm, legal_name: e.target.value })}
              />
            </div>
            <div>
              <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Trade Name</label>
              <input
                type="text"
                className="ag-input"
                value={orgForm.trade_name || ''}
                onChange={(e) => setOrgForm({ ...orgForm, trade_name: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            <div>
              <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Country</label>
              <input
                type="text"
                required
                className="ag-input"
                value={orgForm.country || ''}
                onChange={(e) => setOrgForm({ ...orgForm, country: e.target.value })}
              />
            </div>
            <div>
              <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>City</label>
              <input
                type="text"
                className="ag-input"
                value={orgForm.city || ''}
                onChange={(e) => setOrgForm({ ...orgForm, city: e.target.value })}
              />
            </div>
            <div>
              <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Status</label>
              <select
                className="ag-select"
                value={orgForm.status || 'active'}
                onChange={(e) => setOrgForm({ ...orgForm, status: e.target.value })}
              >
                <option value="active">Active</option>
                <option value="onboarding">Onboarding</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
            <button
              type="button"
              className="ag-btn ag-btn-secondary"
              onClick={() => setIsEditModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ag-btn ag-btn-primary"
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
