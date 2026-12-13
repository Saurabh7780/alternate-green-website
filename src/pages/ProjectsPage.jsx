import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import EcoProtectionRecyclingSection from '../components/earthood/EcoProtectionRecyclingSection';
import EcoCraftSustainabilitySection from '../components/earthood/EcoCraftSustainabilitySection';
import GlobalEnergyTransitionSection from '../components/earthood/GlobalEnergyTransitionSection';
import GreenWorldEventsDanube from '../components/earthood/GreenWorldEventsDanube';
import GreenWorldGetInvolved from '../components/earthood/GreenWorldGetInvolved';
import VerificationAuditLifecycleSection from '../components/earthood/VerificationAuditLifecycleSection';
import MilestonesSection from '../components/earthood/MilestonesSection';
import AccreditationsSection from '../components/earthood/AccreditationsSection';
import WhyChooseUsSection from '../components/earthood/WhyChooseUsSection';
import CorePrinciplesSection from '../components/earthood/CorePrinciplesSection';
import ProjectsFAQSection from '../components/earthood/ProjectsFAQSection';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import EarthoodFooter from '../components/earthood/EarthoodFooter';
import { MapPin, Info, ArrowUpRight } from 'lucide-react';
import { apiClient } from '../api/client';
import { adaptProjectsList } from '../api/adapters';
import { usePageContent } from '../hooks/usePageContent';

