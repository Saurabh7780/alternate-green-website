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

export default function ServiceNetZeroPage() {
  const { blocks, getBlockContent } = usePageContent('net-zero-decarbonization');

  useEffect(() => {
    document.title = 'Net Zero & Decarbonization Services | Alternate Green';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Helping organizations measure emissions, identify reduction opportunities, and develop practical pathways toward low-carbon operations and long-term net-zero ambitions.'
      );
    }
  }, []);

  // DEFAULT HERO CARDS
  const defaultHeroCards = [
    {
      title: 'Net Zero Roadmap',
      subtitle: 'Long-Term Climate Planning',
      badge: 'STRATEGY',
      image: '/images/solar_wind_island.jpg',
    },
    {
      title: 'GHG Footprint Assessment',
      subtitle: 'Scope 1, 2 & 3 Accounting',
      badge: 'EMISSIONS',
      image: '/images/eco_ghg_emissions.jpg',
    },
    {
      title: 'Emissions Reduction',
      subtitle: 'Practical Decarbonization Measures',
      badge: 'REDUCTION',
      image: '/images/wind_turbines_landscape.jpg',
    },
    {
      title: 'Low-Carbon Operations',
      subtitle: 'Sustainable Business Transformation',
      badge: 'TRANSITION',
      image: '/images/forest_aerial_road.jpg',
    },
  ];

  // SECTION 02 — STRUCTURED APPROACH: 6 PROCESS CARDS
  const defaultApproachSteps = [
    {
      num: '01',
      badge: 'Phase 01',
      title: 'Organizational Boundary Assessment',
      desc: 'We understand operational boundaries, business activities, facilities, and reporting requirements to define the emissions assessment scope.',
      icon: (color) => <Search size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '02',
      badge: 'Phase 02',
      title: 'GHG Data Collection',
      desc: 'We review energy consumption, fuel usage, operational records, and relevant activity data required for emissions calculations.',
      icon: (color) => <FileText size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '03',
      badge: 'Phase 03',
      title: 'Carbon Footprint Assessment',
      desc: 'We assess Scope 1, Scope 2, and relevant Scope 3 emissions using applicable accounting methodologies and emission factors.',
      icon: (color) => <BarChart3 size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '04',
      badge: 'Phase 04',
      title: 'Emissions Hotspot Identification',
      desc: 'We identify significant emission sources, operational inefficiencies, and priority areas for meaningful carbon reduction.',
      icon: (color) => <Layers size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '05',
      badge: 'Phase 05',
      title: 'Decarbonization Strategy Development',
      desc: 'We evaluate reduction opportunities, define practical interventions, and establish measurable targets and implementation priorities.',
      icon: (color) => <CheckCircle size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '06',
      badge: 'Phase 06',
      title: 'Net Zero Roadmap & Reporting',
      desc: 'We prepare structured decarbonization roadmaps with milestones, performance indicators, and progress-monitoring recommendations.',
      icon: (color) => <FileCheck2 size={20} color={color} strokeWidth={2.2} />,
    },
  ];

  // SECTION 03 — HOW DO WE WORK: 4 PROCESS STEPS
  const defaultHowWeWorkSteps = [
    {
      num: 1,
      title: 'Understand Your Operations',
      desc: 'Review organizational activities, energy use, operational boundaries, and existing sustainability objectives.',
      image: '/showcase/s1-collab-docs.jpg',
      fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80',
      alt: 'Understand Your Operations consultation',
    },
    {
      num: 2,
      title: 'Measure Your Carbon Footprint',
      desc: 'Collect relevant activity data and assess Scope 1, Scope 2, and applicable Scope 3 greenhouse gas emissions.',
      image: '/showcase/s1-laptop-data.jpg',
      fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
      alt: 'Measure Your Carbon Footprint accounting',
    },
    {
      num: 3,
      title: 'Identify Reduction Opportunities',
      desc: 'Evaluate emission hotspots, energy efficiency measures, renewable energy options, and practical reduction initiatives.',
      image: '/showcase/s2-tech-assessment.jpg',
      fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80',
      alt: 'Identify Reduction Opportunities technical analysis',
    },
    {
      num: 4,
      title: 'Develop the Transition Roadmap',
      desc: 'Establish prioritized actions, measurable milestones, monitoring indicators, and a practical implementation pathway.',
      image: '/images/wind_turbines_landscape.jpg',
      fallback: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80',
      alt: 'Develop the Transition Roadmap delivery',
    },
  ];

  // SECTION 04 — DECARBONIZATION FEATURE: 3 HIGHLIGHT BOXES
  const defaultAssessmentBlocks = [
    {
      num: '01',
      title: 'Scope 1 & 2',
      desc: 'Direct & Energy-Related Emissions',
    },
    {
      num: '02',
      title: 'Scope 3',
      desc: 'Value Chain Emissions',
    },
    {
      num: '03',
      title: 'Net Zero',
      desc: 'Long-Term Transition Planning',
    },
  ];

  // SECTION 06 — CORE PRINCIPLES OF NET ZERO: 4 PRINCIPLE CARDS
  const defaultCriteriaCards = [
    {
      num: '01',
      title: 'Accurate GHG Accounting',
      desc: 'Establish transparent organizational boundaries and calculate Scope 1, Scope 2, and relevant Scope 3 emissions using appropriate methodologies and emission factors.',
    },
    {
      num: '02',
      title: 'Science-Aligned Targets',
      desc: 'Develop meaningful emissions reduction ambitions informed by recognized climate science and applicable target-setting guidance.',
    },
    {
      num: '03',
      title: 'Deep Emissions Reduction',
      desc: 'Prioritize measurable reductions through energy efficiency, renewable energy, process improvements, and lower-carbon operational practices.',
    },
    {
      num: '04',
      title: 'Transparent Progress Monitoring',
      desc: 'Track emissions performance through consistent data collection, measurable indicators, periodic assessments, and transparent climate reporting.',
    },
  ];

  // SECTION 09 — FAQS: 6 ITEMS
  const defaultFaqs = [
    {
      q: 'What is net zero?',
      a: 'Net zero refers to achieving a balance between greenhouse gas emissions produced and greenhouse gas emissions removed from the atmosphere over a defined period, prioritizing deep emissions reductions across relevant operational and value-chain activities.',
    },
    {
      q: 'What are Scope 1, Scope 2, and Scope 3 emissions?',
      a: 'Scope 1 covers direct emissions from owned or controlled assets; Scope 2 covers indirect emissions from purchased electricity, steam, heating, and cooling; Scope 3 covers all other indirect emissions across the upstream and downstream supply chain.',
    },
    {
      q: 'Does every organization need a net zero roadmap?',
      a: 'A structured net zero roadmap is increasingly essential for meeting customer expectations, satisfying investor disclosures, addressing regulatory requirements, and mitigating energy and transition risks.',
    },
    {
      q: 'What information is needed to begin an emissions assessment?',
      a: 'Facility utility bills, fuel purchase logs, refrigerant top-ups, production activity data, freight manifests, and business travel records help define the initial greenhouse gas baseline.',
    },
    {
      q: 'Can emissions be reduced without major capital expenditures?',
      a: 'Yes. Operational optimization, behavioral improvements, energy efficiency measures, waste heat recovery, and green tariff procurement offer immediate emissions reductions with short payback periods.',
    },
    {
      q: 'How frequently should decarbonization progress be monitored?',
      a: 'Regular annual progress monitoring against measurable performance indicators ensures accountability, satisfies climate disclosures, and keeps reduction targets on track.',
    },
  ];

  // Extract dynamic CMS blocks content with defaults
  const heroContent = getBlockContent('hero', {
    small_label: 'NET ZERO & DECARBONIZATION',
    badge: 'NET ZERO & DECARBONIZATION',
    heading: 'Turning Climate Ambitions into Measurable Decarbonization Progress.',
    highlighted_heading: 'Decarbonization Progress.',
    subheading: 'Helping organizations measure emissions, identify reduction opportunities, and develop practical pathways toward low-carbon operations and long-term net-zero ambitions.',
    badge_text: 'EVIDENCE-BASED DECARBONIZATION',
    nav_tags: [
      'GHG Emissions Assessment',
      'Net Zero Roadmaps',
      'Carbon Reduction Strategy',
    ],
    cards: defaultHeroCards,
  });

  const approachContent = getBlockContent('approach', {
    eyebrow: 'OUR APPROACH',
    badge: 'OUR APPROACH',
    heading: 'A Structured Pathway to Net Zero.',
    description: 'Effective decarbonization starts with understanding organizational emissions, identifying reduction opportunities, and establishing a practical transition strategy. Our approach supports informed decisions through structured assessment and measurable action planning.',
    steps: defaultApproachSteps,
  });

  const howWeWorkContent = getBlockContent('how_we_work', {
    heading: 'HOW WE BUILD YOUR NET ZERO ROADMAP',
    button_text: 'BUILD YOUR NET ZERO ROADMAP',
    button_link: '/contact',
    steps: defaultHowWeWorkSteps,
  });

  const introContent = getBlockContent('intro', {
    eyebrow: 'CLIMATE TRANSITION STRATEGY',
    heading: 'Accelerating the Transition to a Low-Carbon Future.',
    description: 'We help organizations understand their emissions profile, prioritize reduction opportunities, and develop practical decarbonization strategies aligned with their operational realities and climate ambitions.',
    button_text: 'EXPLORE DECARBONIZATION',
    button_link: '/about',
    show_phone: true,
    trust_text: 'Aligned with applicable GHG accounting principles and relevant climate frameworks.',
    blocks: defaultAssessmentBlocks,
  });

  const valVerContent = getBlockContent('validation_vs_verification', {
    eyebrow: 'NET ZERO INSIGHTS',
    heading: 'Understand Your Emissions. Plan Your Decarbonization Journey.',
    description: 'A credible net-zero strategy begins with transparent emissions accounting, clear reduction priorities, and a practical understanding of the actions required to achieve long-term climate objectives.',
    cards: [
      {
        badge: 'DEFINITION',
        title: 'What Is Net Zero?',
        desc: 'Net zero refers to achieving a balance between greenhouse gas emissions produced and greenhouse gas emissions removed from the atmosphere over a defined period. For organizations, this requires measuring emissions across relevant operational and value-chain activities, prioritizing deep emissions reductions, and addressing residual emissions in accordance with applicable standards and guidance.',
      },
      {
        badge: 'TRANSITION PLANNING',
        title: 'The Role of Decarbonization Planning',
        desc: 'Decarbonization planning helps organizations understand where emissions originate and identify practical opportunities to reduce their carbon footprint. A structured transition strategy connects emissions data with energy efficiency, renewable energy adoption, operational improvements, and measurable reduction targets.',
      },
    ],
  });

  const principlesContent = getBlockContent('core_principles', {
    eyebrow: 'CORE DECARBONIZATION PRINCIPLES',
    heading: 'Building Credible Pathways to a Low-Carbon Future.',
    items: defaultCriteriaCards,
  });

  const capabilitiesContent = getBlockContent('capabilities_bento', {
    eyebrow: 'OUR CAPABILITIES',
    heading: 'Practical Expertise for a Low-Carbon Business Future.',
    description: 'We support organizations in understanding their greenhouse gas emissions, identifying reduction opportunities, and translating climate commitments into structured decarbonization strategies.',
    row1_title: 'Corporate GHG Inventory & Assessment',
    row1_desc: 'Assess organizational greenhouse gas emissions across Scope 1, Scope 2, and applicable Scope 3 categories through structured data collection, emissions calculations, and hotspot identification.',
    row2_title: 'Net Zero Strategy & Target Planning',
    row2_desc: 'Develop practical climate strategies with defined reduction priorities, measurable milestones, relevant target-setting guidance, and long-term transition planning.',
    row3_title: 'Energy Transition & Emissions Reduction',
    row3_desc: 'Identify opportunities across energy efficiency, renewable energy adoption, operational improvements, and lower-carbon technologies to support emissions reduction.',
  });

  const atacamaContent = getBlockContent('atacama_campaign', {
    brand_text: 'LOW-CARBON TRANSITION',
    headline: 'Building a More Sustainable, Low-Carbon Tomorrow.',
    description: 'Supporting organizations in transforming climate commitments into practical actions through emissions assessment, strategic planning, and measurable decarbonization initiatives.',
    radar_tag1: 'Scope 1 & 2',
    radar_tag2: 'Scope 3 Value Chain',
    radar_tag3: 'Net Zero Strategy',
    caption_text: 'Supporting organizations in transforming climate commitments into practical actions.',
    cta_heading: 'Ready to Define Your Net Zero Journey?',
    cta_subtext: 'Start with a clear understanding of your emissions and discover practical pathways to achieve meaningful, measurable decarbonization progress.',
    view_projects_text: 'DISCUSS YOUR CLIMATE GOALS',
    learn_more_text: 'EXPLORE OUR SERVICES',
  });

  const faqContent = getBlockContent('faq', {
    eyebrow: 'FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Ready to quantify your corporate emissions or build an audit-grade net zero transition plan? Connect with our team.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_link: '/contact',
    faqs: defaultFaqs,
  });

  const ctaContent = getBlockContent('cta', {
    eyebrow: 'NET ZERO & DECARBONIZATION',
    heading: 'Ready to Define Your Net Zero Journey?',
    description: 'Start with a clear understanding of your emissions and discover practical pathways to achieve meaningful, measurable decarbonization progress.',
    primary_btn_text: 'DISCUSS YOUR CLIMATE GOALS',
    primary_btn_link: '/contact',
    secondary_btn_text: 'EXPLORE OUR SERVICES',
    secondary_btn_link: '/services',
    supporting_points: [
      'Accurate GHG Protocol Accounting',
      'Science-Aligned 1.5°C Trajectories',
      'Measurable Implementation Milestones',
    ],
    trust_cards: [
      {
        title: 'Boundary Definition',
        desc: 'Operational & Scope Setup',
      },
      {
        title: 'Emissions Inventory',
        desc: 'Scopes 1, 2 & 3 Calculations',
      },
      {
        title: 'Hotspot Analysis',
        desc: 'Priority Abatement Levers',
      },
      {
        title: 'Transition Roadmap',
        desc: 'Milestones & Performance KPIs',
      },
    ],
  });

  // BLOCK COMPONENT MAP FOR DYNAMIC CMS RENDERING
  const BLOCK_COMPONENT_MAP = {
    hero: (key) => {
      const headingText = heroContent.heading || 'Turning Climate Ambitions into Measurable Decarbonization Progress.';
      const highlight = heroContent.highlighted_heading || 'Decarbonization Progress.';
      const hasHighlight = highlight && headingText.includes(highlight);

      return (
        <DarkEcoPackagingHero
          key={key}
          breadcrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Services', path: '/services' },
            { label: 'Net Zero & Decarbonization' },
          ]}
          smallLabel={heroContent.small_label || heroContent.badge || 'NET ZERO & DECARBONIZATION'}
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
                    whiteSpace: 'nowrap',
                  }}
                >
                  {highlight}
                </span>
              </>
            ) : (
              headingText
            )
          }
          customDescription={heroContent.subheading || heroContent.description || 'Helping organizations measure emissions, identify reduction opportunities, and develop practical pathways toward low-carbon operations and long-term net-zero ambitions.'}
          badgeText={heroContent.badge_text || 'EVIDENCE-BASED DECARBONIZATION'}
          navTags={heroContent.nav_tags || [
            'GHG Emissions Assessment',
            'Net Zero Roadmaps',
            'Carbon Reduction Strategy',
          ]}
          customCards={heroContent.cards || defaultHeroCards}
        />
      );
    },

    approach: (key) => (
      <VerificationAuditLifecycleSection
        key={key}
        eyebrow={approachContent.eyebrow || approachContent.badge || 'OUR APPROACH'}
        heading={approachContent.heading || 'A Structured Pathway to Net Zero.'}
        description={approachContent.description || approachContent.subheading || 'Effective decarbonization starts with understanding organizational emissions, identifying reduction opportunities, and establishing a practical transition strategy. Our approach supports informed decisions through structured assessment and measurable action planning.'}
        steps={approachContent.steps || approachContent.items || defaultApproachSteps}
      />
    ),

    how_we_work: (key) => (
      <HowDoWeWorkSection
        key={key}
        heading={howWeWorkContent.heading || 'HOW WE BUILD YOUR NET ZERO ROADMAP'}
        steps={howWeWorkContent.steps || defaultHowWeWorkSteps}
        buttonText={howWeWorkContent.button_text || howWeWorkContent.cta_text || 'BUILD YOUR NET ZERO ROADMAP'}
        buttonLink={howWeWorkContent.button_link || howWeWorkContent.cta_url || '/contact'}
      />
    ),

    intro: (key) => (
      <OrangeWasteRightPlaceSection
        key={key}
        eyebrow={introContent.eyebrow || introContent.badge || 'CLIMATE TRANSITION STRATEGY'}
        heading={introContent.heading || 'Accelerating the Transition to a Low-Carbon Future.'}
        description={introContent.description || introContent.subheading || 'We help organizations understand their emissions profile, prioritize reduction opportunities, and develop practical decarbonization strategies aligned with their operational realities and climate ambitions.'}
        blocks={introContent.blocks || introContent.items || defaultAssessmentBlocks}
        buttonText={introContent.button_text || introContent.cta_text || 'EXPLORE DECARBONIZATION'}
        buttonLink={introContent.button_link || introContent.cta_url || '/about'}
        showPhone={introContent.show_phone !== undefined ? introContent.show_phone : true}
        trustText={introContent.trust_text || 'Aligned with applicable GHG accounting principles and relevant climate frameworks.'}
      />
    ),

    validation_vs_verification: (key) => {
      const cards = valVerContent.cards || [
        {
          badge: 'DEFINITION',
          title: 'What Is Net Zero?',
          desc: 'Net zero refers to achieving a balance between greenhouse gas emissions produced and greenhouse gas emissions removed from the atmosphere over a defined period. For organizations, this requires measuring emissions across relevant operational and value-chain activities, prioritizing deep emissions reductions, and addressing residual emissions in accordance with applicable standards and guidance.',
        },
        {
          badge: 'TRANSITION PLANNING',
          title: 'The Role of Decarbonization Planning',
          desc: 'Decarbonization planning helps organizations understand where emissions originate and identify practical opportunities to reduce their carbon footprint. A structured transition strategy connects emissions data with energy efficiency, renewable energy adoption, operational improvements, and measurable reduction targets.',
        },
      ];
      const card1 = cards[0] || {};
      const card2 = cards[1] || {};

      return (
        <section key={key} style={styles.section} id="understanding-net-zero">
          <div style={styles.container}>
            <div style={styles.sectionHeaderCenter}>
              <span style={styles.eyebrow}>{valVerContent.eyebrow || valVerContent.badge || 'NET ZERO INSIGHTS'}</span>
              <h2 style={styles.sectionTitle}>{valVerContent.heading || 'Understand Your Emissions. Plan Your Decarbonization Journey.'}</h2>
              <p style={styles.sectionSubtitle}>
                {valVerContent.description || valVerContent.subheading || 'A credible net-zero strategy begins with transparent emissions accounting, clear reduction priorities, and a practical understanding of the actions required to achieve long-term climate objectives.'}
              </p>
            </div>

            <div style={styles.twoCardsGrid}>
              {/* Card 1 */}
              <div style={styles.compareCard}>
                <div style={styles.cardHeaderBadge}>
                  <span style={styles.tagBadge}>{card1.badge || 'DEFINITION'}</span>
                </div>
                <h3 style={styles.cardHeading}>{card1.title || 'What Is Net Zero?'}</h3>
                <p style={styles.cardParagraph}>
                  {card1.desc || card1.description || 'Net zero refers to achieving a balance between greenhouse gas emissions produced and greenhouse gas emissions removed from the atmosphere over a defined period.'}
                </p>
              </div>

              {/* Card 2 */}
              <div style={styles.compareCard}>
                <div style={styles.cardHeaderBadge}>
                  <span style={{ ...styles.tagBadge, backgroundColor: '#D1E9B6', color: '#123D2B' }}>{card2.badge || 'TRANSITION PLANNING'}</span>
                </div>
                <h3 style={styles.cardHeading}>{card2.title || 'The Role of Decarbonization Planning'}</h3>
                <p style={styles.cardParagraph}>
                  {card2.desc || card2.description || 'Decarbonization planning helps organizations understand where emissions originate and identify practical opportunities to reduce their carbon footprint.'}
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
            <span style={styles.eyebrow}>{principlesContent.eyebrow || principlesContent.badge || 'CORE DECARBONIZATION PRINCIPLES'}</span>
            <h2 style={styles.sectionTitle}>{principlesContent.heading || 'Building Credible Pathways to a Low-Carbon Future.'}</h2>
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
        heading={capabilitiesContent.heading || 'Practical Expertise for a Low-Carbon Business Future.'}
        description={capabilitiesContent.description || capabilitiesContent.subheading || 'We support organizations in understanding their greenhouse gas emissions, identifying reduction opportunities, and translating climate commitments into structured decarbonization strategies.'}
        row1Title={capabilitiesContent.row1_title || 'Corporate GHG Inventory & Assessment'}
        row1Desc={capabilitiesContent.row1_desc || 'Assess organizational greenhouse gas emissions across Scope 1, Scope 2, and applicable Scope 3 categories through structured data collection, emissions calculations, and hotspot identification.'}
        row2Title={capabilitiesContent.row2_title || 'Net Zero Strategy & Target Planning'}
        row2Desc={capabilitiesContent.row2_desc || 'Develop practical climate strategies with defined reduction priorities, measurable milestones, relevant target-setting guidance, and long-term transition planning.'}
        row3Title={capabilitiesContent.row3_title || 'Energy Transition & Emissions Reduction'}
        row3Desc={capabilitiesContent.row3_desc || 'Identify opportunities across energy efficiency, renewable energy adoption, operational improvements, and lower-carbon technologies to support emissions reduction.'}
      />
    ),

    atacama_campaign: (key) => (
      <AtacamaClimateSection
        key={key}
        brandText={atacamaContent.brand_text || atacamaContent.eyebrow || 'LOW-CARBON TRANSITION'}
        headline={atacamaContent.headline || atacamaContent.heading || 'Building a More Sustainable, Low-Carbon Tomorrow.'}
        description={atacamaContent.description || atacamaContent.subheading || 'Supporting organizations in transforming climate commitments into practical actions through emissions assessment, strategic planning, and measurable decarbonization initiatives.'}
        radarTag1={atacamaContent.radar_tag1 || (atacamaContent.radar_tags && atacamaContent.radar_tags[0]) || 'Scope 1 & 2'}
        radarTag2={atacamaContent.radar_tag2 || (atacamaContent.radar_tags && atacamaContent.radar_tags[1]) || 'Scope 3 Value Chain'}
        radarTag3={atacamaContent.radar_tag3 || (atacamaContent.radar_tags && atacamaContent.radar_tags[2]) || 'Net Zero Strategy'}
        captionText={atacamaContent.caption_text || 'Supporting organizations in transforming climate commitments into practical actions.'}
        ctaHeading={atacamaContent.cta_heading || 'Ready to Define Your Net Zero Journey?'}
        ctaSubtext={atacamaContent.cta_subtext || 'Start with a clear understanding of your emissions and discover practical pathways to achieve meaningful, measurable decarbonization progress.'}
        viewProjectsText={atacamaContent.view_projects_text || atacamaContent.cta_text || 'DISCUSS YOUR CLIMATE GOALS'}
        learnMoreText={atacamaContent.learn_more_text || atacamaContent.secondary_cta_text || 'EXPLORE OUR SERVICES'}
      />
    ),

    faq: (key) => (
      <HomeFAQSection
        key={key}
        eyebrow={faqContent.eyebrow || faqContent.badge || 'FAQS'}
        mainHeading={<>{faqContent.heading || 'Frequently Asked Questions'}</>}
        callCardTitle={faqContent.call_card_title || 'Discuss Your Project'}
        callCardSub={faqContent.call_card_sub || 'Ready to quantify your corporate emissions or build an audit-grade net zero transition plan? Connect with our team.'}
        callCardBtnText={faqContent.call_card_btn_text || 'Contact Our Team'}
        callCardBtnLink={faqContent.call_card_btn_link || '/contact'}
        faqs={faqContent.faqs || defaultFaqs}
      />
    ),

    cta: (key) => (
      <EarthoodFinalCTA
        key={key}
        eyebrow={ctaContent.eyebrow || ctaContent.badge || 'NET ZERO & DECARBONIZATION'}
        heading={ctaContent.heading || 'Ready to Define Your Net Zero Journey?'}
        description={ctaContent.description || ctaContent.subheading || 'Start with a clear understanding of your emissions and discover practical pathways to achieve meaningful, measurable decarbonization progress.'}
        primaryBtnText={ctaContent.primary_btn_text || ctaContent.cta_text || 'DISCUSS YOUR CLIMATE GOALS'}
        primaryBtnLink={ctaContent.primary_btn_link || ctaContent.cta_url || '/contact'}
        secondaryBtnText={ctaContent.secondary_btn_text || ctaContent.secondary_cta_text || 'EXPLORE OUR SERVICES'}
        secondaryBtnLink={ctaContent.secondary_btn_link || ctaContent.secondary_cta_url || '/services'}
        supportingPoints={ctaContent.supporting_points || [
          'Accurate GHG Protocol Accounting',
          'Science-Aligned 1.5°C Trajectories',
          'Measurable Implementation Milestones',
        ]}
        trustCards={ctaContent.trust_cards || [
          {
            title: 'Boundary Definition',
            desc: 'Operational & Scope Setup',
          },
          {
            title: 'Emissions Inventory',
            desc: 'Scopes 1, 2 & 3 Calculations',
          },
          {
            title: 'Hotspot Analysis',
            desc: 'Priority Abatement Levers',
          },
          {
            title: 'Transition Roadmap',
            desc: 'Milestones & Performance KPIs',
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
