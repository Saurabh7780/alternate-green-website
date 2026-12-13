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
  Users,
} from 'lucide-react';

export default function ServiceAgriculturePage() {
  const { blocks, getBlockContent } = usePageContent('agriculture-fpo');

  useEffect(() => {
    document.title = 'Agriculture & FPO Advisory Services | Alternate Green';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Supporting agricultural organizations and Farmer Producer Organizations through sustainability-focused advisory, responsible resource management, and climate-related project development.'
      );
    }
  }, []);

  // DEFAULT HERO CARDS
  const defaultHeroCards = [
    {
      title: 'FPO Governance',
      subtitle: 'Institutional Capacity',
      badge: 'Empowerment',
      image: '/images/nature_holding_seedling.jpg',
    },
    {
      title: 'Soil Carbon Enrichment',
      subtitle: 'SOC Modeling & Biochar',
      badge: 'Regeneration',
      image: '/images/forest_aerial_road.jpg',
    },
    {
      title: 'Agri-Supply Decarbonization',
      subtitle: 'Scope 3 Farm-Gate LCA',
      badge: 'Supply Chain',
      image: '/images/eco_ghg_emissions.jpg',
    },
    {
      title: 'Water Stewardship',
      subtitle: 'Micro-Irrigation & Residue',
      badge: 'Conservation',
      image: '/images/solar_wind_island.jpg',
    },
  ];

  // SECTION 2 — OUR APPROACH: 6 CARDS
  const defaultApproachSteps = [
    {
      num: '01',
      badge: 'Phase 01',
      title: 'Agricultural Baseline',
      desc: 'We map local agronomic activities, land-use boundaries, crop cycles, water availability, and existing farming practices.',
      icon: (color) => <Search size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '02',
      badge: 'Phase 02',
      title: 'Regenerative Farming Assessment',
      desc: 'We evaluate opportunities for soil carbon enrichment, organic matter conservation, zero-tillage, and biochar deployment.',
      icon: (color) => <FileText size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '03',
      badge: 'Phase 03',
      title: 'Climate Risk & Water Review',
      desc: 'We model drought, heat stress, and flood vulnerabilities, introducing micro-irrigation and watershed stewardship.',
      icon: (color) => <BarChart3 size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '04',
      badge: 'Phase 04',
      title: 'FPO Capacity Building',
      desc: 'We strengthen Farmer Producer Organization governance, digital records, quality controls, and green market linkages.',
      icon: (color) => <Users size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '05',
      badge: 'Phase 05',
      title: 'Agri-Carbon Project Design',
      desc: 'We structure eligible agroforestry and soil carbon project designs under approved voluntary carbon standards.',
      icon: (color) => <CheckCircle size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '06',
      badge: 'Phase 06',
      title: 'Impact Monitoring & MRV',
      desc: 'We establish digital MRV frameworks, soil testing protocols, and traceable community livelihood impact metrics.',
      icon: (color) => <FileCheck2 size={20} color={color} strokeWidth={2.2} />,
    },
  ];

  // SECTION 3 — HOW DO WE WORK: 4 STEPS
  const defaultHowWeWorkSteps = [
    {
      num: 1,
      title: 'Understand Local Needs',
      desc: 'Review agricultural activities, farmer requirements, FPO organizational objectives, and local agro-climatic context.',
      image: '/showcase/s1-collab-docs.jpg',
      fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80',
      alt: 'Local needs discovery and stakeholder engagement',
    },
    {
      num: 2,
      title: 'Assess Existing Practices',
      desc: 'Evaluate farming methods, crop residue management, soil inputs, water consumption, and available agricultural records.',
      image: '/showcase/s1-laptop-data.jpg',
      fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
      alt: 'Agronomic assessment and field data gathering',
    },
    {
      num: 3,
      title: 'Identify Opportunities',
      desc: 'Develop actionable recommendations for regenerative farming, FPO institutional capacity, and carbon credit feasibility.',
      image: '/showcase/s2-tech-assessment.jpg',
      fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80',
      alt: 'Sustainable agriculture opportunity modeling',
    },
    {
      num: 4,
      title: 'Support Implementation',
      desc: 'Define operational milestones, farmer training modules, digital monitoring indicators, and market linkages.',
      image: '/images/wind_turbines_landscape.jpg',
      fallback: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80',
      alt: 'Implementation support and field monitoring',
    },
  ];

  // SECTION 4 — TECHNICAL ASSESSMENT HIGHLIGHT: 3 BLOCKS
  const defaultAssessmentBlocks = [
    {
      num: '01',
      title: 'Soil Carbon & Biochar',
      desc: 'Measuring SOC enrichment via zero-tillage, biochar & cover cropping.',
    },
    {
      num: '02',
      title: 'Water Stewardship',
      desc: 'Micro-irrigation, aquifer recharge & crop residue stubble management.',
    },
    {
      num: '03',
      title: 'Carbon Market Access',
      desc: 'Enabling FPO collectives to access voluntary carbon finance revenues.',
    },
  ];

  // SECTION 6 — CORE ASSESSMENT CRITERIA: 4 CARDS
  const defaultCriteriaCards = [
    {
      num: '01',
      title: 'Soil Health & Land Management',
      desc: 'Restoring degraded soil microbiomes, increasing soil organic carbon stocks, and eliminating open-field stubble burning.',
    },
    {
      num: '02',
      title: 'Water Resource Efficiency',
      desc: 'Deploying drip and sprinkler irrigation technologies, rainwater retention basins, and farm-level water balance accounting.',
    },
    {
      num: '03',
      title: 'FPO Institutional Capacity',
      desc: 'Establishing transparent member accounting, collective procurement, post-harvest processing, and fair-value market linkages.',
    },
    {
      num: '04',
      title: 'Agricultural Carbon Finance',
      desc: 'Developing high-integrity ARR, agroforestry, and soil carbon methodologies that funnel revenue directly to rural farmer members.',
    },
  ];

  // SECTION 9 — FAQS: 6 ITEMS
  const defaultFaqs = [
    {
      q: 'What is climate-smart agriculture?',
      a: 'Climate-smart agriculture integrates agronomic practices that sustainably increase agricultural productivity, build farming resilience to climate shocks, and reduce greenhouse gas emissions.',
    },
    {
      q: 'What is a Farmer Producer Organization (FPO)?',
      a: 'An FPO is a legal collective formed by primary agricultural producers to pool land, resources, and bargaining power to achieve economies of scale and better market prices.',
    },
    {
      q: 'How does Alternate Green support FPOs?',
      a: 'We provide technical advisory on regenerative farming practices, institutional governance, ESG compliance, digital recordkeeping, and carbon finance project development.',
    },
    {
      q: 'Can agricultural projects generate verified carbon credits?',
      a: 'Yes. Eligible activities such as agroforestry planting, biochar soil application, reduced tillage, and methane reduction in rice paddies can earn carbon credits under standards like Verra and Gold Standard.',
    },
    {
      q: 'What data is needed to assess an agricultural project?',
      a: 'Land boundary coordinates (KML/GIS), historical crop cultivation cycles, fertilizer usage records, irrigation sources, farmer membership rolls, and baseline soil test data.',
    },
    {
      q: 'Do you work directly with agribusinesses and corporate supply chains?',
      a: 'Yes. We partner with leading agribusinesses, food conglomerates, and FMCGs to conduct Scope 3 farm-gate life-cycle emissions assessments and deploy sustainable sourcing programs.',
    },
  ];

  // Extract dynamic CMS blocks content with defaults
  const heroContent = getBlockContent('hero', {
    small_label: 'SUSTAINABLE AGRICULTURE & RURAL DEVELOPMENT',
    badge: 'SUSTAINABLE AGRICULTURE & RURAL DEVELOPMENT',
    heading: 'Advancing Climate-Smart Farming & Stronger FPO Communities.',
    highlighted_heading: 'Stronger FPO Communities.',
    subheading: 'Supporting agricultural organizations and Farmer Producer Organizations through sustainability-focused advisory, responsible resource management, and climate-related project development.',
    badge_text: 'RURAL RESILIENCE & CLIMATE FINANCE',
    nav_tags: ['Climate-Smart Agriculture', 'FPO Capacity Building', 'Soil Carbon Projects'],
    cards: defaultHeroCards,
  });

  const approachContent = getBlockContent('approach', {
    eyebrow: 'OUR AGRICULTURAL APPROACH',
    badge: 'OUR AGRICULTURAL APPROACH',
    heading: 'A Practical Framework for Sustainable Agriculture.',
    description: 'Our approach considers agricultural activities, organizational needs, local agro-climatic conditions, and opportunities for long-term rural community resilience.',
    steps: defaultApproachSteps,
  });

  const howWeWorkContent = getBlockContent('how_we_work', {
    heading: 'WORKING TOGETHER FOR SUSTAINABLE AGRICULTURAL DEVELOPMENT',
    button_text: 'DISCUSS AN AGRICULTURE PROJECT',
    button_link: '/contact',
    steps: defaultHowWeWorkSteps,
  });

  const introContent = getBlockContent('intro', {
    eyebrow: 'SUSTAINABLE AGRIBUSINESS',
    heading: 'Practical Solutions for Resilient Agrarian Economies',
    description: 'Empowering Farmer Producer Organizations and agribusinesses with technical advisory on regenerative farming, soil carbon enrichment, and climate resilience.',
    button_text: 'EXPLORE OUR APPROACH',
    button_link: '/about',
    show_phone: true,
    blocks: defaultAssessmentBlocks,
  });

  const valVerContent = getBlockContent('validation_vs_verification', {
    eyebrow: 'AGRICULTURE & COMMUNITY IMPACT',
    heading: 'Connecting Sustainable Farming with Long-Term Resilience.',
    description: 'Agriculture plays an important role in climate resilience, natural resource management, and rural livelihoods. Structured advisory can help agricultural organizations identify sustainable practices and strengthen their operational capabilities.',
    cards: [
      {
        badge: 'REGENERATION',
        title: 'Climate-Smart Agriculture',
        desc: 'Deploy farming practices that enhance soil organic carbon, optimize irrigation, manage crop residues without burning, and protect agrarian ecosystems against worsening droughts and erratic rainfall.',
      },
      {
        badge: 'INSTITUTIONAL GROWTH',
        title: 'FPO Institutional & Carbon Advisory',
        desc: 'Support Farmer Producer Organizations in establishing transparent governance, accessing premium green buyers, and unlocking carbon market revenues that directly augment smallholder farmer household incomes.',
      },
    ],
  });

  const principlesContent = getBlockContent('core_principles', {
    eyebrow: 'AGRICULTURAL CAPABILITIES',
    heading: 'Four Pillars of Sustainable Agrarian Transformation.',
    items: defaultCriteriaCards,
  });

  const capabilitiesContent = getBlockContent('capabilities_bento', {
    eyebrow: 'OUR CAPABILITIES',
    heading: 'Creating Long-Term Value Across Agricultural Landscapes.',
    description: 'Targeted agricultural initiatives delivering community benefits and environmental improvement.',
    row1_title: 'Regenerative Agriculture & Soil Carbon',
    row1_desc: 'Enhancing soil organic carbon through biochar application, cover cropping, minimum tillage, and crop diversification.',
    row2_title: 'Agroforestry & Horticultural Integration',
    row2_desc: 'Integrating high-value timber and fruit trees with row crops to create multi-tier canopy carbon sinks and resilient farm incomes.',
    row3_title: 'Agri-Supply Decarbonization & Scope 3 LCA',
    row3_desc: 'Farm-to-fork lifecycle carbon assessments, water footprint accounting, and sustainable procurement frameworks for agribusinesses.',
  });

  const atacamaContent = getBlockContent('atacama_campaign', {
    brand_text: 'RURAL RESILIENCE',
    headline: 'Protecting Agrarian Ecosystems and Farmer Livelihoods.',
    description: 'Fostering sustainable farming communities, restorative agricultural practices, and equitable climate finance distribution.',
    radar_tag1: 'Soil Carbon',
    radar_tag2: 'Micro-Irrigation',
    radar_tag3: 'FPO Collectives',
    caption_text: 'Regenerative agriculture, FPO institutional capacity, soil organic carbon & rural climate resilience.',
    cta_heading: 'Ready to Advance Your Agricultural Initiatives?',
    cta_subtext: 'Discover how climate-smart agriculture and FPO advisory build lasting value for farming communities.',
    view_projects_text: 'VIEW PROJECTS',
    learn_more_text: 'LEARN MORE',
  });

  const faqContent = getBlockContent('faq', {
    eyebrow: 'FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Discuss your agricultural sustainability goals, FPO requirements, or climate-related project opportunities with our team.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_link: '/contact',
    faqs: defaultFaqs,
  });

  const ctaContent = getBlockContent('cta', {
    eyebrow: 'AGRICULTURE & FPO ADVISORY',
    heading: 'Let’s Build More Resilient Agricultural Communities.',
    description: 'Discuss your agricultural sustainability goals, FPO requirements, or climate-related project opportunities with our team.',
    primary_btn_text: 'DISCUSS AN AGRICULTURE PROJECT',
    primary_btn_link: '/contact',
    secondary_btn_text: 'EXPLORE OUR SERVICES',
    secondary_btn_link: '/services',
    supportingPoints: [
      'Field-Tested Regenerative Practices',
      'FPO Governance & Green Market Links',
      'High-Integrity Agri-Carbon Finance',
    ],
    trust_cards: [
      {
        title: 'Agronomic Baseline',
        desc: 'Soil & Climate Mapping',
      },
      {
        title: 'Regenerative Practices',
        desc: 'SOC & Soil Microbiome',
      },
      {
        title: 'FPO Governance',
        desc: 'Institutional Capacity',
      },
      {
        title: 'Agri-Carbon MRV',
        desc: 'Carbon Finance Pathways',
      },
    ],
  });

  // BLOCK COMPONENT MAP FOR DYNAMIC CMS RENDERING
  const BLOCK_COMPONENT_MAP = {
    hero: (key) => {
      const headingText = heroContent.heading || 'Advancing Climate-Smart Farming & Stronger FPO Communities.';
      const highlight = heroContent.highlighted_heading || 'Stronger FPO Communities.';
      const hasHighlight = highlight && headingText.includes(highlight);

      return (
        <DarkEcoPackagingHero
          key={key}
          breadcrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Services', path: '/services' },
            { label: 'Agriculture & FPO Advisory' },
          ]}
          smallLabel={heroContent.small_label || heroContent.badge || 'SUSTAINABLE AGRICULTURE & RURAL DEVELOPMENT'}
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
          customDescription={heroContent.subheading || heroContent.description || 'Supporting agricultural organizations and Farmer Producer Organizations through sustainability-focused advisory, responsible resource management, and climate-related project development.'}
          badgeText={heroContent.badge_text || 'RURAL RESILIENCE & CLIMATE FINANCE'}
          navTags={heroContent.nav_tags || ['Climate-Smart Agriculture', 'FPO Capacity Building', 'Soil Carbon Projects']}
          customCards={heroContent.cards || defaultHeroCards}
        />
      );
    },

    approach: (key) => (
      <VerificationAuditLifecycleSection
        key={key}
        eyebrow={approachContent.eyebrow || approachContent.badge || 'OUR AGRICULTURAL APPROACH'}
        heading={approachContent.heading || 'A Practical Framework for Sustainable Agriculture.'}
        description={approachContent.description || approachContent.subheading || 'Our approach considers agricultural activities, organizational needs, local agro-climatic conditions, and opportunities for long-term rural community resilience.'}
        steps={approachContent.steps || approachContent.items || defaultApproachSteps}
      />
    ),

    how_we_work: (key) => (
      <HowDoWeWorkSection
        key={key}
        heading={howWeWorkContent.heading || 'WORKING TOGETHER FOR SUSTAINABLE AGRICULTURAL DEVELOPMENT'}
        steps={howWeWorkContent.steps || defaultHowWeWorkSteps}
        buttonText={howWeWorkContent.button_text || howWeWorkContent.cta_text || 'DISCUSS AN AGRICULTURE PROJECT'}
        buttonLink={howWeWorkContent.button_link || howWeWorkContent.cta_url || '/contact'}
      />
    ),

    intro: (key) => (
      <OrangeWasteRightPlaceSection
        key={key}
        eyebrow={introContent.eyebrow || introContent.badge || 'SUSTAINABLE AGRIBUSINESS'}
        heading={introContent.heading || 'Practical Solutions for Resilient Agrarian Economies'}
        description={introContent.description || introContent.subheading || 'Empowering Farmer Producer Organizations and agribusinesses with technical advisory on regenerative farming, soil carbon enrichment, and climate resilience.'}
        blocks={introContent.blocks || introContent.items || defaultAssessmentBlocks}
        buttonText={introContent.button_text || introContent.cta_text || 'EXPLORE OUR APPROACH'}
        buttonLink={introContent.button_link || introContent.cta_url || '/about'}
        showPhone={introContent.show_phone !== undefined ? introContent.show_phone : true}
      />
    ),

    validation_vs_verification: (key) => {
      const cards = valVerContent.cards || [
        {
          badge: 'REGENERATION',
          title: 'Climate-Smart Agriculture',
          desc: 'Deploy farming practices that enhance soil organic carbon, optimize irrigation, manage crop residues without burning, and protect agrarian ecosystems against worsening droughts and erratic rainfall.',
        },
        {
          badge: 'INSTITUTIONAL GROWTH',
          title: 'FPO Institutional & Carbon Advisory',
          desc: 'Support Farmer Producer Organizations in establishing transparent governance, accessing premium green buyers, and unlocking carbon market revenues that directly augment smallholder farmer household incomes.',
        },
      ];
      const card1 = cards[0] || {};
      const card2 = cards[1] || {};

      return (
        <section key={key} style={styles.section} id="understanding-agriculture-fpo">
          <div style={styles.container}>
            <div style={styles.sectionHeaderCenter}>
              <span style={styles.eyebrow}>{valVerContent.eyebrow || valVerContent.badge || 'AGRICULTURE & COMMUNITY IMPACT'}</span>
              <h2 style={styles.sectionTitle}>{valVerContent.heading || 'Connecting Sustainable Farming with Long-Term Resilience.'}</h2>
              <p style={styles.sectionSubtitle}>
                {valVerContent.description || valVerContent.subheading || 'Agriculture plays an important role in climate resilience, natural resource management, and rural livelihoods. Structured advisory can help agricultural organizations identify sustainable practices and strengthen their operational capabilities.'}
              </p>
            </div>

            <div style={styles.twoCardsGrid}>
              {/* Card 1 */}
              <div style={styles.compareCard}>
                <div style={styles.cardHeaderBadge}>
                  <span style={styles.tagBadge}>{card1.badge || 'REGENERATION'}</span>
                </div>
                <h3 style={styles.cardHeading}>{card1.title || 'Climate-Smart Agriculture'}</h3>
                <p style={styles.cardParagraph}>
                  {card1.desc || card1.description || 'Deploy farming practices that enhance soil organic carbon, optimize irrigation, manage crop residues without burning, and protect agrarian ecosystems against worsening droughts and erratic rainfall.'}
                </p>
              </div>

              {/* Card 2 */}
              <div style={styles.compareCard}>
                <div style={styles.cardHeaderBadge}>
                  <span style={{ ...styles.tagBadge, backgroundColor: '#D1E9B6', color: '#123D2B' }}>{card2.badge || 'INSTITUTIONAL GROWTH'}</span>
                </div>
                <h3 style={styles.cardHeading}>{card2.title || 'FPO Institutional & Carbon Advisory'}</h3>
                <p style={styles.cardParagraph}>
                  {card2.desc || card2.description || 'Support Farmer Producer Organizations in establishing transparent governance, accessing premium green buyers, and unlocking carbon market revenues that directly augment smallholder farmer household incomes.'}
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
            <span style={styles.eyebrow}>{principlesContent.eyebrow || principlesContent.badge || 'AGRICULTURAL CAPABILITIES'}</span>
            <h2 style={styles.sectionTitle}>{principlesContent.heading || 'Four Pillars of Sustainable Agrarian Transformation.'}</h2>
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
        heading={capabilitiesContent.heading || 'Creating Long-Term Value Across Agricultural Landscapes.'}
        description={capabilitiesContent.description || capabilitiesContent.subheading || 'Targeted agricultural initiatives delivering community benefits and environmental improvement.'}
        row1Title={capabilitiesContent.row1_title || 'Regenerative Agriculture & Soil Carbon'}
        row1Desc={capabilitiesContent.row1_desc || 'Enhancing soil organic carbon through biochar application, cover cropping, minimum tillage, and crop diversification.'}
        row2Title={capabilitiesContent.row2_title || 'Agroforestry & Horticultural Integration'}
        row2Desc={capabilitiesContent.row2_desc || 'Integrating high-value timber and fruit trees with row crops to create multi-tier canopy carbon sinks and resilient farm incomes.'}
        row3Title={capabilitiesContent.row3_title || 'Agri-Supply Decarbonization & Scope 3 LCA'}
        row3Desc={capabilitiesContent.row3_desc || 'Farm-to-fork lifecycle carbon assessments, water footprint accounting, and sustainable procurement frameworks for agribusinesses.'}
      />
    ),

    atacama_campaign: (key) => (
      <AtacamaClimateSection
        key={key}
        brandText={atacamaContent.brand_text || atacamaContent.eyebrow || 'RURAL RESILIENCE'}
        headline={atacamaContent.headline || atacamaContent.heading || 'Protecting Agrarian Ecosystems and Farmer Livelihoods.'}
        description={atacamaContent.description || atacamaContent.subheading || 'Fostering sustainable farming communities, restorative agricultural practices, and equitable climate finance distribution.'}
        radarTag1={atacamaContent.radar_tag1 || (atacamaContent.radar_tags && atacamaContent.radar_tags[0]) || 'Soil Carbon'}
        radarTag2={atacamaContent.radar_tag2 || (atacamaContent.radar_tags && atacamaContent.radar_tags[1]) || 'Micro-Irrigation'}
        radarTag3={atacamaContent.radar_tag3 || (atacamaContent.radar_tags && atacamaContent.radar_tags[2]) || 'FPO Collectives'}
        captionText={atacamaContent.caption_text || 'Regenerative agriculture, FPO institutional capacity, soil organic carbon & rural climate resilience.'}
        ctaHeading={atacamaContent.cta_heading || 'Ready to Advance Your Agricultural Initiatives?'}
        ctaSubtext={atacamaContent.cta_subtext || 'Discover how climate-smart agriculture and FPO advisory build lasting value for farming communities.'}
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
        callCardSub={faqContent.call_card_sub || 'Discuss your agricultural sustainability goals, FPO requirements, or climate-related project opportunities with our team.'}
        callCardBtnText={faqContent.call_card_btn_text || 'Contact Our Team'}
        callCardBtnLink={faqContent.call_card_btn_link || '/contact'}
        faqs={faqContent.faqs || defaultFaqs}
      />
    ),

    cta: (key) => (
      <EarthoodFinalCTA
        key={key}
        eyebrow={ctaContent.eyebrow || ctaContent.badge || 'AGRICULTURE & FPO ADVISORY'}
        heading={ctaContent.heading || 'Let’s Build More Resilient Agricultural Communities.'}
        description={ctaContent.description || ctaContent.subheading || 'Discuss your agricultural sustainability goals, FPO requirements, or climate-related project opportunities with our team.'}
        primaryBtnText={ctaContent.primary_btn_text || ctaContent.cta_text || 'DISCUSS AN AGRICULTURE PROJECT'}
        primaryBtnLink={ctaContent.primary_btn_link || ctaContent.cta_url || '/contact'}
        secondaryBtnText={ctaContent.secondary_btn_text || ctaContent.secondary_cta_text || 'EXPLORE OUR SERVICES'}
        secondaryBtnLink={ctaContent.secondary_btn_link || ctaContent.secondary_cta_url || '/services'}
        supportingPoints={ctaContent.supporting_points || [
          'Field-Tested Regenerative Practices',
          'FPO Governance & Green Market Links',
          'High-Integrity Agri-Carbon Finance',
        ]}
        trustCards={ctaContent.trust_cards || [
          {
            title: 'Agronomic Baseline',
            desc: 'Soil & Climate Mapping',
          },
          {
            title: 'Regenerative Practices',
            desc: 'SOC & Soil Microbiome',
          },
          {
            title: 'FPO Governance',
            desc: 'Institutional Capacity',
          },
          {
            title: 'Agri-Carbon MRV',
            desc: 'Carbon Finance Pathways',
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