export default function ProjectsPage() {
  const { blocks, getBlockContent } = usePageContent('projects');

  // Block 1: Hero
  const heroContent = getBlockContent('hero', {
    badge: 'BUILDING A MORE SUSTAINABLE FUTURE',
    heading: '01 CLIMATE PROJECTS &\nENVIRONMENTAL IMPACT',
    subheading: 'Explore climate-focused initiatives and sustainability projects across carbon management, renewable energy, nature-based solutions, and environmental assessment.',
    cta_text: 'Explore Our Projects',
    cta_url: '#projects-portfolio',
  });

  // Block 2: Portfolio Grid
  const portfolioContent = getBlockContent('portfolio_grid', {
    badge: 'OUR PROJECT PORTFOLIO',
    heading: 'Climate Projects Driving Sustainable Transformation.',
    subheading: "Discover climate and environmental project categories supported by Alternate Green's technical knowledge, assessment capabilities, and sustainability expertise.",
    categories: [
      'All Projects',
      'Renewable Energy',
      'Nature-Based Solutions',
      'Agriculture & Forestry',
      'Industrial Efficiency',
      'Carbon Management',
      'Environmental Assessment',
    ],
    items: [],
  });

  // Block 3: Sustainability Feature
  const sustainabilityContent = getBlockContent('sustainability_feature', {
    badge: 'OUR COMMITMENT',
    heading: 'Advancing Climate Action Through Technical Excellence.',
    subheading: 'We support organizations and project developers in understanding environmental performance, strengthening carbon management, and advancing responsible sustainability initiatives through evidence-based technical expertise.',
    cta_text: 'Explore Our Expertise',
    cta_url: '/services',
    secondary_cta_text: 'Discuss Your Project',
    secondary_cta_url: '/contact',
    cards: [
      { title: 'CARBON PROJECTS', desc: 'Supporting credible climate initiatives.' },
      { title: 'ENVIRONMENTAL ASSESSMENT', desc: 'Evidence-based environmental insights.' },
    ],
  });

  // Block 4: Environmental Challenges
  const challengesContent = getBlockContent('environmental_challenges', {
    heading: 'Understanding the Environmental Challenges Shaping Our Future.',
    subheading: 'Explore key environmental challenges and the importance of credible climate assessment, responsible carbon management, and sustainable development.',
    items: [
      { title: 'Climate Research & Assessment', desc: 'Understanding environmental changes through data, analysis, and scientific assessment.' },
      { title: 'Responsible Carbon Management', desc: 'Supporting organizations in understanding emissions and identifying opportunities for climate action.' },
      { title: 'Nature & Ecosystem Protection', desc: 'Highlighting the importance of biodiversity, ecosystem restoration, and nature-based climate solutions.' },
    ],
  });

  // Block 5: Areas of Engagement
  const engagementContent = getBlockContent('areas_of_engagement', {
    badge: 'OUR AREAS OF ENGAGEMENT',
    heading: 'Turning Environmental Priorities into Practical Climate Action',
    subheading: 'We support organizations and project developers with technical assessment, carbon management, sustainability advisory, and environmental project evaluation.',
    items: [
      { title: 'Carbon Project Development', desc: 'Technical guidance for climate-focused projects across the full project lifecycle—from early feasibility assessment, baseline definition, and methodology selection to monitoring frameworks, stakeholder documentation, and registration under recognized carbon standards.' },
      { title: 'GHG Assessment & Management', desc: 'Understanding organizational emissions and supporting informed carbon management decisions.' },
      { title: 'Sustainability & ESG', desc: 'Supporting sustainability performance assessment and responsible environmental reporting.' },
    ],
  });

  // Block 6: Support Journey Accordion
  const journeyContent = getBlockContent('journey_accordion', {
    heading: 'How We Support Your Climate Journey',
    subheading: 'A structured path from scoping to technical assessment and actionable climate recommendations.',
    cta_text: 'Discuss Your Project',
    cta_url: '/contact',
    items: [
      { title: 'Define Your Project Scope', desc: 'Understand objectives, boundaries, applicable requirements, and project expectations.' },
      { title: 'Assess Environmental Performance', desc: 'Review relevant environmental data, emissions information, and supporting documentation.' },
      { title: 'Strengthen Technical Documentation', desc: 'Identify information gaps and support clear, evidence-based documentation.' },
      { title: 'Plan the Next Steps', desc: 'Establish practical recommendations and a clear path forward.' },
    ],
  });

  // Block 7: Audit Lifecycle
  const auditContent = getBlockContent('audit_lifecycle', {
    badge: 'OUR METHODOLOGY',
    heading: 'A Structured Approach to Every Environmental Engagement.',
    subheading: 'Every project requires a clear understanding of its objectives, applicable requirements, and expected outcomes. Our approach emphasizes technical assessment, reliable documentation, transparency, and informed decision-making.',
    steps: [],
  });

  // Block 8: Milestones
  const milestonesContent = getBlockContent('milestones', {
    badge: 'OUR APPROACH',
    heading: 'Building Knowledge for a More Sustainable Future.',
    subheading: 'Our approach is shaped by the growing need for credible environmental assessment, responsible carbon management, and practical sustainability solutions. We continuously focus on developing the knowledge and technical capabilities needed to contribute meaningfully to climate action.',
    milestones: [],
  });

  // Block 9: Technical Frameworks / Standards
  const standardsContent = getBlockContent('standards', {
    badge: 'TECHNICAL FRAMEWORKS',
    heading: 'Working with Established Climate & Sustainability Frameworks.',
    subheading: 'Environmental and carbon-related assessments require consistency, reliable methodologies, and an understanding of applicable standards. The relevant frameworks depend on the nature and scope of each engagement.',
    frameworks: [],
  });

  // Block 10: Why Us
  const whyUsContent = getBlockContent('why_us', {
    badge: 'WHY ALTERNATE GREEN',
    heading: 'A Thoughtful, Evidence-Based Approach to Environmental Assessment.',
    subheading: 'Environmental challenges require more than general commitments. They require informed decisions, reliable information, and a responsible approach to assessment. We focus on technical understanding, transparent communication, and practical environmental expertise.',
    items: [],
  });

  // Block 11: Core Principles
  const principlesContent = getBlockContent('core_principles', {
    mission_badge: 'OUR MISSION',
    mission_title: 'To Support Responsible, Evidence-Based Climate Action.',
    mission_desc: 'We aim to support organizations and project developers through technical environmental assessment, carbon management expertise, and practical sustainability guidance.',
    vision_badge: 'OUR VISION',
    vision_title: 'A Future Where Environmental Progress Is Measurable and Meaningful.',
    vision_desc: 'To contribute to a world where credible environmental information, responsible climate initiatives, and sustainable development guide better decisions.',
    principles_badge: 'OUR CORE PRINCIPLES',
    principles_title: 'The Principles Behind Every Engagement.',
    items: [],
  });

  // Block 13: CTA
  const ctaContent = getBlockContent('cta', {
    badge: 'REGISTER YOUR PROJECT',
    heading: 'Have a Climate or Decarbonization Project?',
    subheading: 'Connect with our accredited technical team to review your baseline data, eligible methodologies, and verification roadmap.',
    cta_text: 'Submit Project Details',
    cta_url: '/contact',
    secondary_cta_text: 'Explore Our Services',
    secondary_cta_url: '/services',
    points: [
      'Clear Project Scope',
      'Evidence-Based Assessment',
      'Transparent Communication',
    ],
  });

  const [filter, setFilter] = useState('All Projects');

  const defaultCategories = [
    'All Projects',
    'Renewable Energy',
    'Nature-Based Solutions',
    'Agriculture & Forestry',
    'Industrial Efficiency',
    'Carbon Management',
    'Environmental Assessment',
  ];

  const categories = Array.isArray(portfolioContent.categories) && portfolioContent.categories.length > 0
    ? portfolioContent.categories
    : defaultCategories;

  const defaultProjects = [
    {
      id: 'proj-1',
      title: '250 MW Grid-Connected Solar PV Park',
      category: 'Renewable Energy',
      location: 'Gujarat, India',
      impact: 'Displacing coal-heavy regional grid emissions with verified clean power.',
      description: 'Independent validation and annual verification of clean electricity generation displacing coal-heavy regional grid power.',
      image: '/images/solar_wind_island.jpg',
      badge: 'Renewable Energy',
    },
    {
      id: 'proj-2',
      title: 'Coastal Mangrove Restoration & Blue Carbon',
      category: 'Nature-Based Solutions',
      location: 'Coastal Delta Region',
      impact: '4,500 hectares of tidal mangrove restoration and coastal carbon sequestration.',
      description: 'Rigorous biomass field sampling, tidal hydrological assessment, and community benefit validation across 4,500 hectares.',
      image: '/images/danube_river_forest.jpg',
      badge: 'Nature-Based Solutions',
    },
    {
      id: 'proj-3',
      title: 'Regenerative Agriculture & Soil Carbon Protocol',
      category: 'Agriculture & Forestry',
      location: 'Central Agrarian Belt',
      impact: 'Supporting 12,000 smallholder farmers with soil organic carbon enrichment.',
      description: 'Verification of reduced tillage, cover cropping, agroforestry, and biological input regimes across 12,000 smallholder farmers.',
      image: '/images/nature_terrace.jpg',
      badge: 'Agriculture & Forestry',
    },
    {
      id: 'proj-4',
      title: 'Industrial Cement Kiln Waste Heat Recovery',
      category: 'Industrial Efficiency',
      location: 'Industrial Manufacturing Hub',
      impact: '22 MW captive clean power generated from preheater exhaust heat.',
      description: 'Capture and audit of high-temperature preheater exhaust gases driving a 22 MW captive steam turbine generator.',
      image: '/images/wind_turbines_landscape.jpg',
      badge: 'Industrial Efficiency',
    },
    {
      id: 'proj-5',
      title: 'Enterprise Scope 1–3 GHG Inventory & Carbon Verification',
      category: 'Carbon Management',
      location: 'Multi-Site Corporate Portfolio',
      impact: 'ISO 14064-3 aligned greenhouse gas assurance and carbon registry verification.',
      description: 'Comprehensive organizational GHG accounting, baseline verification, and third-party assurance for corporate net-zero disclosures.',
      image: '/images/eco_ghg_emissions.jpg',
      badge: 'Carbon Management',
    },
    {
      id: 'proj-6',
      title: 'Phase I & II Environmental Site Due Diligence',
      category: 'Environmental Assessment',
      location: 'Commercial & Industrial Assets',
      impact: 'Audit-grade EHS compliance, contamination screening, and climate risk assessment.',
      description: 'Structured environmental site assessment, regulatory permit screening, and physical climate vulnerability evaluation prior to capital investment.',
      image: '/images/forest_aerial_road.jpg',
      badge: 'Environmental Assessment',
    },
  ];

  const [projects, setProjects] = useState(defaultProjects);

  // Fetch live published projects from backend API with fallback
  useEffect(() => {
    let isMounted = true;
    apiClient
      .get('/api/v1/projects')
      .then((res) => {
        if (!isMounted) return;
        const data = res?.data || res;
        if (Array.isArray(data) && data.length > 0) {
          const adapted = adaptProjectsList(data);
          if (adapted.length > 0) {
            setProjects(adapted);
          }
        }
      })
      .catch((err) => {
        console.warn('[ProjectsPage] API load notice (using verified illustrative portfolio fallback):', err.message);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Use CMS items if available in portfolioContent
  const activeProjectsList = (Array.isArray(portfolioContent.items) && portfolioContent.items.length > 0)
    ? portfolioContent.items.map((p, i) => ({
        id: p.id || `cms-proj-${i}`,
        title: p.title,
        category: p.category || 'Renewable Energy',
        location: p.location || 'Project Location',
        impact: p.impact || 'Add verified project impact when available.',
        description: p.desc || p.description || '',
        image: p.image || defaultProjects[i % defaultProjects.length].image,
        badge: p.badge || 'Illustrative Category',
      }))
    : projects;

  const filtered = filter === 'All Projects'
    ? activeProjectsList
    : activeProjectsList.filter((p) => p.category === filter);

  // Section 2: Portfolio Grid Renderer
  const renderPortfolioGrid = (key = 'portfolio_grid') => (
    <section key={key} style={styles.portfolioSection} id="projects-portfolio" className="projects-portfolio-section">
      <style>{`
        .project-card-interactive {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .project-card-interactive:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(18, 61, 43, 0.08) !important;
          border-color: #B5D2BF !important;
        }
        .project-card-interactive:hover .project-card-img {
          transform: scale(1.04);
        }
        .project-card-img {
          transition: transform 0.4s ease;
        }
        @media (max-width: 640px) {
          .projects-portfolio-section {
            padding: 48px 12px 56px 12px !important;
          }
          .projects-portfolio-container {
            padding: 0 !important;
          }
          .projects-card-footer {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 10px !important;
          }
          .projects-reduction-badge {
            max-width: 100% !important;
          }
          .projects-filter-row {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 8px !important;
            width: 100% !important;
          }
          .projects-filter-row > button:first-child {
            grid-column: 1 / -1 !important;
            justify-self: center !important;
            min-width: 150px !important;
          }
          .projects-filter-row > button:not(:first-child) {
            width: 100% !important;
            padding: 9px 8px !important;
            font-size: 11.5px !important;
            text-align: center !important;
            white-space: nowrap !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
          }
        }
      `}</style>
      <div style={styles.container} className="projects-portfolio-container">
        <div style={styles.badgeWrap}>
          <span style={styles.badge}>{portfolioContent.badge || 'OUR PROJECT PORTFOLIO'}</span>
        </div>

        <h2 style={styles.sectionHeading}>{portfolioContent.heading || 'Climate Projects Driving Sustainable Transformation.'}</h2>

        <p style={styles.sectionSub}>
          {portfolioContent.subheading || portfolioContent.description || "Discover climate and environmental project categories supported by Alternate Green's technical knowledge, assessment capabilities, and sustainability expertise."}
        </p>

        {/* Category Tabs */}
        <div style={styles.filterRow} className="projects-filter-row">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              style={filter === cat ? styles.filterBtnActive : styles.filterBtn}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div style={styles.grid}>
          {filtered.map((proj, idx) => (
            <div key={proj.id || idx} style={styles.card} className="project-card-interactive">
              <div style={styles.imageWrap}>
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="project-card-img"
                  style={styles.image}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/solar_wind_island.jpg';
                  }}
                />
                <div style={styles.tagBadge}>{proj.category}</div>
              </div>

              <div style={styles.cardContent}>
                <div style={styles.metaRow}>
                  <div style={styles.metaItem}>
                    <MapPin size={13} color="#21865A" />
                    <span>{proj.location || 'Project Location'}</span>
                  </div>
                  <span style={styles.standardTag}>{proj.badge || 'Illustrative Category'}</span>
                </div>

                <h3 style={styles.projectTitle}>{proj.title}</h3>
                <p style={styles.projectDesc}>{proj.description}</p>

                <div style={styles.cardFooter} className="projects-card-footer">
                  <div style={styles.reductionBadge} className="projects-reduction-badge">
                    <Info size={13} color="#185C43" style={{ flexShrink: 0 }} />
                    <span>{proj.impact || 'Add verified project impact when available.'}</span>
                  </div>
                  <Link to="/services" style={styles.viewDetailsLink}>
                    <span>View Details</span>
                    <ArrowUpRight size={13} strokeWidth={2.4} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Dynamic Block-to-Component Mapping
  const BLOCK_COMPONENT_MAP = {
    hero: (key) => (
      <EcoProtectionRecyclingSection
        key={key}
        eyebrow={heroContent.badge}
        heading={heroContent.heading}
        description={heroContent.subheading}
        ctaText={heroContent.cta_text}
        ctaUrl={heroContent.cta_url}
      />
    ),
    portfolio_grid: (key) => renderPortfolioGrid(key),
    portfolio: (key) => renderPortfolioGrid(key),
    projects_grid: (key) => renderPortfolioGrid(key),
    sustainability_feature: (key) => (
      <EcoCraftSustainabilitySection
        key={key}
        eyebrow={sustainabilityContent.badge}
        heading={sustainabilityContent.heading}
        description={sustainabilityContent.subheading}
        primaryBtnText={sustainabilityContent.cta_text}
        primaryBtnLink={sustainabilityContent.cta_url}
        secondaryBtnText={sustainabilityContent.secondary_cta_text}
        secondaryBtnLink={sustainabilityContent.secondary_cta_url}
        cards={sustainabilityContent.cards}
      />
    ),
    environmental_challenges: (key) => (
      <GlobalEnergyTransitionSection
        key={key}
        heading={challengesContent.heading}
        description={challengesContent.subheading}
        items={challengesContent.items}
      />
    ),
    challenges: (key) => (
      <GlobalEnergyTransitionSection
        key={key}
        heading={challengesContent.heading}
        description={challengesContent.subheading}
        items={challengesContent.items}
      />
    ),
    areas_of_engagement: (key) => (
      <GreenWorldEventsDanube
        key={key}
        eyebrow={engagementContent.badge}
        heading={engagementContent.heading}
        description={engagementContent.subheading}
        items={engagementContent.items}
      />
    ),
    initiatives: (key) => (
      <GreenWorldEventsDanube
        key={key}
        eyebrow={engagementContent.badge}
        heading={engagementContent.heading}
        description={engagementContent.subheading}
        items={engagementContent.items}
      />
    ),
    journey_accordion: (key) => (
      <GreenWorldGetInvolved
        key={key}
        heading={journeyContent.heading}
        subheading={journeyContent.subheading}
        buttonText={journeyContent.cta_text}
        buttonLink={journeyContent.cta_url}
        items={journeyContent.items}
      />
    ),
    support_journey: (key) => (
      <GreenWorldGetInvolved
        key={key}
        heading={journeyContent.heading}
        subheading={journeyContent.subheading}
        buttonText={journeyContent.cta_text}
        buttonLink={journeyContent.cta_url}
        items={journeyContent.items}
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
    milestones: (key) => (
      <MilestonesSection
        key={key}
        eyebrow={milestonesContent.badge}
        heading={milestonesContent.heading}
        subheading={milestonesContent.subheading}
        milestones={milestonesContent.milestones}
      />
    ),
    standards: (key) => (
      <AccreditationsSection
        key={key}
        eyebrow={standardsContent.badge}
        heading={standardsContent.heading}
        subheading={standardsContent.subheading}
        frameworks={standardsContent.frameworks}
      />
    ),
    frameworks: (key) => (
      <AccreditationsSection
        key={key}
        eyebrow={standardsContent.badge}
        heading={standardsContent.heading}
        subheading={standardsContent.subheading}
        frameworks={standardsContent.frameworks}
      />
    ),
    why_us: (key) => (
      <WhyChooseUsSection
        key={key}
        eyebrow={whyUsContent.badge}
        heading={whyUsContent.heading}
        subheading={whyUsContent.subheading}
        items={whyUsContent.items}
      />
    ),
    core_principles: (key) => (
      <CorePrinciplesSection
        key={key}
        missionBadge={principlesContent.mission_badge}
        missionTitle={principlesContent.mission_title}
        missionDesc={principlesContent.mission_desc}
        visionBadge={principlesContent.vision_badge}
        visionTitle={principlesContent.vision_title}
        visionDesc={principlesContent.vision_desc}
        principlesBadge={principlesContent.principles_badge}
        principlesTitle={principlesContent.principles_title}
        values={principlesContent.items}
      />
    ),
    faq: (key) => <ProjectsFAQSection key={key} />,
    cta: (key) => (
      <EarthoodFinalCTA
        key={key}
        eyebrow={ctaContent.badge || ctaContent.eyebrow}
        heading={ctaContent.heading}
        description={ctaContent.subheading || ctaContent.description}
        primaryBtnText={ctaContent.cta_text || ctaContent.primary_btn_text}
        primaryBtnLink={ctaContent.cta_url || ctaContent.primary_btn_url}
        secondaryBtnText={ctaContent.secondary_cta_text || ctaContent.secondary_btn_text}
        secondaryBtnLink={ctaContent.secondary_cta_url || ctaContent.secondary_btn_url}
        supportingPoints={ctaContent.points}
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
          {/* 1. Projects Hero & Showcase Bento */}
          <EcoProtectionRecyclingSection
            eyebrow={heroContent.badge}
            heading={heroContent.heading}
            description={heroContent.subheading}
            ctaText={heroContent.cta_text}
            ctaUrl={heroContent.cta_url}
          />

          {/* 2. Filter Tabs & Project Cards Portfolio */}
          {renderPortfolioGrid('canonical_portfolio_grid')}

          {/* 3. Advancing Climate Action Through Technical Excellence */}
          <EcoCraftSustainabilitySection
            eyebrow={sustainabilityContent.badge}
            heading={sustainabilityContent.heading}
            description={sustainabilityContent.subheading}
            primaryBtnText={sustainabilityContent.cta_text}
            primaryBtnLink={sustainabilityContent.cta_url}
            secondaryBtnText={sustainabilityContent.secondary_cta_text}
            secondaryBtnLink={sustainabilityContent.secondary_cta_url}
            cards={sustainabilityContent.cards}
          />

          {/* 4. Understanding the Environmental Challenges Shaping Our Future */}
          <GlobalEnergyTransitionSection
            heading={challengesContent.heading}
            description={challengesContent.subheading}
            items={challengesContent.items}
          />

          {/* 5. Turning Environmental Priorities into Practical Climate Action */}
          <GreenWorldEventsDanube
            eyebrow={engagementContent.badge}
            heading={engagementContent.heading}
            description={engagementContent.subheading}
            items={engagementContent.items}
          />

          {/* 6. How We Support Your Climate Journey (Accordion) */}
          <GreenWorldGetInvolved
            heading={journeyContent.heading}
            subheading={journeyContent.subheading}
            buttonText={journeyContent.cta_text}
            buttonLink={journeyContent.cta_url}
            items={journeyContent.items}
          />

          {/* 7. A Structured Approach to Every Environmental Engagement */}
          <VerificationAuditLifecycleSection
            eyebrow={auditContent.badge}
            heading={auditContent.heading}
            description={auditContent.subheading}
            steps={auditContent.steps}
          />

          {/* 8. Building Knowledge for a More Sustainable Future */}
          <MilestonesSection
            eyebrow={milestonesContent.badge}
            heading={milestonesContent.heading}
            subheading={milestonesContent.subheading}
            milestones={milestonesContent.milestones}
          />

          {/* 9. Working with Established Climate & Sustainability Frameworks */}
          <AccreditationsSection
            eyebrow={standardsContent.badge}
            heading={standardsContent.heading}
            subheading={standardsContent.subheading}
            frameworks={standardsContent.frameworks}
          />

          {/* 10. A Thoughtful, Evidence-Based Approach to Environmental Assessment */}
          <WhyChooseUsSection
            eyebrow={whyUsContent.badge}
            heading={whyUsContent.heading}
            subheading={whyUsContent.subheading}
            items={whyUsContent.items}
          />

          {/* 11. Mission, Vision & The Principles Behind Every Engagement */}
          <CorePrinciplesSection
            missionBadge={principlesContent.mission_badge}
            missionTitle={principlesContent.mission_title}
            missionDesc={principlesContent.mission_desc}
            visionBadge={principlesContent.vision_badge}
            visionTitle={principlesContent.vision_title}
            visionDesc={principlesContent.vision_desc}
            principlesBadge={principlesContent.principles_badge}
            principlesTitle={principlesContent.principles_title}
            values={principlesContent.items}
          />

          {/* 12. Dedicated Project FAQ Section */}
          <ProjectsFAQSection />

          {/* 13. Have a Climate or Decarbonization Project CTA */}
          <EarthoodFinalCTA
            eyebrow={ctaContent.badge || ctaContent.eyebrow}
            heading={ctaContent.heading}
            description={ctaContent.subheading || ctaContent.description}
            primaryBtnText={ctaContent.cta_text || ctaContent.primary_btn_text}
            primaryBtnLink={ctaContent.cta_url || ctaContent.primary_btn_url}
            secondaryBtnText={ctaContent.secondary_cta_text || ctaContent.secondary_btn_text}
            secondaryBtnLink={ctaContent.secondary_cta_url || ctaContent.secondary_btn_url}
            supportingPoints={ctaContent.points}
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
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  portfolioSection: {
    padding: '80px 4% 96px 4%',
    backgroundColor: '#FAFBF8',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    width: '100%',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  badgeWrap: {
    textAlign: 'center',
    marginBottom: '16px',
  },
  badge: {
    backgroundColor: '#E8F5E9',
    color: '#185C43',
    padding: '6px 14px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.08em',
  },
  sectionHeading: {
    fontSize: 'clamp(32px, 3.8vw, 44px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
    textAlign: 'center',
    margin: '0 0 16px 0',
  },
  sectionSub: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#55645A',
    textAlign: 'center',
    maxWidth: '680px',
    margin: '0 auto 40px auto',
  },
  filterRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '48px',
  },
  filterBtn: {
    padding: '8px 18px',
    borderRadius: '999px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E3EAE4',
    color: '#55645A',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  filterBtnActive: {
    padding: '8px 18px',
    borderRadius: '999px',
    backgroundColor: '#123D2B',
    border: '1px solid #123D2B',
    color: '#FFFFFF',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
    gap: '24px',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    border: '1px solid #E8ECE8',
    overflow: 'hidden',
    boxShadow: '0 4px 18px rgba(0, 0, 0, 0.03)',
    display: 'flex',
    flexDirection: 'column',
  },
  imageWrap: {
    position: 'relative',
    height: '210px',
    overflow: 'hidden',
    backgroundColor: '#EBF2ED',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  tagBadge: {
    position: 'absolute',
    top: '14px',
    left: '14px',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    backdropFilter: 'blur(8px)',
    color: '#185C43',
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.04em',
  },
  cardContent: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  metaRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: '12px',
    color: '#66736A',
    fontWeight: '500',
  },
  standardTag: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#185C43',
    backgroundColor: '#F0F8F2',
    padding: '2px 8px',
    borderRadius: '4px',
  },
  projectTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.3',
    letterSpacing: '-0.015em',
    margin: '0 0 10px 0',
  },
  projectDesc: {
    fontSize: '13.5px',
    lineHeight: '1.55',
    color: '#55645A',
    margin: '0 0 20px 0',
    flex: 1,
  },
  cardFooter: {
    borderTop: '1px solid #F0F4F1',
    paddingTop: '14px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reductionBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '11.5px',
    fontWeight: '600',
    color: '#185C43',
    maxWidth: '65%',
  },
  viewDetailsLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    color: '#123D2B',
    textDecoration: 'none',
    fontSize: '12.5px',
    fontWeight: '700',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
};
