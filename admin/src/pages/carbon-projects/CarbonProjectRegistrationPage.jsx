import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FileCheck,
  Building2,
  Globe,
  Layers,
  Calendar,
  Users,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import {
  PageHeader,
  StepWizard,
  LoadingSpinner,
} from '../../components/common';

export default function CarbonProjectRegistrationPage() {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [organizations, setOrganizations] = useState([]);
  const [auditors, setAuditors] = useState([]);
  const [reviewers, setReviewers] = useState([]);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    client_organization_id: '',
    country: '',
    location: '',
    sector: 'Forestry & Land Use',
    project_type: 'Afforestation / Reforestation',
    applicable_program: 'Verra VCS',
    methodology_code: 'VM0007',
    methodology_version: '1.6',
    registry_reference: '',
    service_type: 'verification',
    monitoring_start: '',
    monitoring_end: '',
    target_ghg_reductions_tco2e: '',
    description: '',
    lead_auditor_id: '',
    technical_reviewer_id: '',
  });

  // Load organizations and eligible auditors on mount
  useEffect(() => {
    const loadLookups = async () => {
      try {
        const [orgRes, userRes] = await Promise.all([
          api.get('/api/v1/admin/organizations?limit=100'),
          api.get('/api/v1/admin/users'),
        ]);

        if (orgRes?.data?.items) {
          setOrganizations(orgRes.data.items);
          if (orgRes.data.items.length > 0) {
            setFormData((prev) => ({ ...prev, client_organization_id: orgRes.data.items[0].id }));
          }
        }

        if (userRes?.data) {
          const allUsers = Array.isArray(userRes.data) ? userRes.data : userRes.data.items || [];
          setAuditors(allUsers.filter((u) => ['lead_auditor', 'super_admin', 'auditor'].includes(u.role)));
          setReviewers(allUsers.filter((u) => ['technical_reviewer', 'super_admin'].includes(u.role)));
        }
      } catch (err) {
        showError('Failed to load prerequisite reference data.');
      }
    };
    loadLookups();
  }, []);

  const wizardSteps = [
    { title: 'Project Identity', subtitle: 'Title, client entity & jurisdiction' },
    { title: 'Standards & Scope', subtitle: 'Program, methodology & service type' },
    { title: 'Monitoring Period', subtitle: 'Dates, boundaries & GHG targets' },
    { title: 'Assurance Team', subtitle: 'Auditor assignment & segregation check' },
  ];

  // Validation per step
  const validateCurrentStep = () => {
    if (currentStep === 0) {
      if (!formData.title.trim()) {
        showError('Please enter a descriptive project title.');
        return false;
      }
      if (!formData.client_organization_id) {
        showError('Please select a client organization entity.');
        return false;
      }
      if (!formData.country.trim()) {
        showError('Please enter the project host country.');
        return false;
      }
    } else if (currentStep === 1) {
      if (!formData.methodology_code.trim()) {
        showError('Please specify the applicable methodology code.');
        return false;
      }
    } else if (currentStep === 2) {
      if (formData.monitoring_start && formData.monitoring_end) {
        if (new Date(formData.monitoring_start) > new Date(formData.monitoring_end)) {
          showError('Monitoring start date cannot be later than monitoring end date.');
          return false;
        }
      }
    } else if (currentStep === 3) {
      // Check Segregation of Duties
      if (
        formData.lead_auditor_id &&
        formData.technical_reviewer_id &&
        formData.lead_auditor_id === formData.technical_reviewer_id
      ) {
        showError('Segregation of Duties Violation: Lead Auditor and Technical Reviewer must be different individuals.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setCurrentStep((prev) => Math.min(wizardSteps.length - 1, prev + 1));
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        client_organization_id: Number(formData.client_organization_id),
        lead_auditor_id: formData.lead_auditor_id ? Number(formData.lead_auditor_id) : null,
        technical_reviewer_id: formData.technical_reviewer_id ? Number(formData.technical_reviewer_id) : null,
        target_ghg_reductions_tco2e: formData.target_ghg_reductions_tco2e ? Number(formData.target_ghg_reductions_tco2e) : null,
      };

      const res = await api.post('/api/v1/admin/carbon-projects', payload);
      showSuccess('Carbon assurance project successfully registered into Alternate Green registry.');
      if (res?.data?.id) {
        navigate(`/admin/carbon-projects/${res.data.id}`);
      } else {
        navigate('/admin/carbon-projects');
      }
    } catch (err) {
      showError(err.message || 'Failed to register carbon project.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="ag-fade-in" style={{ padding: '1.5rem', maxWidth: 1000, margin: '0 auto' }}>
      <PageHeader
        breadcrumbs={[
          { label: 'Carbon Projects', path: '/admin/carbon-projects' },
          { label: 'New Assurance Engagement' },
        ]}
        title="Register Carbon Assurance Project"
        subtitle="Initiate independent validation or verification under international standards (Verra, Gold Standard, CDM, GCC, ISO 14064)."
      />

      {/* Step Wizard Bar */}
      <div style={{ marginBottom: '2rem' }}>
        <StepWizard steps={wizardSteps} currentStep={currentStep} onStepClick={setCurrentStep} />
      </div>

      <div className="ag-card" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit}>
          {/* Step 1: Project Identity & Client */}
          {currentStep === 0 && (
            <div className="ag-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--ag-forest-green, #164B35)', borderBottom: '1px solid var(--ag-border-default, #DDE7DA)', paddingBottom: '0.75rem', marginBottom: '0.5rem' }}>
                Step 1: Project Title & Client Sponsor
              </h3>

              <div>
                <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>
                  Project Full Title <span style={{ color: 'var(--ag-error)' }}>*</span>
                </label>
                <input
                  type="text"
                  required
                  className="ag-input"
                  placeholder="e.g. Scottish Highlands Native Deciduous Reforestation & Soil Sequestration"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>
                    Client Entity (Project Sponsor) <span style={{ color: 'var(--ag-error)' }}>*</span>
                  </label>
                  <select
                    className="ag-select"
                    required
                    value={formData.client_organization_id}
                    onChange={(e) => setFormData({ ...formData, client_organization_id: e.target.value })}
                  >
                    {organizations.map((org) => (
                      <option key={org.id} value={org.id}>
                        {org.legal_name} ({org.country})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>
                    Host Country <span style={{ color: 'var(--ag-error)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="ag-input"
                    placeholder="e.g. United Kingdom, India, Chile, Brazil"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Location / Catchment Area</label>
                  <input
                    type="text"
                    className="ag-input"
                    placeholder="e.g. Cairngorms National Park Catchment, Sector 4"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Sectoral Scope</label>
                  <select
                    className="ag-select"
                    value={formData.sector}
                    onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                  >
                    <option value="Forestry & Land Use">Forestry & Land Use (AFOLU / ARR / REDD+)</option>
                    <option value="Energy">Energy (Renewable Grid-Connected Solar / Wind / Hydro)</option>
                    <option value="Agriculture & Carbon Removal">Agriculture & Carbon Removal (Biochar / Soil Organic Carbon)</option>
                    <option value="Energy & Community Impact">Energy & Community Impact (Cookstoves / Clean Water)</option>
                    <option value="Waste & Agriculture">Waste & Agriculture (Methane Recovery / Biogas)</option>
                    <option value="Cross-Sectoral Assurance">Cross-Sectoral Assurance (ISO 14064-2 Facility Assurance)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Specific Project Activity Type</label>
                <input
                  type="text"
                  className="ag-input"
                  placeholder="e.g. Afforestation / Reforestation / Revegetation (ARR)"
                  value={formData.project_type}
                  onChange={(e) => setFormData({ ...formData, project_type: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* Step 2: Standards & Methodology */}
          {currentStep === 1 && (
            <div className="ag-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--ag-forest-green, #164B35)', borderBottom: '1px solid var(--ag-border-default, #DDE7DA)', paddingBottom: '0.75rem', marginBottom: '0.5rem' }}>
                Step 2: Standards & Methodology Framework
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Carbon Standard Program</label>
                  <select
                    className="ag-select"
                    value={formData.applicable_program}
                    onChange={(e) => setFormData({ ...formData, applicable_program: e.target.value })}
                  >
                    <option value="Verra VCS">Verra Verified Carbon Standard (VCS)</option>
                    <option value="Gold Standard">Gold Standard for the Global Goals (GS4GG)</option>
                    <option value="CDM">Clean Development Mechanism (UNFCCC CDM)</option>
                    <option value="GCC">Global Carbon Council (GCC)</option>
                    <option value="ISO 14064">ISO 14064-2 Project Assurance</option>
                  </select>
                </div>

                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Assurance Service Type</label>
                  <select
                    className="ag-select"
                    value={formData.service_type}
                    onChange={(e) => setFormData({ ...formData, service_type: e.target.value })}
                  >
                    <option value="verification">Verification (Ex-Post Periodic GHG Reductions Assurance)</option>
                    <option value="validation">Validation (Ex-Ante Project Design & Additionality Assurance)</option>
                    <option value="combined">Combined Validation & Initial Verification</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>
                    Methodology Code <span style={{ color: 'var(--ag-error)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="ag-input"
                    placeholder="e.g. VM0007, ACM0002, GS-TPDDEC"
                    value={formData.methodology_code}
                    onChange={(e) => setFormData({ ...formData, methodology_code: e.target.value })}
                  />
                </div>

                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Methodology Version</label>
                  <input
                    type="text"
                    className="ag-input"
                    placeholder="e.g. 1.6"
                    value={formData.methodology_version}
                    onChange={(e) => setFormData({ ...formData, methodology_version: e.target.value })}
                  />
                </div>

                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Registry Reference / Project ID</label>
                  <input
                    type="text"
                    className="ag-input"
                    placeholder="e.g. VCS-PRJ-2491"
                    value={formData.registry_reference}
                    onChange={(e) => setFormData({ ...formData, registry_reference: e.target.value })}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Monitoring Period & Quantification */}
          {currentStep === 2 && (
            <div className="ag-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--ag-forest-green, #164B35)', borderBottom: '1px solid var(--ag-border-default, #DDE7DA)', paddingBottom: '0.75rem', marginBottom: '0.5rem' }}>
                Step 3: Monitoring Period & Carbon Metrics
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Monitoring Period Start Date</label>
                  <input
                    type="date"
                    className="ag-input"
                    value={formData.monitoring_start}
                    onChange={(e) => setFormData({ ...formData, monitoring_start: e.target.value })}
                  />
                </div>

                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Monitoring Period End Date</label>
                  <input
                    type="date"
                    className="ag-input"
                    value={formData.monitoring_end}
                    onChange={(e) => setFormData({ ...formData, monitoring_end: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>
                  Target Claimed GHG Reductions / Removals (tCO₂e)
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="ag-input"
                  placeholder="e.g. 125000.00"
                  value={formData.target_ghg_reductions_tco2e}
                  onChange={(e) => setFormData({ ...formData, target_ghg_reductions_tco2e: e.target.value })}
                />
              </div>

              <div>
                <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Project Boundary Description & Summary</label>
                <textarea
                  className="ag-textarea"
                  rows={4}
                  placeholder="Provide an overview of project geographic boundaries, baseline emissions scenario, additionality claims, and key monitoring parameters..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* Step 4: Assurance Team & Initial Review */}
          {currentStep === 3 && (
            <div className="ag-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--ag-forest-green, #164B35)', borderBottom: '1px solid var(--ag-border-default, #DDE7DA)', paddingBottom: '0.75rem', marginBottom: '0.5rem' }}>
                Step 4: Assurance Audit Team & Segregation of Duties
              </h3>

              <div
                style={{
                  backgroundColor: 'rgba(32, 180, 134, 0.08)',
                  border: '1px solid rgba(32, 180, 134, 0.25)',
                  padding: '1rem',
                  borderRadius: 'var(--ag-radius-sm)',
                  fontSize: '0.85rem',
                  color: 'var(--ag-text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--ag-highlight)' }}>ISO 14065 & VVB Assurance Rule:</strong> To maintain strict institutional independence, the Lead Auditor conducting the assessment cannot perform the Independent Technical Review or authorize the final verification statement on this engagement.
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Lead Carbon Auditor</label>
                  <select
                    className="ag-select"
                    value={formData.lead_auditor_id}
                    onChange={(e) => setFormData({ ...formData, lead_auditor_id: e.target.value })}
                  >
                    <option value="">-- Assign Later --</option>
                    {auditors.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="ag-label" style={{ display: 'block', marginBottom: 4 }}>Independent Technical Reviewer</label>
                  <select
                    className="ag-select"
                    value={formData.technical_reviewer_id}
                    onChange={(e) => setFormData({ ...formData, technical_reviewer_id: e.target.value })}
                  >
                    <option value="">-- Assign Later --</option>
                    {reviewers.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.role})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {formData.lead_auditor_id && formData.technical_reviewer_id && formData.lead_auditor_id === formData.technical_reviewer_id && (
                <div
                  style={{
                    backgroundColor: 'rgba(242, 108, 109, 0.1)',
                    border: '1px solid var(--ag-error)',
                    color: 'var(--ag-error)',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--ag-radius-sm)',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <AlertTriangle size={18} />
                  <span>Segregation Violation: Lead Auditor and Technical Reviewer must be different team members.</span>
                </div>
              )}
            </div>
          )}

          {/* Navigation Controls */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '2rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--ag-border)',
            }}
          >
            {currentStep > 0 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="ag-btn ag-btn-secondary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <ArrowLeft size={16} />
                <span>Previous Step</span>
              </button>
            ) : (
              <Link to="/admin/carbon-projects" className="ag-btn ag-btn-ghost">
                Cancel
              </Link>
            )}

            {currentStep < wizardSteps.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="ag-btn ag-btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <span>Continue</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="ag-btn ag-btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                {isSubmitting ? (
                  <>
                    <LoadingSpinner size="sm" />
                    <span>Registering Project...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle size={16} />
                    <span>Complete Project Registration</span>
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
