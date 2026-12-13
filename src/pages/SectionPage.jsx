import React from 'react';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import TeamJourneyBentoSection from '../components/earthood/TeamJourneyBentoSection';
import HowDoWeWorkSection from '../components/earthood/HowDoWeWorkSection';
import VerificationAuditLifecycleSection from '../components/earthood/VerificationAuditLifecycleSection';
import ScrapRecyclingLandingSection from '../components/earthood/ScrapRecyclingLandingSection';
import OrangeWasteRightPlaceSection from '../components/earthood/OrangeWasteRightPlaceSection';
import GreenWorldCampaignHero from '../components/earthood/GreenWorldCampaignHero';
import DarkEcoPackagingHero from '../components/earthood/DarkEcoPackagingHero';
import QuiltHeatCoolSection from '../components/earthood/QuiltHeatCoolSection';
import GreenWorldGetInvolved from '../components/earthood/GreenWorldGetInvolved';
import SkyvantaDroneShowcase from '../components/earthood/SkyvantaDroneShowcase';
import ContactKnowledgeBaseFaqSection from '../components/earthood/ContactKnowledgeBaseFaqSection';
import EnterpriseClimateAssuranceBanner from '../components/earthood/EnterpriseClimateAssuranceBanner';
import GlobalCredibilityHubsSection from '../components/earthood/GlobalCredibilityHubsSection';
import IdeasGreenerTomorrowHero from '../components/earthood/IdeasGreenerTomorrowHero';
import SolarIslandShowcaseSection from '../components/earthood/SolarIslandShowcaseSection';
import EcologicalChallengesSection from '../components/earthood/EcologicalChallengesSection';
import EnvironmentalCampaignSection from '../components/earthood/EnvironmentalCampaignSection';
import TechnicalFaqSection from '../components/earthood/TechnicalFaqSection';
import CarbonAuditsFaqSection from '../components/earthood/CarbonAuditsFaqSection';
import HomeFAQSection from '../components/earthood/HomeFAQSection';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import PageBreadcrumb from '../components/common/PageBreadcrumb';
import EarthoodFooter from '../components/earthood/EarthoodFooter';

/**
 * SectionPage
 * Dedicated page for the "Section" route containing the requested showcase components:
 * 1. What Speak.ai Does ("Thoughts into words.")
 * 2. Team's Journey to Continuous Growth Bento
 * 3. How Do We Work Process Timeline (Meet Us, Planning, Design, Execution)
 * 4. Full Scrap Recycling Circular Economy Showcase (Turning Scrap & Smart Packaging)
 * 5. Responsible Waste Solutions (Orange Waste Right Place)
 * 6. GreenWorld Campaign Hero & 5-Card Cluster ("Join us in the fight for the environment")
 * 7. Practice Areas Showcase ("Our Expertise")
 */
export default function SectionPage() {
  return (
    <div className="home-page-wrapper" style={styles.page}>
      <EarthoodHeader />

      <main style={styles.main}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', width: '100%', padding: '30px 24px 0 24px', boxSizing: 'border-box' }}>
          <PageBreadcrumb items={[{ label: 'Section' }]} />
        </div>

        {/* 1. Team's Journey to Continuous Growth Bento */}
        <TeamJourneyBentoSection />

        {/* 2. How Do We Work Process Timeline */}
        <HowDoWeWorkSection />

        {/* 2B. Verification Audit Lifecycle Process */}
        <VerificationAuditLifecycleSection />

        {/* 3. Full Scrap Recycling Circular Economy Showcase */}
        <ScrapRecyclingLandingSection />

        {/* 4. Responsible Waste Solutions */}
        <OrangeWasteRightPlaceSection />

        {/* 5. GreenWorld Campaign Hero & 5-Card Cluster ("Join us in the fight for the environment") */}
        <GreenWorldCampaignHero />

        {/* 6. Eco-friendly Packaging Hero */}
        <DarkEcoPackagingHero />

        {/* 7. Carbon Intelligence & Earth Globe Drone Showcase */}
        <SkyvantaDroneShowcase />

        {/* 8. Quilt Climate Heat & Cool Section */}
        <QuiltHeatCoolSection />

        {/* 9. GreenWorld Get Involved Accordion */}
        <GreenWorldGetInvolved />

        {/* 9. Knowledge Base FAQ Section */}
        <ContactKnowledgeBaseFaqSection />

        {/* 10. Enterprise Climate Assurance Platform Banner */}
        <EnterpriseClimateAssuranceBanner />

        {/* 11. Global Credibility Registries & Regional Hubs */}
        <GlobalCredibilityHubsSection />

        {/* 12. Ideas for a Greener Tomorrow Hero Showcase */}
        <IdeasGreenerTomorrowHero />

        {/* 13. Solar & Wind Power 3D Showcase */}
        <SolarIslandShowcaseSection />

        {/* 14. Ecological Challenges 4-Cards Grid */}
        <EcologicalChallengesSection />

        {/* 15. Join us in the fight for the environment */}
        <EnvironmentalCampaignSection />

        {/* 16. Frequently Asked Technical Questions */}
        <TechnicalFaqSection />

        {/* 17. Questions regarding carbon audits */}
        <CarbonAuditsFaqSection />

        {/* 14. Frequently Asked Questions */}
        <HomeFAQSection />

        {/* 14. Final Consultation CTA */}
        <EarthoodFinalCTA />
      </main>

      <EarthoodFooter />
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: '#FAFBF8',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    overflowX: 'clip',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  main: {
    flex: '1 0 auto',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
};

