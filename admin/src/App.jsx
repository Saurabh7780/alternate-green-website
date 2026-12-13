import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import AdminLayout from './components/layout/AdminLayout';
import { LoadingScreen } from './components/common/LoadingSpinner';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ArticleListPage from './pages/articles/ArticleListPage';
import ArticleEditorPage from './pages/articles/ArticleEditorPage';
import PageListPage from './pages/pages/PageListPage';
import PageEditorPage from './pages/pages/PageEditorPage';
import ProjectListPage from './pages/projects/ProjectListPage';
import ServiceListPage from './pages/services/ServiceListPage';
import TeamListPage from './pages/team/TeamListPage';
import CategoryListPage from './pages/categories/CategoryListPage';
import JobListPage from './pages/jobs/JobListPage';
import ApplicationListPage from './pages/applications/ApplicationListPage';
import InquiryListPage from './pages/inquiries/InquiryListPage';
import MediaLibraryPage from './pages/media/MediaLibraryPage';
import NavigationListPage from './pages/navigation/NavigationListPage';
import SettingsPage from './pages/settings/SettingsPage';
import UserListPage from './pages/users/UserListPage';
import ActivityLogPage from './pages/logs/ActivityLogPage';
import TestimonialsPage from './pages/testimonials/TestimonialsPage';
import SectionManagerPage from './pages/sections/SectionManagerPage';
import NewsletterSubscribersPage from './pages/newsletter/NewsletterSubscribersPage';
import SeoManagerPage from './pages/seo/SeoManagerPage';
import RolesPermissionsPage from './pages/roles/RolesPermissionsPage';
import BackupRestorePage from './pages/backups/BackupRestorePage';
import OrganizationListPage from './pages/organizations/OrganizationListPage';
import OrganizationDetailPage from './pages/organizations/OrganizationDetailPage';
import CarbonProjectListPage from './pages/carbon-projects/CarbonProjectListPage';
import CarbonProjectRegistrationPage from './pages/carbon-projects/CarbonProjectRegistrationPage';
import CarbonProjectWorkspacePage from './pages/carbon-projects/CarbonProjectWorkspacePage';
import DocumentCenterPage from './pages/documents/DocumentCenterPage';
import AuditPlanningPage from './pages/audits/AuditPlanningPage';
import FindingsManagementPage from './pages/findings/FindingsManagementPage';
import TechnicalReviewListPage from './pages/technical-reviews/TechnicalReviewListPage';
import VerificationReportListPage from './pages/reports/VerificationReportListPage';
import ClientPortalDashboard from './pages/portal/ClientPortalDashboard';
import StandardsLibraryPage from './pages/standards/StandardsLibraryPage';
import AssuranceAnalyticsPage from './pages/analytics/AssuranceAnalyticsPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen message="Verifying administrative session credentials..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <BrowserRouter>
          <Routes>
            {/* Root Redirects */}
            <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

            {/* Authentication */}
            <Route path="/admin/login" element={<LoginPage />} />
            <Route path="/login" element={<Navigate to="/admin/login" replace />} />

            {/* Authenticated Administration Hub */}
            <Route
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              {/* Dashboard */}
              <Route path="/admin/dashboard" element={<DashboardPage />} />
              <Route path="/dashboard" element={<Navigate to="/admin/dashboard" replace />} />

              {/* Enterprise Carbon Assurance Operations */}
              <Route path="/admin/carbon-projects" element={<CarbonProjectListPage />} />
              <Route path="/admin/carbon-projects/new" element={<CarbonProjectRegistrationPage />} />
              <Route path="/admin/carbon-projects/:id" element={<CarbonProjectWorkspacePage />} />
              <Route path="/admin/documents" element={<DocumentCenterPage />} />
              <Route path="/admin/audits" element={<AuditPlanningPage />} />
              <Route path="/admin/findings" element={<FindingsManagementPage />} />
              <Route path="/admin/technical-reviews" element={<TechnicalReviewListPage />} />
              <Route path="/admin/reports" element={<VerificationReportListPage />} />

              {/* Client Organizations & Proponent Portal */}
              <Route path="/admin/organizations" element={<OrganizationListPage />} />
              <Route path="/admin/organizations/:id" element={<OrganizationDetailPage />} />
              <Route path="/admin/portal" element={<ClientPortalDashboard />} />
              <Route path="/portal" element={<ClientPortalDashboard />} />
              <Route path="/admin/standards" element={<StandardsLibraryPage />} />
              <Route path="/admin/analytics" element={<AssuranceAnalyticsPage />} />

              {/* Articles */}
              <Route path="/admin/articles" element={<ArticleListPage />} />
              <Route path="/admin/articles/new" element={<ArticleEditorPage />} />
              <Route path="/admin/articles/:id/edit" element={<ArticleEditorPage />} />

              {/* Pages & Page Builder */}
              <Route path="/admin/pages" element={<PageListPage />} />
              <Route path="/admin/pages/new" element={<PageEditorPage />} />
              <Route path="/admin/pages/:id/edit" element={<PageEditorPage />} />

              {/* Section Manager */}
              <Route path="/admin/sections" element={<SectionManagerPage />} />

              {/* Projects */}
              <Route path="/admin/projects" element={<ProjectListPage />} />

              {/* Services */}
              <Route path="/admin/services" element={<ServiceListPage />} />

              {/* Team */}
              <Route path="/admin/team" element={<TeamListPage />} />

              {/* Testimonials */}
              <Route path="/admin/testimonials" element={<TestimonialsPage />} />

              {/* Categories */}
              <Route path="/admin/categories" element={<CategoryListPage />} />

              {/* Jobs & Applications */}
              <Route path="/admin/jobs" element={<JobListPage />} />
              <Route path="/admin/applications" element={<ApplicationListPage />} />

              {/* Communications */}
              <Route path="/admin/inquiries" element={<InquiryListPage />} />
              <Route path="/admin/newsletter" element={<NewsletterSubscribersPage />} />

              {/* Media Library */}
              <Route path="/admin/media" element={<MediaLibraryPage />} />

              {/* Navigation Menus */}
              <Route path="/admin/navigation" element={<NavigationListPage />} />

              {/* SEO & Settings */}
              <Route path="/admin/seo" element={<SeoManagerPage />} />
              <Route path="/admin/settings" element={<SettingsPage />} />

              {/* Users & RBAC */}
              <Route path="/admin/users" element={<UserListPage />} />
              <Route path="/admin/roles" element={<RolesPermissionsPage />} />

              {/* Activity Logs */}
              <Route path="/admin/activity-logs" element={<ActivityLogPage />} />

              {/* System Backups */}
              <Route path="/admin/backups" element={<BackupRestorePage />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </NotificationProvider>
    </AuthProvider>
  );
}
