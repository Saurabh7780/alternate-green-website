/**
 * Alternate Green Services Subpages Data
 * Comprehensive domain content for all 7 service subpages.
 */

export const servicesSubpagesData = {
  // =========================================================================
  // PAGE 01 — CARBON VALIDATION & VERIFICATION
  // =========================================================================
  'carbon-validation-verification': {
    id: 'carbon-validation-verification',
    routes: ['/services/carbon-validation-verification', '/services/climate-change-carbon'],
    name: 'Carbon Validation & Verification',
    seoTitle: 'Carbon Validation & Verification | Alternate Green',
    seoDescription:
      'Independent technical assessment of carbon projects, methodologies, monitoring data, and reported emission reductions to support credible climate action.',
    hero: {
      eyebrow: 'CARBON ASSURANCE & TECHNICAL REVIEW',
      heading: 'Building Confidence in Every Carbon Project.',
      description:
        'Independent technical assessment of carbon projects, methodologies, monitoring data, and reported emission reductions to support credible climate action.',
      visualLabels: [
        'Project Assessment',
        'Methodology Review',
        'Monitoring & Reporting',
        'Technical Assurance',
      ],
      primaryCta: { text: 'Discuss Your Project', link: '/contact' },
      secondaryCta: { text: 'Explore Our Approach', link: '#framework' },
    },
    intro: {
      label: 'INDEPENDENT CARBON ASSURANCE',
      heading: 'Credibility Starts with Rigorous Technical Assessment.',
      description:
        'Carbon validation and verification help evaluate whether climate projects are appropriately designed, monitored, and supported by reliable evidence. Alternate Green aims to support transparent assessments through structured technical review and applicable methodology requirements.',
      cards: [
        {
          tag: 'EX-ANTE EVALUATION',
          title: 'Project Validation',
          desc: 'Evaluate project design, baseline assumptions, methodology selection, additionality considerations, and supporting documentation.',
          points: [
            'Project design document (PDD) evaluation',
            'Baseline scenario and additionality analysis',
            'Stakeholder consultation review',
          ],
        },
        {
          tag: 'EX-POST VERIFICATION',
          title: 'Emission Reduction Verification',
          desc: 'Review monitoring records, project data, calculation methods, and reported emission reductions against applicable requirements.',
          points: [
            'Monitoring report data reconciliation',
            'Calculation checks and uncertainty analysis',
            'Evidence verification and site inspection review',
          ],
        },
      ],
    },
    framework: {
      label: 'OUR ASSESSMENT FRAMEWORK',
      heading: 'A Structured Approach to Carbon Project Assurance.',
      description:
        'Every assessment follows a defined scope and applicable technical requirements, with attention to evidence quality, methodology consistency, and transparent reporting.',
      cards: [
        {
          step: '01',
          title: 'Project Design Review',
          desc: 'Review project boundaries, baseline scenarios, project activities, and applicable methodology requirements.',
        },
        {
          step: '02',
          title: 'Methodology Assessment',
          desc: 'Examine methodology applicability, assumptions, eligibility criteria, and calculation approaches.',
        },
        {
          step: '03',
          title: 'Additionality Assessment',
          desc: 'Evaluate the supporting evidence and reasoning used to demonstrate that the project meets applicable additionality requirements.',
        },
        {
          step: '04',
          title: 'Monitoring Data Review',
          desc: 'Assess monitoring plans, source records, data quality, and emission reduction calculations.',
        },
        {
          step: '05',
          title: 'Technical Review',
          desc: 'Identify inconsistencies, evidence gaps, and areas requiring clarification or corrective action.',
        },
        {
          step: '06',
          title: 'Reporting & Findings',
          desc: 'Document assessment findings, observations, evidence requirements, and applicable next steps.',
        },
      ],
    },
    howWeWork: {
      heading: 'From Project Documentation to Technical Assessment.',
      description:
        'A transparent engagement process designed to clarify project requirements and establish a structured assessment pathway.',
      steps: [
        {
          num: '01',
          title: 'Initial Consultation',
          desc: 'Understand the project type, objectives, methodology, documentation, and intended assessment scope.',
        },
        {
          num: '02',
          title: 'Documentation Review',
          desc: 'Examine project design documents, monitoring plans, calculations, and supporting evidence.',
        },
        {
          num: '03',
          title: 'Technical Assessment',
          desc: 'Evaluate available information against relevant methodologies and applicable requirements.',
        },
        {
          num: '04',
          title: 'Findings & Reporting',
          desc: 'Communicate observations, evidence gaps, technical findings, and recommended next steps.',
        },
      ],
    },
    considerations: {
      label: 'TECHNICAL INTEGRITY',
      heading: 'What Makes a Carbon Project Credible?',
      cards: [
        {
          title: 'Additionality',
          desc: 'Examine whether the project demonstrates the additionality requirements established by its applicable methodology.',
        },
        {
          title: 'Permanence',
          desc: 'Assess reversal risks and the arrangements used to address the durability of carbon removals.',
        },
        {
          title: 'Leakage',
          desc: 'Evaluate whether project activities could cause emissions to shift beyond the defined project boundary.',
        },
        {
          title: 'Monitoring & Evidence',
          desc: 'Review monitoring procedures, data integrity, calculation methods, and supporting documentation.',
        },
      ],
    },
    capabilities: {
      heading: 'Technical Expertise Across Carbon Project Types.',
      description:
        'Our assessment approach can be tailored to eligible project activities, methodologies, and applicable carbon programme requirements.',
      cards: [
        {
          title: 'Nature-Based Projects',
          desc: 'Forestry, afforestation, reforestation, and ecosystem-related carbon activities.',
        },
        {
          title: 'Renewable Energy Projects',
          desc: 'Eligible renewable energy and energy-related emission reduction activities.',
        },
        {
          title: 'Industrial & Community Projects',
          desc: 'Applicable industrial efficiency, clean technology, and community-focused climate activities.',
        },
      ],
    },
    faqs: [
      {
        q: 'What is carbon validation?',
        a: 'Carbon validation is the assessment of a proposed carbon project’s design, methodology, assumptions, and supporting documentation against applicable programme requirements.',
      },
      {
        q: 'What is carbon verification?',
        a: 'Carbon verification evaluates reported project performance, monitoring data, and claimed emission reductions or removals for a defined monitoring period.',
      },
      {
        q: 'What documents are required?',
        a: 'Requirements vary by project type and programme, but may include project design documents, methodologies, baseline information, monitoring plans, calculations, and supporting records.',
      },
      {
        q: 'Are validation and verification the same?',
        a: 'No. Validation generally focuses on project design, while verification evaluates reported performance and monitoring information.',
      },
      {
        q: 'Can every project receive carbon credits?',
        a: 'No. Credit issuance depends on eligibility, programme requirements, successful assessment, and the relevant registry’s procedures.',
      },
      {
        q: 'How can we begin?',
        a: 'Contact our team with your project type, location, methodology, and available documentation so that the appropriate scope can be discussed.',
      },
    ],
    cta: {
      heading: 'Strengthen the Credibility of Your Carbon Project.',
      description:
        'Discuss your project design, monitoring approach, or verification requirements with our team.',
      primaryBtn: 'Discuss Your Project',
      secondaryBtn: 'Explore Our Services',
    },
  },

  // =========================================================================
  // PAGE 02 — ESG & SUSTAINABILITY ADVISORY
  // =========================================================================
  'esg-sustainability': {
    id: 'esg-sustainability',
    routes: ['/services/esg-sustainability', '/services/esg-sustainability-advisory'],
    name: 'ESG & Sustainability Advisory',
    seoTitle: 'ESG & Sustainability Advisory | Alternate Green',
    seoDescription:
      'Helping organizations understand ESG priorities, assess sustainability performance, and develop practical strategies for responsible long-term growth.',
    hero: {
      eyebrow: 'ESG & SUSTAINABILITY ADVISORY',
      heading: 'Turning Sustainability Commitments into Measurable Progress.',
      description:
        'Helping organizations understand ESG priorities, assess sustainability performance, and develop practical strategies for responsible long-term growth.',
      visualLabels: [
        'ESG Assessment',
        'Sustainability Strategy',
        'Materiality Review',
        'Reporting Support',
      ],
      primaryCta: { text: 'Discuss Your ESG Goals', link: '/contact' },
      secondaryCta: { text: 'Explore Our Expertise', link: '#framework' },
    },
    intro: {
      label: 'RESPONSIBLE BUSINESS PRACTICES',
      heading: 'Make Sustainability Part of Your Business Strategy.',
      description:
        'Organizations increasingly need to understand their environmental, social, and governance performance. A structured ESG approach helps identify material issues, improve transparency, and align sustainability initiatives with business priorities.',
      cards: [
        {
          tag: 'DIAGNOSTIC & GAPS',
          title: 'ESG Assessment',
          desc: 'Understand current ESG practices, identify performance gaps, and evaluate relevant sustainability priorities.',
          points: [
            'Baseline policy and data review',
            'Peer benchmarking and performance gaps',
            'Compliance and stakeholder expectations',
          ],
        },
        {
          tag: 'ROADMAP & METRICS',
          title: 'Sustainability Strategy',
          desc: 'Develop a practical roadmap that connects organizational objectives with measurable sustainability initiatives.',
          points: [
            'Actionable KPI development',
            'Cross-functional governance framework',
            'Implementation milestones and disclosure alignment',
          ],
        },
      ],
    },
    framework: {
      label: 'OUR ADVISORY FRAMEWORK',
      heading: 'A Practical Framework for Responsible Business.',
      description:
        'Our approach considers environmental, social, and governance factors to help organizations understand their sustainability position and improvement opportunities.',
      cards: [
        {
          step: '01',
          title: 'ESG Baseline Assessment',
          desc: 'Review existing policies, available performance data, practices, and sustainability documentation.',
        },
        {
          step: '02',
          title: 'Materiality Assessment',
          desc: 'Identify relevant sustainability topics based on organizational context and stakeholder considerations.',
        },
        {
          step: '03',
          title: 'Environmental Performance',
          desc: 'Review relevant areas such as emissions, energy, water, waste, and resource management.',
        },
        {
          step: '04',
          title: 'Social Responsibility',
          desc: 'Evaluate relevant workforce, occupational safety, community, and supply-chain considerations.',
        },
        {
          step: '05',
          title: 'Governance Review',
          desc: 'Review governance structures, accountability, policies, and relevant disclosure practices.',
        },
        {
          step: '06',
          title: 'ESG Roadmap & Reporting',
          desc: 'Develop recommendations, indicators, and reporting support aligned with the agreed scope.',
        },
      ],
    },
    howWeWork: {
      heading: 'From ESG Assessment to an Actionable Roadmap.',
      description:
        'A structured advisory process that helps translate sustainability priorities into practical organizational actions.',
      steps: [
        {
          num: '01',
          title: 'Understand the Organization',
          desc: 'Discuss business activities, sustainability objectives, existing policies, and reporting requirements.',
        },
        {
          num: '02',
          title: 'Assess Current Performance',
          desc: 'Review available information, identify material topics, and evaluate existing practices.',
        },
        {
          num: '03',
          title: 'Identify Improvement Opportunities',
          desc: 'Prioritize sustainability initiatives, reporting gaps, and potential performance improvements.',
        },
        {
          num: '04',
          title: 'Develop the Roadmap',
          desc: 'Prepare recommendations, proposed indicators, and implementation priorities.',
        },
      ],
    },
    considerations: {
      label: 'AREAS OF SUSTAINABILITY',
      heading: 'Understanding the Three Dimensions of ESG.',
      cards: [
        {
          title: 'Environmental',
          desc: 'Emissions, climate risk, energy, water, waste, biodiversity, and resource efficiency.',
        },
        {
          title: 'Social',
          desc: 'Employee wellbeing, workplace safety, human rights, community engagement, and supply-chain responsibility.',
        },
        {
          title: 'Governance',
          desc: 'Business ethics, accountability, corporate oversight, risk management, and transparent disclosures.',
        },
      ],
    },
    reportingAlignment: {
      heading: 'Supporting Structured and Transparent ESG Reporting.',
      description:
        'Understand relevant reporting frameworks and disclosure requirements according to organizational needs and applicable regulations.',
      cards: [
        {
          title: 'GRI Standards',
          desc: 'Sustainability impact reporting and public disclosures across economic, environmental, and social dimensions.',
        },
        {
          title: 'IFRS Sustainability Standards',
          desc: 'Relevant sustainability-related financial disclosures under IFRS S1 and S2 frameworks.',
        },
        {
          title: 'BRSR Compliance',
          desc: 'Business Responsibility and Sustainability Reporting requirements applicable to listed entities in India.',
        },
        {
          title: 'TCFD Recommendations',
          desc: 'Climate-related financial risk, resilience planning, and opportunity disclosure principles.',
        },
      ],
    },
    capabilities: {
      heading: 'Tailored Advisory for Every Industry.',
      description:
        'We help enterprises and organizations navigate complex disclosure regimes and build long-term sustainability value.',
      cards: [
        {
          title: 'Corporate Enterprises',
          desc: 'End-to-end ESG diagnostic, materiality analysis, and comprehensive sustainability roadmaps.',
        },
        {
          title: 'Supply Chain & Manufacturing',
          desc: 'Supplier assessments, Scope 3 data collection protocols, and resource circularity initiatives.',
        },
        {
          title: 'Financial & Investment Institutions',
          desc: 'Portfolio ESG evaluations, due diligence frameworks, and sustainable finance disclosures.',
        },
      ],
    },
    faqs: [
      {
        q: 'What is ESG advisory?',
        a: 'ESG advisory helps organizations assess environmental, social, and governance performance and identify opportunities to strengthen sustainability practices.',
      },
      {
        q: 'Who needs ESG advisory?',
        a: 'Companies, manufacturers, financial institutions, project developers, and organizations seeking to understand or improve ESG performance.',
      },
      {
        q: 'What is a materiality assessment?',
        a: 'It identifies sustainability topics that are relevant to an organization and its stakeholders.',
      },
      {
        q: 'Does ESG reporting require a specific framework?',
        a: 'Requirements depend on the organization, jurisdiction, reporting purpose, and applicable regulations.',
      },
      {
        q: 'Can you help with BRSR?',
        a: 'ESG advisory may include support in understanding relevant BRSR requirements and organizing the information needed for reporting, subject to the agreed scope.',
      },
      {
        q: 'How do we get started?',
        a: 'Share your business profile, existing sustainability information, and reporting objectives for an initial discussion.',
      },
    ],
    cta: {
      heading: 'Build a More Responsible and Sustainable Business.',
      description:
        'Let’s identify your ESG priorities and create a practical path toward stronger sustainability performance.',
      primaryBtn: 'Discuss Your ESG Strategy',
      secondaryBtn: 'Explore Our Services',
    },
  },

  // =========================================================================
  // PAGE 03 — NET ZERO & DECARBONIZATION
  // =========================================================================
  'net-zero-decarbonization': {
    id: 'net-zero-decarbonization',
    routes: ['/services/net-zero-decarbonization'],
    name: 'Net Zero & Decarbonization',
    seoTitle: 'Net Zero & Decarbonization | Alternate Green',
    seoDescription:
      'Helping organizations understand their greenhouse gas emissions, identify reduction opportunities, and develop practical decarbonization pathways.',
    hero: {
      eyebrow: 'CLIMATE STRATEGY & DECARBONIZATION',
      heading: 'From Emissions Awareness to a Net Zero Roadmap.',
      description:
        'Helping organizations understand their greenhouse gas emissions, identify reduction opportunities, and develop practical decarbonization pathways.',
      visualLabels: [
        'GHG Inventory',
        'Emission Reduction',
        'Climate Strategy',
        'Net Zero Roadmap',
      ],
      primaryCta: { text: 'Plan Your Decarbonization Journey', link: '/contact' },
      secondaryCta: { text: 'Explore Our Approach', link: '#framework' },
    },
    intro: {
      label: 'BUILDING A LOWER-CARBON FUTURE',
      heading: 'Make Your Emissions Reduction Strategy Actionable.',
      description:
        'A credible decarbonization journey begins with understanding an organization’s emissions profile. Structured emissions accounting and practical reduction planning help businesses identify priorities and monitor progress over time.',
      cards: [
        {
          tag: 'MEASUREMENT & SCOPE',
          title: 'Emissions Assessment',
          desc: 'Understand organizational emissions across relevant operational and value-chain activities.',
          points: [
            'Operational and organizational boundary setup',
            'Scope 1, Scope 2, and relevant Scope 3 inventories',
            'Calculation methodologies aligned with GHG Protocol',
          ],
        },
        {
          tag: 'ACTION & MILESTONES',
          title: 'Decarbonization Planning',
          desc: 'Identify practical reduction opportunities and establish a phased pathway aligned with organizational objectives.',
          points: [
            'Abatement levers and marginal abatement cost review',
            'Energy transition and process efficiency planning',
            'Interim milestone setting and progress monitoring',
          ],
        },
      ],
    },
    framework: {
      label: 'OUR CLIMATE APPROACH',
      heading: 'A Structured Pathway Towards Lower Emissions.',
      description:
        'Our approach connects emissions measurement, reduction planning, implementation priorities, and performance monitoring.',
      cards: [
        {
          step: '01',
          title: 'Organizational Boundary',
          desc: 'Define operational and organizational boundaries for the emissions assessment.',
        },
        {
          step: '02',
          title: 'GHG Inventory',
          desc: 'Identify relevant emission sources and compile available activity data.',
        },
        {
          step: '03',
          title: 'Emissions Analysis',
          desc: 'Calculate and review greenhouse gas emissions using applicable accounting methods.',
        },
        {
          step: '04',
          title: 'Reduction Opportunities',
          desc: 'Identify opportunities involving energy, processes, transport, materials, and operations.',
        },
        {
          step: '05',
          title: 'Decarbonization Roadmap',
          desc: 'Prioritize initiatives, responsibilities, timelines, and potential reduction measures.',
        },
        {
          step: '06',
          title: 'Progress Monitoring',
          desc: 'Establish suitable indicators and reporting practices to monitor performance over time.',
        },
      ],
    },
    howWeWork: {
      heading: 'A Practical Journey Towards Emissions Reduction.',
      description:
        'A phased approach designed to help organizations move from baseline understanding to measurable improvement.',
      steps: [
        {
          num: '01',
          title: 'Establish the Baseline',
          desc: 'Define organizational boundaries, emission sources, and available activity information.',
        },
        {
          num: '02',
          title: 'Measure Emissions',
          desc: 'Prepare or review the relevant greenhouse gas inventory and emissions calculations.',
        },
        {
          num: '03',
          title: 'Identify Reduction Levers',
          desc: 'Evaluate practical reduction opportunities across operations and value-chain activities.',
        },
        {
          num: '04',
          title: 'Develop the Roadmap',
          desc: 'Organize reduction initiatives into priorities, milestones, and monitoring indicators.',
        },
      ],
    },
    considerations: {
      label: 'REDUCTION OPPORTUNITIES',
      heading: 'Where Can Organizations Reduce Emissions?',
      cards: [
        {
          title: 'Energy Transition',
          desc: 'Explore renewable energy sourcing, energy efficiency, and lower-carbon electricity options.',
        },
        {
          title: 'Operational Efficiency',
          desc: 'Identify opportunities to reduce fuel consumption, process emissions, and operational energy demand.',
        },
        {
          title: 'Supply Chain',
          desc: 'Understand relevant Scope 3 emission sources and potential improvements across suppliers and logistics.',
        },
        {
          title: 'Resource Optimization',
          desc: 'Explore material efficiency, waste reduction, circularity, and resource management.',
        },
      ],
    },
    capabilities: {
      heading: 'Understanding Your Scope 1, Scope 2 and Scope 3 Emissions.',
      description:
        'Comprehensive categorization of operational and value-chain greenhouse gas emissions in line with global standards.',
      cards: [
        {
          title: 'Scope 1 Emissions',
          desc: 'Direct emissions from sources owned or controlled by the organization, including on-site fuel combustion and company vehicles.',
        },
        {
          title: 'Scope 2 Emissions',
          desc: 'Indirect emissions associated with purchased electricity, steam, heating, and cooling consumed by the organization.',
        },
        {
          title: 'Scope 3 Emissions',
          desc: 'Other indirect value-chain emissions, including purchased goods and services, business travel, waste, and logistics.',
        },
      ],
    },
    faqs: [
      {
        q: 'What is net zero?',
        a: 'Net zero refers to balancing the greenhouse gases emitted with the amount removed from the atmosphere over a specified period, following an appropriate reduction and accounting approach.',
      },
      {
        q: 'What are Scope 1, 2, and 3 emissions?',
        a: 'They categorize direct emissions, purchased energy-related indirect emissions, and other value-chain indirect emissions.',
      },
      {
        q: 'Does every company need a net zero roadmap?',
        a: 'The relevance and requirements depend on the organization’s operations, objectives, stakeholders, and applicable regulations.',
      },
      {
        q: 'What information is needed for an emissions assessment?',
        a: 'Energy consumption, fuel usage, operational activity, transport, purchased materials, and other relevant data may be required.',
      },
      {
        q: 'Can emissions be reduced without changing core operations?',
        a: 'Many improvements can begin through energy efficiency, process optimization, resource management, and better operational practices.',
      },
      {
        q: 'How often should emissions be monitored?',
        a: 'Monitoring frequency should be appropriate to the organization’s reporting cycle, data availability, and reduction objectives.',
      },
    ],
    cta: {
      heading: 'Start Building Your Decarbonization Roadmap.',
      description:
        'Understand your emissions profile and identify practical opportunities for meaningful climate action.',
      primaryBtn: 'Discuss Your Climate Goals',
      secondaryBtn: 'Explore Our Services',
    },
  },

  // =========================================================================
  // PAGE 04 — AGRICULTURE & FPO ADVISORY
  // =========================================================================
  'agriculture-fpo': {
    id: 'agriculture-fpo',
    routes: ['/services/agriculture-fpo', '/services/agriculture-fpo-advisory'],
    name: 'Agriculture & FPO Advisory',
    seoTitle: 'Agriculture & FPO Advisory | Alternate Green',
    seoDescription:
      'Supporting agricultural organizations and Farmer Producer Organizations through sustainability-focused advisory, responsible resource management, and climate-related project development.',
    hero: {
      eyebrow: 'SUSTAINABLE AGRICULTURE & RURAL DEVELOPMENT',
      heading: 'Advancing Climate-Smart Agriculture and Stronger Farmer Communities.',
      description:
        'Supporting agricultural organizations and Farmer Producer Organizations through sustainability-focused advisory, responsible resource management, and climate-related project development.',
      visualLabels: [
        'Climate-Smart Agriculture',
        'FPO Development',
        'Sustainable Farming',
        'Rural Livelihoods',
      ],
      primaryCta: { text: 'Discuss an Agriculture Project', link: '/contact' },
      secondaryCta: { text: 'Explore Our Expertise', link: '#framework' },
    },
    intro: {
      label: 'AGRICULTURE & COMMUNITY IMPACT',
      heading: 'Connecting Sustainable Farming with Long-Term Resilience.',
      description:
        'Agriculture plays an important role in climate resilience, natural resource management, and rural livelihoods. Structured advisory can help agricultural organizations identify sustainable practices and strengthen their operational capabilities.',
      cards: [
        {
          tag: 'RESILIENT CULTIVATION',
          title: 'Climate-Smart Agriculture',
          desc: 'Explore farming practices that support resource efficiency, soil health, resilience, and responsible agricultural development.',
          points: [
            'Soil health enhancement and organic matter conservation',
            'Water-saving irrigation and micro-catchment methods',
            'Integrated nutrient and crop residue management',
          ],
        },
        {
          tag: 'COLLECTIVE EMPOWERMENT',
          title: 'FPO Advisory',
          desc: 'Support Farmer Producer Organizations in strengthening organizational processes, sustainability initiatives, and project planning.',
          points: [
            'Governance and operational capability enhancement',
            'Sustainable value chain integration and market links',
            'Eligibility screening for agricultural climate finance',
          ],
        },
      ],
    },
    framework: {
      label: 'OUR AGRICULTURAL APPROACH',
      heading: 'A Practical Framework for Sustainable Agriculture.',
      description:
        'Our approach considers agricultural activities, organizational needs, local conditions, and opportunities for responsible development.',
      cards: [
        {
          step: '01',
          title: 'Agricultural Baseline',
          desc: 'Understand farming activities, land-use context, resource requirements, and existing practices.',
        },
        {
          step: '02',
          title: 'Sustainable Farming Assessment',
          desc: 'Review relevant opportunities involving soil management, water efficiency, and agricultural practices.',
        },
        {
          step: '03',
          title: 'Climate Risk Considerations',
          desc: 'Identify relevant climate-related risks and opportunities affecting agricultural activities.',
        },
        {
          step: '04',
          title: 'FPO Capacity Development',
          desc: 'Understand organizational structures, operational processes, and development priorities.',
        },
        {
          step: '05',
          title: 'Project Development',
          desc: 'Explore eligible agricultural sustainability and climate-related project opportunities.',
        },
        {
          step: '06',
          title: 'Monitoring & Improvement',
          desc: 'Identify suitable indicators for tracking relevant environmental and organizational outcomes.',
        },
      ],
    },
    howWeWork: {
      heading: 'Working Together for Sustainable Agricultural Development.',
      description:
        'A collaborative approach that considers farmers, producer organizations, local conditions, and project objectives.',
      steps: [
        {
          num: '01',
          title: 'Understand Local Needs',
          desc: 'Review agricultural activities, farmer requirements, FPO objectives, and project context.',
        },
        {
          num: '02',
          title: 'Assess Existing Practices',
          desc: 'Evaluate relevant farming methods, resource use, organizational processes, and available information.',
        },
        {
          num: '03',
          title: 'Identify Opportunities',
          desc: 'Develop recommendations for sustainable practices, capacity building, and potential project development.',
        },
        {
          num: '04',
          title: 'Support Implementation',
          desc: 'Define action priorities, monitoring indicators, and practical next steps.',
        },
      ],
    },
    considerations: {
      label: 'AGRICULTURAL CAPABILITIES',
      heading: 'Supporting the Transition Towards Resilient Agriculture.',
      cards: [
        {
          title: 'Soil Health & Land Management',
          desc: 'Explore soil conservation, responsible land management, and relevant regenerative agriculture practices.',
        },
        {
          title: 'Water Resource Efficiency',
          desc: 'Identify opportunities involving efficient irrigation, water conservation, and improved resource management.',
        },
        {
          title: 'Farmer Producer Organizations',
          desc: 'Support organizational development, operational planning, and sustainability-focused capacity building.',
        },
        {
          title: 'Agricultural Carbon Opportunities',
          desc: 'Explore eligible agricultural practices and project methodologies that may support carbon-related initiatives.',
        },
      ],
    },
    capabilities: {
      heading: 'Creating Value Across Agricultural Landscapes.',
      description:
        'Targeted agricultural initiatives delivering community benefits and environmental improvement.',
      cards: [
        {
          title: 'Regenerative Agriculture',
          desc: 'Soil health, improved farming practices, cover cropping, and resource-efficient cultivation.',
        },
        {
          title: 'Agroforestry Systems',
          desc: 'Integrating trees with agricultural landscapes and exploring relevant climate and biodiversity benefits.',
        },
        {
          title: 'Sustainable Farming Systems',
          desc: 'Supporting efficient resource use, input optimization, and long-term agricultural resilience.',
        },
      ],
    },
    faqs: [
      {
        q: 'What is climate-smart agriculture?',
        a: 'It involves agricultural approaches that consider productivity, climate resilience, and relevant greenhouse gas reduction opportunities.',
      },
      {
        q: 'What is an FPO?',
        a: 'A Farmer Producer Organization is a collective organization formed by farmers to improve their economic and operational capabilities.',
      },
      {
        q: 'How can Alternate Green support an FPO?',
        a: 'Potential support areas include sustainability assessment, organizational advisory, capacity development, and eligible project planning.',
      },
      {
        q: 'Can agriculture projects generate carbon credits?',
        a: 'Some agricultural activities may qualify under specific carbon programmes and methodologies, subject to eligibility and applicable requirements.',
      },
      {
        q: 'What information is needed?',
        a: 'Relevant information may include agricultural activities, land details, farming practices, water usage, organizational structure, and project objectives.',
      },
      {
        q: 'Do you work with individual farmers?',
        a: 'Engagement suitability depends on project scale, location, objectives, and the proposed scope of work.',
      },
    ],
    cta: {
      heading: 'Let’s Build More Resilient Agricultural Communities.',
      description:
        'Discuss your agricultural sustainability goals, FPO requirements, or climate-related project opportunities with our team.',
      primaryBtn: 'Discuss an Agriculture Project',
      secondaryBtn: 'Explore Our Services',
    },
  },

  // =========================================================================
  // PAGE 05 — CARBON CREDITS & CLIMATE PROJECTS
  // =========================================================================
  'carbon-credits': {
    id: 'carbon-credits',
    routes: ['/services/carbon-credits', '/services/carbon-credits-climate-projects'],
    name: 'Carbon Credits & Climate Projects',
    seoTitle: 'Carbon Credits & Climate Projects | Alternate Green',
    seoDescription:
      'Explore carbon project opportunities through methodology assessment, project development guidance, carbon market understanding, and technical advisory.',
    hero: {
      eyebrow: 'CARBON MARKETS & CLIMATE PROJECT DEVELOPMENT',
      heading: 'Understand Carbon Markets. Develop Credible Climate Projects.',
      description:
        'Explore carbon project opportunities through methodology assessment, project development guidance, carbon market understanding, and technical advisory.',
      visualLabels: [
        'Carbon Markets',
        'Project Development',
        'Methodology Assessment',
        'Registry Requirements',
      ],
      primaryCta: { text: 'Discuss a Carbon Project', link: '/contact' },
      secondaryCta: { text: 'Explore Carbon Markets', link: '#framework' },
    },
    intro: {
      label: 'MARKET INTELLIGENCE',
      heading: 'Understand Carbon Markets with Greater Clarity.',
      description:
        'Carbon markets provide mechanisms through which eligible emission reductions and removals may be quantified and represented as carbon credits. Understanding methodologies, eligibility requirements, project documentation, and registry procedures is essential for responsible participation.',
      cards: [
        {
          tag: 'CONCEPT & DEFINITION',
          title: 'What Is a Carbon Credit?',
          desc: 'A carbon credit generally represents one metric tonne of carbon dioxide equivalent reduced or removed under an applicable carbon programme.',
          points: [
            'Represents 1 tCO2e reduced or removed',
            'Quantified against approved sectoral methodologies',
            'Tracked transparently through registry serial numbers',
          ],
        },
        {
          tag: 'INDEPENDENT SCRUTINY',
          title: 'Role of Independent Assessment',
          desc: 'Independent validation and verification help assess project design and reported outcomes against relevant methodologies and programme requirements.',
          points: [
            'Confirms technical additionality and baseline conservative rigor',
            'Examines monitoring data reconciliation and uncertainty buffers',
            'Eliminates greenwashing and safeguards credit market value',
          ],
        },
      ],
    },
    framework: {
      label: 'CORE PRINCIPLES',
      heading: 'Principles of High-Integrity Carbon Projects.',
      description:
        'Essential pillars that underpin verified emission reductions across compliance and voluntary carbon registries.',
      cards: [
        {
          step: '01',
          title: 'Additionality',
          desc: 'Evaluate whether the project meets the additionality requirements of its applicable methodology.',
        },
        {
          step: '02',
          title: 'Permanence',
          desc: 'Understand the durability of carbon removals and the management of potential reversal risks.',
        },
        {
          step: '03',
          title: 'Leakage & Boundary Assessment',
          desc: 'Consider whether project activities create emission changes outside the defined project boundary.',
        },
        {
          step: '04',
          title: 'Monitoring & Transparency',
          desc: 'Ensure that monitoring plans, data, calculations, and reporting are appropriately documented.',
        },
        {
          step: '05',
          title: 'Methodology Fit',
          desc: 'Determine whether approved standards and sectoral scopes accurately reflect project activity.',
        },
        {
          step: '06',
          title: 'Registry Compliance',
          desc: 'Align project design documentation with formal registry listing and issuance procedures.',
        },
      ],
    },
    howWeWork: {
      heading: 'From Climate Project Idea to Market Readiness.',
      description:
        'A structured advisory process that helps project developers understand the requirements and considerations involved in carbon project development.',
      steps: [
        {
          num: '01',
          title: 'Project Screening',
          desc: 'Understand project activities, location, objectives, potential eligibility, and available documentation.',
        },
        {
          num: '02',
          title: 'Methodology Assessment',
          desc: 'Explore potentially applicable methodologies, baseline assumptions, and programme requirements.',
        },
        {
          num: '03',
          title: 'Documentation & Technical Review',
          desc: 'Support the organization of project information, monitoring plans, and technical documentation.',
        },
        {
          num: '04',
          title: 'Registry & Market Guidance',
          desc: 'Discuss applicable registry procedures, project milestones, and relevant carbon market considerations.',
        },
      ],
    },
    considerations: {
      label: 'CARBON MARKET PRINCIPLES',
      heading: 'Understanding the Carbon Credit Lifecycle.',
      cards: [
        {
          title: 'Project Concept',
          desc: 'Define the project activity, location, objectives, and potential programme pathway.',
        },
        {
          title: 'Methodology & Design',
          desc: 'Evaluate applicable methodologies and project documentation requirements.',
        },
        {
          title: 'Assessment & Monitoring',
          desc: 'Understand validation, monitoring, and verification requirements.',
        },
        {
          title: 'Registry & Issuance',
          desc: 'Understand programme-specific registration and issuance procedures.',
        },
      ],
    },
    capabilities: {
      heading: 'Supporting Different Types of Climate Projects.',
      description:
        'Explore potential carbon project opportunities across relevant sectors, subject to methodology applicability and programme eligibility.',
      cards: [
        {
          title: 'Nature-Based Solutions',
          desc: 'Forestry, afforestation, reforestation, ecosystem restoration, and eligible land-use activities.',
        },
        {
          title: 'Renewable Energy',
          desc: 'Eligible renewable energy and clean energy-related project activities.',
        },
        {
          title: 'Industrial & Community Solutions',
          desc: 'Relevant energy efficiency, technology, and community-based climate initiatives.',
        },
      ],
    },
    faqs: [
      {
        q: 'What is a carbon credit?',
        a: 'A carbon credit generally represents one metric tonne of carbon dioxide equivalent reduced or removed under an applicable programme.',
      },
      {
        q: 'How are carbon credits generated?',
        a: 'Eligible project activities are developed under an applicable methodology, monitored, assessed, and processed according to programme and registry requirements.',
      },
      {
        q: 'What is a carbon registry?',
        a: 'A carbon registry maintains records of carbon projects, issued credits, ownership, transfers, and retirements under its specific programme.',
      },
      {
        q: 'Can every environmental project generate carbon credits?',
        a: 'No. Projects must meet the eligibility, methodology, monitoring, and programme requirements.',
      },
      {
        q: 'What is the difference between voluntary and compliance carbon markets?',
        a: 'Voluntary markets involve credit purchases and claims outside mandatory compliance obligations, while compliance markets operate under specific regulatory or legal frameworks.',
      },
      {
        q: 'How can a project developer get started?',
        a: 'Share the project location, activity type, available documentation, and objectives so that potential project requirements can be discussed.',
      },
    ],
    cta: {
      heading: 'Have a Climate Project in Mind?',
      description:
        'Discuss project feasibility, methodology requirements, carbon market considerations, and possible next steps with our team.',
      primaryBtn: 'Discuss Your Project',
      secondaryBtn: 'Explore Our Services',
    },
  },

  // =========================================================================
  // PAGE 06 — ENVIRONMENTAL SERVICES & DUE DILIGENCE
  // =========================================================================
  'environmental-due-diligence': {
    id: 'environmental-due-diligence',
    routes: ['/services/environmental-due-diligence', '/services/environmental-services-due-diligence'],
    name: 'Environmental Services & Due Diligence',
    seoTitle: 'Environmental Services & Due Diligence | Alternate Green',
    seoDescription:
      'Supporting organizations with structured environmental assessments, documentation reviews, risk identification, and sustainability-focused due diligence.',
    hero: {
      eyebrow: 'ENVIRONMENTAL ASSESSMENT & DUE DILIGENCE',
      heading: 'Understand Environmental Risks Before They Become Challenges.',
      description:
        'Supporting organizations with structured environmental assessments, documentation reviews, risk identification, and sustainability-focused due diligence.',
      visualLabels: [
        'Environmental Assessment',
        'Risk Identification',
        'Compliance Review',
        'Due Diligence',
      ],
      primaryCta: { text: 'Discuss an Assessment', link: '/contact' },
      secondaryCta: { text: 'Explore Our Approach', link: '#framework' },
    },
    intro: {
      label: 'ENVIRONMENTAL RESPONSIBILITY',
      heading: 'Making Environmental Decisions with Better Information.',
      description:
        'Environmental due diligence helps organizations understand relevant environmental conditions, potential liabilities, and compliance-related considerations before making important operational or investment decisions.',
      cards: [
        {
          tag: 'SITE & OPERATION',
          title: 'Environmental Assessment',
          desc: 'Review available environmental information, operational practices, and potential areas of environmental concern.',
          points: [
            'Operational environmental impact evaluation',
            'Resource utilization and pollution abatement review',
            'Environmental documentation screening',
          ],
        },
        {
          tag: 'TRANSACTION & RISK',
          title: 'Environmental Due Diligence',
          desc: 'Support structured reviews of relevant environmental documentation, risks, and potential liabilities within an agreed scope.',
          points: [
            'Pre-acquisition and investment risk assessments',
            'Historical contamination indicators review',
            'Permit and compliance registry reconciliation',
          ],
        },
      ],
    },
    framework: {
      label: 'OUR ASSESSMENT APPROACH',
      heading: 'A Structured Approach to Environmental Due Diligence.',
      description:
        'Each engagement is tailored to the project, location, available documentation, applicable requirements, and assessment objectives.',
      cards: [
        {
          step: '01',
          title: 'Project & Site Understanding',
          desc: 'Understand the site, project activities, operational context, and assessment requirements.',
        },
        {
          step: '02',
          title: 'Documentation Review',
          desc: 'Review available permits, environmental reports, records, policies, and relevant supporting documentation.',
        },
        {
          step: '03',
          title: 'Environmental Risk Identification',
          desc: 'Identify potential environmental concerns based on the information and scope available.',
        },
        {
          step: '04',
          title: 'Regulatory Considerations',
          desc: 'Review relevant environmental requirements and available compliance documentation.',
        },
        {
          step: '05',
          title: 'Technical Assessment',
          desc: 'Evaluate observations, identified gaps, and environmental considerations.',
        },
        {
          step: '06',
          title: 'Findings & Recommendations',
          desc: 'Prepare structured findings and recommendations for appropriate next steps.',
        },
      ],
    },
    howWeWork: {
      heading: 'A Clear Process for Better Environmental Decisions.',
      description:
        'A systematic process that helps organizations understand relevant environmental information and assessment outcomes.',
      steps: [
        {
          num: '01',
          title: 'Define the Scope',
          desc: 'Establish the site, project, operational boundaries, objectives, and required review areas.',
        },
        {
          num: '02',
          title: 'Review Available Evidence',
          desc: 'Collect and examine relevant reports, records, permits, and documentation.',
        },
        {
          num: '03',
          title: 'Assess Environmental Considerations',
          desc: 'Evaluate potential risks, information gaps, and applicable requirements.',
        },
        {
          num: '04',
          title: 'Report Findings',
          desc: 'Communicate observations, limitations, recommendations, and next steps.',
        },
      ],
    },
    considerations: {
      label: 'ENVIRONMENTAL FOCUS AREAS',
      heading: 'Understanding the Environmental Dimensions of a Project.',
      cards: [
        {
          title: 'Land & Soil',
          desc: 'Consider land conditions, potential contamination indicators, and relevant land-use considerations.',
        },
        {
          title: 'Water Resources',
          desc: 'Review relevant water usage, discharge information, water management, and available monitoring records.',
        },
        {
          title: 'Air & Emissions',
          desc: 'Consider relevant air emission sources, available monitoring information, and environmental performance records.',
        },
        {
          title: 'Waste & Resource Management',
          desc: 'Review waste handling, resource efficiency, disposal practices, and relevant documentation.',
        },
      ],
    },
    capabilities: {
      heading: 'Supporting Responsible Decisions Across Industries.',
      description:
        'Applied environmental diligence tailored to asset profiles and corporate transactions.',
      cards: [
        {
          title: 'Industrial Facilities',
          desc: 'Environmental documentation, operational considerations, and potential compliance gaps.',
        },
        {
          title: 'Infrastructure & Real Estate',
          desc: 'Site-related environmental information, ecological sensitivity, and relevant project considerations.',
        },
        {
          title: 'Corporate & Investment Decisions',
          desc: 'Environmental risk information supporting structured business, M&A, and investment assessments.',
        },
      ],
    },
    faqs: [
      {
        q: 'What is environmental due diligence?',
        a: 'It is a structured review of relevant environmental information to identify potential risks, liabilities, and compliance-related considerations.',
      },
      {
        q: 'When is environmental due diligence required?',
        a: 'It may be useful before acquisitions, investments, infrastructure development, property transactions, or major operational changes.',
      },
      {
        q: 'What documents are required?',
        a: 'Requirements depend on the engagement and may include permits, environmental reports, site information, monitoring records, and operational documentation.',
      },
      {
        q: 'What is an environmental assessment?',
        a: 'It is an evaluation of relevant environmental conditions, impacts, risks, or performance within a defined scope.',
      },
      {
        q: 'Does an assessment guarantee regulatory compliance?',
        a: 'No. An assessment provides findings within its agreed scope and available evidence. Formal compliance determinations may require authorized professionals or regulatory authorities.',
      },
      {
        q: 'Can the assessment be customized?',
        a: 'Yes. The scope should be aligned with the project type, site conditions, applicable requirements, and client objectives.',
      },
    ],
    cta: {
      heading: 'Make Your Next Environmental Decision with Confidence.',
      description:
        'Discuss your environmental assessment or due diligence requirements with our team.',
      primaryBtn: 'Discuss an Assessment',
      secondaryBtn: 'Explore Our Services',
    },
  },

  // =========================================================================
  // PAGE 07 — ENERGY & RESOURCE AUDITS
  // =========================================================================
  'energy-audits': {
    id: 'energy-audits',
    routes: ['/services/energy-audits', '/services/energy-resource-audits'],
    name: 'Energy & Resource Audits',
    seoTitle: 'Energy & Resource Audits | Alternate Green',
    seoDescription:
      'Helping organizations assess energy and resource consumption, identify operational inefficiencies, and explore practical opportunities for improved performance.',
    hero: {
      eyebrow: 'ENERGY EFFICIENCY & RESOURCE OPTIMIZATION',
      heading: 'Understand Resource Use. Identify Opportunities for Greater Efficiency.',
      description:
        'Helping organizations assess energy and resource consumption, identify operational inefficiencies, and explore practical opportunities for improved performance.',
      visualLabels: [
        'Energy Assessment',
        'Resource Efficiency',
        'Consumption Analysis',
        'Improvement Planning',
      ],
      primaryCta: { text: 'Request an Energy Assessment', link: '/contact' },
      secondaryCta: { text: 'Explore Our Expertise', link: '#framework' },
    },
    intro: {
      label: 'SMARTER RESOURCE MANAGEMENT',
      heading: 'Turn Resource Data into Better Operational Decisions.',
      description:
        'Energy and resource audits help organizations understand consumption patterns, identify areas of inefficiency, and evaluate opportunities to improve operational performance and resource utilization.',
      cards: [
        {
          tag: 'POWER & UTILITIES',
          title: 'Energy Assessment',
          desc: 'Review energy consumption, operating patterns, equipment usage, and relevant efficiency opportunities.',
          points: [
            'Utility bill analysis and load profile mapping',
            'Equipment and major operational system review',
            'Identification of energy conservation measures',
          ],
        },
        {
          tag: 'CIRCULARITY & INPUTS',
          title: 'Resource Optimization',
          desc: 'Understand the use of water, materials, fuel, and other resources to identify potential improvement areas.',
          points: [
            'Water mass balance and recycling potential',
            'Process fuel optimization and thermal efficiency',
            'Material waste reduction and circular strategies',
          ],
        },
      ],
    },
    framework: {
      label: 'OUR AUDIT APPROACH',
      heading: 'A Structured Framework for Energy & Resource Efficiency.',
      description:
        'A systematic review of resource consumption, operational processes, and improvement opportunities based on available data and the agreed assessment scope.',
      cards: [
        {
          step: '01',
          title: 'Initial Data Collection',
          desc: 'Gather relevant utility bills, consumption records, equipment information, and operational data.',
        },
        {
          step: '02',
          title: 'Consumption Analysis',
          desc: 'Review energy and resource consumption patterns across relevant activities.',
        },
        {
          step: '03',
          title: 'Operational Assessment',
          desc: 'Understand equipment usage, operating schedules, processes, and potential inefficiencies.',
        },
        {
          step: '04',
          title: 'Opportunity Identification',
          desc: 'Identify potential efficiency measures and areas for improved resource utilization.',
        },
        {
          step: '05',
          title: 'Improvement Evaluation',
          desc: 'Evaluate possible interventions based on operational relevance and available information.',
        },
        {
          step: '06',
          title: 'Recommendations & Reporting',
          desc: 'Present findings, improvement opportunities, and suggested next steps.',
        },
      ],
    },
    howWeWork: {
      heading: 'From Consumption Data to Efficiency Opportunities.',
      description:
        'A practical process that connects operational information with opportunities for responsible resource management.',
      steps: [
        {
          num: '01',
          title: 'Understand Operations',
          desc: 'Discuss facility activities, operating patterns, resource requirements, and assessment objectives.',
        },
        {
          num: '02',
          title: 'Review Consumption Data',
          desc: 'Collect and analyze available energy, water, fuel, and resource consumption records.',
        },
        {
          num: '03',
          title: 'Identify Improvement Areas',
          desc: 'Explore efficiency opportunities across equipment, processes, and resource management.',
        },
        {
          num: '04',
          title: 'Prepare Recommendations',
          desc: 'Document findings and suggest appropriate improvement priorities for further evaluation.',
        },
      ],
    },
    considerations: {
      label: 'OUR RESOURCE FOCUS',
      heading: 'Looking Beyond Energy Consumption.',
      cards: [
        {
          title: 'Electricity & Energy',
          desc: 'Understand electricity usage, load patterns, and energy efficiency opportunities.',
        },
        {
          title: 'Water Resources',
          desc: 'Review water consumption patterns and potential conservation opportunities.',
        },
        {
          title: 'Fuel & Operations',
          desc: 'Evaluate fuel usage and operational activities that may influence resource consumption.',
        },
        {
          title: 'Materials & Waste',
          desc: 'Identify opportunities involving material efficiency, waste reduction, and responsible resource management.',
        },
      ],
    },
    capabilities: {
      heading: 'Supporting Efficiency Across Different Industries.',
      description:
        'Practical efficiency assessments tailored to diverse operational environments and facilities.',
      cards: [
        {
          title: 'Manufacturing & Heavy Industry',
          desc: 'Energy and resource consumption across production activities, motor systems, boilers, and equipment.',
        },
        {
          title: 'Commercial Buildings & Campuses',
          desc: 'Electricity usage, HVAC operations, lighting, and relevant facility efficiency opportunities.',
        },
        {
          title: 'Infrastructure & Utilities',
          desc: 'Resource management, pumping systems, operational performance, and long-term improvement planning.',
        },
      ],
    },
    faqs: [
      {
        q: 'What is an energy audit?',
        a: 'An energy audit is a structured review of energy consumption and operational practices to identify potential efficiency improvements.',
      },
      {
        q: 'What is a resource audit?',
        a: 'A resource audit examines how an organization uses resources such as energy, water, fuel, and materials.',
      },
      {
        q: 'What information is needed?',
        a: 'Utility bills, equipment details, operational schedules, production information, and relevant consumption records may be required.',
      },
      {
        q: 'Can an audit help reduce operating costs?',
        a: 'Identifying inefficiencies may reveal opportunities to improve resource use and potentially reduce operational expenses. Actual savings depend on implementation and operating conditions.',
      },
      {
        q: 'Who can benefit from an energy audit?',
        a: 'Manufacturers, commercial facilities, industrial operations, infrastructure operators, and other organizations with significant energy or resource consumption.',
      },
      {
        q: 'What happens after an audit?',
        a: 'The findings can be used to prioritize improvement opportunities, evaluate possible interventions, and establish an implementation plan.',
      },
    ],
    cta: {
      heading: 'Find Opportunities to Use Resources More Efficiently.',
      description:
        'Discuss your energy consumption, resource management, and operational efficiency goals with our team.',
      primaryBtn: 'Request an Assessment',
      secondaryBtn: 'Explore Our Services',
    },
  },
};

