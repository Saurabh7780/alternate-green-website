import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import ServicesFAQSection from '../components/earthood/ServicesFAQSection';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import EarthoodFooter from '../components/earthood/EarthoodFooter';
import DarkEcoPackagingHero from '../components/earthood/DarkEcoPackagingHero';
import VerificationAuditLifecycleSection from '../components/earthood/VerificationAuditLifecycleSection';
import HowDoWeWorkSection from '../components/earthood/HowDoWeWorkSection';
import OrangeWasteRightPlaceSection from '../components/earthood/OrangeWasteRightPlaceSection';
import AtacamaClimateSection from '../components/earthood/AtacamaClimateSection';
import FinFlowSolutionsBento from '../components/earthood/FinFlowSolutionsBento';
import {
  Wind,
  TrendingUp,
  ShieldCheck,
  Sprout,
  FileSearch,
  Zap,
  Coins,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Factory,
  Trees,
  Landmark,
  Layers,
} from 'lucide-react';
import { apiClient } from '../api/client';
import { usePageContent } from '../hooks/usePageContent';

const getServiceIcon = (iconName, idx) => {
  switch ((iconName || '').toLowerCase()) {
    case 'wind': return <Wind size={20} color="#171E1A" strokeWidth={2.2} />;
    case 'trendingup':
    case 'trending-up': return <TrendingUp size={20} color="#171E1A" strokeWidth={2.2} />;
    case 'shieldcheck':
    case 'shield-check': return <ShieldCheck size={20} color="#171E1A" strokeWidth={2.2} />;
    case 'sprout': return <Sprout size={20} color="#171E1A" strokeWidth={2.2} />;
    case 'filesearch':
    case 'file-search': return <FileSearch size={20} color="#171E1A" strokeWidth={2.2} />;
    case 'zap': return <Zap size={20} color="#171E1A" strokeWidth={2.2} />;
    case 'coins': return <Coins size={20} color="#171E1A" strokeWidth={2.2} />;
    case 'layers': return <Layers size={20} color="#171E1A" strokeWidth={2.2} />;
    default: {
      const fallbackIcons = [
        <Wind size={20} color="#171E1A" strokeWidth={2.2} />,
        <TrendingUp size={20} color="#171E1A" strokeWidth={2.2} />,
        <ShieldCheck size={20} color="#171E1A" strokeWidth={2.2} />,
        <Sprout size={20} color="#171E1A" strokeWidth={2.2} />,
        <FileSearch size={20} color="#171E1A" strokeWidth={2.2} />,
        <Zap size={20} color="#171E1A" strokeWidth={2.2} />,
        <Coins size={20} color="#171E1A" strokeWidth={2.2} />
      ];
      return fallbackIcons[idx % fallbackIcons.length];
    }
  }
};

const getIndustryIcon = (idx) => {
  const icons = [
    <Zap size={20} color="#21865A" />,
    <Factory size={20} color="#21865A" />,
    <Trees size={20} color="#21865A" />,
    <Landmark size={20} color="#21865A" />,
    <Building2 size={20} color="#21865A" />,
    <Layers size={20} color="#21865A" />,
  ];
  return icons[idx % icons.length];
};

