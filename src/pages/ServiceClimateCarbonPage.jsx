import React, { useEffect } from 'react';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import DarkEcoPackagingHero from '../components/earthood/DarkEcoPackagingHero';
import VerificationAuditLifecycleSection from '../components/earthood/VerificationAuditLifecycleSection';
import HowDoWeWorkSection from '../components/earthood/HowDoWeWorkSection';
import OrangeWasteRightPlaceSection from '../components/earthood/OrangeWasteRightPlaceSection';
import FinFlowSolutionsBento from '../components/earthood/FinFlowSolutionsBento';
import AtacamaClimateSection from '../components/earthood/AtacamaClimateSection';
import HomeFAQSection from '../components/earthood/HomeFAQSection';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import EarthoodFooter from '../components/earthood/EarthoodFooter';
import { usePageContent } from '../hooks/usePageContent';
import {
  FileCheck2,
  CheckCircle,
  Layers,
  Search,
  FileText,
  BarChart3,
} from 'lucide-react';

export default function ServiceClimateCarbonPage() {
  const { blocks, getBlockContent } = usePageContent('carbon-validation-verification');

  // PART 3 — SEO CONTENT
  useEffect(() => {
    document.title = 'Carbon Validation & Verification Services | Alternate Green';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore carbon project validation and verification assessment support from Alternate Green. Learn about project design, methodology review, GHG quantification, monitoring, and technical reporting.'
      );
    }
  }, []);

  // DEFAULT HERO CARDS
  const defaultHeroCards = [
    {
      title: 'Project Integrity',
      subtitle: 'Project Design & Eligibility',
      badge: 'Validation',
      image: '/images/solar_wind_island.jpg',
    },
    {
      title: 'Methodology Review',
      subtitle: 'Standards & Requirements',
      badge: 'Methodology',
      image: '/images/wind_turbines_landscape.jpg',
    },
    {
      title: 'Emission Assessment',
      subtitle: 'GHG Data & Evidence',
      badge: 'Quantification',
      image: '/images/eco_ghg_emissions.jpg',
    },
    {
      title: 'Verification Process',
      subtitle: 'Monitoring & Reporting',
      badge: 'Verification',
      image: '/images/forest_aerial_road.jpg',
    },
  ];

  // SECTION 2 — OUR APPROACH: 6 CARDS
  const defaultApproachSteps = [
    {
      num: '01',
      badge: 'Phase 01',
      title: 'Project Understanding',
      desc: "We understand the project's objectives, activities, boundaries, applicable carbon standard, and available documentation.",
      icon: (color) => <Search size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '02',
      badge: 'Phase 02',
      title: 'Methodology Review',
      desc: 'We examine methodology selection, eligibility conditions, baseline assumptions, and applicable project requirements.',
      icon: (color) => <FileText size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '03',
      badge: 'Phase 03',
      title: 'Technical Assessment',
      desc: 'We review project documentation, monitoring plans, calculations, data sources, and relevant supporting evidence.',
      icon: (color) => <BarChart3 size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '04',
      badge: 'Phase 04',
      title: 'Evidence & Clarifications',
      desc: 'We evaluate supporting records, identify information gaps, and seek necessary clarifications to strengthen the assessment.',
      icon: (color) => <Layers size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '05',
      badge: 'Phase 05',
      title: 'Quality & Technical Review',
      desc: 'We assess the consistency, completeness, and traceability of project information against applicable assessment criteria.',
      icon: (color) => <CheckCircle size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '06',
      badge: 'Phase 06',
      title: 'Reporting & Outcomes',
      desc: 'We communicate assessment findings, observations, and recommendations through clear and structured technical reporting.',
      icon: (color) => <FileCheck2 size={20} color={color} strokeWidth={2.2} />,
    },
  ];

  // SECTION 3 — HOW DO WE WORK: 4 STEPS
  const defaultHowWeWorkSteps = [
    {
      num: 1,
      title: 'Initial Consultation',
      desc: 'We understand your project activities, objectives, applicable carbon standard, methodology, and assessment requirements.',
      image: '/showcase/s1-collab-docs.jpg',
      fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80',
      alt: 'Initial Consultation',
    },
    {
      num: 2,
      title: 'Scope & Planning',
      desc: 'We define the assessment scope, review available documentation, and identify applicable technical requirements.',
      image: '/showcase/s1-laptop-data.jpg',
      fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
      alt: 'Scope & Planning',
    },
    {
      num: 3,
      title: 'Technical Evaluation',
      desc: 'We examine project design, methodology application, monitoring systems, emission calculations, and supporting evidence.',
      image: '/showcase/s2-tech-assessment.jpg',
      fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80',
      alt: 'Technical Evaluation',
    },
    {
      num: 4,
      title: 'Findings & Reporting',
      desc: 'We communicate technical observations, identified gaps, and assessment conclusions through a structured report.',
      image: '/images/wind_turbines_landscape.jpg',
      fallback: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80',
      alt: 'Findings & Reporting',
    },
  ];

  // SECTION 4 — TECHNICAL ASSESSMENT HIGHLIGHT: 3 BLOCKS
  const defaultAssessmentBlocks = [
    {
      num: '01',
      title: 'Project Design',
      desc: 'Eligibility, boundaries & baseline assumptions.',
    },
    {
      num: '02',
      title: 'Methodology Review',
      desc: 'Applicable standards & technical requirements.',
    },
    {
      num: '03',
      title: 'Monitoring & Evidence',
      desc: 'GHG data, calculations & supporting records.',
    },
  ];

  // SECTION 6 — CORE ASSESSMENT CRITERIA: 4 CARDS
  const defaultCriteriaCards = [
    {
      num: '01',
      title: 'Additionality Assessment',
      desc: "Evaluate whether the project's emission reductions or removals are additional to what would reasonably occur without the project, according to the applicable methodology.",
    },
    {
      num: '02',
      title: 'Baseline & Quantification',
      desc: 'Review baseline scenarios, assumptions, emission factors, calculations, and approaches used to quantify climate benefits.',
    },
    {
      num: '03',
      title: 'Monitoring & Evidence',
      desc: 'Assess monitoring plans, data collection systems, measurement procedures, records, and supporting documentation.',
    },
    {
      num: '04',
      title: 'Permanence & Risk Considerations',
      desc: 'Evaluate relevant risks, including reversal, leakage, uncertainty, and other project-specific considerations where applicable.',
    },
  ];

  // SECTION 9 — FAQS: 6 ITEMS
  const defaultFaqs = [
    {
      q: 'What is the difference between carbon validation and verification?',
      a: "Validation assesses the proposed project design and its alignment with applicable requirements. Verification evaluates the project's monitored performance and reported emission reductions or removals over a defined period.",
    },
    {
      q: 'When does a carbon project require validation?',
      a: 'Validation is generally required during the project approval or registration process under the relevant carbon program. The exact timing depends on the applicable standard and methodology.',
    },
    {
      q: 'What documents are needed for a carbon project assessment?',
      a: 'Typical documents include project design documentation, methodology details, baseline calculations, monitoring plans, activity data, emission calculations, permits, and supporting evidence. Requirements vary by project type and program.',
    },
    {
      q: 'Which carbon standards and methodologies are considered?',
      a: "The relevant standards and methodologies depend on the project's activity, location, sector, and selected carbon program. Examples include Verra's Verified Carbon Standard, Gold Standard, and other applicable programs, subject to project eligibility.",
    },
    {
      q: 'What types of carbon projects can be assessed?',
      a: 'Depending on applicable program requirements, projects may include renewable energy, forestry, agriculture, waste management, methane reduction, and other eligible emission reduction or removal activities.',
    },
    {
      q: 'Does verification automatically result in carbon credit issuance?',
      a: "No. Verification is one part of the applicable carbon program's process. Credit issuance is determined by the relevant registry or program after its required review and approval procedures.",
    },
  ];

  // Extract dynamic CMS blocks content with defaults
  const heroContent = getBlockContent('hero', {
    small_label: 'CARBON VALIDATION & VERIFICATION',
    badge: 'CARBON VALIDATION & VERIFICATION',
    heading: 'Building Confidence in Every Carbon Project.',
    highlighted_heading: 'Every Carbon Project.',
    subheading: 'Independent technical assessment of carbon projects, focusing on project design, methodology requirements, monitoring systems, and reported emission reductions or removals.',
    badge_text: 'EVIDENCE-LED CARBON ASSESSMENT',
    nav_tags: ['Project Validation', 'Carbon Verification', 'Technical Assessment'],
    cards: defaultHeroCards,
  });

  const approachContent = getBlockContent('approach', {
    eyebrow: 'OUR APPROACH',
    badge: 'OUR APPROACH',
    heading: 'A Structured Approach to Carbon Project Assessment.',
    description: 'Every carbon project requires a clear understanding of its objectives, applicable methodology, supporting evidence, and monitoring requirements. Our approach focuses on technical consistency, transparent evaluation, and reliable assessment.',
    steps: defaultApproachSteps,
  });

  const howWeWorkContent = getBlockContent('how_we_work', {
    heading: 'How Our Carbon Assessment Process Works',
    button_text: 'DISCUSS YOUR PROJECT',
    button_link: '/contact',
    steps: defaultHowWeWorkSteps,
  });

  const introContent = getBlockContent('intro', {
    eyebrow: 'TECHNICAL ASSESSMENT',
    heading: 'Strengthening the Integrity of Carbon Projects',
    description: 'Credible carbon projects depend on appropriate methodologies, reliable data, consistent monitoring, and supporting evidence. Our assessment approach focuses on these essential elements to support transparent project evaluation.',
    button_text: 'EXPLORE OUR APPROACH',
    button_link: '/about',
    show_phone: true,
    blocks: defaultAssessmentBlocks,
  });

  const valVerContent = getBlockContent('validation_vs_verification', {
    eyebrow: 'MARKET & TECHNICAL INSIGHT',
    heading: 'Understand Carbon Validation & Verification with Greater Clarity.',
    description: 'Carbon validation and verification are important assessment processes that examine the design, implementation, monitoring, and reported climate outcomes of carbon projects under applicable standards and methodologies.',
    cards: [
      {
        badge: 'Validation',
        title: 'What Is Carbon Project Validation?',
        desc: "Validation is an assessment of a proposed carbon project's design and its alignment with applicable program requirements. It examines project eligibility, methodology selection, baseline assumptions, project boundaries, and expected emission reductions or removals.",
      },
      {
        badge: 'Verification',
        title: 'What Is Carbon Project Verification?',
        desc: "Verification evaluates a project's monitored performance over a defined reporting period. It reviews reported emission reductions or removals, monitoring data, calculations, and supporting evidence against applicable requirements.",
      },
    ],
  });

  const principlesContent = getBlockContent('core_principles', {
    eyebrow: 'CORE ASSESSMENT AREAS',
    heading: 'Key Principles Behind Credible Carbon Projects.',
    items: defaultCriteriaCards,
  });

  const capabilitiesContent = getBlockContent('capabilities_bento', {
    eyebrow: 'OUR CAPABILITIES',
    heading: 'Technical Expertise Across the Carbon Project Lifecycle.',
    description: 'Carbon projects require technical understanding, methodology knowledge, reliable information, and structured assessment. Our capabilities address key requirements across different project types and applicable carbon programs.',
    row1_title: 'Project Design & Methodology Review',
    row1_desc: 'We review project documentation, methodology selection, eligibility conditions, project boundaries, baseline assumptions, and monitoring plans against applicable requirements.',
    row2_title: 'GHG Data & Emission Quantification',
    row2_desc: 'We examine activity data, emission factors, calculations, monitoring records, and supporting information used to quantify greenhouse gas emission reductions or removals.',
    row3_title: 'Standards & Registry Alignment',
    row3_desc: 'We assess relevant project documentation against applicable carbon standards, methodologies, and registry frameworks selected for the engagement.',
  });

  const atacamaContent = getBlockContent('atacama_campaign', {
    brand_text: 'CARBON PROJECT CATEGORIES',
    headline: 'Supporting Diverse Carbon Project Categories.',
    description: "Different carbon project types require different methodologies, monitoring approaches, and technical considerations. Assessment requirements depend on the project's activities and applicable carbon program.",
    radar_tag1: 'Renewable Energy',
    radar_tag2: 'Forestry & Nature',
    radar_tag3: 'Agriculture & Land',
    caption_text: 'Renewable energy, forestry, agriculture, waste & methane carbon activities.',
    cta_heading: 'Building Confidence in Climate Action',
    cta_subtext: 'Explore how structured carbon project assessments can support transparent and credible climate outcomes.',
    view_projects_text: 'VIEW PROJECTS',
    learn_more_text: 'LEARN MORE',
  });

  const faqContent = getBlockContent('faq', {
    eyebrow: 'FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Tell us about your carbon project and assessment requirements. Our team can help clarify the relevant scope, documentation, and potential next steps.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_link: '/contact',
    faqs: defaultFaqs,
  });

  const ctaContent = getBlockContent('cta', {
    eyebrow: 'CARBON VALIDATION & VERIFICATION',
    heading: 'Build Confidence in Your Carbon Project.',
    description: 'From project design and methodology review to monitoring data and technical assessment, connect with Alternate Green to discuss your carbon project requirements.',
    primary_btn_text: 'DISCUSS YOUR PROJECT',
    primary_btn_link: '/contact',
    secondary_btn_text: 'EXPLORE OUR SERVICES',
    secondary_btn_link: '/services',
  });

  // BLOCK COMPONENT MAP FOR DYNAMIC RENDERING
  const BLOCK_COMPONENT_MAP = {
    hero: (key) => {
      const headingText = heroContent.heading || 'Building Confidence in Every Carbon Project.';
      const highlight = heroContent.highlighted_heading || 'Every Carbon Project.';
      const hasHighlight = highlight && headingText.includes(highlight);

      return (
        <DarkEcoPackagingHero
          key={key}
          breadcrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Services', path: '/services' },
            { label: 'Carbon Validation & Verification' },
          ]}
          smallLabel={heroContent.small_label || heroContent.badge || 'CARBON VALIDATION & VERIFICATION'}
          customHeading={
            hasHighlight ? (
              <>
                {headingText.replace(highlight, '')}{' '}
                <span
                  style={{
                    backgroundColor: '#D1E9B6',
                    color: '#123D2B',
                    padding: '2px 14px',
                    borderRadius: '999px',
                    display: 'inline-block',
                    fontWeight: '700',
                  }}
                >
                  {highlight}
                </span>
              </>
            ) : (
              headingText
            )
          }
          customDescription={heroContent.subheading || heroContent.description || 'Independent technical assessment of carbon projects, focusing on project design, methodology requirements, monitoring systems, and reported emission reductions or removals.'}
          badgeText={heroContent.badge_text || 'EVIDENCE-LED CARBON ASSESSMENT'}
          navTags={heroContent.nav_tags || ['Project Validation', 'Carbon Verification', 'Technical Assessment']}
          customCards={heroContent.cards || defaultHeroCards}
        />
      );
    },

    approach: (key) => (
      <VerificationAuditLifecycleSection
        key={key}
        eyebrow={approachContent.eyebrow || approachContent.badge || 'OUR APPROACH'}
        heading={approachContent.heading || 'A Structured Approach to Carbon Project Assessment.'}
        description={approachContent.description || approachContent.subheading || 'Every carbon project requires a clear understanding of its objectives, applicable methodology, supporting evidence, and monitoring requirements. Our approach focuses on technical consistency, transparent evaluation, and reliable assessment.'}
        steps={approachContent.steps || approachContent.items || defaultApproachSteps}
      />
    ),

    how_we_work: (key) => (
      <HowDoWeWorkSection
        key={key}
        heading={howWeWorkContent.heading || 'How Our Carbon Assessment Process Works'}
        steps={howWeWorkContent.steps || defaultHowWeWorkSteps}
        buttonText={howWeWorkContent.button_text || howWeWorkContent.cta_text || 'DISCUSS YOUR PROJECT'}
        buttonLink={howWeWorkContent.button_link || howWeWorkContent.cta_url || '/contact'}
      />
    ),

    intro: (key) => (
      <OrangeWasteRightPlaceSection
        key={key}
        eyebrow={introContent.eyebrow || introContent.badge || 'TECHNICAL ASSESSMENT'}
        heading={introContent.heading || 'Strengthening the Integrity of Carbon Projects'}
        description={introContent.description || introContent.subheading || 'Credible carbon projects depend on appropriate methodologies, reliable data, consistent monitoring, and supporting evidence. Our assessment approach focuses on these essential elements to support transparent project evaluation.'}
        blocks={introContent.blocks || introContent.items || defaultAssessmentBlocks}
        buttonText={introContent.button_text || introContent.cta_text || 'EXPLORE OUR APPROACH'}
        buttonLink={introContent.button_link || introContent.cta_url || '/about'}
        showPhone={introContent.show_phone !== undefined ? introContent.show_phone : true}
      />
    ),

    validation_vs_verification: (key) => {
      const cards = valVerContent.cards || [
        {
          badge: 'Validation',
          title: 'What Is Carbon Project Validation?',
          desc: "Validation is an assessment of a proposed carbon project's design and its alignment with applicable program requirements. It examines project eligibility, methodology selection, baseline assumptions, project boundaries, and expected emission reductions or removals.",
        },
        {
          badge: 'Verification',
          title: 'What Is Carbon Project Verification?',
          desc: "Verification evaluates a project's monitored performance over a defined reporting period. It reviews reported emission reductions or removals, monitoring data, calculations, and supporting evidence against applicable requirements.",
        },
      ];
      const card1 = cards[0] || {};
      const card2 = cards[1] || {};

      return (
        <section key={key} style={styles.section} id="understanding-validation-verification">
          <div style={styles.container}>
            <div style={styles.sectionHeaderCenter}>
              <span style={styles.eyebrow}>{valVerContent.eyebrow || valVerContent.badge || 'MARKET & TECHNICAL INSIGHT'}</span>
              <h2 style={styles.sectionTitle}>{valVerContent.heading || 'Understand Carbon Validation & Verification with Greater Clarity.'}</h2>
              <p style={styles.sectionSubtitle}>
                {valVerContent.description || valVerContent.subheading || 'Carbon validation and verification are important assessment processes that examine the design, implementation, monitoring, and reported climate outcomes of carbon projects under applicable standards and methodologies.'}
              </p>
            </div>

            <div style={styles.twoCardsGrid}>
              {/* Card 1 */}
              <div style={styles.compareCard}>
                <div style={styles.cardHeaderBadge}>
                  <span style={styles.tagBadge}>{card1.badge || 'Validation'}</span>
                </div>
                <h3 style={styles.cardHeading}>{card1.title || 'What Is Carbon Project Validation?'}</h3>
                <p style={styles.cardParagraph}>
                  {card1.desc || card1.description || "Validation is an assessment of a proposed carbon project's design and its alignment with applicable program requirements. It examines project eligibility, methodology selection, baseline assumptions, project boundaries, and expected emission reductions or removals."}
                </p>
              </div>

              {/* Card 2 */}
              <div style={styles.compareCard}>
                <div style={styles.cardHeaderBadge}>
                  <span style={{ ...styles.tagBadge, backgroundColor: '#D1E9B6', color: '#123D2B' }}>{card2.badge || 'Verification'}</span>
                </div>
                <h3 style={styles.cardHeading}>{card2.title || 'What Is Carbon Project Verification?'}</h3>
                <p style={styles.cardParagraph}>
                  {card2.desc || card2.description || "Verification evaluates a project's monitored performance over a defined reporting period. It reviews reported emission reductions or removals, monitoring data, calculations, and supporting evidence against applicable requirements."}
                </p>
              </div>
            </div>
          </div>
        </section>
      );
    },

    core_principles: (key) => (
      <section key={key} style={styles.sectionAlt} id="core-assessment-criteria">
        <div style={styles.container}>
          <div style={styles.sectionHeaderCenter}>
            <span style={styles.eyebrow}>{principlesContent.eyebrow || principlesContent.badge || 'CORE ASSESSMENT AREAS'}</span>
            <h2 style={styles.sectionTitle}>{principlesContent.heading || 'Key Principles Behind Credible Carbon Projects.'}</h2>
          </div>

          <div style={styles.criteriaGrid}>
            {(principlesContent.items || defaultCriteriaCards).map((c, idx) => (
              <div key={idx} style={styles.criteriaCard}>
                <div style={styles.criteriaNumber}>{c.num || `0${idx + 1}`}</div>
                <h3 style={styles.criteriaHeading}>{c.title}</h3>
                <p style={styles.criteriaText}>{c.desc || c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    ),

    capabilities_bento: (key) => (
      <FinFlowSolutionsBento
        key={key}
        eyebrow={capabilitiesContent.eyebrow || capabilitiesContent.badge || 'OUR CAPABILITIES'}
        heading={capabilitiesContent.heading || 'Technical Expertise Across the Carbon Project Lifecycle.'}
        description={capabilitiesContent.description || capabilitiesContent.subheading || 'Carbon projects require technical understanding, methodology knowledge, reliable information, and structured assessment. Our capabilities address key requirements across different project types and applicable carbon programs.'}
        row1Title={capabilitiesContent.row1_title || 'Project Design & Methodology Review'}
        row1Desc={capabilitiesContent.row1_desc || 'We review project documentation, methodology selection, eligibility conditions, project boundaries, baseline assumptions, and monitoring plans against applicable requirements.'}
        row2Title={capabilitiesContent.row2_title || 'GHG Data & Emission Quantification'}
        row2Desc={capabilitiesContent.row2_desc || 'We examine activity data, emission factors, calculations, monitoring records, and supporting information used to quantify greenhouse gas emission reductions or removals.'}
        row3Title={capabilitiesContent.row3_title || 'Standards & Registry Alignment'}
        row3Desc={capabilitiesContent.row3_desc || 'We assess relevant project documentation against applicable carbon standards, methodologies, and registry frameworks selected for the engagement.'}
      />
    ),

    atacama_campaign: (key) => (
      <AtacamaClimateSection
        key={key}
        brandText={atacamaContent.brand_text || atacamaContent.eyebrow || 'CARBON PROJECT CATEGORIES'}
        headline={atacamaContent.headline || atacamaContent.heading || 'Supporting Diverse Carbon Project Categories.'}
        description={atacamaContent.description || atacamaContent.subheading || "Different carbon project types require different methodologies, monitoring approaches, and technical considerations. Assessment requirements depend on the project's activities and applicable carbon program."}
        radarTag1={atacamaContent.radar_tag1 || (atacamaContent.radar_tags && atacamaContent.radar_tags[0]) || 'Renewable Energy'}
        radarTag2={atacamaContent.radar_tag2 || (atacamaContent.radar_tags && atacamaContent.radar_tags[1]) || 'Forestry & Nature'}
        radarTag3={atacamaContent.radar_tag3 || (atacamaContent.radar_tags && atacamaContent.radar_tags[2]) || 'Agriculture & Land'}
        captionText={atacamaContent.caption_text || 'Renewable energy, forestry, agriculture, waste & methane carbon activities.'}
        ctaHeading={atacamaContent.cta_heading || 'Building Confidence in Climate Action'}
        ctaSubtext={atacamaContent.cta_subtext || 'Explore how structured carbon project assessments can support transparent and credible climate outcomes.'}
        viewProjectsText={atacamaContent.view_projects_text || atacamaContent.cta_text || 'VIEW PROJECTS'}
        learnMoreText={atacamaContent.learn_more_text || atacamaContent.secondary_cta_text || 'LEARN MORE'}
      />
    ),

    faq: (key) => (
      <HomeFAQSection
        key={key}
        eyebrow={faqContent.eyebrow || faqContent.badge || 'FAQS'}
        mainHeading={<>{faqContent.heading || 'Frequently Asked Questions'}</>}
        callCardTitle={faqContent.call_card_title || 'Discuss Your Project'}
        callCardSub={faqContent.call_card_sub || 'Tell us about your carbon project and assessment requirements. Our team can help clarify the relevant scope, documentation, and potential next steps.'}
        callCardBtnText={faqContent.call_card_btn_text || 'Contact Our Team'}
        callCardBtnLink={faqContent.call_card_btn_link || '/contact'}
        faqs={faqContent.faqs || defaultFaqs}
      />
    ),

    cta: (key) => (
      <EarthoodFinalCTA
        key={key}
        eyebrow={ctaContent.eyebrow || ctaContent.badge || 'CARBON VALIDATION & VERIFICATION'}
        heading={ctaContent.heading || 'Build Confidence in Your Carbon Project.'}
        description={ctaContent.description || ctaContent.subheading || 'From project design and methodology review to monitoring data and technical assessment, connect with Alternate Green to discuss your carbon project requirements.'}
        primaryBtnText={ctaContent.primary_btn_text || ctaContent.cta_text || 'DISCUSS YOUR PROJECT'}
        primaryBtnLink={ctaContent.primary_btn_link || ctaContent.cta_url || '/contact'}
        secondaryBtnText={ctaContent.secondary_btn_text || ctaContent.secondary_cta_text || 'EXPLORE OUR SERVICES'}
        secondaryBtnLink={ctaContent.secondary_btn_link || ctaContent.secondary_cta_url || '/services'}
        supportingPoints={ctaContent.supporting_points || [
          'Clear Assessment Scope',
          'Evidence-Led Technical Review',
          'Transparent Reporting',
        ]}
        trustCards={ctaContent.trust_cards || [
          {
            title: 'Project Design',
            desc: 'Eligibility & Documentation',
          },
          {
            title: 'Methodology Review',
            desc: 'Standards & Requirements',
          },
          {
            title: 'GHG Assessment',
            desc: 'Data & Quantification',
          },
          {
            title: 'Technical Reporting',
            desc: 'Findings & Evidence',
          },
        ]}
      />
    ),
  };

  const hasDynamicBlocks = Array.isArray(blocks) && blocks.length > 0;

  return (
    <div style={styles.page}>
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
        // CANONICAL FALLBACK RENDERER
        <>
          {BLOCK_COMPONENT_MAP.hero('hero-fallback')}
          {BLOCK_COMPONENT_MAP.approach('approach-fallback')}
          {BLOCK_COMPONENT_MAP.how_we_work('how-we-work-fallback')}
          {BLOCK_COMPONENT_MAP.intro('intro-fallback')}
          {BLOCK_COMPONENT_MAP.validation_vs_verification('validation-fallback')}
          {BLOCK_COMPONENT_MAP.core_principles('principles-fallback')}
          {BLOCK_COMPONENT_MAP.capabilities_bento('capabilities-fallback')}
          {BLOCK_COMPONENT_MAP.atacama_campaign('atacama-fallback')}
          {BLOCK_COMPONENT_MAP.faq('faq-fallback')}
          {BLOCK_COMPONENT_MAP.cta('cta-fallback')}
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
    fontFamily: '"Outfit", "Inter", sans-serif',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  section: {
    padding: '90px 6%',
    backgroundColor: '#FAFBF8',
  },
  sectionAlt: {
    padding: '90px 6%',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid #E3EAE4',
    borderBottom: '1px solid #E3EAE4',
  },
  sectionHeaderCenter: {
    textAlign: 'center',
    maxWidth: '760px',
    margin: '0 auto 56px auto',
  },
  eyebrow: {
    fontSize: '12.5px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#21865A',
    textTransform: 'uppercase',
    display: 'inline-block',
    marginBottom: '12px',
  },
  sectionTitle: {
    fontSize: 'clamp(28px, 3.2vw, 42px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    marginBottom: '16px',
    margin: '0 0 16px 0',
  },
  sectionSubtitle: {
    fontSize: '16px',
    lineHeight: '1.65',
    color: '#66736A',
    margin: 0,
  },

  /* SECTION 5 STYLES */
  twoCardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
    gap: '32px',
  },
  compareCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E3EAE4',
    padding: '36px',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 4px 20px rgba(18, 61, 43, 0.04)',
  },
  cardHeaderBadge: {
    marginBottom: '18px',
  },
  tagBadge: {
    backgroundColor: '#E8F5EE',
    color: '#185C43',
    padding: '5px 14px',
    borderRadius: '999px',
    fontSize: '11.5px',
    fontWeight: '700',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    display: 'inline-block',
  },
  cardHeading: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.3',
    margin: '0 0 14px 0',
  },
  cardParagraph: {
    fontSize: '15px',
    lineHeight: '1.65',
    color: '#4B5563',
    margin: 0,
  },

  /* SECTION 6 STYLES */
  criteriaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
    gap: '24px',
  },
  criteriaCard: {
    backgroundColor: '#FAFBF8',
    borderRadius: '20px',
    padding: '32px 26px',
    border: '1px solid #E3EAE4',
    display: 'flex',
    flexDirection: 'column',
  },
  criteriaNumber: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#21865A',
    marginBottom: '16px',
    lineHeight: '1',
  },
  criteriaHeading: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#123D2B',
    marginBottom: '12px',
    lineHeight: '1.3',
    margin: '0 0 12px 0',
  },
  criteriaText: {
    fontSize: '14px',
    lineHeight: '1.65',
    color: '#66736A',
    margin: 0,
  },
};
