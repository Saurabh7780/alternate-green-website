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
  Coins,
  Globe,
} from 'lucide-react';

export default function ServiceCarbonCreditsPage() {
  const { blocks, getBlockContent } = usePageContent('carbon-credits');

  useEffect(() => {
    document.title = 'Carbon Credits & Climate Projects | Alternate Green';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore carbon project opportunities through methodology assessment, project development guidance, carbon market understanding, and technical advisory.'
      );
    }
  }, []);

  // DEFAULT HERO CARDS
  const defaultHeroCards = [
    {
      title: 'Market Integrity',
      subtitle: 'Methodologies & Baselines',
      badge: 'Standards',
      image: '/images/wind_turbines_landscape.jpg',
    },
    {
      title: 'Nature-Based Removals',
      subtitle: 'Forestry & ARR Carbon',
      badge: 'Permanence',
      image: '/images/forest_aerial_road.jpg',
    },
    {
      title: 'Clean Energy Credits',
      subtitle: 'Renewables & Methane',
      badge: 'Quantification',
      image: '/images/solar_wind_island.jpg',
    },
    {
      title: 'Registry Assurance',
      subtitle: 'Issuance & Article 6',
      badge: 'Compliance',
      image: '/images/eco_ghg_emissions.jpg',
    },
  ];

  // SECTION 2 — APPROACH ICONS & DEFAULTS: 6 CARDS
  const approachIcons = [
    (color) => <Search size={20} color={color} strokeWidth={2.2} />,
    (color) => <FileText size={20} color={color} strokeWidth={2.2} />,
    (color) => <BarChart3 size={20} color={color} strokeWidth={2.2} />,
    (color) => <Layers size={20} color={color} strokeWidth={2.2} />,
    (color) => <CheckCircle size={20} color={color} strokeWidth={2.2} />,
    (color) => <FileCheck2 size={20} color={color} strokeWidth={2.2} />,
  ];

  const defaultApproachSteps = [
    {
      num: '01',
      badge: 'Phase 01',
      title: 'Project Screening',
      desc: 'We examine project activities, geographic boundaries, eligibility criteria, and available baseline documentation.',
      icon: (color) => <Search size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '02',
      badge: 'Phase 02',
      title: 'Methodology Fit',
      desc: 'We evaluate applicable carbon methodologies, baseline assumptions, and sectoral scopes across global registries.',
      icon: (color) => <FileText size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '03',
      badge: 'Phase 03',
      title: 'Additionality Rigor',
      desc: 'We verify whether emission reductions or removals exceed business-as-usual through regulatory and investment tests.',
      icon: (color) => <BarChart3 size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '04',
      badge: 'Phase 04',
      title: 'Permanence & Risk Buffers',
      desc: 'We assess reversal risks, permanence buffers, and leakage mitigation mechanisms outside project boundaries.',
      icon: (color) => <Layers size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '05',
      badge: 'Phase 05',
      title: 'Monitoring & Traceability',
      desc: 'We audit measurement procedures, meter calibration, digital data trails, and GHG quantification calculations.',
      icon: (color) => <CheckCircle size={20} color={color} strokeWidth={2.2} />,
    },
    {
      num: '06',
      badge: 'Phase 06',
      title: 'Registry & Issuance',
      desc: 'We align project documentation with international registry requirements for smooth validation and credit issuance.',
      icon: (color) => <FileCheck2 size={20} color={color} strokeWidth={2.2} />,
    },
  ];

  // SECTION 3 — HOW DO WE WORK: 4 STEPS
  const defaultStepImages = [
    { image: '/showcase/s1-collab-docs.jpg', fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80', alt: 'Project Screening and Concept Review' },
    { image: '/showcase/s1-laptop-data.jpg', fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80', alt: 'Methodology Assessment and Baseline Selection' },
    { image: '/showcase/s2-tech-assessment.jpg', fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80', alt: 'Technical Review and Evidence Verification' },
    { image: '/images/wind_turbines_landscape.jpg', fallback: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80', alt: 'Registry Guidance and Credit Issuance' },
  ];

  const defaultHowWeWorkSteps = [
    {
      num: 1,
      title: 'Project Screening',
      desc: 'Understand project activities, location, objectives, potential eligibility, and available documentation.',
      image: '/showcase/s1-collab-docs.jpg',
      fallback: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80',
      alt: 'Project Screening and Concept Review',
    },
    {
      num: 2,
      title: 'Methodology Assessment',
      desc: 'Explore potentially applicable methodologies, baseline assumptions, and standard-specific programme requirements.',
      image: '/showcase/s1-laptop-data.jpg',
      fallback: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
      alt: 'Methodology Assessment and Baseline Selection',
    },
    {
      num: 3,
      title: 'Technical Review',
      desc: 'Support the rigorous organization of project information, monitoring plans, and technical documentation.',
      image: '/showcase/s2-tech-assessment.jpg',
      fallback: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80',
      alt: 'Technical Review and Evidence Verification',
    },
    {
      num: 4,
      title: 'Registry & Market Guidance',
      desc: 'Discuss applicable registry procedures, project milestones, and relevant carbon market issuance considerations.',
      image: '/images/wind_turbines_landscape.jpg',
      fallback: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80',
      alt: 'Registry Guidance and Credit Issuance',
    },
  ];

  // SECTION 4 — TECHNICAL ASSESSMENT HIGHLIGHT: 3 BLOCKS
  const defaultAssessmentBlocks = [
    {
      num: '01',
      title: 'Additionality & Baselines',
      desc: 'Rigorous proof that climate benefits exceed business-as-usual scenarios.',
    },
    {
      num: '02',
      title: 'Permanence & Buffers',
      desc: 'Safeguarding durable carbon removals and reversal insurance pools.',
    },
    {
      num: '03',
      title: 'Registry Alignment',
      desc: 'Seamless adherence to Verra, Gold Standard, GCC, and Article 6 standards.',
    },
  ];

  // SECTION 6 — CORE ASSESSMENT CRITERIA: 4 CARDS
  const defaultCriteriaCards = [
    {
      num: '01',
      title: 'Additionality Verification',
      desc: 'Confirming that greenhouse gas reductions would not have occurred under a business-as-usual scenario without the catalyst of carbon finance.',
    },
    {
      num: '02',
      title: 'Permanence & Reversal Risk',
      desc: 'Evaluating buffer pool contributions and risk mitigation mechanisms, especially crucial for forestry and nature-based removals.',
    },
    {
      num: '03',
      title: 'Leakage & Boundary Auditing',
      desc: 'Ensuring that carbon reduction inside the project boundary does not inadvertently displace emissions outside the accounting area.',
    },
    {
      num: '04',
      title: 'Article 6 & Corresponding Adjustments',
      desc: 'Navigating national registry authorization to ensure carbon credits are recognized without double counting across Nationally Determined Contributions.',
    },
  ];

  // SECTION 9 — FAQS: 6 ITEMS
  const defaultFaqs = [
    {
      q: 'What is a carbon credit?',
      a: 'A carbon credit generally represents one metric tonne of carbon dioxide equivalent (tCO2e) reduced or permanently removed from the atmosphere under an applicable carbon program.',
    },
    {
      q: 'How are carbon credits generated?',
      a: 'Eligible project activities are developed under an approved methodology, monitored consistently, audited independently, and processed according to programme and registry requirements.',
    },
    {
      q: 'What is a carbon registry?',
      a: 'A carbon registry maintains public records of validated carbon projects, issued credits, unique serial numbers, ownership transfers, and retirements under its specific standards.',
    },
    {
      q: 'Can every environmental project generate carbon credits?',
      a: 'No. Projects must meet strict eligibility, methodology applicability, baseline additionality, monitoring, and programme-specific criteria to qualify for credit issuance.',
    },
    {
      q: 'What is the difference between voluntary and compliance carbon markets?',
      a: 'Voluntary markets involve credit purchases and claims outside mandatory legal obligations, whereas compliance markets operate under legally binding regulatory frameworks or cap-and-trade systems.',
    },
    {
      q: 'How can a project developer get started?',
      a: 'Share your project location, activity type, available documentation, and operational timeline so our team can evaluate potential methodology pathways and assessment requirements.',
    },
  ];

  // Extract dynamic CMS blocks content with defaults
  const heroContent = getBlockContent('hero', {
    small_label: 'CARBON CREDITS & CLIMATE PROJECTS',
    badge: 'CARBON CREDITS & CLIMATE PROJECTS',
    heading: 'Understand Carbon Markets. Develop Credible Projects.',
    highlighted_heading: 'Develop Credible Projects.',
    subheading: 'Independent technical guidance through carbon credit generation, methodology selection, additionality assessment, and international registry issuance.',
    badge_text: 'HIGH-INTEGRITY CARBON ADVISORY',
    nav_tags: ['Carbon Markets', 'Project Development', 'Registry Requirements'],
    cards: defaultHeroCards,
  });

  const approachContent = getBlockContent('approach', {
    eyebrow: 'OUR APPROACH',
    badge: 'OUR APPROACH',
    heading: 'A Structured Pathway for High-Integrity Carbon Projects.',
    description: 'Every carbon project requires a clear understanding of its objectives, applicable methodology, supporting evidence, and monitoring requirements. Our approach focuses on technical consistency, transparent evaluation, and reliable assessment.',
    steps: defaultApproachSteps,
  });

  const howWeWorkContent = getBlockContent('how_we_work', {
    heading: 'HOW OUR CARBON PROJECT ADVISORY WORKS',
    button_text: 'DISCUSS YOUR PROJECT',
    button_link: '/contact',
    steps: defaultHowWeWorkSteps,
  });

  const introContent = getBlockContent('intro', {
    eyebrow: 'CARBON MARKET INTEGRITY',
    heading: 'Safeguarding Environmental & Economic Value',
    description: 'Carbon credits derive their legitimacy and value entirely from third-party audit rigor. We ensure that claimed emissions reductions are accurately monitored, scientifically conservative, and free from exaggeration.',
    button_text: 'EXPLORE OUR APPROACH',
    button_link: '/about',
    show_phone: true,
    blocks: defaultAssessmentBlocks,
  });

  const valVerContent = getBlockContent('validation_vs_verification', {
    eyebrow: 'MARKET & TECHNICAL INSIGHT',
    heading: 'Understand Carbon Credits with Greater Clarity.',
    description: 'Carbon markets provide mechanisms through which eligible emission reductions and removals may be quantified and represented as carbon credits. Understanding methodologies and registry procedures is essential for responsible participation.',
    cards: [
      {
        badge: 'Definition',
        title: 'What is a Carbon Credit?',
        desc: 'One carbon credit represents the verifiable reduction or permanent removal of one metric ton of carbon dioxide equivalent (tCO2e) from the atmosphere. Organizations must first measure and aggressively abate internal Scope 1, 2, and 3 emissions before utilizing credits to neutralize residual emissions.',
      },
      {
        badge: 'Verification Rigor',
        title: 'Role of Independent Auditing',
        desc: 'Carbon credits derive their legitimacy and market value entirely from rigorous third-party auditing. Alternate Green provides independent technical assessment to ensure reported emission reductions are accurately monitored, scientifically conservative, and backed by traceable documentation.',
      },
    ],
  });

  const principlesContent = getBlockContent('core_principles', {
    eyebrow: 'CORE ASSESSMENT CRITERIA',
    heading: 'Key Principles Behind Credible Carbon Credits.',
    items: defaultCriteriaCards,
  });

  const capabilitiesContent = getBlockContent('capabilities_bento', {
    eyebrow: 'OUR CAPABILITIES',
    heading: 'Technical Expertise Across the Carbon Project Lifecycle.',
    description: 'Carbon projects require technical understanding, methodology knowledge, reliable information, and structured assessment. Our capabilities address key requirements across different project types and applicable carbon programs.',
    row1_title: 'Nature-Based Projects (ARR & Land-Use)',
    row1_desc: 'Afforestation, reforestation, improved forest management, soil organic carbon enhancement, and mangrove ecosystem restoration under recognized standards.',
    row2_title: 'Clean Energy & Industrial Abatement',
    row2_desc: 'Grid-connected and decentralized solar, wind, biomass energy, clean cookstoves, and methane capture project assessment.',
    row3_title: 'Standards & Registry Alignment',
    row3_desc: 'Aligning project documentation with Verra VCS, Gold Standard, GCC, and national Article 6 registry frameworks for seamless credit issuance.',
  });

  const atacamaContent = getBlockContent('atacama_campaign', {
    brand_text: 'CARBON PROJECT CATEGORIES',
    headline: 'Supporting Diverse Carbon Project Categories.',
    description: "Different carbon project types require different methodologies, monitoring approaches, and technical considerations. Assessment requirements depend on the project's activities and applicable carbon program.",
    radar_tag1: 'Renewable Energy',
    radar_tag2: 'Forestry & Nature',
    radar_tag3: 'Agriculture & Land',
    caption_text: 'Nature-based, clean energy, industrial efficiency & community-focused carbon projects.',
    cta_heading: 'Building Confidence in Climate Action',
    cta_subtext: 'Explore how structured carbon project assessments can support transparent and credible climate outcomes.',
    view_projects_text: 'VIEW PROJECTS',
    learn_more_text: 'LEARN MORE',
  });

  const faqContent = getBlockContent('faq', {
    eyebrow: 'FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Have a climate project in mind? Share your project activities, location, and documentation with our team to discuss potential registry pathways.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_link: '/contact',
    faqs: defaultFaqs,
  });

  const ctaContent = getBlockContent('cta', {
    eyebrow: 'CARBON CREDITS & CLIMATE PROJECTS',
    heading: 'Have a Climate Project in Mind?',
    description: 'Discuss project feasibility, methodology requirements, carbon market considerations, and possible next steps with our team.',
    primary_btn_text: 'DISCUSS YOUR PROJECT',
    primary_btn_link: '/contact',
    secondary_btn_text: 'EXPLORE OUR SERVICES',
    secondary_btn_link: '/services',
    supportingPoints: [
      'Conservative Baseline Modeling',
      'Rigorous Additionality Verification',
      'Registry-Compliant Documentation',
    ],
    trust_cards: [
      {
        title: 'Project Concept',
        desc: 'Eligibility & Standards',
      },
      {
        title: 'Methodology Review',
        desc: 'Baselines & Additionality',
      },
      {
        title: 'Monitoring Audit',
        desc: 'GHG Data & Calculations',
      },
      {
        title: 'Registry Issuance',
        desc: 'Listing & Verification',
      },
    ],
  });

  // BLOCK COMPONENT MAP FOR DYNAMIC CMS RENDERING
  const BLOCK_COMPONENT_MAP = {
    hero: (key) => {
      const headingText = heroContent.heading || 'Understand Carbon Markets. Develop Credible Projects.';
      const highlight = heroContent.highlighted_heading || 'Develop Credible Projects.';
      const hasHighlight = highlight && headingText.includes(highlight);

      return (
        <DarkEcoPackagingHero
          key={key}
          breadcrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Services', path: '/services' },
            { label: 'Carbon Credits & Climate Projects' },
          ]}
          smallLabel={heroContent.small_label || heroContent.badge || 'CARBON CREDITS & CLIMATE PROJECTS'}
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
          badgeText={heroContent.badge_text || 'HIGH-INTEGRITY CARBON ADVISORY'}
          navTags={heroContent.nav_tags || ['Carbon Markets', 'Project Development', 'Registry Requirements']}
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
          eyebrow={approachContent.eyebrow || approachContent.badge || 'OUR APPROACH'}
          heading={approachContent.heading || 'A Structured Pathway for High-Integrity Carbon Projects.'}
          description={approachContent.description || 'Every carbon project requires a clear understanding of its objectives, applicable methodology, supporting evidence, and monitoring requirements. Our approach focuses on technical consistency, transparent evaluation, and reliable assessment.'}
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
          heading={howWeWorkContent.heading || 'HOW OUR CARBON PROJECT ADVISORY WORKS'}
          steps={steps}
          buttonText={howWeWorkContent.button_text || 'DISCUSS YOUR PROJECT'}
          buttonLink={howWeWorkContent.button_link || '/contact'}
        />
      );
    },

    intro: (key) => (
      <OrangeWasteRightPlaceSection
        key={key}
        eyebrow={introContent.eyebrow || 'CARBON MARKET INTEGRITY'}
        heading={introContent.heading || 'Safeguarding Environmental & Economic Value'}
        description={introContent.description || 'Carbon credits derive their legitimacy and value entirely from third-party audit rigor. We ensure that claimed emissions reductions are accurately monitored, scientifically conservative, and free from exaggeration.'}
        blocks={introContent.blocks || defaultAssessmentBlocks}
        buttonText={introContent.button_text || 'EXPLORE OUR APPROACH'}
        buttonLink={introContent.button_link || '/about'}
        showPhone={introContent.show_phone !== false}
      />
    ),

    validation_vs_verification: (key) => {
      const cards = valVerContent.cards || [
        {
          badge: 'Definition',
          title: 'What is a Carbon Credit?',
          desc: 'One carbon credit represents the verifiable reduction or permanent removal of one metric ton of carbon dioxide equivalent (tCO2e) from the atmosphere. Organizations must first measure and aggressively abate internal Scope 1, 2, and 3 emissions before utilizing credits to neutralize residual emissions.',
        },
        {
          badge: 'Verification Rigor',
          title: 'Role of Independent Auditing',
          desc: 'Carbon credits derive their legitimacy and market value entirely from rigorous third-party auditing. Alternate Green provides independent technical assessment to ensure reported emission reductions are accurately monitored, scientifically conservative, and backed by traceable documentation.',
        },
      ];

      return (
        <section key={key} style={styles.section} id="understanding-carbon-credits">
          <div style={styles.container}>
            <div style={styles.sectionHeaderCenter}>
              <span style={styles.eyebrow}>{valVerContent.eyebrow || 'MARKET & TECHNICAL INSIGHT'}</span>
              <h2 style={styles.sectionTitle}>{valVerContent.heading || 'Understand Carbon Credits with Greater Clarity.'}</h2>
              <p style={styles.sectionSubtitle}>
                {valVerContent.description ||
                  'Carbon markets provide mechanisms through which eligible emission reductions and removals may be quantified and represented as carbon credits. Understanding methodologies and registry procedures is essential for responsible participation.'}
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
              <span style={styles.eyebrow}>{principlesContent.eyebrow || 'CORE ASSESSMENT CRITERIA'}</span>
              <h2 style={styles.sectionTitle}>
                {principlesContent.heading || 'Key Principles Behind Credible Carbon Credits.'}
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
        heading={capabilitiesContent.heading || 'Technical Expertise Across the Carbon Project Lifecycle.'}
        description={capabilitiesContent.description || 'Carbon projects require technical understanding, methodology knowledge, reliable information, and structured assessment. Our capabilities address key requirements across different project types and applicable carbon programs.'}
        row1Title={capabilitiesContent.row1_title || capabilitiesContent.row1Title || 'Nature-Based Projects (ARR & Land-Use)'}
        row1Desc={capabilitiesContent.row1_desc || capabilitiesContent.row1Desc || 'Afforestation, reforestation, improved forest management, soil organic carbon enhancement, and mangrove ecosystem restoration under recognized standards.'}
        row2Title={capabilitiesContent.row2_title || capabilitiesContent.row2Title || 'Clean Energy & Industrial Abatement'}
        row2Desc={capabilitiesContent.row2_desc || capabilitiesContent.row2Desc || 'Grid-connected and decentralized solar, wind, biomass energy, clean cookstoves, and methane capture project assessment.'}
        row3Title={capabilitiesContent.row3_title || capabilitiesContent.row3Title || 'Standards & Registry Alignment'}
        row3Desc={capabilitiesContent.row3_desc || capabilitiesContent.row3Desc || 'Aligning project documentation with Verra VCS, Gold Standard, GCC, and national Article 6 registry frameworks for seamless credit issuance.'}
      />
    ),

    atacama_campaign: (key) => (
      <AtacamaClimateSection
        key={key}
        brandText={atacamaContent.brand_text || atacamaContent.brandText || 'CARBON PROJECT CATEGORIES'}
        headline={atacamaContent.headline || 'Supporting Diverse Carbon Project Categories.'}
        description={atacamaContent.description || "Different carbon project types require different methodologies, monitoring approaches, and technical considerations. Assessment requirements depend on the project's activities and applicable carbon program."}
        radarTag1={atacamaContent.radar_tag1 || atacamaContent.radarTag1 || 'Renewable Energy'}
        radarTag2={atacamaContent.radar_tag2 || atacamaContent.radarTag2 || 'Forestry & Nature'}
        radarTag3={atacamaContent.radar_tag3 || atacamaContent.radarTag3 || 'Agriculture & Land'}
        captionText={atacamaContent.caption_text || atacamaContent.captionText || 'Nature-based, clean energy, industrial efficiency & community-focused carbon projects.'}
        ctaHeading={atacamaContent.cta_heading || atacamaContent.ctaHeading || 'Building Confidence in Climate Action'}
        ctaSubtext={atacamaContent.cta_subtext || atacamaContent.ctaSubtext || 'Explore how structured carbon project assessments can support transparent and credible climate outcomes.'}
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
        callCardSub={faqContent.call_card_sub || 'Have a climate project in mind? Share your project activities, location, and documentation with our team to discuss potential registry pathways.'}
        callCardBtnText={faqContent.call_card_btn_text || 'Contact Our Team'}
        callCardBtnLink={faqContent.call_card_btn_link || '/contact'}
        faqs={faqContent.faqs || defaultFaqs}
      />
    ),

    cta: (key) => (
      <EarthoodFinalCTA
        key={key}
        eyebrow={ctaContent.eyebrow || 'CARBON CREDITS & CLIMATE PROJECTS'}
        heading={ctaContent.heading || 'Have a Climate Project in Mind?'}
        description={ctaContent.description || 'Discuss project feasibility, methodology requirements, carbon market considerations, and possible next steps with our team.'}
        primaryBtnText={ctaContent.primary_btn_text || 'DISCUSS YOUR PROJECT'}
        primaryBtnLink={ctaContent.primary_btn_link || '/contact'}
        secondaryBtnText={ctaContent.secondary_btn_text || 'EXPLORE OUR SERVICES'}
        secondaryBtnLink={ctaContent.secondary_btn_link || '/services'}
        supportingPoints={
          ctaContent.supportingPoints || [
            'Conservative Baseline Modeling',
            'Rigorous Additionality Verification',
            'Registry-Compliant Documentation',
          ]
        }
        trustCards={
          ctaContent.trust_cards || [
            {
              title: 'Project Concept',
              desc: 'Eligibility & Standards',
            },
            {
              title: 'Methodology Review',
              desc: 'Baselines & Additionality',
            },
            {
              title: 'Monitoring Audit',
              desc: 'GHG Data & Calculations',
            },
            {
              title: 'Registry Issuance',
              desc: 'Listing & Verification',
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
