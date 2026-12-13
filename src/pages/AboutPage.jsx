import React, { useEffect } from 'react';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import AboutExpertiseHero from '../components/AboutExpertiseHero';
import MeetOurTeamShowcaseSection from '../components/earthood/MeetOurTeamShowcaseSection';
import IsoCertificationsSection from '../components/earthood/IsoCertificationsSection';
import VerificationAuditLifecycleSection from '../components/earthood/VerificationAuditLifecycleSection';
import MilestonesSection from '../components/earthood/MilestonesSection';
import AccreditationsSection from '../components/earthood/AccreditationsSection';
import WhyChooseUsSection from '../components/earthood/WhyChooseUsSection';
import AboutFAQSection from '../components/earthood/AboutFAQSection';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import EarthoodFooter from '../components/earthood/EarthoodFooter';
import usePageContent from '../hooks/usePageContent';

// Mapping of CMS block_type to approved About Us frontend section components
const BLOCK_COMPONENT_MAP = {
  hero: (key) => <AboutExpertiseHero key={key} />,
  team: (key) => (
    <React.Fragment key={key}>
      <MeetOurTeamShowcaseSection />
      <IsoCertificationsSection />
    </React.Fragment>
  ),
  iso_certifications: (key) => <IsoCertificationsSection key={key} />,
  audit_lifecycle: (key) => <VerificationAuditLifecycleSection key={key} />,
  milestones: (key) => <MilestonesSection key={key} />,
  standards: (key) => <AccreditationsSection key={key} />,
  frameworks: (key) => <AccreditationsSection key={key} />,
  why_us: (key) => <WhyChooseUsSection key={key} />,
  faq: (key) => <AboutFAQSection key={key} />,
  cta: (key, ctaContent) => (
    <EarthoodFinalCTA
      key={key}
      eyebrow={ctaContent.badge || "LET'S WORK TOWARDS A BETTER FUTURE"}
      heading={ctaContent.heading || 'Together, We Can Make Climate Action More Meaningful.'}
      description={ctaContent.subheading || 'Whether you are exploring a climate initiative, assessing environmental performance, or strengthening your sustainability approach, Alternate Green is ready to understand your goals and discuss the way forward.'}
      primaryBtnText={ctaContent.cta_text || 'Discuss Your Project'}
      primaryBtnLink={ctaContent.cta_url || '/contact'}
      secondaryBtnText={ctaContent.secondary_cta_text || 'Explore Our Services'}
      secondaryBtnLink={ctaContent.secondary_cta_url || '/services'}
      supportingPoints={ctaContent.points || [
        'Technical Understanding',
        'Transparent Communication',
        'Responsible Environmental Practices',
      ]}
    />
  ),
};

export default function AboutPage() {
  const { blocks, getBlockContent } = usePageContent('about');

  useEffect(() => {
    document.title = 'About Alternate Green | Climate & Environmental Consultancy';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Learn about Alternate Green, our environmental expertise, climate-focused approach, values, and commitment to responsible carbon management and sustainability.'
      );
    }
  }, []);

  const ctaContent = getBlockContent('cta', {
    badge: "LET'S WORK TOWARDS A BETTER FUTURE",
    heading: 'Together, We Can Make Climate Action More Meaningful.',
    subheading: 'Whether you are exploring a climate initiative, assessing environmental performance, or strengthening your sustainability approach, Alternate Green is ready to understand your goals and discuss the way forward.',
    cta_text: 'Discuss Your Project',
    cta_url: '/contact',
    secondary_cta_text: 'Explore Our Services',
    secondary_cta_url: '/services',
  });

  const hasDynamicBlocks = Array.isArray(blocks) && blocks.length > 0;

  return (
    <div style={styles.page}>
      <EarthoodHeader />

      {hasDynamicBlocks ? (
        blocks.map((block) => {
          const renderFn = BLOCK_COMPONENT_MAP[block.block_type];
          if (renderFn) {
            return renderFn(block.id || block.block_type, ctaContent);
          }
          return null;
        })
      ) : (
        /* Fallback canonical layout when loading or offline */
        <>
          {/* 1. Hero: Defending Climate Integrity Since 2018 */}
          <AboutExpertiseHero />

          {/* 2. Our Team Showcase */}
          <MeetOurTeamShowcaseSection />

          {/* 2b. ISO Certifications */}
          <IsoCertificationsSection />

          {/* 3. Working Process: A Structured Approach to Environmental Assessment */}
          <VerificationAuditLifecycleSection />

          {/* 4. Journey: A Vision Focused on Environmental Progress */}
          <MilestonesSection />

          {/* 5. Credentials & Frameworks: Guided by Recognized Environmental Standards */}
          <AccreditationsSection />

          {/* 6. Why Alternate Green: Confidence Built on Knowledge, Transparency, and Integrity */}
          <WhyChooseUsSection />

          {/* 7. About Us FAQ: Getting to Know Alternate Green */}
          <AboutFAQSection />

          {/* 8. Final CTA */}
          <EarthoodFinalCTA
            eyebrow={ctaContent.badge || "LET'S WORK TOWARDS A BETTER FUTURE"}
            heading={ctaContent.heading || 'Together, We Can Make Climate Action More Meaningful.'}
            description={ctaContent.subheading || 'Whether you are exploring a climate initiative, assessing environmental performance, or strengthening your sustainability approach, Alternate Green is ready to understand your goals and discuss the way forward.'}
            primaryBtnText={ctaContent.cta_text || 'Discuss Your Project'}
            primaryBtnLink={ctaContent.cta_url || '/contact'}
            secondaryBtnText={ctaContent.secondary_cta_text || 'Explore Our Services'}
            secondaryBtnLink={ctaContent.secondary_cta_url || '/services'}
            supportingPoints={ctaContent.points || [
              'Technical Understanding',
              'Transparent Communication',
              'Responsible Environmental Practices',
            ]}
          />
        </>
      )}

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
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
};
