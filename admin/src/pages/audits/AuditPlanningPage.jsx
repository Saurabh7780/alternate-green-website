import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Calendar as CalendarIcon,
  MapPin,
  Clock,
  User,
  Building,
  Plus,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Video,
  Compass,
  FileText,
  ChevronLeft,
  ChevronRight,
  List,
  CalendarDays,
  ExternalLink,
  Edit,
  Trash2,
} from 'lucide-react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import {
  PageHeader,
  StatusBadge,
  MetricCard,
  Modal,
  ConfirmDialog,
  SkeletonTable,
  EmptyState,
} from '../../components/common';

export default function AuditPlanningPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showSuccess, showError } = useNotification();
  const { hasPermission } = useAuth();

  // State
  const [audits, setAudits] = useState([]);
  const [projects, setProjects] = useState([]);
  const [auditors, setAuditors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'calendar'
  const [pagination, setPagination] = useState({ page: 1, per_page: 20, total: 0, total_pages: 1 });

  // Filters
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || 'all');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || 'all');
  const [selectedProject, setSelectedProject] = useState(searchParams.get('project') || 'all');

  // Calendar State
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [calendarEvents, setCalendarEvents] = useState([]);

  // Modals
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [auditToDelete, setAuditToDelete] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    project_id: '',
    audit_title: '',
    audit_type: 'on_site',
    lead_auditor_id: '',
    start_date: '',
    end_date: '',
    location: '',
    scope_objectives: '',
    status: 'scheduled',
    meeting_notes: '',
  });

  const [rescheduleData, setRescheduleData] = useState({
    status: 'rescheduled',
    start_date: '',
    end_date: '',
    reschedule_reason: '',
    meeting_notes: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch Projects and Auditors for Dropdowns
  useEffect(() => {
    async function fetchDropdowns() {
      try {
        const [projRes, usersRes] = await Promise.all([
          api.get('/admin/carbon-projects?limit=100'),
          api.get('/admin/users?limit=100'),
        ]);

        const projItems = projRes?.data?.items || projRes?.items || [];
        setProjects(projItems);

        const userItems = usersRes?.data?.users || usersRes?.users || [];
        setAuditors(userItems);
      } catch (err) {
        console.error('Error fetching dropdown references:', err);
      }
    }
    fetchDropdowns();
  }, []);

  // Fetch Audits List
  const fetchAudits = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
      });

      if (search) params.append('search', search);
      if (selectedStatus !== 'all') params.append('status', selectedStatus);
      if (selectedType !== 'all') params.append('audit_type', selectedType);
      if (selectedProject !== 'all') params.append('project_id', selectedProject);

      const res = await api.get(`/admin/audits?${params.toString()}`);
      const payload = res?.data || res;
      setAudits(payload.items || []);
      setPagination(payload.pagination || { page: 1, per_page: 20, total: 0, total_pages: 1 });
    } catch (err) {
      showError(err.message || 'Failed to load audit schedules.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch Calendar Events
  const fetchCalendar = async () => {
    try {
      const year = calendarDate.getFullYear();
      const month = calendarDate.getMonth();
      const firstDay = new Date(year, month, 1).toISOString().split('T')[0];
      const lastDay = new Date(year, month + 1, 0).toISOString().split('T')[0];

      const res = await api.get(`/admin/audits/calendar?start_date=${firstDay}&end_date=${lastDay}`);
      const payload = res?.data || res;
      setCalendarEvents(payload.events || []);
    } catch (err) {
      console.error('Error loading calendar events:', err);
    }
  };

  useEffect(() => {
    if (viewMode === 'list') {
      fetchAudits(pagination.page);
    } else {
      fetchCalendar();
    }
  }, [viewMode, selectedStatus, selectedType, selectedProject, pagination.page, calendarDate]);

  // Handle Search Submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchAudits(1);
  };

  // Open Schedule Modal
  const handleOpenScheduleModal = () => {
    setFormData({
      project_id: projects[0]?.id || '',
      audit_title: '',
      audit_type: 'on_site',
      lead_auditor_id: auditors[0]?.id || '',
      start_date: new Date().toISOString().split('T')[0],
      end_date: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0],
      location: '',
      scope_objectives: '',
      status: 'scheduled',
      meeting_notes: '',
    });
    setFormErrors({});
    setIsScheduleModalOpen(true);
  };

  // Submit Schedule Modal
  const handleSubmitSchedule = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormErrors({});

    try {
      await api.post('/admin/audits', formData);
      showSuccess('Assessment mission scheduled successfully.');
      setIsScheduleModalOpen(false);
      fetchAudits(1);
    } catch (err) {
      if (err.errors) {
        setFormErrors(err.errors);
      } else {
        showError(err.message || 'Failed to schedule assessment.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Reschedule Modal
  const handleOpenRescheduleModal = (audit) => {
    setSelectedAudit(audit);
    setRescheduleData({
      status: audit.status === 'rescheduled' ? 'rescheduled' : audit.status,
      start_date: audit.start_date,
      end_date: audit.end_date,
      reschedule_reason: audit.reschedule_reason || '',
      meeting_notes: audit.meeting_notes || '',
    });
    setFormErrors({});
    setIsRescheduleModalOpen(true);
  };

  // Submit Reschedule / Status Update
  const handleSubmitReschedule = async (e) => {
    e.preventDefault();
    if (!selectedAudit) return;
    setIsSubmitting(true);

    try {
      await api.put(`/admin/audits/${selectedAudit.id}`, rescheduleData);
      showSuccess(`Audit #${selectedAudit.id} status updated to ${rescheduleData.status}.`);
      setIsRescheduleModalOpen(false);
      fetchAudits(pagination.page);
    } catch (err) {
      if (err.errors) {
        setFormErrors(err.errors);
      } else {
        showError(err.message || 'Failed to update audit schedule.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Confirm Delete
  const handleDeleteAudit = async () => {
    if (!auditToDelete) return;
    try {
      await api.delete(`/admin/audits/${auditToDelete.id}`);
      showSuccess('Audit schedule cancelled and deleted.');
      setIsDeleteModalOpen(false);
      setAuditToDelete(null);
      fetchAudits(pagination.page);
    } catch (err) {
      showError(err.message || 'Failed to remove audit schedule.');
    }
  };

  // Type Badges Helper (Botanical Palette)
  const renderTypeBadge = (type) => {
    switch (type) {
      case 'on_site':
        return (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 10px',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 600,
              backgroundColor: 'var(--ag-status-success-bg, #E4F3E7)',
              color: 'var(--ag-status-success, #2D8A57)',
              border: '1px solid var(--ag-status-success-border, rgba(45, 138, 87, 0.25))',
            }}
          >
            <MapPin size={12} />
            On-Site Field Visit
          </span>
        );
      case 'remote':
        return (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 10px',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 600,
              backgroundColor: 'var(--ag-status-info-bg, #E5F0F8)',
              color: 'var(--ag-status-info, #3478A5)',
              border: '1px solid var(--ag-status-info-border, rgba(52, 120, 165, 0.25))',
            }}
          >
            <Video size={12} />
            Remote Telemetry Audit
          </span>
        );
      case 'hybrid':
        return (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 10px',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 600,
              backgroundColor: 'var(--ag-surface-mint, #EAF3E8)',
              color: 'var(--ag-forest-green, #164B35)',
              border: '1px solid var(--ag-border-default, #DDE7DA)',
            }}
          >
            <Compass size={12} />
            Hybrid Assessment
          </span>
        );
      default:
        return <span>{type}</span>;
    }
  };

  // Month navigation
  const prevMonth = () => {
    setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1));
  };
  const nextMonth = () => {
    setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1));
  };

  // Calendar rendering helpers
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    const firstDayIndex = new Date(year, month, 1).getDay();
    return { days, firstDayIndex };
  };

  const { days: totalDays, firstDayIndex } = getDaysInMonth(calendarDate);
  const monthName = calendarDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Audit Planning & Field Assessment Calendar"
        subtitle="Schedule and orchestrate on-site sampling missions, remote SCADA audits, and technical compliance visits."
        breadcrumbs={[
          { label: 'Assurance Operations', href: '/admin/dashboard' },
          { label: 'Audit Planning' },
        ]}
        actions={
          <div className="flex items-center gap-3">
            {/* View Mode Toggle */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--ag-border-default)',
                borderRadius: 'var(--ag-radius-md)',
                padding: '3px',
                boxShadow: 'var(--ag-shadow-xs)',
              }}
            >
              <button
                type="button"
                onClick={() => setViewMode('list')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 12px',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: viewMode === 'list' ? 'var(--ag-forest-green, #164B35)' : 'transparent',
                  color: viewMode === 'list' ? '#FFFFFF' : 'var(--ag-text-secondary, #65776A)',
                  transition: 'all var(--ag-transition-fast)',
                }}
              >
                <List size={13} />
                List View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('calendar')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 12px',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: viewMode === 'calendar' ? 'var(--ag-forest-green, #164B35)' : 'transparent',
                  color: viewMode === 'calendar' ? '#FFFFFF' : 'var(--ag-text-secondary, #65776A)',
                  transition: 'all var(--ag-transition-fast)',
                }}
              >
                <CalendarDays size={13} />
                Calendar
              </button>
            </div>

            {hasPermission('audits.manage') && (
              <button
                type="button"
                onClick={handleOpenScheduleModal}
                className="ag-btn ag-btn-primary"
              >
                <Plus size={16} />
                Schedule Assessment
              </button>
            )}
          </div>
        }
      />

      {/* Metrics Row */}
      <div className="ag-metric-grid">
        <MetricCard
          title="Scheduled Missions"
          value={audits.length.toString()}
          subtitle="Upcoming and ongoing audits"
          icon={CalendarIcon}
          badgeText="Active Missions"
          badgeType="success"
        />
        <MetricCard
          title="On-Site Inspections"
          value={audits.filter((a) => a.audit_type === 'on_site').length.toString()}
          subtitle="Biomass & field sampling"
          icon={MapPin}
        />
        <MetricCard
          title="Remote Audits"
          value={audits.filter((a) => a.audit_type === 'remote').length.toString()}
          subtitle="SCADA & telemetry reviews"
          icon={Video}
        />
        <MetricCard
          title="Completed Assessments"
          value={audits.filter((a) => a.status === 'completed').length.toString()}
          subtitle="Awaiting report compilation"
          icon={CheckCircle}
          badgeText="Trail Verified"
          badgeType="success"
        />
      </div>

      {/* Filters & Search Bar */}
      <div
        className="ag-card"
        style={{
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center w-full">
          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
            <div className="ag-search-box" style={{ width: '100%' }}>
              <Search size={16} />
              <input
                type="text"
                placeholder="Search by title, location, code..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="ag-input"
                style={{ width: '100%' }}
              />
            </div>
          </form>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Status */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="ag-select"
              style={{ width: 'auto', minWidth: '140px' }}
            >
              <option value="all">All Statuses</option>
              <option value="scheduled">Scheduled</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="rescheduled">Rescheduled</option>
              <option value="cancelled">Cancelled</option>
            </select>

            {/* Type */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="ag-select"
              style={{ width: 'auto', minWidth: '140px' }}
            >
              <option value="all">All Types</option>
              <option value="on_site">On-Site Visit</option>
              <option value="remote">Remote Session</option>
              <option value="hybrid">Hybrid</option>
            </select>

            {/* Project */}
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="ag-select"
              style={{ width: 'auto', minWidth: '180px', maxWidth: '280px' }}
            >
              <option value="all">All Carbon Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.project_code} — {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content: List View or Calendar View */}
      {viewMode === 'list' ? (
        <div className="ag-table-card">
          {loading ? (
            <div style={{ padding: '1.5rem' }}>
              <SkeletonTable rows={5} cols={6} />
            </div>
          ) : audits.length === 0 ? (
            <EmptyState
              icon={CalendarIcon}
              title="No Audit Schedules Found"
              description="No audit sessions match your selected filter criteria. Click 'Schedule Assessment' to create one."
              actionLabel="Schedule Assessment"
              onAction={handleOpenScheduleModal}
            />
          ) : (
            <div className="ag-table-wrapper">
              <table className="ag-table">
                <thead>
                  <tr>
                    <th>Audit Assessment</th>
                    <th>Carbon Project</th>
                    <th>Type & Location</th>
                    <th>Schedule Dates</th>
                    <th>Lead Auditor</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {audits.map((item) => (
                    <tr key={item.id}>
                      <td style={{ maxWidth: '280px' }}>
                        <div style={{ fontWeight: 600, color: 'var(--ag-text-primary)' }} className="truncate">
                          {item.audit_title}
                        </div>
                        {item.reschedule_reason && (
                          <div style={{ fontSize: '0.72rem', color: 'var(--ag-status-warning)', marginTop: '2px', fontStyle: 'italic' }} className="truncate">
                            Rescheduled: {item.reschedule_reason}
                          </div>
                        )}
                      </td>

                      <td style={{ maxWidth: '280px' }}>
                        <Link
                          to={`/admin/carbon-projects/${item.project_id}`}
                          style={{
                            fontWeight: 600,
                            color: 'var(--ag-forest-green, #164B35)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          <span style={{ fontFamily: 'var(--ag-font-mono)', fontSize: '0.75rem', color: 'var(--ag-fresh-green)' }}>
                            [{item.project_code}]
                          </span>
                          <span className="truncate">{item.project_title}</span>
                        </Link>
                        <div style={{ fontSize: '0.72rem', color: 'var(--ag-text-muted)' }} className="truncate">
                          {item.organization_name || 'Client Org'}
                        </div>
                      </td>

                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          {renderTypeBadge(item.audit_type)}
                          {item.location && (
                            <div style={{ fontSize: '0.72rem', color: 'var(--ag-text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }} className="truncate">
                              <MapPin size={11} style={{ color: 'var(--ag-text-muted)', flexShrink: 0 }} />
                              <span className="truncate">{item.location}</span>
                            </div>
                          )}
                        </div>
                      </td>

                      <td className="whitespace-nowrap">
                        <div style={{ fontFamily: 'var(--ag-font-mono)', fontSize: '0.78rem', color: 'var(--ag-forest-green)', fontWeight: 600 }}>
                          {item.start_date} → {item.end_date}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--ag-text-muted)' }}>
                          {Math.ceil(
                            (new Date(item.end_date) - new Date(item.start_date)) / 86400000 + 1
                          )}{' '}
                          Day(s) Duration
                        </div>
                      </td>

                      <td className="whitespace-nowrap">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div
                            style={{
                              width: 26,
                              height: 26,
                              borderRadius: '50%',
                              backgroundColor: 'var(--ag-surface-mint, #EAF3E8)',
                              color: 'var(--ag-forest-green, #164B35)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.72rem',
                              fontWeight: 700,
                            }}
                          >
                            {item.lead_auditor_name ? item.lead_auditor_name.charAt(0) : 'A'}
                          </div>
                          <div>
                            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ag-text-primary)' }}>
                              {item.lead_auditor_name || 'Assigned Auditor'}
                            </div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--ag-text-muted)' }}>Lead Assessor</div>
                            {audits.some((other) => 
                              other.id !== item.id &&
                              Number(other.lead_auditor_id) === Number(item.lead_auditor_id) &&
                              other.status !== 'cancelled' &&
                              other.start_date <= item.end_date &&
                              other.end_date >= item.start_date
                            ) && (
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 3,
                                  fontSize: '0.68rem',
                                  color: '#b45309',
                                  backgroundColor: 'rgba(245, 158, 11, 0.12)',
                                  border: '1px solid rgba(245, 158, 11, 0.3)',
                                  padding: '1px 6px',
                                  borderRadius: '4px',
                                  marginTop: 2,
                                  fontWeight: 500,
                                }}
                              >
                                <AlertCircle size={10} /> Date Overlap
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="whitespace-nowrap">
                        <StatusBadge status={item.status} />
                      </td>

                      <td style={{ textAlign: 'right' }} className="whitespace-nowrap">
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          {hasPermission('audits.manage') && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleOpenRescheduleModal(item)}
                                title="Update Status / Reschedule"
                                className="ag-btn ag-btn-secondary"
                                style={{ padding: '5px 9px', fontSize: '0.75rem' }}
                              >
                                <RotateCcw size={12} />
                                Update
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setAuditToDelete(item);
                                  setIsDeleteModalOpen(true);
                                }}
                                title="Remove Schedule"
                                className="ag-btn-ghost"
                                style={{ padding: '6px', borderRadius: '8px', color: 'var(--ag-status-danger, #C94F4F)' }}
                              >
                                <Trash2 size={16} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        /* Calendar View (Modern Botanical Grid) */
        <div className="ag-card" style={{ padding: '1.5rem' }}>
          {/* Calendar Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--ag-forest-green)', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              <CalendarIcon size={20} style={{ color: 'var(--ag-forest-green)' }} />
              {monthName}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                type="button"
                onClick={prevMonth}
                className="ag-btn ag-btn-secondary"
                style={{ padding: '6px 10px' }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => setCalendarDate(new Date())}
                className="ag-btn ag-btn-secondary"
                style={{ padding: '6px 12px', fontSize: '0.78rem' }}
              >
                Current Month
              </button>
              <button
                type="button"
                onClick={nextMonth}
                className="ag-btn ag-btn-secondary"
                style={{ padding: '6px 10px' }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div
                key={d}
                style={{
                  textAlign: 'center',
                  padding: '8px 4px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: 'var(--ag-text-secondary)',
                }}
              >
                {d}
              </div>
            ))}

            {/* Empty slots before first day */}
            {Array.from({ length: firstDayIndex }).map((_, i) => (
              <div
                key={`empty-${i}`}
                style={{
                  minHeight: '110px',
                  backgroundColor: 'var(--ag-main-bg, #F5F7F0)',
                  border: '1px solid var(--ag-border-subtle, #E8EEE4)',
                  borderRadius: 'var(--ag-radius-lg)',
                  padding: '8px',
                  opacity: 0.5,
                }}
              />
            ))}

            {/* Days of Month */}
            {Array.from({ length: totalDays }).map((_, i) => {
              const day = i + 1;
              const dateStr = `${calendarDate.getFullYear()}-${String(
                calendarDate.getMonth() + 1
              ).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

              // Match events active on this day
              const dayEvents = calendarEvents.filter(
                (ev) => dateStr >= ev.start_date && dateStr <= ev.end_date
              );

              const isToday =
                new Date().toISOString().split('T')[0] === dateStr;

              return (
                <div
                  key={`day-${day}`}
                  style={{
                    minHeight: '115px',
                    backgroundColor: isToday ? '#FFFFFF' : '#FFFFFF',
                    border: `1px solid ${isToday ? 'var(--ag-forest-green, #164B35)' : 'var(--ag-border-default, #DDE7DA)'}`,
                    borderRadius: 'var(--ag-radius-lg)',
                    padding: '10px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: isToday ? '0 0 0 1px var(--ag-forest-green)' : 'none',
                    transition: 'all var(--ag-transition-fast)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: isToday ? 800 : 600,
                        width: isToday ? 24 : 'auto',
                        height: isToday ? 24 : 'auto',
                        borderRadius: isToday ? '50%' : 0,
                        backgroundColor: isToday ? 'var(--ag-forest-green, #164B35)' : 'transparent',
                        color: isToday ? '#FFFFFF' : 'var(--ag-text-primary, #19372A)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {day}
                    </span>
                    {dayEvents.length > 0 && (
                      <span
                        style={{
                          fontSize: '0.6875rem',
                          fontFamily: 'var(--ag-font-mono)',
                          color: 'var(--ag-forest-green)',
                          backgroundColor: 'var(--ag-soft-mint, #E6F2E5)',
                          padding: '1px 6px',
                          borderRadius: '9999px',
                          fontWeight: 600,
                        }}
                      >
                        {dayEvents.length} Mission{dayEvents.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>

                  {/* Day Events Chips */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px', overflowY: 'auto', maxHeight: '70px' }}>
                    {dayEvents.map((ev) => (
                      <div
                        key={ev.id}
                        onClick={() => {
                          const full = audits.find((a) => a.id === ev.id) || ev;
                          handleOpenRescheduleModal(full);
                        }}
                        style={{
                          fontSize: '0.72rem',
                          padding: '4px 6px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          backgroundColor: ev.audit_type === 'on_site' ? 'var(--ag-surface-mint, #EAF3E8)' : 'var(--ag-status-info-bg, #E5F0F8)',
                          color: ev.audit_type === 'on_site' ? 'var(--ag-forest-green, #164B35)' : 'var(--ag-status-info, #3478A5)',
                          border: `1px solid ${ev.audit_type === 'on_site' ? 'var(--ag-botanical-green, #93C79B)' : 'var(--ag-status-info-border)'}`,
                          fontWeight: 500,
                        }}
                        title={`${ev.audit_title} (${ev.project_code})`}
                      >
                        <strong style={{ marginRight: '4px' }}>[{ev.project_code}]</strong>
                        {ev.audit_title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Schedule Audit Modal */}
      <Modal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        title="Schedule Assessment Mission"
        size="lg"
      >
        <form onSubmit={handleSubmitSchedule} className="space-y-4">
          <div>
            <label className="ag-form-label">Target Carbon Project *</label>
            <select
              value={formData.project_id}
              onChange={(e) => setFormData({ ...formData, project_id: e.target.value })}
              className="ag-select"
              required
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.project_code}] {p.title} ({p.applicable_program || 'VCS'})
                </option>
              ))}
            </select>
            {formErrors.project_id && (
              <p style={{ color: 'var(--ag-status-danger)', fontSize: '0.75rem', marginTop: '4px' }}>{formErrors.project_id}</p>
            )}
          </div>

          <div>
            <label className="ag-form-label">Assessment Mission Title *</label>
            <input
              type="text"
              placeholder="e.g. Cairngorms Native ARR On-Site Surveillance Field Visit"
              value={formData.audit_title}
              onChange={(e) => setFormData({ ...formData, audit_title: e.target.value })}
              className="ag-input"
              required
            />
            {formErrors.audit_title && (
              <p style={{ color: 'var(--ag-status-danger)', fontSize: '0.75rem', marginTop: '4px' }}>{formErrors.audit_title}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="ag-form-label">Audit Protocol Type *</label>
              <select
                value={formData.audit_type}
                onChange={(e) => setFormData({ ...formData, audit_type: e.target.value })}
                className="ag-select"
              >
                <option value="on_site">On-Site Field Visit (Physical Sampling)</option>
                <option value="remote">Remote Telemetry / Desk Audit</option>
                <option value="hybrid">Hybrid Protocol</option>
              </select>
            </div>

            <div>
              <label className="ag-form-label">Lead Auditor Assigned *</label>
              <select
                value={formData.lead_auditor_id}
                onChange={(e) => setFormData({ ...formData, lead_auditor_id: e.target.value })}
                className="ag-select"
                required
              >
                {auditors.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="ag-form-label">Mission Start Date *</label>
              <input
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                className="ag-input"
                required
              />
              {formErrors.start_date && (
                <p style={{ color: 'var(--ag-status-danger)', fontSize: '0.75rem', marginTop: '4px' }}>{formErrors.start_date}</p>
              )}
            </div>

            <div>
              <label className="ag-form-label">Mission End Date *</label>
              <input
                type="date"
                value={formData.end_date}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                className="ag-input"
                required
              />
              {formErrors.end_date && (
                <p style={{ color: 'var(--ag-status-danger)', fontSize: '0.75rem', marginTop: '4px' }}>{formErrors.end_date}</p>
              )}
            </div>
          </div>

          {(() => {
            const overlappingMission = audits.find((a) => {
              if (!formData.lead_auditor_id || !formData.start_date || !formData.end_date) return false;
              if (Number(a.lead_auditor_id) !== Number(formData.lead_auditor_id)) return false;
              if (a.status === 'cancelled') return false;
              return a.start_date <= formData.end_date && a.end_date >= formData.start_date;
            });

            if (!overlappingMission) return null;

            return (
              <div
                style={{
                  backgroundColor: 'rgba(245, 158, 11, 0.1)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  color: '#b45309',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '6px',
                  fontSize: '0.78rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <AlertCircle size={15} style={{ flexShrink: 0 }} />
                <span>
                  <strong>Auditor Schedule Conflict Warning:</strong> Selected lead auditor is already scheduled for <em>"{overlappingMission.audit_title}"</em> ({overlappingMission.start_date} → {overlappingMission.end_date}).
                </span>
              </div>
            );
          })()}

          <div>
            <label className="ag-form-label">Field Location / Teleconference URL</label>
            <input
              type="text"
              placeholder="e.g. Cairngorms Sector 4, Aviemore, Scotland OR Secure Webex Telemetry Session"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="ag-input"
            />
          </div>

          <div>
            <label className="ag-form-label">Audit Scope & Compliance Objectives *</label>
            <textarea
              rows={3}
              placeholder="Specify plots to inspect, meters to calibrate, stakeholder interviews scheduled, and verification criteria..."
              value={formData.scope_objectives}
              onChange={(e) => setFormData({ ...formData, scope_objectives: e.target.value })}
              className="ag-textarea"
              required
            />
            {formErrors.scope_objectives && (
              <p style={{ color: 'var(--ag-status-danger)', fontSize: '0.75rem', marginTop: '4px' }}>{formErrors.scope_objectives}</p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-3" style={{ borderTop: '1px solid var(--ag-border-default)' }}>
            <button
              type="button"
              onClick={() => setIsScheduleModalOpen(false)}
              className="ag-btn ag-btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ag-btn ag-btn-primary"
            >
              {isSubmitting ? 'Recording Schedule...' : 'Confirm Audit Schedule'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Reschedule / Status Modal */}
      <Modal
        isOpen={isRescheduleModalOpen}
        onClose={() => setIsRescheduleModalOpen(false)}
        title={`Audit Assessment #${selectedAudit?.id || ''}`}
        size="lg"
      >
        <form onSubmit={handleSubmitReschedule} className="space-y-4">
          <div
            style={{
              backgroundColor: '#FAFCF9',
              padding: '1rem',
              borderRadius: 'var(--ag-radius-lg)',
              border: '1px solid var(--ag-border-default)',
              fontSize: '0.84rem',
            }}
          >
            <div style={{ fontWeight: 600, color: 'var(--ag-forest-green)' }}>{selectedAudit?.audit_title}</div>
            <div style={{ color: 'var(--ag-text-secondary)', marginTop: '4px' }}>
              Project: <span style={{ color: 'var(--ag-forest-green)', fontWeight: 600 }}>{selectedAudit?.project_title}</span>
            </div>
          </div>

          <div>
            <label className="ag-form-label">Operational Status *</label>
            <select
              value={rescheduleData.status}
              onChange={(e) => setRescheduleData({ ...rescheduleData, status: e.target.value })}
              className="ag-select"
            >
              <option value="scheduled">Scheduled</option>
              <option value="in_progress">In Progress (Auditors on Site)</option>
              <option value="completed">Completed (Findings Under Compilation)</option>
              <option value="rescheduled">Rescheduled</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="ag-form-label">Start Date</label>
              <input
                type="date"
                value={rescheduleData.start_date}
                onChange={(e) => setRescheduleData({ ...rescheduleData, start_date: e.target.value })}
                className="ag-input"
              />
            </div>
            <div>
              <label className="ag-form-label">End Date</label>
              <input
                type="date"
                value={rescheduleData.end_date}
                onChange={(e) => setRescheduleData({ ...rescheduleData, end_date: e.target.value })}
                className="ag-input"
              />
            </div>
          </div>

          {rescheduleData.status === 'rescheduled' && (
            <div>
              <label className="ag-form-label" style={{ color: 'var(--ag-status-warning)' }}>
                Rescheduling Reason (Audit Logged) *
              </label>
              <textarea
                rows={2}
                placeholder="State logistical, meteorological, or client documentation delays requiring rescheduling..."
                value={rescheduleData.reschedule_reason}
                onChange={(e) =>
                  setRescheduleData({ ...rescheduleData, reschedule_reason: e.target.value })
                }
                className="ag-textarea"
                style={{ borderColor: 'var(--ag-status-warning-border)' }}
                required
              />
            </div>
          )}

          <div>
            <label className="ag-form-label">Opening / Closing Meeting Minutes & Observations</label>
            <textarea
              rows={3}
              placeholder="Record preliminary observations, sampling variances, attendees present, and action items..."
              value={rescheduleData.meeting_notes}
              onChange={(e) =>
                setRescheduleData({ ...rescheduleData, meeting_notes: e.target.value })
              }
              className="ag-textarea"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3" style={{ borderTop: '1px solid var(--ag-border-default)' }}>
            <button
              type="button"
              onClick={() => setIsRescheduleModalOpen(false)}
              className="ag-btn ag-btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ag-btn ag-btn-primary"
            >
              {isSubmitting ? 'Updating...' : 'Save Audit Status'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteAudit}
        title="Cancel & Delete Audit Schedule"
        message={`Are you sure you want to remove audit assessment '${auditToDelete?.audit_title}'? This action is recorded in the activity audit trail.`}
        confirmText="Confirm Delete"
        type="danger"
      />
    </div>
  );
}
