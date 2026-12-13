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
  Scale,
  Layers,
  Search,
  BarChart3,
} from 'lucide-react';

export default function ServiceESGPage() {
  const { blocks, getBlockContent } = usePageContent('esg-sustainability');

  useEffect(() => {
    document.title = 'ESG & Sustainability Advisory | Alternate Green';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Helping organizations understand ESG priorities, assess sustainability performance, and develop practical strategies for responsible long-term growth.'
      );
    }
  }, []);

  // DEFAULT HERO CARDS
  const defaultHeroCards = [
    {
      title: 'BRSR Assurance',
      subtitle: 'Regulatory Compliance',
      badge: 'Governance',
      image: '/images/solar_wind_island.jpg',
    },
    {
      title: 'Double Materiality',
      subtitle: 'Stakeholder & Financial Impact',
      badge: 'Strategy',
      image: '/images/wind_turbines_landscape.jpg',
    },
    {
      title: 'Decarbonization Roadmap',
      subtitle: 'Net-Zero Strategy',
      badge: 'Environment',
      image: '/images/eco_ghg_emissions.jpg',
    },
    {
      title: 'Supply Chain Auditing',
      subtitle: 'Scope 3 & Vendor Due Diligence',
      badge: 'Social',
      image: '/images/forest_aerial_road.jpg',
    },
  ];

  // SECTION 2 — OUR APPROACH: 6 PROCESS CARDS
  const defaultApproachSteps = [
    {
      num: '01',
      badge: 'Phase 01',
      title: 'ESG Baseline Assessment',
      desc: 'We review existing corporate policies, available performance data, operational practices, and sustainability disclosures.',
      icon: (color) => <Search size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '02',
      badge: 'Phase 02',
      title: 'Materiality Assessment',
      desc: 'We evaluate financial and impact materiality across key internal and external stakeholder expectations.',
      icon: (color) => <Scale size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '03',
      badge: 'Phase 03',
      title: 'Environmental Auditing',
      desc: 'We quantify Scope 1, 2, and 3 emissions, energy intensity, water consumption, and circular resource metrics.',
      icon: (color) => <BarChart3 size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '04',
      badge: 'Phase 04',
      title: 'Social & Supply Chain Review',
      desc: 'We assess workforce safety, community impact, human rights, labor standards, and supplier sustainability practices.',
      icon: (color) => <Layers size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '05',
      badge: 'Phase 05',
      title: 'Governance & Risk Review',
      desc: 'We review corporate ethics, board oversight, risk management protocols, and relevant governance practices.',
      icon: (color) => <CheckCircle size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '06',
      badge: 'Phase 06',
      title: 'Roadmap & Reporting',
      desc: 'We develop actionable transition roadmaps and structured reporting aligned with relevant ESG and disclosure requirements.',
      icon: (color) => <FileCheck2 size={20} color={color} strokeWidth={2.2} />,
    },
  ];

  // SECTION 3 — HOW DO WE WORK: 4 PROCESS STEPS
  const defaultHowWeWorkSteps = [
    {
      num: 1,
      title: 'Understand the Organization',
      desc: 'Discuss business activities, sustainability objectives, existing policies, and mandatory reporting requirements.',
      image: '/showcase/s1-collab-docs.jpg',
      fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80',
      alt: 'Understand the Organization consultation',
    },
    {
      num: 2,
      title: 'Assess Current Performance',
      desc: 'Review available information, conduct stakeholder engagement, and evaluate double materiality topics.',
      image: '/showcase/s1-laptop-data.jpg',
      fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
      alt: 'Assess Current Performance and review data',
    },
    {
      num: 3,
      title: 'Identify Improvement Gaps',
      desc: 'Prioritize ESG initiatives, close disclosure data gaps, and model sustainability performance trajectories.',
      image: '/showcase/s2-tech-assessment.jpg',
      fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80',
      alt: 'Identify Improvement Gaps and technical evaluation',
    },
    {
      num: 4,
      title: 'Deliver Roadmap & Reporting',
      desc: 'Prepare clear recommendations, proposed ESG metrics, and audit-ready reporting documentation.',
      image: '/images/wind_turbines_landscape.jpg',
      fallback: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80',
      alt: 'Deliver Roadmap and Reporting documentation',
    },
  ];

  // SECTION 4 — STRATEGIC GOVERNANCE FEATURE: 3 INFORMATION BOXES
  const defaultAssessmentBlocks = [
    {
      num: '01',
      title: 'Double Materiality',
      desc: 'Evaluate inward financial impacts and outward societal and environmental impacts.',
    },
    {
      num: '02',
      title: 'Framework Alignment',
      desc: 'Map relevant disclosures to applicable GRI, SASB, TCFD, ISSB, and BRSR requirements.',
    },
    {
      num: '03',
      title: 'Supply Chain Review',
      desc: 'Assess supplier sustainability practices, vendor risks, and Scope 3 data collection readiness.',
    },
  ];

  // SECTION 6 — FOUR PILLARS OF ESG: 4 PILLAR CARDS
  const defaultCriteriaCards = [
    {
      num: '01',
      title: 'Environmental Stewardship',
      desc: 'Quantification of greenhouse gas footprints, transition risk modeling, renewable energy adoption, water stewardship, and circular waste reduction.',
    },
    {
      num: '02',
      title: 'Social Responsibility',
      desc: 'Workplace health and safety, labor standards, local community impact, human rights, and responsible supply chain practices.',
    },
    {
      num: '03',
      title: 'Corporate Governance',
      desc: 'Board oversight structures, anti-corruption policies, data privacy practices, executive compensation alignment, and risk management systems.',
    },
    {
      num: '04',
      title: 'Assurance & Transparency',
      desc: 'Audit-grade data preparation, ESG disclosure consistency, evidence-based reporting, traceable review trails, and verifiable sustainability disclosures.',
    },
  ];

  // SECTION 9 — FAQS: 6 ITEMS
  const defaultFaqs = [
    {
      q: 'What is ESG advisory?',
      a: 'ESG advisory helps organizations evaluate environmental, social, and governance performance, identify compliance gaps, and implement practical strategies that create long-term enterprise value.',
    },
    {
      q: 'Who needs ESG advisory?',
      a: 'Corporations, listed entities, manufacturers, financial institutions, and fast-growing organizations seeking to meet regulatory mandates, attract capital, or strengthen sustainability practices.',
    },
    {
      q: 'What is a double materiality assessment?',
      a: 'A double materiality assessment evaluates both financial materiality (how sustainability issues affect the company financially) and impact materiality (how company operations impact society and the environment).',
    },
    {
      q: 'Which reporting frameworks do you align with?',
      a: 'Our advisory aligns with global and domestic standards, including SEBI BRSR / BRSR Core, GRI Standards, ISSB (IFRS S1 & S2), SASB metrics, and TCFD recommendations.',
    },
    {
      q: 'Can Alternate Green assist with BRSR Core assurance?',
      a: 'Yes. We support organizations with pre-assurance data diagnostics, indicator verification, evidence collection trails, and independent assurance across all mandatory BRSR Core KPIs.',
    },
    {
      q: 'How can an organization begin an ESG advisory engagement?',
      a: 'Share your corporate overview, current reporting baseline, and regulatory deadlines with our team to structure a tailored advisory roadmap.',
    },
  ];

  // Extract dynamic CMS blocks content with defaults
  const heroContent = getBlockContent('hero', {
    small_label: 'ESG & SUSTAINABILITY ADVISORY',
    badge: 'ESG & SUSTAINABILITY ADVISORY',
    heading: 'Turning Sustainability Commitments into Measurable Progress.',
    highlighted_heading: 'Measurable Progress.',
    subheading: 'Helping organizations understand ESG priorities, assess sustainability performance, and develop practical strategies for responsible long-term growth.',
    badge_text: 'EVIDENCE-LED ESG ADVISORY',
    nav_tags: ['BRSR & Disclosures', 'Double Materiality', 'ESG Roadmaps'],
    cards: defaultHeroCards,
  });

  const approachContent = getBlockContent('approach', {
    eyebrow: 'OUR ADVISORY FRAMEWORK',
    badge: 'OUR ADVISORY FRAMEWORK',
    heading: 'A Structured Pathway for Responsible Business.',
    description: 'Our approach considers environmental, social, and governance factors to help organizations understand their sustainability position and identify clear improvement opportunities.',
    steps: defaultApproachSteps,
  });

  const howWeWorkContent = getBlockContent('how_we_work', {
    heading: 'HOW OUR ESG ADVISORY PROCESS WORKS',
    button_text: 'DISCUSS YOUR ESG GOALS',
    button_link: '/contact',
    steps: defaultHowWeWorkSteps,
  });

  const introContent = getBlockContent('intro', {
    eyebrow: 'STRATEGIC GOVERNANCE',
    heading: 'Make Sustainability Measurable & Meaningful.',
    description: 'Empowering organizations with practical ESG advisory, double materiality, and reporting guidance that builds investor trust and stakeholder value.',
    button_text: 'EXPLORE OUR ADVISORY',
    button_link: '/about',
    show_phone: true,
    blocks: defaultAssessmentBlocks,
  });

  const valVerContent = getBlockContent('validation_vs_verification', {
    eyebrow: 'RESPONSIBLE BUSINESS INSIGHT',
    heading: 'Make Sustainability Part of Your Core Strategy.',
    description: 'Organizations increasingly need to understand their environmental, social, and governance performance. A structured ESG approach helps identify material issues, improve transparency, and align initiatives with business priorities.',
    cards: [
      {
        badge: 'DIAGNOSTIC',
        title: 'ESG Baseline & Gap Analysis',
        desc: 'Understand current operational ESG practices, benchmark against industry leaders, and identify key regulatory gaps across relevant ESG frameworks.',
      },
      {
        badge: 'IMPLEMENTATION',
        title: 'Sustainability Strategy & Roadmap',
        desc: 'Develop an actionable roadmap that connects corporate objectives with measurable sustainability initiatives, clear responsibilities, and transparent progress indicators.',
      },
    ],
  });

  const principlesContent = getBlockContent('core_principles', {
    eyebrow: 'CORE ESG DIMENSIONS',
    heading: 'The Four Pillars of High-Impact ESG Practice.',
    items: defaultCriteriaCards,
  });

  const capabilitiesContent = getBlockContent('capabilities_bento', {
    eyebrow: 'OUR CAPABILITIES',
    heading: 'Tailored ESG Advisory for Modern Enterprises.',
    description: 'We help enterprises and organizations navigate complex disclosure requirements and build long-term sustainability value across all operating dimensions.',
    row1_title: 'Corporate ESG Diagnostic & Materiality',
    row1_desc: 'Comprehensive baseline policy review, peer benchmarking, double materiality matrices, and cross-functional governance design.',
    row2_title: 'Global Reporting & BRSR Assurance',
    row2_desc: 'Audit-grade data preparation, KPI verification, and disclosure support across GRI, SASB, TCFD, ISSB, and applicable BRSR requirements.',
    row3_title: 'Supply Chain & Scope 3 Decarbonization',
    row3_desc: 'Vendor screening protocols, supplier capability building, Scope 3 data collection architecture, and circular-footprint integration.',
  });

  const atacamaContent = getBlockContent('atacama_campaign', {
    brand_text: 'SUSTAINABILITY SOLUTIONS',
    headline: 'Empowering Resilient, Transparent Enterprises.',
    description: 'Connecting corporate strategy with measurable sustainability milestones to safeguard long-term enterprise value and environmental integrity.',
    radar_tag1: 'BRSR & Disclosures',
    radar_tag2: 'Double Materiality',
    radar_tag3: 'Scope 3 Auditing',
    caption_text: 'Corporate ESG advisory, double materiality, BRSR compliance & supply chain sustainability.',
    cta_heading: 'Ready to Accelerate Your ESG Journey?',
    cta_subtext: 'Discover how audit-ready sustainability metrics drive investor confidence and long-term enterprise value.',
    view_projects_text: 'VIEW ADVISORY',
    learn_more_text: 'LEARN MORE',
  });

  const faqContent = getBlockContent('faq', {
    eyebrow: 'FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Ready to advance your ESG strategy or prepare for regulatory sustainability disclosures? Connect with our advisory specialists.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_link: '/contact',
    faqs: defaultFaqs,
  });

  const ctaContent = getBlockContent('cta', {
    eyebrow: 'ESG & SUSTAINABILITY ADVISORY',
    heading: 'Ready to Accelerate Your ESG Journey?',
    description: 'Discover how audit-ready sustainability metrics drive investor confidence and long-term enterprise value.',
    primary_btn_text: 'VIEW ADVISORY',
    primary_btn_link: '/contact',
    secondary_btn_text: 'LEARN MORE',
    secondary_btn_link: '/services',
    supporting_points: [
      'Double Materiality Analysis',
      'BRSR & Global Framework Alignment',
      'Audit-Grade Data Assurance',
    ],
    trust_cards: [
      {
        title: 'Diagnostic Review',
        desc: 'Policies & Gap Analysis',
      },
      {
        title: 'Materiality Matrix',
        desc: 'Impact & Financial Materiality',
      },
      {
        title: 'BRSR Compliance',
        desc: 'SEBI Mandatory Indicators',
      },
      {
        title: 'Strategic Roadmap',
        desc: 'KPIs & Actionable Governance',
      },
    ],
  });

  // BLOCK COMPONENT MAP FOR DYNAMIC CMS RENDERING
  const BLOCK_COMPONENT_MAP = {
    hero: (key) => {
      const headingText = heroContent.heading || 'Turning Sustainability Commitments into Measurable Progress.';
      const highlight = heroContent.highlighted_heading || 'Measurable Progress.';
      const hasHighlight = highlight && headingText.includes(highlight);

      return (
        <DarkEcoPackagingHero
          key={key}
          breadcrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Services', path: '/services' },
            { label: 'ESG & Sustainability Advisory' },
          ]}
          smallLabel={heroContent.small_label || heroContent.badge || 'ESG & SUSTAINABILITY ADVISORY'}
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
          customDescription={heroContent.subheading || heroContent.description || 'Helping organizations understand ESG priorities, assess sustainability performance, and develop practical strategies for responsible long-term growth.'}
          badgeText={heroContent.badge_text || 'EVIDENCE-LED ESG ADVISORY'}
          navTags={heroContent.nav_tags || ['BRSR & Disclosures', 'Double Materiality', 'ESG Roadmaps']}
          customCards={heroContent.cards || defaultHeroCards}
        />
      );
    },

    approach: (key) => (
      <VerificationAuditLifecycleSection
        key={key}
        eyebrow={approachContent.eyebrow || approachContent.badge || 'OUR ADVISORY FRAMEWORK'}
        heading={approachContent.heading || 'A Structured Pathway for Responsible Business.'}
        description={approachContent.description || approachContent.subheading || 'Our approach considers environmental, social, and governance factors to help organizations understand their sustainability position and identify clear improvement opportunities.'}
        steps={approachContent.steps || approachContent.items || defaultApproachSteps}
      />
    ),

    how_we_work: (key) => (
      <HowDoWeWorkSection
        key={key}
        heading={howWeWorkContent.heading || 'HOW OUR ESG ADVISORY PROCESS WORKS'}
        steps={howWeWorkContent.steps || defaultHowWeWorkSteps}
        buttonText={howWeWorkContent.button_text || howWeWorkContent.cta_text || 'DISCUSS YOUR ESG GOALS'}
        buttonLink={howWeWorkContent.button_link || howWeWorkContent.cta_url || '/contact'}
      />
    ),

    intro: (key) => (
      <OrangeWasteRightPlaceSection
        key={key}
        eyebrow={introContent.eyebrow || introContent.badge || 'STRATEGIC GOVERNANCE'}
        heading={introContent.heading || 'Make Sustainability Measurable & Meaningful.'}
        description={introContent.description || introContent.subheading || 'Empowering organizations with practical ESG advisory, double materiality, and reporting guidance that builds investor trust and stakeholder value.'}
        blocks={introContent.blocks || introContent.items || defaultAssessmentBlocks}
        buttonText={introContent.button_text || introContent.cta_text || 'EXPLORE OUR ADVISORY'}
        buttonLink={introContent.button_link || introContent.cta_url || '/about'}
        showPhone={introContent.show_phone !== undefined ? introContent.show_phone : true}
      />
    ),

    validation_vs_verification: (key) => {
      const cards = valVerContent.cards || [
        {
          badge: 'DIAGNOSTIC',
          title: 'ESG Baseline & Gap Analysis',
          desc: 'Understand current operational ESG practices, benchmark against industry leaders, and identify key regulatory gaps across relevant ESG frameworks.',
        },
        {
          badge: 'IMPLEMENTATION',
          title: 'Sustainability Strategy & Roadmap',
          desc: 'Develop an actionable roadmap that connects corporate objectives with measurable sustainability initiatives, clear responsibilities, and transparent progress indicators.',
        },
      ];
      const card1 = cards[0] || {};
      const card2 = cards[1] || {};

      return (
        <section key={key} style={styles.section} id="understanding-esg-strategy">
          <div style={styles.container}>
            <div style={styles.sectionHeaderCenter}>
              <span style={styles.eyebrow}>{valVerContent.eyebrow || valVerContent.badge || 'RESPONSIBLE BUSINESS INSIGHT'}</span>
              <h2 style={styles.sectionTitle}>{valVerContent.heading || 'Make Sustainability Part of Your Core Strategy.'}</h2>
              <p style={styles.sectionSubtitle}>
                {valVerContent.description || valVerContent.subheading || 'Organizations increasingly need to understand their environmental, social, and governance performance. A structured ESG approach helps identify material issues, improve transparency, and align initiatives with business priorities.'}
              </p>
            </div>

            <div style={styles.twoCardsGrid}>
              {/* Card 1 */}
              <div style={styles.compareCard}>
                <div style={styles.cardHeaderBadge}>
                  <span style={styles.tagBadge}>{card1.badge || 'DIAGNOSTIC'}</span>
                </div>
                <h3 style={styles.cardHeading}>{card1.title || 'ESG Baseline & Gap Analysis'}</h3>
                <p style={styles.cardParagraph}>
                  {card1.desc || card1.description || 'Understand current operational ESG practices, benchmark against industry leaders, and identify key regulatory gaps across relevant ESG frameworks.'}
                </p>
              </div>

              {/* Card 2 */}
              <div style={styles.compareCard}>
                <div style={styles.cardHeaderBadge}>
                  <span style={{ ...styles.tagBadge, backgroundColor: '#D1E9B6', color: '#123D2B' }}>{card2.badge || 'IMPLEMENTATION'}</span>
                </div>
                <h3 style={styles.cardHeading}>{card2.title || 'Sustainability Strategy & Roadmap'}</h3>
                <p style={styles.cardParagraph}>
                  {card2.desc || card2.description || 'Develop an actionable roadmap that connects corporate objectives with measurable sustainability initiatives, clear responsibilities, and transparent progress indicators.'}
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
            <span style={styles.eyebrow}>{principlesContent.eyebrow || principlesContent.badge || 'CORE ESG DIMENSIONS'}</span>
            <h2 style={styles.sectionTitle}>{principlesContent.heading || 'The Four Pillars of High-Impact ESG Practice.'}</h2>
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
        heading={capabilitiesContent.heading || 'Tailored ESG Advisory for Modern Enterprises.'}
        description={capabilitiesContent.description || capabilitiesContent.subheading || 'We help enterprises and organizations navigate complex disclosure requirements and build long-term sustainability value across all operating dimensions.'}
        row1Title={capabilitiesContent.row1_title || 'Corporate ESG Diagnostic & Materiality'}
        row1Desc={capabilitiesContent.row1_desc || 'Comprehensive baseline policy review, peer benchmarking, double materiality matrices, and cross-functional governance design.'}
        row2Title={capabilitiesContent.row2_title || 'Global Reporting & BRSR Assurance'}
        row2Desc={capabilitiesContent.row2_desc || 'Audit-grade data preparation, KPI verification, and disclosure support across GRI, SASB, TCFD, ISSB, and applicable BRSR requirements.'}
        row3Title={capabilitiesContent.row3_title || 'Supply Chain & Scope 3 Decarbonization'}
        row3Desc={capabilitiesContent.row3_desc || 'Vendor screening protocols, supplier capability building, Scope 3 data collection architecture, and circular-footprint integration.'}
      />
    ),

    atacama_campaign: (key) => (
      <AtacamaClimateSection
        key={key}
        brandText={atacamaContent.brand_text || atacamaContent.eyebrow || 'SUSTAINABILITY SOLUTIONS'}
        headline={atacamaContent.headline || atacamaContent.heading || 'Empowering Resilient, Transparent Enterprises.'}
        description={atacamaContent.description || atacamaContent.subheading || 'Connecting corporate strategy with measurable sustainability milestones to safeguard long-term enterprise value and environmental integrity.'}
        radarTag1={atacamaContent.radar_tag1 || (atacamaContent.radar_tags && atacamaContent.radar_tags[0]) || 'BRSR & Disclosures'}
        radarTag2={atacamaContent.radar_tag2 || (atacamaContent.radar_tags && atacamaContent.radar_tags[1]) || 'Double Materiality'}
        radarTag3={atacamaContent.radar_tag3 || (atacamaContent.radar_tags && atacamaContent.radar_tags[2]) || 'Scope 3 Auditing'}
        captionText={atacamaContent.caption_text || 'Corporate ESG advisory, double materiality, BRSR compliance & supply chain sustainability.'}
        ctaHeading={atacamaContent.cta_heading || 'Ready to Accelerate Your ESG Journey?'}
        ctaSubtext={atacamaContent.cta_subtext || 'Discover how audit-ready sustainability metrics drive investor confidence and long-term enterprise value.'}
        viewProjectsText={atacamaContent.view_projects_text || atacamaContent.cta_text || 'VIEW ADVISORY'}
        learnMoreText={atacamaContent.learn_more_text || atacamaContent.secondary_cta_text || 'LEARN MORE'}
      />
    ),

    faq: (key) => (
      <HomeFAQSection
        key={key}
        eyebrow={faqContent.eyebrow || faqContent.badge || 'FAQS'}
        mainHeading={<>{faqContent.heading || 'Frequently Asked Questions'}</>}
        callCardTitle={faqContent.call_card_title || 'Discuss Your Project'}
        callCardSub={faqContent.call_card_sub || 'Ready to advance your ESG strategy or prepare for regulatory sustainability disclosures? Connect with our advisory specialists.'}
        callCardBtnText={faqContent.call_card_btn_text || 'Contact Our Team'}
        callCardBtnLink={faqContent.call_card_btn_link || '/contact'}
        faqs={faqContent.faqs || defaultFaqs}
      />
    ),

    cta: (key) => (
      <EarthoodFinalCTA
        key={key}
        eyebrow={ctaContent.eyebrow || ctaContent.badge || 'ESG & SUSTAINABILITY ADVISORY'}
        heading={ctaContent.heading || 'Ready to Accelerate Your ESG Journey?'}
        description={ctaContent.description || ctaContent.subheading || 'Discover how audit-ready sustainability metrics drive investor confidence and long-term enterprise value.'}
        primaryBtnText={ctaContent.primary_btn_text || ctaContent.cta_text || 'VIEW ADVISORY'}
        primaryBtnLink={ctaContent.primary_btn_link || ctaContent.cta_url || '/contact'}
        secondaryBtnText={ctaContent.secondary_btn_text || ctaContent.secondary_cta_text || 'LEARN MORE'}
        secondaryBtnLink={ctaContent.secondary_btn_link || ctaContent.secondary_cta_url || '/services'}
        supportingPoints={ctaContent.supporting_points || [
          'Double Materiality Analysis',
          'BRSR & Global Framework Alignment',
          'Audit-Grade Data Assurance',
        ]}
        trustCards={ctaContent.trust_cards || [
          {
            title: 'Diagnostic Review',
            desc: 'Policies & Gap Analysis',
          },
          {
            title: 'Materiality Matrix',
            desc: 'Impact & Financial Materiality',
          },
          {
            title: 'BRSR Compliance',
            desc: 'SEBI Mandatory Indicators',
          },
          {
            title: 'Strategic Roadmap',
            desc: 'KPIs & Actionable Governance',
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