export default function ServicesPage() {
  const [activeCard, setActiveCard] = useState(0);

  const { blocks, getBlockContent } = usePageContent('services');

  // Block 1: Hero
  const heroContent = getBlockContent('hero', {
    badge: 'CLIMATE & ENVIRONMENTAL CONSULTANCY',
    heading: 'Comprehensive Climate & Carbon Advisory Solutions',
    subheading: 'Supporting organizations with carbon assessment, climate project verification, and sustainability assurance through rigorous analysis and practical expertise.',
    cta_text: 'Explore All Services',
    cta_url: '#services-grid'
  });

  // Block 2: Audit Lifecycle
  const auditContent = getBlockContent('audit_lifecycle', {
    badge: 'OUR APPROACH',
    heading: 'A Structured Approach to Environmental Assessment.',
    subheading: 'Every climate-related engagement requires a clear understanding of its objectives, applicable requirements, supporting evidence, and expected outcomes. Our approach focuses on a systematic process that encourages transparency, technical accuracy, and informed decisions.',
    steps: []
  });

  // Block 3: How We Work
  const howWeWorkContent = getBlockContent('how_we_work', {
    heading: 'HOW DO WE WORK',
    subheading: 'Our step-by-step process ensures projects are thoroughly planned, verified, and executed with technical precision.',
    cta_text: 'GET FREE QUOTE',
    cta_url: '/contact',
    steps: []
  });

  // Block 4: Core Areas Highlight
  const coreAreasContent = getBlockContent('core_areas_highlight', {
    badge: 'OUR CORE AREAS',
    heading: 'Structured Technical Advisory for Credible Environmental Action',
    subheading: 'From initial carbon baseline analysis to regulatory compliance and voluntary market crediting, our multidisciplinary team ensures empirical accuracy at every phase.',
    cta_text: 'EXPLORE OUR SERVICES',
    cta_url: '/services',
    items: [
      {
        title: 'Project Design & Baselines',
        desc: 'Rigorous technical review of project eligibility, baseline assumptions, and documentation.',
      },
      {
        title: 'Monitoring & Traceability',
        desc: 'Audit-grade assessment of emissions data, measurement plans, and supporting records.',
      },
      {
        title: 'Standards & Registry Alignment',
        desc: 'Ensuring adherence to recognized international methodologies, standards, and registries.',
      },
    ]
  });

  // Block 5: Solutions Grid
  const solutionsContent = getBlockContent('solutions_grid', {
    badge: 'WHAT WE DO',
    heading: 'Our Core Assurance & Advisory Solutions.',
    subheading: 'We bring together carbon expertise, environmental understanding, and sustainability advisory to help organizations address climate-related challenges with clarity and confidence.',
    items: []
  });

  // Block 6: Capabilities Bento
  const capabilitiesContent = getBlockContent('capabilities_bento', {
    badge: 'OUR CAPABILITIES',
    heading: 'Practical Expertise for a Changing Climate Landscape.',
    subheading: 'Climate and carbon-related work requires a combination of technical understanding, reliable information, and structured assessment. Alternate Green aims to support organizations through services that address these requirements at different stages of their sustainability journey.',
    items: []
  });

  // Block 7: Industries Served
  const industriesContent = getBlockContent('industries', {
    badge: 'SECTOR EXPERTISE',
    heading: 'Supporting Climate Action Across Diverse Industries.',
    subheading: 'Different industries face different environmental challenges. Our approach considers the nature of each sector, its emissions profile, applicable requirements, and sustainability priorities.',
    items: []
  });

  // Block 8: Atacama Campaign
  const atacamaContent = getBlockContent('atacama_campaign', {
    badge: 'Atacama Group',
    heading: 'Saving Nature & Fighting Climate Change Together.',
    subheading: 'We work with partners & communities to ensure nature thrives and climate change is reversed',
    cta_heading: "Let's Make Our World Cleaner & Greener!",
    cta_subtext: 'We work with partners & communities to ensure nature thrives and climate change is reversed',
    cta_text: 'View Projects',
    cta_url: '/projects',
    secondary_cta_text: 'Learn More',
    secondary_cta_url: '/about'
  });

  // Block 10: Final CTA
  const ctaContent = getBlockContent('cta', {
    badge: "LET'S WORK TOWARDS A BETTER FUTURE",
    heading: 'Ready to Advance Your Climate Initiatives?',
    subheading: 'Whether you require greenhouse gas verification, ESG reporting alignment, or project feasibility analysis, our accredited specialists are here to assist.',
    cta_text: 'Discuss Your Requirements',
    cta_url: '/contact',
    secondary_cta_text: 'Explore Our Projects',
    secondary_cta_url: '/projects',
    points: [
      'Clear Scope Definition',
      'Evidence-Led Assessment',
      'Transparent Communication',
    ]
  });

  useEffect(() => {
    document.title = 'Climate & Carbon Consultancy Services | Alternate Green';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        "Explore Alternate Green's climate and environmental consultancy services, including carbon project assessment, GHG accounting, ESG advisory, decarbonization, and environmental assessment."
      );
    }
  }, []);

  const defaultServices = [
    {
      title: 'Climate Change & Carbon Project Validation and Verification',
      desc: 'Technical assessment of eligible climate projects against applicable methodologies, project requirements, and relevant carbon standards. Our work focuses on supporting credible project documentation and reliable assessment outcomes.',
      icon: <Wind size={20} color="#171E1A" strokeWidth={2.2} />,
      path: '/services/climate-change-carbon',
      badge: 'CARBON ASSURANCE',
    },
    {
      title: 'ESG & Sustainability Advisory',
      desc: 'Support for organizations seeking to understand environmental, social, and governance considerations, improve sustainability practices, and strengthen relevant reporting processes.',
      icon: <TrendingUp size={20} color="#171E1A" strokeWidth={2.2} />,
      path: '/services/esg-sustainability',
      badge: 'ESG ADVISORY',
    },
    {
      title: 'Net-Zero & Decarbonization Pathways',
      desc: 'Support in understanding greenhouse gas emissions, identifying reduction opportunities, evaluating decarbonization priorities, and developing practical climate strategies.',
      icon: <ShieldCheck size={20} color="#171E1A" strokeWidth={2.2} />,
      path: '/services/net-zero-decarbonization',
      badge: 'DECARBONIZATION',
    },
    {
      title: 'Agriculture & Nature-Based Solutions Advisory',
      desc: 'Environmental and carbon project advisory for agriculture, forestry, land use, and nature-based initiatives, with attention to relevant methodologies and project requirements.',
      icon: <Sprout size={20} color="#171E1A" strokeWidth={2.2} />,
      path: '/services/agriculture-fpo',
      badge: 'AGRICULTURE',
    },
    {
      title: 'Environmental Due Diligence',
      desc: 'Structured review of relevant environmental information, project documentation, compliance considerations, and potential environmental risks to support informed decisions.',
      icon: <FileSearch size={20} color="#171E1A" strokeWidth={2.2} />,
      path: '/services/environmental-due-diligence',
      badge: 'ENVIRONMENTAL ASSESSMENT',
    },
    {
      title: 'Energy & Environmental Assessments',
      desc: 'Assessment of energy use, operational emissions, and relevant environmental performance to help organizations understand improvement opportunities and environmental considerations.',
      icon: <Zap size={20} color="#171E1A" strokeWidth={2.2} />,
      path: '/services/energy-audits',
      badge: 'ENERGY & INDUSTRY',
    },
    {
      title: 'Carbon Market & Project Advisory',
      desc: 'Guidance for organizations and project developers seeking to understand carbon market requirements, project development considerations, applicable standards, and potential project pathways.',
      icon: <Coins size={20} color="#171E1A" strokeWidth={2.2} />,
      path: '/services/carbon-credits',
      badge: 'CARBON MARKETS',
    },
  ];

  const [services, setServices] = useState(defaultServices);

  // Fetch live published services from API with graceful fallback to defaults
  useEffect(() => {
    let isMounted = true;
    apiClient
      .get('/api/v1/services')
      .then((res) => {
        if (!isMounted) return;
        const data = res?.data || res;
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((item, idx) => ({
            title: item.title,
            desc: item.summary || item.description || '',
            icon: getServiceIcon(item.icon_name, idx),
            path: `/services/${item.slug}`,
            badge: item.badge || 'ASSURANCE SERVICE',
          }));
          setServices(mapped);
        }
      })
      .catch((err) => {
        console.warn('[ServicesPage] Failed to fetch live services, using default:', err.message);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const defaultIndustries = [
    {
      name: '01 – Renewable Energy & Utilities',
      desc: 'Climate and carbon-related assessment for renewable energy initiatives, energy generation, and utility operations.',
      icon: <Zap size={20} color="#21865A" />,
    },
    {
      name: '02 – Manufacturing & Heavy Industry',
      desc: 'Support in understanding industrial emissions, environmental performance, energy use, and decarbonization opportunities.',
      icon: <Factory size={20} color="#21865A" />,
    },
    {
      name: '03 – Agriculture & Forestry',
      desc: 'Advisory for land use, agricultural activities, forestry, and nature-based climate initiatives.',
      icon: <Trees size={20} color="#21865A" />,
    },
    {
      name: '04 – Financial Institutions & Private Equity',
      desc: 'Environmental and climate-related assessment support to help understand relevant sustainability considerations and project risks.',
      icon: <Landmark size={20} color="#21865A" />,
    },
    {
      name: '05 – Real Estate & Infrastructure',
      desc: 'Environmental assessment and emissions-related support for buildings, infrastructure, and development projects.',
      icon: <Building2 size={20} color="#21865A" />,
    },
    {
      name: '06 – Waste Management & Circularity',
      desc: 'Support for understanding waste-related emissions, resource recovery, and environmental improvement opportunities.',
      icon: <Layers size={20} color="#21865A" />,
    },
  ];

  // Derive services list: CMS solutions_grid items take precedence if populated, otherwise API/default
  const displayServices = (Array.isArray(solutionsContent.items) && solutionsContent.items.length > 0)
    ? solutionsContent.items.map((item, idx) => ({
        title: item.title,
        desc: item.desc || item.description || item.summary || '',
        icon: getServiceIcon(item.icon_name || item.icon, idx),
        path: item.link || item.path || `/services/${item.slug || 'climate-change-carbon'}`,
        badge: item.badge || 'ASSURANCE SERVICE',
      }))
    : services;

  // Derive industries list: CMS industries items take precedence if populated, otherwise default
  const displayIndustries = (Array.isArray(industriesContent.items) && industriesContent.items.length > 0)
    ? industriesContent.items.map((ind, idx) => ({
        name: ind.name || ind.title || `0${idx + 1} – Industry`,
        desc: ind.desc || ind.description || '',
        icon: getIndustryIcon(idx),
      }))
    : defaultIndustries;

  // Section 5 Renderer: Solutions Cards Grid
  const renderSolutionsGrid = (key = 'solutions_grid') => (
    <section key={key} style={styles.solutionsSection} id="services-grid" className="services-solutions-section">
      {/* Responsive Grid Styles */}
      <style>{`
        .services-solutions-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          width: 100%;
        }

        .services-solution-card {
          border-radius: 24px;
          padding: 26px 24px 22px 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 275px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;
          cursor: pointer;
          text-decoration: none;
          color: inherit;
          box-sizing: border-box;
        }

        .services-solution-card:hover {
          transform: translateY(-4px);
        }

        @media (max-width: 1024px) {
          .services-solutions-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
          }
        }

        @media (max-width: 640px) {
          .services-solutions-section,
          .services-alt-section {
            padding: 52px 12px !important;
          }
          .services-section-container {
            padding: 0 !important;
          }
          .services-solutions-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .services-solution-card {
            padding: 22px 18px !important;
          }
        }
      `}</style>

      <div style={styles.container} className="services-section-container">
        {/* Header */}
        <div style={styles.solutionsHeader}>
          <div style={{ marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', color: '#185C43', backgroundColor: '#F0F8F2', padding: '6px 14px', borderRadius: '999px', textTransform: 'uppercase', display: 'inline-block' }}>
              {solutionsContent.badge || 'WHAT WE DO'}
            </span>
          </div>
          <h2 style={styles.solutionsTitle}>{solutionsContent.heading || 'Our Core Assurance & Advisory Solutions.'}</h2>
          <p style={styles.solutionsSubtitle}>
            {solutionsContent.subheading || solutionsContent.description || 'We bring together carbon expertise, environmental understanding, and sustainability advisory to help organizations address climate-related challenges with clarity and confidence.'}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="services-solutions-grid">
          {displayServices.map((s, idx) => {
            const isHighlight = activeCard === idx;

            return (
              <Link
                key={idx}
                to={s.path}
                className="services-solution-card"
                onMouseEnter={() => setActiveCard(idx)}
                style={{
                  backgroundColor: isHighlight ? '#DDFB88' : '#FFFFFF',
                  boxShadow: isHighlight
                    ? '0 12px 36px rgba(180, 220, 60, 0.28)'
                    : '0 6px 20px rgba(0, 0, 0, 0.03)',
                  border: isHighlight
                    ? '1px solid rgba(0, 0, 0, 0.04)'
                    : '1px solid #ECEEEB',
                }}
              >
                <div>
                  {/* Top Row: Icon Badge & Status Pill */}
                  <div style={styles.cardTopRow}>
                    <div
                      style={{
                        ...styles.iconBadge,
                        backgroundColor: isHighlight ? '#FFFFFF' : '#F4F6F1',
                      }}
                    >
                      {s.icon}
                    </div>
                    <span
                      style={{
                        ...styles.badgePill,
                        backgroundColor: isHighlight ? 'rgba(0, 0, 0, 0.07)' : '#F0F6EC',
                        color: isHighlight ? '#171E1A' : '#185C43',
                      }}
                    >
                      {s.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 style={styles.solutionCardTitle}>{s.title}</h3>
                  <p
                    style={{
                      ...styles.solutionCardDesc,
                      color: isHighlight ? '#26332A' : '#55625B',
                    }}
                  >
                    {s.desc}
                  </p>
                </div>

                {/* Read More Pill Button */}
                <div style={styles.cardBottomRow}>
                  <div style={styles.readMorePill}>
                    <span>Read More</span>
                    <div
                      style={{
                        ...styles.arrowCircle,
                        backgroundColor: '#DDFB88',
                      }}
                    >
                      <ArrowUpRight
                        size={13}
                        color="#171E1A"
                        strokeWidth={2.4}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );

  // Section 7 Renderer: Industries Grid
  const renderIndustries = (key = 'industries') => (
    <section key={key} style={styles.sectionAlt} className="services-alt-section">
      <div style={styles.container} className="services-section-container">
        <div style={styles.centerHeader}>
          <span style={styles.eyebrow}>{industriesContent.badge || 'SECTOR EXPERTISE'}</span>
          <h2 style={styles.sectionHeading}>{industriesContent.heading || 'Supporting Climate Action Across Diverse Industries.'}</h2>
          <p style={{ fontSize: '15.5px', lineHeight: '1.6', color: '#55645A', maxWidth: '720px', margin: '14px auto 0 auto' }}>
            {industriesContent.subheading || industriesContent.description || 'Different industries face different environmental challenges. Our approach considers the nature of each sector, its emissions profile, applicable requirements, and sustainability priorities.'}
          </p>
        </div>

        <div style={styles.industriesGrid}>
          {displayIndustries.map((ind, idx) => (
            <div key={idx} style={styles.industryCard}>
              <div style={styles.industryIcon}>{ind.icon}</div>
              <div>
                <h4 style={styles.industryName}>{ind.name}</h4>
                <p style={{ margin: '4px 0 0 0', fontSize: '13px', lineHeight: '1.5', color: '#55645A' }}>
                  {ind.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Block Component Map supporting dynamic database-ordered rendering
  const BLOCK_COMPONENT_MAP = {
    hero: (key) => (
      <DarkEcoPackagingHero
        key={key}
        breadcrumbItems={[{ label: 'Services' }]}
        smallLabel={heroContent.badge}
        customHeading={heroContent.heading}
        customDescription={heroContent.subheading}
        badgeText="ALTERNATE GREEN"
      />
    ),
    audit_lifecycle: (key) => (
      <VerificationAuditLifecycleSection
        key={key}
        eyebrow={auditContent.badge}
        heading={auditContent.heading}
        description={auditContent.subheading}
        steps={auditContent.steps}
      />
    ),
    how_we_work: (key) => (
      <HowDoWeWorkSection
        key={key}
        heading={howWeWorkContent.heading}
        description={howWeWorkContent.subheading}
        steps={howWeWorkContent.steps}
        buttonText={howWeWorkContent.cta_text}
        buttonLink={howWeWorkContent.cta_url}
      />
    ),
    core_areas_highlight: (key) => (
      <OrangeWasteRightPlaceSection
        key={key}
        eyebrow={coreAreasContent.badge || 'OUR CORE AREAS'}
        heading={coreAreasContent.heading || 'Structured Technical Advisory for Credible Environmental Action'}
        description={coreAreasContent.subheading || coreAreasContent.description}
        blocks={coreAreasContent.items}
        buttonText={coreAreasContent.cta_text || 'EXPLORE OUR SERVICES'}
        buttonLink={coreAreasContent.cta_url || '/services'}
        phone="+91 9327549577"
        showPhone={true}
        trustText="Certified under ISO 14001 Environmental Standards"
      />
    ),
    solutions_grid: (key) => renderSolutionsGrid(key),
    services: (key) => renderSolutionsGrid(key),
    cards: (key) => renderSolutionsGrid(key),
    capabilities_bento: (key) => (
      <FinFlowSolutionsBento
        key={key}
        eyebrow={capabilitiesContent.badge || 'OUR CAPABILITIES'}
        heading={capabilitiesContent.heading || 'Practical Expertise for a Changing Climate Landscape.'}
        description={capabilitiesContent.subheading || capabilitiesContent.description}
        items={capabilitiesContent.items}
      />
    ),
    industries: (key) => renderIndustries(key),
    atacama_campaign: (key) => (
      <AtacamaClimateSection
        key={key}
        brandText={atacamaContent.badge || 'Atacama Group'}
        headline={atacamaContent.heading || 'Saving Nature & Fighting Climate Change Together.'}
        description={atacamaContent.subheading || atacamaContent.description}
        ctaHeading={atacamaContent.cta_heading || "Let's Make Our World Cleaner & Greener!"}
        ctaSubtext={atacamaContent.cta_subtext || atacamaContent.subheading}
        viewProjectsText={atacamaContent.cta_text || 'View Projects'}
        learnMoreText={atacamaContent.secondary_cta_text || 'Learn More'}
      />
    ),
    campaign: (key) => (
      <AtacamaClimateSection
        key={key}
        brandText={atacamaContent.badge || 'Atacama Group'}
        headline={atacamaContent.heading || 'Saving Nature & Fighting Climate Change Together.'}
        description={atacamaContent.subheading || atacamaContent.description}
        ctaHeading={atacamaContent.cta_heading || "Let's Make Our World Cleaner & Greener!"}
        ctaSubtext={atacamaContent.cta_subtext || atacamaContent.subheading}
        viewProjectsText={atacamaContent.cta_text || 'View Projects'}
        learnMoreText={atacamaContent.secondary_cta_text || 'Learn More'}
      />
    ),
    faq: (key) => <ServicesFAQSection key={key} />,
    cta: (key) => (
      <EarthoodFinalCTA
        key={key}
        eyebrow={ctaContent.badge || ctaContent.eyebrow || "LET'S WORK TOWARDS A BETTER FUTURE"}
        heading={ctaContent.heading || 'Ready to Advance Your Climate Initiatives?'}
        description={ctaContent.subheading || ctaContent.description}
        primaryBtnText={ctaContent.cta_text || ctaContent.primary_btn_text || 'Discuss Your Requirements'}
        primaryBtnLink={ctaContent.cta_url || ctaContent.primary_btn_url || '/contact'}
        secondaryBtnText={ctaContent.secondary_cta_text || ctaContent.secondary_btn_text || 'Explore Our Projects'}
        secondaryBtnLink={ctaContent.secondary_cta_url || ctaContent.secondary_btn_url || '/projects'}
        supportingPoints={ctaContent.points || [
          'Clear Scope Definition',
          'Evidence-Led Assessment',
          'Transparent Communication',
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
        /* Fallback canonical layout when loading or offline */
        <>
          {/* 1. Services Hero & Bento Showcase */}
          <DarkEcoPackagingHero
            breadcrumbItems={[{ label: 'Services' }]}
            smallLabel={heroContent.badge}
            customHeading={heroContent.heading}
            customDescription={heroContent.subheading}
            badgeText="ALTERNATE GREEN"
          />

          {/* 2. A Structured Approach to Environmental Assessment */}
          <VerificationAuditLifecycleSection
            eyebrow={auditContent.badge}
            heading={auditContent.heading}
            description={auditContent.subheading}
            steps={auditContent.steps}
          />

          {/* 3. How Do We Work */}
          <HowDoWeWorkSection
            heading={howWeWorkContent.heading}
            description={howWeWorkContent.subheading}
            steps={howWeWorkContent.steps}
            buttonText={howWeWorkContent.cta_text}
            buttonLink={howWeWorkContent.cta_url}
          />

          {/* 4. Technical Assessment & Climate Integrity Highlight */}
          <OrangeWasteRightPlaceSection
            eyebrow={coreAreasContent.badge || 'OUR CORE AREAS'}
            heading={coreAreasContent.heading || 'Structured Technical Advisory for Credible Environmental Action'}
            description={coreAreasContent.subheading || coreAreasContent.description}
            blocks={coreAreasContent.items}
            buttonText={coreAreasContent.cta_text || 'EXPLORE OUR SERVICES'}
            buttonLink={coreAreasContent.cta_url || '/services'}
            phone="+91 9327549577"
            showPhone={true}
            trustText="Certified under ISO 14001 Environmental Standards"
          />

          {/* 5. Our Core Assurance & Advisory Solutions */}
          {renderSolutionsGrid('canonical_solutions_grid')}

          {/* 6. Practical Expertise for a Changing Climate Landscape */}
          <FinFlowSolutionsBento
            eyebrow={capabilitiesContent.badge || 'OUR CAPABILITIES'}
            heading={capabilitiesContent.heading || 'Practical Expertise for a Changing Climate Landscape.'}
            description={capabilitiesContent.subheading || capabilitiesContent.description}
            items={capabilitiesContent.items}
          />

          {/* 7. Sector Expertise (Supporting Climate Action Across Diverse Industries) */}
          {renderIndustries('canonical_industries')}

          {/* 8. Saving Nature & World Cleaner Campaign */}
          <AtacamaClimateSection
            brandText={atacamaContent.badge || 'Atacama Group'}
            headline={atacamaContent.heading || 'Saving Nature & Fighting Climate Change Together.'}
            description={atacamaContent.subheading || atacamaContent.description}
            ctaHeading={atacamaContent.cta_heading || "Let's Make Our World Cleaner & Greener!"}
            ctaSubtext={atacamaContent.cta_subtext || atacamaContent.subheading}
            viewProjectsText={atacamaContent.cta_text || 'View Projects'}
            learnMoreText={atacamaContent.secondary_cta_text || 'Learn More'}
          />

          {/* 9. Frequently Asked Questions */}
          <ServicesFAQSection />

          {/* 10. Final CTA */}
          <EarthoodFinalCTA
            eyebrow={ctaContent.badge || ctaContent.eyebrow || "LET'S WORK TOWARDS A BETTER FUTURE"}
            heading={ctaContent.heading || 'Ready to Advance Your Climate Initiatives?'}
            description={ctaContent.subheading || ctaContent.description}
            primaryBtnText={ctaContent.cta_text || ctaContent.primary_btn_text || 'Discuss Your Requirements'}
            primaryBtnLink={ctaContent.cta_url || ctaContent.primary_btn_url || '/contact'}
            secondaryBtnText={ctaContent.secondary_cta_text || ctaContent.secondary_btn_text || 'Explore Our Projects'}
            secondaryBtnLink={ctaContent.secondary_cta_url || ctaContent.secondary_btn_url || '/projects'}
            supportingPoints={ctaContent.points || [
              'Clear Scope Definition',
              'Evidence-Led Assessment',
              'Transparent Communication',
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
    fontFamily: 'Inter, sans-serif',
  },
  heroSection: {
    padding: '80px 6% 60px 6%',
    textAlign: 'center',
    background: 'radial-gradient(ellipse at 50% 20%, rgba(189, 232, 208, 0.25) 0%, rgba(250, 251, 248, 0) 70%)',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  badgeWrap: {
    marginBottom: '16px',
  },
  badge: {
    backgroundColor: '#F0F8F2',
    color: '#185C43',
    padding: '6px 14px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.08em',
  },
  heroHeading: {
    fontSize: 'clamp(38px, 4.4vw, 56px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.14',
    letterSpacing: '-0.025em',
    marginBottom: '20px',
  },
  heroSub: {
    fontSize: '18px',
    lineHeight: '1.6',
    color: '#66736A',
    maxWidth: '720px',
    margin: '0 auto',
  },
  solutionsSection: {
    padding: '90px 4% 96px 4%',
    backgroundColor: '#F3F5ED', // Warm off-white / light ecru from reference
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  solutionsHeader: {
    textAlign: 'center',
    maxWidth: '680px',
    margin: '0 auto 52px auto',
  },
  solutionsTitle: {
    fontSize: 'clamp(32px, 3.8vw, 44px)',
    fontWeight: '700',
    color: '#101412',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
    margin: '0 0 14px 0',
  },
  solutionsSubtitle: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#55625B',
    margin: 0,
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  cardTopRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '18px',
  },
  iconBadge: {
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
  },
  badgePill: {
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '11.5px',
    fontWeight: '600',
    letterSpacing: '0.01em',
  },
  solutionCardTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#101412',
    lineHeight: '1.28',
    letterSpacing: '-0.015em',
    margin: '0 0 8px 0',
  },
  solutionCardDesc: {
    fontSize: '13.5px',
    lineHeight: '1.58',
    margin: 0,
  },
  cardBottomRow: {
    display: 'flex',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: '16px',
  },
  readMorePill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFFFFF',
    border: '1px solid rgba(0, 0, 0, 0.08)',
    borderRadius: '999px',
    padding: '6px 7px 6px 16px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#171E1A',
    textDecoration: 'none',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
    transition: 'transform 0.2s ease',
  },
  arrowCircle: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    padding: '80px 6%',
    backgroundColor: '#FAFBF8',
  },
  sectionAlt: {
    padding: '80px 6%',
    backgroundColor: '#ffffff',
    borderTop: '1px solid #E3EAE4',
  },
  centerHeader: {
    textAlign: 'center',
    maxWidth: '680px',
    margin: '0 auto 48px auto',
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
  sectionHeading: {
    fontSize: 'clamp(28px, 3.2vw, 42px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
  },
  industriesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
    gap: '16px',
  },
  industryCard: {
    backgroundColor: '#FAFBF8',
    borderRadius: '16px',
    border: '1px solid #E3EAE4',
    padding: '20px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
  },
  industryIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    backgroundColor: '#ffffff',
    border: '1px solid #E3EAE4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  industryName: {
    margin: 0,
    fontSize: '15px',
    fontWeight: '700',
    color: '#123D2B',
  },
};
