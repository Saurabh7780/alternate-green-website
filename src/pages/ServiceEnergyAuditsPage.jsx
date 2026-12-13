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
  ShieldCheck,
  CheckCircle,
  Scale,
  Layers,
  Search,
  FileText,
  BarChart3,
  Zap,
  Gauge,
} from 'lucide-react';

export default function ServiceEnergyAuditsPage() {
  const { blocks, getBlockContent } = usePageContent('energy-audits');

  useEffect(() => {
    document.title = 'Energy & Resource Audits | Alternate Green';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Helping organizations assess energy and resource consumption, identify operational inefficiencies, and explore practical opportunities for improved performance.'
      );
    }
  }, []);

  // DEFAULT HERO CARDS
  const defaultHeroCards = [
    {
      title: 'Investment-Grade Audits',
      subtitle: 'ASHRAE Level III & Thermal',
      badge: 'Efficiency',
      image: '/images/wind_turbines_landscape.jpg',
    },
    {
      title: 'Steam & Compressed Air',
      subtitle: 'Pneumatic Leaks & Boilers',
      badge: 'Optimization',
      image: '/images/solar_wind_island.jpg',
    },
    {
      title: 'Water Balance & ZLD',
      subtitle: 'Cooling Towers & Recycling',
      badge: 'Water',
      image: '/images/forest_aerial_road.jpg',
    },
    {
      title: 'ISO 50001 EnMS',
      subtitle: 'Management Systems & EnPIs',
      badge: 'Systems',
      image: '/images/eco_ghg_emissions.jpg',
    },
  ];

  // SECTION 2 — APPROACH ICONS & DEFAULTS: 6 CARDS
  const approachIcons = [
    (color) => <Search size={20} color={color} strokeWidth={2.2} />,
    (color) => <BarChart3 size={20} color={color} strokeWidth={2.2} />,
    (color) => <Gauge size={20} color={color} strokeWidth={2.2} />,
    (color) => <Layers size={20} color={color} strokeWidth={2.2} />,
    (color) => <CheckCircle size={20} color={color} strokeWidth={2.2} />,
    (color) => <FileCheck2 size={20} color={color} strokeWidth={2.2} />,
  ];

  const defaultApproachSteps = [
    {
      num: '01',
      badge: 'Phase 01',
      title: 'Historical Data Collection',
      desc: 'We gather 24-36 months of electricity tariffs, fuel logs, water intake bills, and plant operational schedules.',
      icon: (color) => <Search size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '02',
      badge: 'Phase 02',
      title: 'Load Profiling & Sankey Modeling',
      desc: 'We map electrical load curves, thermal energy distribution, and water mass balances to isolate losses.',
      icon: (color) => <BarChart3 size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '03',
      badge: 'Phase 03',
      title: 'Field Diagnostic & Logging',
      desc: 'We deploy power analyzers, thermal imaging cameras, ultrasonic leak detectors, and flue gas analyzers on-site.',
      icon: (color) => <Gauge size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '04',
      badge: 'Phase 04',
      title: 'Conservation Opportunity Modeling',
      desc: 'We calculate Energy Conservation Measures (ECMs), engineering feasibility, and financial payback periods.',
      icon: (color) => <Layers size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '05',
      badge: 'Phase 05',
      title: 'Technical Review & Validation',
      desc: 'We validate projected kilowatt-hour and therm savings against ASHRAE Level III and ISO 50002 benchmarks.',
      icon: (color) => <CheckCircle size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '06',
      badge: 'Phase 06',
      title: 'Investment-Grade Audit Report',
      desc: 'We deliver comprehensive engineering specifications, capital expenditure budgets, and M&V protocols.',
      icon: (color) => <FileCheck2 size={20} color={color} strokeWidth={2.2} />,
    },
  ];

  // SECTION 3 — HOW DO WE WORK: 4 STEPS
  const defaultStepImages = [
    { image: '/showcase/s1-collab-docs.jpg', fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80', alt: 'Initial operations discussion and facility scoping' },
    { image: '/showcase/s1-laptop-data.jpg', fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80', alt: 'Utility data collection and energy billing analysis' },
    { image: '/showcase/s2-tech-assessment.jpg', fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80', alt: 'Field diagnostic audit and on-site logging' },
    { image: '/images/wind_turbines_landscape.jpg', fallback: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80', alt: 'Audit report delivery and executive presentation' },
  ];

  const defaultHowWeWorkSteps = [
    {
      num: 1,
      title: 'Understand Operations',
      desc: 'Discuss facility activities, production schedules, energy utility contracts, and target efficiency objectives.',
      image: '/showcase/s1-collab-docs.jpg',
      fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80',
      alt: 'Initial operations discussion and facility scoping',
    },
    {
      num: 2,
      title: 'Review Consumption Data',
      desc: 'Analyze electricity bills, fuel consumption logs, water meters, and sub-metered operational trends.',
      image: '/showcase/s1-laptop-data.jpg',
      fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
      alt: 'Utility data collection and energy billing analysis',
    },
    {
      num: 3,
      title: 'Identify Improvement Areas',
      desc: 'Evaluate efficiency interventions across motor systems, boilers, HVAC chillers, and compressed air loops.',
      image: '/showcase/s2-tech-assessment.jpg',
      fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80',
      alt: 'Field diagnostic audit and on-site logging',
    },
    {
      num: 4,
      title: 'Deliver Actionable Report',
      desc: 'Provide detailed capital expenditure requirements, energy cost savings, simple paybacks, and IRR metrics.',
      image: '/images/wind_turbines_landscape.jpg',
      fallback: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80',
      alt: 'Audit report delivery and executive presentation',
    },
  ];

  // SECTION 4 — TECHNICAL ASSESSMENT HIGHLIGHT: 3 BLOCKS
  const defaultAssessmentBlocks = [
    {
      num: '01',
      title: 'Investment-Grade Audits',
      desc: 'ASHRAE Level III engineering analysis with detailed CAPEX & ROI modeling.',
    },
    {
      num: '02',
      title: 'Compressed Air & Steam',
      desc: 'Pneumatic leak elimination, boiler efficiency testing & heat recovery.',
    },
    {
      num: '03',
      title: 'Water Balance & ZLD',
      desc: 'Zero-liquid discharge feasibility, cooling tower cycles & recycling loops.',
    },
  ];

  // SECTION 6 — CORE ASSESSMENT CRITERIA: 4 CARDS
  const defaultCriteriaCards = [
    {
      num: '01',
      title: 'Electricity & Power Systems',
      desc: 'Analyzing transformer loading, harmonic distortion, power factor penalties, variable frequency drive retrofits, and motor rewinding losses.',
    },
    {
      num: '02',
      title: 'Thermal & Steam Optimization',
      desc: 'Auditing industrial boilers, flue gas oxygen levels, blowdown heat recovery, steam trap failure rates, and pipe insulation thermal integrity.',
    },
    {
      num: '03',
      title: 'Water Resources & Cooling Loops',
      desc: 'Evaluating cooling tower cycles of concentration, reverse osmosis reject recovery, condensate return rates, and zero-liquid discharge balance.',
    },
    {
      num: '04',
      title: 'ISO 50001 Energy Management',
      desc: 'Establishing organizational Energy Performance Indicators (EnPIs), baseline energy models, and ISO 50001 continuous management architectures.',
    },
  ];

  // SECTION 9 — FAQS: 6 ITEMS
  const defaultFaqs = [
    {
      q: 'What is an investment-grade energy audit?',
      a: 'An investment-grade energy audit (ASHRAE Level III) provides comprehensive engineering analysis with rigorous capital cost estimates, operational savings projections, and financial modeling suitable for bank financing or ESCO energy-performance contracts.',
    },
    {
      q: 'What is a comprehensive resource audit?',
      a: 'A resource audit expands beyond electricity to evaluate total plant inputs—including fuel, industrial process water, compressed air, nitrogen, steam, and raw materials—to identify circular cost reduction opportunities.',
    },
    {
      q: 'What data is required before scheduling an on-site audit?',
      a: '12 to 24 months of utility electricity and fuel invoices, single-line electrical drawings (SLDs), equipment nameplate registers, plant layout diagrams, and annual production volumes.',
    },
    {
      q: 'What typical energy cost savings can be achieved?',
      a: 'Industrial facilities typically realize 10% to 25% energy consumption reductions through operational tuning, waste heat recovery, compressed air optimization, and motor drive efficiency retrofits.',
    },
    {
      q: 'Which industrial sectors benefit most from energy audits?',
      a: 'Energy-intensive manufacturing facilities including textiles, chemicals, pharmaceuticals, steel and metallurgy, pulp and paper, cement, food processing, and large commercial campus data centers.',
    },
    {
      q: 'How does Alternate Green assist following audit completion?',
      a: 'We provide implementation assistance, technical vendor selection review, Measurement and Verification (M&V) under the IPMVP protocol, and ISO 50001 management system deployment.',
    },
  ];

  // Extract dynamic CMS blocks content with defaults
  const heroContent = getBlockContent('hero', {
    small_label: 'ENERGY EFFICIENCY & RESOURCE OPTIMIZATION',
    badge: 'ENERGY EFFICIENCY & RESOURCE OPTIMIZATION',
    heading: 'Understand Energy Use. Identify Efficiency Gains.',
    highlighted_heading: 'Identify Efficiency Gains.',
    subheading: 'Helping organizations assess energy and resource consumption, identify operational inefficiencies, and explore practical opportunities for improved performance.',
    badge_text: 'INVESTMENT-GRADE RESOURCE AUDITS',
    nav_tags: ['ASHRAE Level III Audits', 'Steam & Compressed Air', 'Water Balance Auditing'],
    cards: defaultHeroCards,
  });

  const approachContent = getBlockContent('approach', {
    eyebrow: 'OUR AUDIT APPROACH',
    badge: 'OUR AUDIT APPROACH',
    heading: 'A Structured Framework for Energy & Resource Efficiency.',
    description: 'A systematic review of resource consumption, operational processes, and improvement opportunities based on available plant data and the agreed assessment scope.',
    steps: defaultApproachSteps,
  });

  const howWeWorkContent = getBlockContent('how_we_work', {
    heading: 'From Consumption Data to Efficiency Opportunities',
    button_text: 'REQUEST AN ASSESSMENT',
    button_link: '/contact',
    steps: defaultHowWeWorkSteps,
  });

  const introContent = getBlockContent('intro', {
    eyebrow: 'RESOURCE EFFICIENCY',
    heading: 'Systematic Technical Evaluations Lowering Operating Costs',
    description: 'Systematic technical evaluation of industrial facilities and commercial infrastructure to lower energy consumption, reduce operating costs, and shrink emissions.',
    button_text: 'EXPLORE OUR APPROACH',
    button_link: '/about',
    show_phone: true,
    blocks: defaultAssessmentBlocks,
  });

  const valVerContent = getBlockContent('validation_vs_verification', {
    eyebrow: 'SMARTER RESOURCE MANAGEMENT',
    heading: 'Turn Resource Data into Better Operational Decisions.',
    description: 'Energy and resource audits help organizations understand consumption patterns, identify areas of inefficiency, and evaluate opportunities to improve operational performance and resource utilization.',
    cards: [
      {
        badge: 'Power & Thermal',
        title: 'Investment-Grade Energy Audits',
        desc: 'Review energy consumption, operating patterns, equipment loading, and operational systems. Identify high-impact energy conservation measures (ECMs) supported by robust capital budgeting and simple payback models.',
      },
      {
        badge: 'Resource Circularity',
        title: 'Water & Material Optimization',
        desc: 'Understand water intake, cooling tower recycling loops, industrial fuel consumption, and material waste generation to uncover circular resource efficiencies and reduce industrial environmental footprint.',
      },
    ],
  });

  const principlesContent = getBlockContent('core_principles', {
    eyebrow: 'AUDIT CAPABILITIES',
    heading: 'Four Pillars of Industrial Resource Efficiency.',
    items: defaultCriteriaCards,
  });

  const capabilitiesContent = getBlockContent('capabilities_bento', {
    eyebrow: 'OUR CAPABILITIES',
    heading: 'Supporting Efficiency Across Diverse Operating Environments.',
    description: 'Practical efficiency assessments tailored to diverse operational environments, commercial campuses, and manufacturing plants.',
    row1_title: 'Manufacturing Plants & Heavy Industry',
    row1_desc: 'Detailed assessments of thermal boiler systems, induction furnaces, variable frequency pumps, and pneumatic air networks.',
    row2_title: 'Commercial Campuses & High-Rise Buildings',
    row2_desc: 'Central HVAC water-cooled chillers, building automation systems (BAS), lighting controls, and thermal envelope optimization.',
    row3_title: 'Water Utilities & Municipal Infrastructure',
    row3_desc: 'Pumping station hydraulics, Zero Liquid Discharge (ZLD) closed-loop recycling, and municipal wastewater aeration efficiency.',
  });

  const atacamaContent = getBlockContent('atacama_campaign', {
    brand_text: 'ENERGY EFFICIENCY',
    headline: 'Optimizing Industrial Performance and Resource Productivity.',
    description: 'Providing independent engineering audits that translate complex energy and resource data into verified cost savings.',
    radar_tag1: 'Thermal Energy',
    radar_tag2: 'Compressed Air',
    radar_tag3: 'ISO 50001',
    caption_text: 'Energy audits, ASHRAE Level III, boiler testing, water balance & ISO 50001 management systems.',
    cta_heading: 'Ready to Cut Operating Costs and Emissions?',
    cta_subtext: 'Discover how investment-grade energy audits uncover immediate operational savings with rapid capital paybacks.',
    view_projects_text: 'VIEW PROJECTS',
    learn_more_text: 'LEARN MORE',
  });

  const faqContent = getBlockContent('faq', {
    eyebrow: 'FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Discuss your energy consumption, resource management, and operational efficiency goals with our accredited energy auditors.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_link: '/contact',
    faqs: defaultFaqs,
  });

  const ctaContent = getBlockContent('cta', {
    eyebrow: 'ENERGY & RESOURCE AUDITS',
    heading: 'Find Opportunities to Use Resources More Efficiently.',
    description: 'Discuss your energy consumption, resource management, and operational efficiency goals with our team and unlock verified cost savings.',
    primary_btn_text: 'REQUEST AN ASSESSMENT',
    primary_btn_link: '/contact',
    secondary_btn_text: 'EXPLORE OUR SERVICES',
    secondary_btn_link: '/services',
    supportingPoints: [
      'Accredited Energy Auditors (BEE / CEM)',
      'Bankable Investment-Grade Reports',
      'Post-Audit M&V and Implementation Support',
    ],
    trust_cards: [
      {
        title: 'Initial Scoping',
        desc: 'Tariffs & Baseline Data',
      },
      {
        title: 'Diagnostic Logging',
        desc: 'Thermal & Ultrasonic Analysis',
      },
      {
        title: 'ECM Engineering',
        desc: 'Savings & Payback Modeling',
      },
      {
        title: 'Audit Reporting',
        desc: 'Bankable CAPEX Roadmap',
      },
    ],
  });

  // BLOCK COMPONENT MAP FOR DYNAMIC CMS RENDERING
  const BLOCK_COMPONENT_MAP = {
    hero: (key) => {
      const headingText = heroContent.heading || 'Understand Energy Use. Identify Efficiency Gains.';
      const highlight = heroContent.highlighted_heading || 'Identify Efficiency Gains.';
      const hasHighlight = highlight && headingText.includes(highlight);

      return (
        <DarkEcoPackagingHero
          key={key}
          breadcrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Services', path: '/services' },
            { label: 'Energy & Resource Audits' },
          ]}
          smallLabel={heroContent.small_label || heroContent.badge || 'ENERGY EFFICIENCY & RESOURCE OPTIMIZATION'}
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
          customDescription={heroContent.subheading || heroContent.description}
          badgeText={heroContent.badge_text || 'INVESTMENT-GRADE RESOURCE AUDITS'}
          navTags={heroContent.nav_tags || ['ASHRAE Level III Audits', 'Steam & Compressed Air', 'Water Balance Auditing']}
          customCards={heroContent.cards || defaultHeroCards}
        />
      );
    },

    approach: (key) => {
      const steps = (approachContent.steps || defaultApproachSteps).map((step, idx) => ({
        ...step,
        icon: step.icon || approachIcons[idx % approachIcons.length],
      }));

      return (
        <VerificationAuditLifecycleSection
          key={key}
          eyebrow={approachContent.eyebrow || approachContent.badge || 'OUR AUDIT APPROACH'}
          heading={approachContent.heading || 'A Structured Framework for Energy & Resource Efficiency.'}
          description={approachContent.description || 'A systematic review of resource consumption, operational processes, and improvement opportunities based on available plant data and the agreed assessment scope.'}
          steps={steps}
        />
      );
    },

    how_we_work: (key) => {
      const steps = (howWeWorkContent.steps || defaultHowWeWorkSteps).map((step, idx) => ({
        ...step,
        image: step.image || defaultStepImages[idx % defaultStepImages.length]?.image,
        fallback: step.fallback || defaultStepImages[idx % defaultStepImages.length]?.fallback,
        alt: step.alt || defaultStepImages[idx % defaultStepImages.length]?.alt,
      }));

      return (
        <HowDoWeWorkSection
          key={key}
          heading={howWeWorkContent.heading || 'From Consumption Data to Efficiency Opportunities'}
          steps={steps}
          buttonText={howWeWorkContent.button_text || 'REQUEST AN ASSESSMENT'}
          buttonLink={howWeWorkContent.button_link || '/contact'}
        />
      );
    },

    intro: (key) => (
      <OrangeWasteRightPlaceSection
        key={key}
        eyebrow={introContent.eyebrow || 'RESOURCE EFFICIENCY'}
        heading={introContent.heading || 'Systematic Technical Evaluations Lowering Operating Costs'}
        description={introContent.description || 'Systematic technical evaluation of industrial facilities and commercial infrastructure to lower energy consumption, reduce operating costs, and shrink emissions.'}
        blocks={introContent.blocks || defaultAssessmentBlocks}
        buttonText={introContent.button_text || 'EXPLORE OUR APPROACH'}
        buttonLink={introContent.button_link || '/about'}
        showPhone={introContent.show_phone !== false}
      />
    ),

    validation_vs_verification: (key) => {
      const cards = valVerContent.cards || [
        {
          badge: 'Power & Thermal',
          title: 'Investment-Grade Energy Audits',
          desc: 'Review energy consumption, operating patterns, equipment loading, and operational systems. Identify high-impact energy conservation measures (ECMs) supported by robust capital budgeting and simple payback models.',
        },
        {
          badge: 'Resource Circularity',
          title: 'Water & Material Optimization',
          desc: 'Understand water intake, cooling tower recycling loops, industrial fuel consumption, and material waste generation to uncover circular resource efficiencies and reduce industrial environmental footprint.',
        },
      ];

      return (
        <section key={key} style={styles.section} id="understanding-energy-audits">
          <div style={styles.container}>
            <div style={styles.sectionHeaderCenter}>
              <span style={styles.eyebrow}>{valVerContent.eyebrow || 'SMARTER RESOURCE MANAGEMENT'}</span>
              <h2 style={styles.sectionTitle}>{valVerContent.heading || 'Turn Resource Data into Better Operational Decisions.'}</h2>
              <p style={styles.sectionSubtitle}>
                {valVerContent.description ||
                  'Energy and resource audits help organizations understand consumption patterns, identify areas of inefficiency, and evaluate opportunities to improve operational performance and resource utilization.'}
              </p>
            </div>

            <div style={styles.twoCardsGrid}>
              {cards.map((c, idx) => (
                <div key={idx} style={styles.compareCard}>
                  <div style={styles.cardHeaderBadge}>
                    <span
                      style={
                        idx === 1
                          ? { ...styles.tagBadge, backgroundColor: '#D1E9B6', color: '#123D2B' }
                          : styles.tagBadge
                      }
                    >
                      {c.badge}
                    </span>
                  </div>
                  <h3 style={styles.cardHeading}>{c.title}</h3>
                  <p style={styles.cardParagraph}>{c.desc || c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    },

    core_principles: (key) => {
      const items = principlesContent.items || defaultCriteriaCards;

      return (
        <section key={key} style={styles.sectionAlt} id="core-assessment-criteria">
          <div style={styles.container}>
            <div style={styles.sectionHeaderCenter}>
              <span style={styles.eyebrow}>{principlesContent.eyebrow || 'AUDIT CAPABILITIES'}</span>
              <h2 style={styles.sectionTitle}>
                {principlesContent.heading || 'Four Pillars of Industrial Resource Efficiency.'}
              </h2>
            </div>

            <div style={styles.criteriaGrid}>
              {items.map((c, idx) => (
                <div key={idx} style={styles.criteriaCard}>
                  <div style={styles.criteriaNumber}>{c.num || `0${idx + 1}`}</div>
                  <h3 style={styles.criteriaHeading}>{c.title}</h3>
                  <p style={styles.criteriaText}>{c.desc || c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    },

    capabilities_bento: (key) => (
      <FinFlowSolutionsBento
        key={key}
        eyebrow={capabilitiesContent.eyebrow || 'OUR CAPABILITIES'}
        heading={capabilitiesContent.heading || 'Supporting Efficiency Across Diverse Operating Environments.'}
        description={capabilitiesContent.description || 'Practical efficiency assessments tailored to diverse operational environments, commercial campuses, and manufacturing plants.'}
        row1Title={capabilitiesContent.row1_title || capabilitiesContent.row1Title || 'Manufacturing Plants & Heavy Industry'}
        row1Desc={capabilitiesContent.row1_desc || capabilitiesContent.row1Desc || 'Detailed assessments of thermal boiler systems, induction furnaces, variable frequency pumps, and pneumatic air networks.'}
        row2Title={capabilitiesContent.row2_title || capabilitiesContent.row2Title || 'Commercial Campuses & High-Rise Buildings'}
        row2Desc={capabilitiesContent.row2_desc || capabilitiesContent.row2Desc || 'Central HVAC water-cooled chillers, building automation systems (BAS), lighting controls, and thermal envelope optimization.'}
        row3Title={capabilitiesContent.row3_title || capabilitiesContent.row3Title || 'Water Utilities & Municipal Infrastructure'}
        row3Desc={capabilitiesContent.row3_desc || capabilitiesContent.row3Desc || 'Pumping station hydraulics, Zero Liquid Discharge (ZLD) closed-loop recycling, and municipal wastewater aeration efficiency.'}
      />
    ),

    atacama_campaign: (key) => (
      <AtacamaClimateSection
        key={key}
        brandText={atacamaContent.brand_text || atacamaContent.brandText || 'ENERGY EFFICIENCY'}
        headline={atacamaContent.headline || 'Optimizing Industrial Performance and Resource Productivity.'}
        description={atacamaContent.description || 'Providing independent engineering audits that translate complex energy and resource data into verified cost savings.'}
        radarTag1={atacamaContent.radar_tag1 || atacamaContent.radarTag1 || 'Thermal Energy'}
        radarTag2={atacamaContent.radar_tag2 || atacamaContent.radarTag2 || 'Compressed Air'}
        radarTag3={atacamaContent.radar_tag3 || atacamaContent.radarTag3 || 'ISO 50001'}
        captionText={atacamaContent.caption_text || atacamaContent.captionText || 'Energy audits, ASHRAE Level III, boiler testing, water balance & ISO 50001 management systems.'}
        ctaHeading={atacamaContent.cta_heading || atacamaContent.ctaHeading || 'Ready to Cut Operating Costs and Emissions?'}
        ctaSubtext={atacamaContent.cta_subtext || atacamaContent.ctaSubtext || 'Discover how investment-grade energy audits uncover immediate operational savings with rapid capital paybacks.'}
        viewProjectsText={atacamaContent.view_projects_text || atacamaContent.viewProjectsText || 'VIEW PROJECTS'}
        learnMoreText={atacamaContent.learn_more_text || atacamaContent.learnMoreText || 'LEARN MORE'}
      />
    ),

    faq: (key) => (
      <HomeFAQSection
        key={key}
        eyebrow={faqContent.eyebrow || 'FAQS'}
        mainHeading={
          typeof faqContent.heading === 'string' && faqContent.heading.includes('Frequently Asked Questions') ? (
            <>
              Frequently<br />Asked<br />Questions
            </>
          ) : (
            faqContent.heading || <>Frequently<br />Asked<br />Questions</>
          )
        }
        callCardTitle={faqContent.call_card_title || 'Discuss Your Project'}
        callCardSub={faqContent.call_card_sub || 'Discuss your energy consumption, resource management, and operational efficiency goals with our accredited energy auditors.'}
        callCardBtnText={faqContent.call_card_btn_text || 'Contact Our Team'}
        callCardBtnLink={faqContent.call_card_btn_link || '/contact'}
        faqs={faqContent.faqs || defaultFaqs}
      />
    ),

    cta: (key) => (
      <EarthoodFinalCTA
        key={key}
        eyebrow={ctaContent.eyebrow || 'ENERGY & RESOURCE AUDITS'}
        heading={ctaContent.heading || 'Find Opportunities to Use Resources More Efficiently.'}
        description={ctaContent.description || 'Discuss your energy consumption, resource management, and operational efficiency goals with our team and unlock verified cost savings.'}
        primaryBtnText={ctaContent.primary_btn_text || 'REQUEST AN ASSESSMENT'}
        primaryBtnLink={ctaContent.primary_btn_link || '/contact'}
        secondaryBtnText={ctaContent.secondary_btn_text || 'EXPLORE OUR SERVICES'}
        secondaryBtnLink={ctaContent.secondary_btn_link || '/services'}
        supportingPoints={
          ctaContent.supportingPoints || [
            'Accredited Energy Auditors (BEE / CEM)',
            'Bankable Investment-Grade Reports',
            'Post-Audit M&V and Implementation Support',
          ]
        }
        trustCards={
          ctaContent.trust_cards || [
            {
              title: 'Initial Scoping',
              desc: 'Tariffs & Baseline Data',
            },
            {
              title: 'Diagnostic Logging',
              desc: 'Thermal & Ultrasonic Analysis',
            },
            {
              title: 'ECM Engineering',
              desc: 'Savings & Payback Modeling',
            },
            {
              title: 'Audit Reporting',
              desc: 'Bankable CAPEX Roadmap',
            },
          ]
        }
      />
    ),
  };

  const hasDynamicBlocks = blocks && blocks.length > 0;

  return (
    <div style={styles.page}>
      <EarthoodHeader />

      {hasDynamicBlocks ? (
        blocks.map((block) => {
          const renderer = BLOCK_COMPONENT_MAP[block.block_type];
          if (!renderer) return null;
          return renderer(`block-${block.id}`);
        })
      ) : (
        <>
          {BLOCK_COMPONENT_MAP.hero('fallback-hero')}
          {BLOCK_COMPONENT_MAP.approach('fallback-approach')}
          {BLOCK_COMPONENT_MAP.how_we_work('fallback-how_we_work')}
          {BLOCK_COMPONENT_MAP.intro('fallback-intro')}
          {BLOCK_COMPONENT_MAP.validation_vs_verification('fallback-val_ver')}
          {BLOCK_COMPONENT_MAP.core_principles('fallback-principles')}
          {BLOCK_COMPONENT_MAP.capabilities_bento('fallback-capabilities')}
          {BLOCK_COMPONENT_MAP.atacama_campaign('fallback-atacama')}
          {BLOCK_COMPONENT_MAP.faq('fallback-faq')}
          {BLOCK_COMPONENT_MAP.cta('fallback-cta')}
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
