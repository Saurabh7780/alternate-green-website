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
  FileSearch,
  AlertTriangle,
} from 'lucide-react';

export default function ServiceDueDiligencePage() {
  const { blocks, getBlockContent } = usePageContent('environmental-due-diligence');

  useEffect(() => {
    document.title = 'Environmental Services & Due Diligence | Alternate Green';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Supporting organizations with structured environmental assessments, documentation reviews, risk identification, and sustainability-focused due diligence.'
      );
    }
  }, []);

  // DEFAULT HERO CARDS
  const defaultHeroCards = [
    {
      title: 'Site Contamination',
      subtitle: 'Phase I & II ESAs',
      badge: 'Contamination',
      image: '/images/forest_aerial_road.jpg',
    },
    {
      title: 'EHS Compliance',
      subtitle: 'Permits & Regulatory Standards',
      badge: 'Compliance',
      image: '/images/wind_turbines_landscape.jpg',
    },
    {
      title: 'Physical Climate Risk',
      subtitle: 'Flood & Heat Vulnerability',
      badge: 'Resilience',
      image: '/images/solar_wind_island.jpg',
    },
    {
      title: 'IFC Performance',
      subtitle: 'Social Safeguards & Equator',
      badge: 'Governance',
      image: '/images/eco_ghg_emissions.jpg',
    },
  ];

  // SECTION 2 — APPROACH ICONS & DEFAULTS: 6 CARDS
  const approachIcons = [
    (color) => <Search size={20} color={color} strokeWidth={2.2} />,
    (color) => <FileText size={20} color={color} strokeWidth={2.2} />,
    (color) => <FileSearch size={20} color={color} strokeWidth={2.2} />,
    (color) => <AlertTriangle size={20} color={color} strokeWidth={2.2} />,
    (color) => <CheckCircle size={20} color={color} strokeWidth={2.2} />,
    (color) => <FileCheck2 size={20} color={color} strokeWidth={2.2} />,
  ];

  const defaultApproachSteps = [
    {
      num: '01',
      badge: 'Phase 01',
      title: 'Project & Site Understanding',
      desc: 'We define the physical site boundaries, operational context, historical activities, and target transaction requirements.',
      icon: (color) => <Search size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '02',
      badge: 'Phase 02',
      title: 'Regulatory & Permit Screening',
      desc: 'We review consent-to-operate permits, effluent discharge limits, air emissions approvals, and hazardous waste registries.',
      icon: (color) => <FileText size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '03',
      badge: 'Phase 03',
      title: 'On-Site Technical Inspection',
      desc: 'We conduct physical walk-throughs to inspect chemical storage, spill containment, wastewater treatment, and potential soil concerns.',
      icon: (color) => <FileSearch size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '04',
      badge: 'Phase 04',
      title: 'Environmental Risk Evaluation',
      desc: 'We identify potential historical liabilities, contamination indicators, off-site migration vectors, and remediation exposures.',
      icon: (color) => <AlertTriangle size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '05',
      badge: 'Phase 05',
      title: 'Climate Vulnerability Screening',
      desc: 'We model physical asset climate exposure to 100-year flood levels, severe heat stress, sea-level rise, and water scarcity.',
      icon: (color) => <CheckCircle size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '06',
      badge: 'Phase 06',
      title: 'Diligence Report & CAPEX Action',
      desc: 'We deliver structured findings, financial liability estimates, and prioritized corrective action plans (CAP).',
      icon: (color) => <FileCheck2 size={20} color={color} strokeWidth={2.2} />,
    },
  ];

  // SECTION 3 — HOW DO WE WORK: 4 STEPS
  const defaultStepImages = [
    { image: '/showcase/s1-collab-docs.jpg', fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80', alt: 'Scope definition and regulatory scoping handshake' },
    { image: '/showcase/s1-laptop-data.jpg', fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80', alt: 'Document examination and environmental permit audit' },
    { image: '/showcase/s2-tech-assessment.jpg', fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80', alt: 'Site risk assessment and engineering analysis' },
    { image: '/images/wind_turbines_landscape.jpg', fallback: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80', alt: 'Due diligence report delivery and risk advisory' },
  ];

  const defaultHowWeWorkSteps = [
    {
      num: 1,
      title: 'Define the Scope',
      desc: 'Establish site boundaries, operational parameters, corporate transaction timelines, and target diligence scopes.',
      image: '/showcase/s1-collab-docs.jpg',
      fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80',
      alt: 'Scope definition and regulatory scoping handshake',
    },
    {
      num: 2,
      title: 'Review Available Evidence',
      desc: 'Examine environmental permits, compliance audit reports, discharge logs, chemical registers, and legal records.',
      image: '/showcase/s1-laptop-data.jpg',
      fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
      alt: 'Document examination and environmental permit audit',
    },
    {
      num: 3,
      title: 'Assess Risk & Liabilities',
      desc: 'Evaluate operational compliance gaps, historical soil contamination liabilities, and physical climate hazards.',
      image: '/showcase/s2-tech-assessment.jpg',
      fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80',
      alt: 'Site risk assessment and engineering analysis',
    },
    {
      num: 4,
      title: 'Report Findings & CAP',
      desc: 'Communicate executive summaries, quantified remediation estimates, corrective action plans, and transaction recommendations.',
      image: '/images/wind_turbines_landscape.jpg',
      fallback: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80',
      alt: 'Due diligence report delivery and risk advisory',
    },
  ];

  // SECTION 4 — TECHNICAL ASSESSMENT HIGHLIGHT: 3 BLOCKS
  const defaultAssessmentBlocks = [
    {
      num: '01',
      title: 'Phase I & II ESAs',
      desc: 'Soil, groundwater & historical contamination liability auditing.',
    },
    {
      num: '02',
      title: 'EHS Compliance',
      desc: 'Benchmarking operational facilities against statutory environmental permits.',
    },
    {
      num: '03',
      title: 'Climate Risk Screening',
      desc: 'Physical flood, heat stress & transition risk assessment for asset portfolios.',
    },
  ];

  // SECTION 6 — CORE ASSESSMENT CRITERIA: 4 CARDS
  const defaultCriteriaCards = [
    {
      num: '01',
      title: 'Land & Soil Quality',
      desc: 'Identifying underground storage tank leaks, chemical spill histories, hazardous waste dumping, and legacy soil contamination liabilities.',
    },
    {
      num: '02',
      title: 'Water & Effluent Management',
      desc: 'Reviewing groundwater extraction licenses, Zero Liquid Discharge (ZLD) plant operations, wastewater treatment compliance, and aquifer protection.',
    },
    {
      num: '03',
      title: 'Air Emissions & Statutory Permits',
      desc: 'Evaluating continuous emission monitoring systems (CEMS), stack heights, boiler scrubber performance, and statutory air consent renewals.',
    },
    {
      num: '04',
      title: 'Hazardous Waste & Circularity',
      desc: 'Auditing hazardous waste manifests, authorized disposal facility agreements, e-waste handling protocols, and material circularity programs.',
    },
  ];

  // SECTION 9 — FAQS: 6 ITEMS
  const defaultFaqs = [
    {
      q: 'What is environmental due diligence (EDD)?',
      a: 'Environmental due diligence is an independent, systematic evaluation of an asset’s historical and operational environmental conditions, uncovering hidden liabilities, regulatory non-compliance, and contamination risks prior to commercial transactions.',
    },
    {
      q: 'When is environmental due diligence required?',
      a: 'It is essential before commercial mergers and acquisitions (M&A), real estate acquisitions, corporate divestitures, project finance underwriting, and major industrial expansions.',
    },
    {
      q: 'What is the difference between a Phase I and Phase II ESA?',
      a: 'A Phase I ESA is non-intrusive, involving historical records review, site reconnaissance, and regulatory interviews. A Phase II ESA involves intrusive sampling and laboratory analysis of soil, groundwater, and vapor to confirm contamination.',
    },
    {
      q: 'What documentation is typically required for an EDD assessment?',
      a: 'Consents to Establish and Operate (CTE/CTO), hazardous waste manifests, groundwater extraction permits, environmental monitoring records, historical aerial photographs, and architectural site layout plans.',
    },
    {
      q: 'Does an assessment guarantee regulatory compliance?',
      a: 'An assessment provides an independent technical finding within its agreed scope and available evidence, detailing potential exposures and corrective actions to help manage commercial transaction risks.',
    },
    {
      q: 'Can the scope of environmental due diligence be customized?',
      a: 'Yes. Our assessments are customized according to industrial sector complexity, jurisdictional statutes, client transaction timelines, and international standards such as ASTM E1527-21 and IFC Performance Standards.',
    },
  ];

  // Extract dynamic CMS blocks content with defaults
  const heroContent = getBlockContent('hero', {
    small_label: 'ENVIRONMENTAL ASSESSMENT & DUE DILIGENCE',
    badge: 'ENVIRONMENTAL ASSESSMENT & DUE DILIGENCE',
    heading: 'Understand Environmental Risks Before Critical Decisions.',
    highlighted_heading: 'Before Critical Decisions.',
    subheading: 'Supporting organizations with structured environmental assessments, documentation reviews, risk identification, and sustainability-focused due diligence.',
    badge_text: 'TRANSACTIONAL & COMPLIANCE DILIGENCE',
    nav_tags: ['Phase I & II ESA', 'EHS Compliance Auditing', 'Climate Risk Screening'],
    cards: defaultHeroCards,
  });

  const approachContent = getBlockContent('approach', {
    eyebrow: 'OUR ASSESSMENT APPROACH',
    badge: 'OUR ASSESSMENT APPROACH',
    heading: 'A Structured Pathway for Environmental Due Diligence.',
    description: 'Each engagement is tailored to the project, location, available documentation, applicable requirements, and assessment objectives.',
    steps: defaultApproachSteps,
  });

  const howWeWorkContent = getBlockContent('how_we_work', {
    heading: 'A Systematic Process for Better Environmental Decisions',
    button_text: 'DISCUSS AN ASSESSMENT',
    button_link: '/contact',
    steps: defaultHowWeWorkSteps,
  });

  const introContent = getBlockContent('intro', {
    eyebrow: 'ENVIRONMENTAL ASSURANCE',
    heading: 'Rigorous Technical Audits Safeguarding Critical Assets',
    description: 'Rigorous technical assessments and regulatory compliance evaluations to safeguard investments, infrastructure, and ecological integrity.',
    button_text: 'EXPLORE OUR APPROACH',
    button_link: '/about',
    show_phone: true,
    blocks: defaultAssessmentBlocks,
  });

  const valVerContent = getBlockContent('validation_vs_verification', {
    eyebrow: 'ENVIRONMENTAL RESPONSIBILITY',
    heading: 'Making Environmental Decisions with Better Information.',
    description: 'Environmental due diligence helps organizations understand relevant environmental conditions, potential liabilities, and compliance-related considerations before making important operational or investment decisions.',
    cards: [
      {
        badge: 'Operational Focus',
        title: 'Environmental Site Assessment (ESA)',
        desc: 'Evaluate operational environmental conditions, resource utilization, pollution control equipment, and site-level compliance to identify environmental liabilities and regulatory remediation exposures.',
      },
      {
        badge: 'Transaction Focus',
        title: 'Transactional Due Diligence & M&A',
        desc: 'Support structured mergers, acquisitions, and asset investments by examining permit histories, historical contamination risks, and capital remediation requirements before closing transactions.',
      },
    ],
  });

  const principlesContent = getBlockContent('core_principles', {
    eyebrow: 'ASSESSMENT SCOPES',
    heading: 'Four Core Dimensions of Environmental Risk Screening.',
    items: defaultCriteriaCards,
  });

  const capabilitiesContent = getBlockContent('capabilities_bento', {
    eyebrow: 'OUR CAPABILITIES',
    heading: 'Supporting Responsible Decisions Across Diverse Sectors.',
    description: 'Applied environmental diligence tailored to asset profiles, manufacturing facilities, and corporate transactions.',
    row1_title: 'Industrial Facilities & Chemical Plants',
    row1_desc: 'Operational environmental documentation reviews, chemical storage audits, and statutory discharge compliance verification.',
    row2_title: 'Infrastructure Assets & Commercial Real Estate',
    row2_desc: 'Site contamination screenings, ecological sensitivities, groundwater quality baseline modeling, and flood resilience.',
    row3_title: 'Corporate Mergers, Acquisitions & Financing',
    row3_desc: 'Pre-acquisition diligence, Equator Principles benchmarking, and quantified remediation cost modeling for investors.',
  });

  const atacamaContent = getBlockContent('atacama_campaign', {
    brand_text: 'DILIGENCE SOLUTIONS',
    headline: 'Safeguarding Capital and Preserving Natural Capital.',
    description: 'Providing independent technical clarity to minimize regulatory penalties, remediation liabilities, and reputational exposure.',
    radar_tag1: 'Phase I ESA',
    radar_tag2: 'EHS Compliance',
    radar_tag3: 'IFC Safeguards',
    caption_text: 'Environmental due diligence, Phase I & II ESAs, regulatory compliance & climate resilience screening.',
    cta_heading: 'Planning an Acquisition or Capital Decision?',
    cta_subtext: 'Discover how structured environmental due diligence safeguards transaction value and informs risk management.',
    view_projects_text: 'VIEW PROJECTS',
    learn_more_text: 'LEARN MORE',
  });

  const faqContent = getBlockContent('faq', {
    eyebrow: 'FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Discuss your environmental assessment or due diligence requirements with our multidisciplinary team of engineers and scientists.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_link: '/contact',
    faqs: defaultFaqs,
  });

  const ctaContent = getBlockContent('cta', {
    eyebrow: 'ENVIRONMENTAL SERVICES & DUE DILIGENCE',
    heading: 'Make Your Next Environmental Decision with Confidence.',
    description: 'Discuss your environmental assessment or due diligence requirements with our team and ensure audit-grade clarity before transaction execution.',
    primary_btn_text: 'DISCUSS AN ASSESSMENT',
    primary_btn_link: '/contact',
    secondary_btn_text: 'EXPLORE OUR SERVICES',
    secondary_btn_link: '/services',
    supportingPoints: [
      'ASTM & Regulatory Compliant Protocols',
      'Quantified Financial Liability Modeling',
      'Rapid Desk & Field Turnaround',
    ],
    trust_cards: [
      {
        title: 'Scope Definition',
        desc: 'Site & Transaction Boundaries',
      },
      {
        title: 'Permit Screening',
        desc: 'Regulatory Compliance Audit',
      },
      {
        title: 'On-Site Inspection',
        desc: 'Contamination Risk Screening',
      },
      {
        title: 'Executive Reporting',
        desc: 'Findings & Action Plans',
      },
    ],
  });

  // BLOCK COMPONENT MAP FOR DYNAMIC CMS RENDERING
  const BLOCK_COMPONENT_MAP = {
    hero: (key) => {
      const headingText = heroContent.heading || 'Understand Environmental Risks Before Critical Decisions.';
      const highlight = heroContent.highlighted_heading || 'Before Critical Decisions.';
      const hasHighlight = highlight && headingText.includes(highlight);

      return (
        <DarkEcoPackagingHero
          key={key}
          breadcrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Services', path: '/services' },
            { label: 'Environmental Due Diligence' },
          ]}
          smallLabel={heroContent.small_label || heroContent.badge || 'ENVIRONMENTAL ASSESSMENT & DUE DILIGENCE'}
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
          badgeText={heroContent.badge_text || 'TRANSACTIONAL & COMPLIANCE DILIGENCE'}
          navTags={heroContent.nav_tags || ['Phase I & II ESA', 'EHS Compliance Auditing', 'Climate Risk Screening']}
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
          eyebrow={approachContent.eyebrow || approachContent.badge || 'OUR ASSESSMENT APPROACH'}
          heading={approachContent.heading || 'A Structured Pathway for Environmental Due Diligence.'}
          description={approachContent.description || 'Each engagement is tailored to the project, location, available documentation, applicable requirements, and assessment objectives.'}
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
          heading={howWeWorkContent.heading || 'A Systematic Process for Better Environmental Decisions'}
          steps={steps}
          buttonText={howWeWorkContent.button_text || 'DISCUSS AN ASSESSMENT'}
          buttonLink={howWeWorkContent.button_link || '/contact'}
        />
      );
    },

    intro: (key) => (
      <OrangeWasteRightPlaceSection
        key={key}
        eyebrow={introContent.eyebrow || 'ENVIRONMENTAL ASSURANCE'}
        heading={introContent.heading || 'Rigorous Technical Audits Safeguarding Critical Assets'}
        description={introContent.description || 'Rigorous technical assessments and regulatory compliance evaluations to safeguard investments, infrastructure, and ecological integrity.'}
        blocks={introContent.blocks || defaultAssessmentBlocks}
        buttonText={introContent.button_text || 'EXPLORE OUR APPROACH'}
        buttonLink={introContent.button_link || '/about'}
        showPhone={introContent.show_phone !== false}
      />
    ),

    validation_vs_verification: (key) => {
      const cards = valVerContent.cards || [
        {
          badge: 'Operational Focus',
          title: 'Environmental Site Assessment (ESA)',
          desc: 'Evaluate operational environmental conditions, resource utilization, pollution control equipment, and site-level compliance to identify environmental liabilities and regulatory remediation exposures.',
        },
        {
          badge: 'Transaction Focus',
          title: 'Transactional Due Diligence & M&A',
          desc: 'Support structured mergers, acquisitions, and asset investments by examining permit histories, historical contamination risks, and capital remediation requirements before closing transactions.',
        },
      ];

      return (
        <section key={key} style={styles.section} id="understanding-due-diligence">
          <div style={styles.container}>
            <div style={styles.sectionHeaderCenter}>
              <span style={styles.eyebrow}>{valVerContent.eyebrow || 'ENVIRONMENTAL RESPONSIBILITY'}</span>
              <h2 style={styles.sectionTitle}>{valVerContent.heading || 'Making Environmental Decisions with Better Information.'}</h2>
              <p style={styles.sectionSubtitle}>
                {valVerContent.description ||
                  'Environmental due diligence helps organizations understand relevant environmental conditions, potential liabilities, and compliance-related considerations before making important operational or investment decisions.'}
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
              <span style={styles.eyebrow}>{principlesContent.eyebrow || 'ASSESSMENT SCOPES'}</span>
              <h2 style={styles.sectionTitle}>
                {principlesContent.heading || 'Four Core Dimensions of Environmental Risk Screening.'}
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
        heading={capabilitiesContent.heading || 'Supporting Responsible Decisions Across Diverse Sectors.'}
        description={capabilitiesContent.description || 'Applied environmental diligence tailored to asset profiles, manufacturing facilities, and corporate transactions.'}
        row1Title={capabilitiesContent.row1_title || capabilitiesContent.row1Title || 'Industrial Facilities & Chemical Plants'}
        row1Desc={capabilitiesContent.row1_desc || capabilitiesContent.row1Desc || 'Operational environmental documentation reviews, chemical storage audits, and statutory discharge compliance verification.'}
        row2Title={capabilitiesContent.row2_title || capabilitiesContent.row2Title || 'Infrastructure Assets & Commercial Real Estate'}
        row2Desc={capabilitiesContent.row2_desc || capabilitiesContent.row2Desc || 'Site contamination screenings, ecological sensitivities, groundwater quality baseline modeling, and flood resilience.'}
        row3Title={capabilitiesContent.row3_title || capabilitiesContent.row3Title || 'Corporate Mergers, Acquisitions & Financing'}
        row3Desc={capabilitiesContent.row3_desc || capabilitiesContent.row3Desc || 'Pre-acquisition diligence, Equator Principles benchmarking, and quantified remediation cost modeling for investors.'}
      />
    ),

    atacama_campaign: (key) => (
      <AtacamaClimateSection
        key={key}
        brandText={atacamaContent.brand_text || atacamaContent.brandText || 'DILIGENCE SOLUTIONS'}
        headline={atacamaContent.headline || 'Safeguarding Capital and Preserving Natural Capital.'}
        description={atacamaContent.description || 'Providing independent technical clarity to minimize regulatory penalties, remediation liabilities, and reputational exposure.'}
        radarTag1={atacamaContent.radar_tag1 || atacamaContent.radarTag1 || 'Phase I ESA'}
        radarTag2={atacamaContent.radar_tag2 || atacamaContent.radarTag2 || 'EHS Compliance'}
        radarTag3={atacamaContent.radar_tag3 || atacamaContent.radarTag3 || 'IFC Safeguards'}
        captionText={atacamaContent.caption_text || atacamaContent.captionText || 'Environmental due diligence, Phase I & II ESAs, regulatory compliance & climate resilience screening.'}
        ctaHeading={atacamaContent.cta_heading || atacamaContent.ctaHeading || 'Planning an Acquisition or Capital Decision?'}
        ctaSubtext={atacamaContent.cta_subtext || atacamaContent.ctaSubtext || 'Discover how structured environmental due diligence safeguards transaction value and informs risk management.'}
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
        callCardSub={faqContent.call_card_sub || 'Discuss your environmental assessment or due diligence requirements with our multidisciplinary team of engineers and scientists.'}
        callCardBtnText={faqContent.call_card_btn_text || 'Contact Our Team'}
        callCardBtnLink={faqContent.call_card_btn_link || '/contact'}
        faqs={faqContent.faqs || defaultFaqs}
      />
    ),

    cta: (key) => (
      <EarthoodFinalCTA
        key={key}
        eyebrow={ctaContent.eyebrow || 'ENVIRONMENTAL SERVICES & DUE DILIGENCE'}
        heading={ctaContent.heading || 'Make Your Next Environmental Decision with Confidence.'}
        description={ctaContent.description || 'Discuss your environmental assessment or due diligence requirements with our team and ensure audit-grade clarity before transaction execution.'}
        primaryBtnText={ctaContent.primary_btn_text || 'DISCUSS AN ASSESSMENT'}
        primaryBtnLink={ctaContent.primary_btn_link || '/contact'}
        secondaryBtnText={ctaContent.secondary_btn_text || 'EXPLORE OUR SERVICES'}
        secondaryBtnLink={ctaContent.secondary_btn_link || '/services'}
        supportingPoints={
          ctaContent.supportingPoints || [
            'ASTM & Regulatory Compliant Protocols',
            'Quantified Financial Liability Modeling',
            'Rapid Desk & Field Turnaround',
          ]
        }
        trustCards={
          ctaContent.trust_cards || [
            {
              title: 'Scope Definition',
              desc: 'Site & Transaction Boundaries',
            },
            {
              title: 'Permit Screening',
              desc: 'Regulatory Compliance Audit',
            },
            {
              title: 'On-Site Inspection',
              desc: 'Contamination Risk Screening',
            },
            {
              title: 'Executive Reporting',
              desc: 'Findings & Action Plans',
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
