import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceClimateCarbonPage from './pages/ServiceClimateCarbonPage';
import ServiceESGPage from './pages/ServiceESGPage';
import ServiceNetZeroPage from './pages/ServiceNetZeroPage';
import ServiceAgriculturePage from './pages/ServiceAgriculturePage';
import ServiceCarbonCreditsPage from './pages/ServiceCarbonCreditsPage';
import ServiceDueDiligencePage from './pages/ServiceDueDiligencePage';
import ServiceEnergyAuditsPage from './pages/ServiceEnergyAuditsPage';
import ProjectsPage from './pages/ProjectsPage';
import InsightsPage from './pages/InsightsPage';
import InsightDetailPage from './pages/InsightDetailPage';
import ContactPage from './pages/ContactPage';
import SectionPage from './pages/SectionPage';
import CmsPageRenderer from './pages/CmsPageRenderer';
import ServiceDetailPage from './pages/ServiceDetailPage';
import FloatingContactPopup from './components/common/FloatingContactPopup';
import ServiceFloatingInquiry from './components/common/ServiceFloatingInquiry';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Page 1 — Home */}
        <Route path="/" element={<HomePage />} />

        {/* Page 2 — About Us */}
        <Route path="/about" element={<AboutPage />} />

        {/* Page 3 — Services Overview */}
        <Route path="/services" element={<ServicesPage />} />

        {/* Page 4 — Carbon Validation and Verification */}
        <Route path="/services/climate-change-carbon" element={<ServiceClimateCarbonPage />} />
        <Route path="/services/carbon-validation-verification" element={<ServiceClimateCarbonPage />} />

        {/* Page 5 — ESG and Sustainability Advisory */}
        <Route path="/services/esg-sustainability" element={<ServiceESGPage />} />
        <Route path="/services/esg-sustainability-advisory" element={<ServiceESGPage />} />

        {/* Page 6 — Net-Zero and Decarbonization */}
        <Route path="/services/net-zero-decarbonization" element={<ServiceNetZeroPage />} />

        {/* Page 7 — Agriculture and FPO Advisory */}
        <Route path="/services/agriculture-fpo" element={<ServiceAgriculturePage />} />
        <Route path="/services/agriculture-fpo-advisory" element={<ServiceAgriculturePage />} />

        {/* Page 8 — Carbon Credits & Climate Projects */}
        <Route path="/services/carbon-credits" element={<ServiceCarbonCreditsPage />} />
        <Route path="/services/carbon-credits-climate-projects" element={<ServiceCarbonCreditsPage />} />

        {/* Additional Environmental Services */}
        <Route path="/services/environmental-due-diligence" element={<ServiceDueDiligencePage />} />
        <Route path="/services/environmental-services-due-diligence" element={<ServiceDueDiligencePage />} />
        <Route path="/services/energy-audits" element={<ServiceEnergyAuditsPage />} />
        <Route path="/services/energy-resource-audits" element={<ServiceEnergyAuditsPage />} />

        {/* Dynamic Sub-Service Page for newly created and custom structured services */}
        <Route path="/services/:slug" element={<ServiceDetailPage />} />

        {/* Page 9 — Projects */}
        <Route path="/projects" element={<ProjectsPage />} />

        {/* Page 12 — Blog & Insights */}
        <Route path="/blog" element={<InsightsPage />} />
        <Route path="/blog/:slug" element={<InsightDetailPage />} />
        <Route path="/blogs" element={<Navigate to="/blog" replace />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/insights/:slug" element={<InsightDetailPage />} />

        {/* Page 13 — Contact Us */}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact-us" element={<ContactPage />} />

        {/* Additional Dedicated Pages */}
        <Route path="/section" element={<SectionPage />} />
        <Route path="/sections" element={<SectionPage />} />

        {/* Legacy redirects for removed pages */}
        <Route path="/team" element={<Navigate to="/about" replace />} />
        <Route path="/earthlink" element={<Navigate to="/" replace />} />
        <Route path="/careers" element={<Navigate to="/about" replace />} />

        {/* Generic CMS Page Route for Dynamic Pages */}
        <Route path="/p/:slug" element={<CmsPageRenderer />} />

        {/* Catch-all redirect to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ServiceFloatingInquiry />
      <FloatingContactPopup />
    </BrowserRouter>
  );
}
