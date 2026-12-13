import React from 'react';
import SpeakHero from '../components/SpeakHero';
import OurApproachSection from '../components/OurApproachSection';
import CompanyServiceBenefitsSection from '../components/earthood/CompanyServiceBenefitsSection';
import GreenWorldCampaignHero from '../components/earthood/GreenWorldCampaignHero';
import VerificationRoadmapSection from '../components/earthood/VerificationRoadmapSection';
import SolarSolutionsSection from '../components/earthood/SolarSolutionsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import EarthscoopHomeSection from '../components/earthood/EarthscoopHomeSection';
import TogetherSustainableTomorrowSection from '../components/earthood/TogetherSustainableTomorrowSection';
import HomeFAQSection from '../components/earthood/HomeFAQSection';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import EarthoodFooter from '../components/earthood/EarthoodFooter';
import usePageContent from '../hooks/usePageContent';

// Mapping of CMS block_type to approved frontend section components
const BLOCK_COMPONENT_MAP = {
  hero: (key) => <SpeakHero key={key} />,
  campaign: (key) => <GreenWorldCampaignHero key={key} hideFooterStatement={true} />,
  roadmap: (key) => <VerificationRoadmapSection key={key} />,
  approach: (key) => <OurApproachSection key={key} />,
  benefits: (key) => <CompanyServiceBenefitsSection key={key} />,
  services: (key) => <SolarSolutionsSection key={key} />,
  testimonials: (key) => <TestimonialsSection key={key} />,
  insights: (key) => <EarthscoopHomeSection key={key} />,
  faq: (key) => <HomeFAQSection key={key} />,
  sustainable_tomorrow: (key) => <TogetherSustainableTomorrowSection key={key} />,
  cta: (key) => <EarthoodFinalCTA key={key} />,
};

export default function HomePage() {
  const { blocks } = usePageContent('home');

  // If blocks are returned from CMS and sorted, render dynamically
  const hasDynamicBlocks = Array.isArray(blocks) && blocks.length > 0;

  return (
    <div className="home-page-wrapper">
      {/* Universal Sticky Alternate Green Header */}
      <EarthoodHeader />

      {hasDynamicBlocks ? (
        blocks.map((block) => {
          const renderFn = BLOCK_COMPONENT_MAP[block.block_type];
          if (renderFn) {
            return renderFn(block.id || block.block_type);
          }
          return null;
        })
      ) : (
        /* Fallback canonical layout when loading or offline */
        <>
          {/* Section 01 — Hero */}
          <SpeakHero />

          {/* Section 02 — GreenWorld Campaign Hero & 5-Card Cluster */}
          <GreenWorldCampaignHero hideFooterStatement={true} />

          {/* Section 03 — Validation & Verification Journey Roadmap */}
          <VerificationRoadmapSection />

          {/* Section 04 — Our Approach */}
          <OurApproachSection />

          {/* Section 05 — Company Introduction and Service Benefits */}
          <CompanyServiceBenefitsSection />

          {/* Section 06 — Our Solar Solutions Showcase */}
          <SolarSolutionsSection />

          {/* Section 07 — Testimonials / Commitments */}
          <TestimonialsSection />

          {/* Section 08 — Latest Insights */}
          <EarthscoopHomeSection />

          {/* Section 09 — Frequently Asked Questions (FAQ) Section */}
          <HomeFAQSection />

          {/* Section 10 — Together for a Sustainable Tomorrow */}
          <TogetherSustainableTomorrowSection />

          {/* Section 11 — Final CTA */}
          <EarthoodFinalCTA />
        </>
      )}

      {/* Footer */}
      <EarthoodFooter />
    </div>
  );
}
