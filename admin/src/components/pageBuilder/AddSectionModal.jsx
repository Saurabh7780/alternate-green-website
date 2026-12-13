import React, { useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../form/Input';
import Textarea from '../form/Textarea';
import {
  Plus,
  Layers,
  Sparkles,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  FileText,
  LayoutGrid,
  Send,
  Flag,
  Users,
} from 'lucide-react';

const PRESETS = [
  {
    type: 'hero',
    name: 'Hero Banner',
    desc: 'Top viewport headline with pill badge, description, image, and CTA buttons.',
    icon: Flag,
    defaultContent: {
      badge: 'CLIMATE INTEGRITY & ASSURANCE',
      heading: 'Defending Climate Integrity with Rigorous Carbon Assurance',
      subheading: 'Technical assessment and greenhouse gas validation supporting credible climate action across compliance and voluntary registries.',
      cta_text: 'Explore Assurance Services',
      cta_url: '/services',
      secondary_cta_text: 'Contact Our Auditors',
      secondary_cta_url: '/contact',
      image_url: '/images/solar_wind_island.jpg',
    },
  },
  {
    type: 'statement',
    name: 'Statement / Mission',
    desc: 'High-impact central statement with supporting narrative and evidence-led focus.',
    icon: ShieldCheck,
    defaultContent: {
      badge: 'OUR COMMITMENT',
      heading: 'Methodological Precision That Withstands Global Scrutiny',
      subheading: 'Every verification statement is backed by empirical measurements, on-site sampling, and independent review.',
      cta_text: 'Learn About Our Approach',
      cta_url: '/about',
    },
  },
  {
    type: 'intro',
    name: 'Introduction / Overview',
    desc: 'Structured introduction with eyebrow badge, bold headline, and contextual paragraph.',
    icon: FileText,
    defaultContent: {
      badge: 'TECHNICAL EXCELLENCE',
      heading: 'Structured Technical Advisory for Credible Environmental Action',
      subheading: 'From initial carbon baseline analysis to regulatory compliance and voluntary market crediting, our multidisciplinary team ensures empirical accuracy.',
    },
  },
  {
    type: 'solutions_grid',
    name: 'Solutions & Services Grid',
    desc: 'Responsive 3-column interactive cards grid with badge pills and service links.',
    icon: LayoutGrid,
    defaultContent: {
      badge: 'WHAT WE DO',
      heading: 'Our Core Assurance & Advisory Solutions',
      subheading: 'We bring together carbon expertise, environmental understanding, and sustainability advisory to help organizations address climate-related challenges.',
      items: [
        { title: 'Carbon Project Verification', desc: 'Technical assessment under UNFCCC CDM, Verra VCS, Gold Standard, and GCC.', link: '/services' },
        { title: 'ESG & Corporate Reporting', desc: 'Materiality analysis, BRSR disclosure alignment, and sustainability assurance.', link: '/services' },
        { title: 'Industrial Decarbonization', desc: 'Scope 1, 2, and 3 emissions roadmaps with science-based milestone tracking.', link: '/services' },
      ],
    },
  },
  {
    type: 'audit_lifecycle',
    name: 'Process / Audit Roadmap',
    desc: 'Structured multi-stage audit process roadmap with phase badges.',
    icon: Layers,
    defaultContent: {
      badge: 'AUDIT LIFECYCLE',
      heading: 'A Methodical, Evidence-Based Assessment Journey',
      subheading: 'Transparent, traceable verification ensuring complete compliance with international standards.',
      steps: [
        { num: '01', badge: 'Phase 01', title: 'Scope & Baseline Review', desc: 'Boundary definition and baseline data evaluation.' },
        { num: '02', badge: 'Phase 02', title: 'Methodology Alignment', desc: 'Applicability criteria and additionality checks.' },
        { num: '03', badge: 'Phase 03', title: 'On-Site / Desk Audit', desc: 'Telemetry, instrumentation, and record verification.' },
        { num: '04', badge: 'Phase 04', title: 'Technical Review & Opinion', desc: 'Independent committee scrutinizes findings for registry issuance.' },
      ],
    },
  },
  {
    type: 'faq',
    name: 'FAQ Accordion',
    desc: 'Expandable technical questions and answers accordion.',
    icon: HelpCircle,
    defaultContent: {
      badge: 'FREQUENTLY ASKED QUESTIONS',
      heading: 'Clarifying the Verification Process',
      subheading: 'Answers to common inquiries regarding audit scopes, registries, and timelines.',
      faqs: [
        { question: 'What carbon registries do you verify projects under?', answer: 'We support projects under UNFCCC CDM, Verra VCS, Gold Standard, GCC, and domestic compliance registries.' },
        { question: 'How long does an audit engagement take?', answer: 'Typical desk and field reviews take 4 to 8 weeks depending on project complexity and documentation readiness.' },
      ],
    },
  },
  {
    type: 'cta',
    name: 'Call To Action (CTA)',
    desc: 'Closing call to action with dual action buttons and credibility tokens.',
    icon: Send,
    defaultContent: {
      eyebrow: "LET'S BUILD A SUSTAINABLE FUTURE",
      heading: 'Ready to Advance Your Climate Initiatives?',
      description: 'Whether you require greenhouse gas verification, ESG reporting alignment, or project feasibility analysis, our accredited specialists are here to assist.',
      primary_btn_text: 'Discuss Your Project',
      primary_btn_url: '/contact',
      secondary_btn_text: 'Explore All Services',
      secondary_btn_url: '/services',
    },
  },
  {
    type: 'team',
    name: 'Team / Experts Showcase',
    desc: '4-column glassmorphism cards showcasing verified specialists, titles, and profiles.',
    icon: Users,
    defaultContent: {
      badge: 'Our Team',
      heading: 'Meet Our Experts',
      subheading: 'Experienced specialists dedicated to providing accredited environmental solutions.',
      members: [
        { name: 'Kaviraj Singh', role: 'Senior Partner & Founder', specialization: 'Specialization: Lead GHG Audits & Carbon Governance', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&auto=format&fit=crop&q=80', link: '/contact' },
        { name: 'Priyanka Sharma', role: 'ESG & Sustainability Lead', specialization: 'Specialization: BRSR & GRI Assurance', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80', link: '/contact' },
      ],
    },
  },
  {
    type: 'milestones',
    name: 'Journey & Milestones',
    desc: 'Timeline cards displaying organizational foundation, growth phases, and achievements.',
    icon: Flag,
    defaultContent: {
      badge: 'OUR JOURNEY',
      heading: 'A Vision Focused on Environmental Progress.',
      subheading: 'Alternate Green’s journey is shaped by the growing need for credible environmental assessment.',
      items: [
        { num: 'Milestone 01', title: 'Our Foundation', desc: 'A commitment to supporting environmental responsibility through technical expertise.' },
        { num: 'Milestone 02', title: 'Developing Expertise', desc: 'Expanding knowledge across environmental assessment and carbon management.' },
      ],
    },
  },
  {
    type: 'standards',
    name: 'Technical Frameworks & Standards',
    desc: 'Framework badges and standards cards (GHG Protocol, ISO 14064, Verra, etc.).',
    icon: ShieldCheck,
    defaultContent: {
      badge: 'TECHNICAL FRAMEWORKS',
      heading: 'Guided by Recognized Environmental Standards.',
      subheading: 'International standards addressing quantification, monitoring, reporting, and verification.',
      items: [
        { name: 'GHG Protocol', title: 'Emissions Accounting Standard', desc: 'A widely recognized framework for measuring greenhouse gas emissions.' },
        { name: 'ISO 14064', title: 'Quantification & Verification', desc: 'International standards addressing verification of GHG emissions and removals.' },
      ],
    },
  },
  {
    type: 'why_us',
    name: 'Why Alternate Green / Differentiators',
    desc: 'Key differentiators emphasizing technical knowledge, transparency, and integrity.',
    icon: CheckCircle2,
    defaultContent: {
      badge: 'WHY ALTERNATE GREEN',
      heading: 'Confidence Built on Knowledge, Transparency, and Integrity.',
      subheading: 'Informed decisions, credible information, and a responsible approach to assessment.',
      items: [
        { title: 'Technical Understanding', desc: 'Structured analysis, relevant methodologies, and technical accuracy.' },
        { title: 'Evidence-Based Approach', desc: 'Supporting documentation, reliable data, and careful evaluation.' },
      ],
    },
  },
  {
    type: 'custom',
    name: 'Custom Content Block',
    desc: 'Flexible layout block with headline, description, and custom JSON structure.',
    icon: Sparkles,
    defaultContent: {
      badge: 'CUSTOM SECTION',
      heading: 'Custom Section Headline',
      subheading: 'Custom narrative paragraph text.',
    },
  },
];

export default function AddSectionModal({ isOpen, onClose, onAddSection }) {
  const [selectedType, setSelectedType] = useState('hero');
  const [formData, setFormData] = useState({
    title: 'Hero Banner',
    badge: 'CLIMATE INTEGRITY & ASSURANCE',
    heading: 'Defending Climate Integrity with Rigorous Carbon Assurance',
    subheading: 'Technical assessment and greenhouse gas validation supporting credible climate action across compliance and voluntary registries.',
    cta_text: 'Explore Assurance Services',
    cta_url: '/services',
    image_url: '/images/solar_wind_island.jpg',
  });

  const handleSelectPreset = (type) => {
    setSelectedType(type);
    const preset = PRESETS.find((p) => p.type === type) || PRESETS[0];
    setFormData({
      title: preset.name,
      badge: preset.defaultContent.badge || preset.defaultContent.eyebrow || '',
      heading: preset.defaultContent.heading || '',
      subheading: preset.defaultContent.subheading || preset.defaultContent.description || '',
      cta_text: preset.defaultContent.cta_text || preset.defaultContent.primary_btn_text || '',
      cta_url: preset.defaultContent.cta_url || preset.defaultContent.primary_btn_url || '',
      image_url: preset.defaultContent.image_url || '',
    });
  };

  const handleConfirm = () => {
    const preset = PRESETS.find((p) => p.type === selectedType) || PRESETS[0];
    const newContent = {
      ...preset.defaultContent,
      badge: formData.badge,
      heading: formData.heading,
      subheading: formData.subheading,
    };
    if (formData.cta_text) {
      newContent.cta_text = formData.cta_text;
      newContent.cta_url = formData.cta_url;
    }
    if (formData.image_url) {
      newContent.image_url = formData.image_url;
    }

    onAddSection({
      block_type: selectedType,
      block_title: formData.title || preset.name,
      content: newContent,
      is_active: 1,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Section to Page"
      size="lg"
      footer={
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, width: '100%' }}>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleConfirm} icon={<Plus size={16} />}>
            Add Section to Page
          </Button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: 8, fontSize: '0.8125rem', fontWeight: 600, color: '#112F22' }}>
            Choose Section Preset / Template
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
            {PRESETS.map((p) => {
              const Icon = p.icon;
              const isSelected = selectedType === p.type;
              return (
                <div
                  key={p.type}
                  onClick={() => handleSelectPreset(p.type)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 10,
                    border: isSelected ? '2px solid #165B3B' : '1px solid #E5E7EB',
                    background: isSelected ? '#EFF6F2' : '#FFFFFF',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <div style={{ color: isSelected ? '#165B3B' : '#6B7280' }}>
                      <Icon size={18} />
                    </div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: isSelected ? '#165B3B' : '#112F22' }}>
                      {p.name}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#6B7280', lineHeight: 1.35 }}>
                    {p.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 16, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <Input
              label="Section Internal Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Hero Section, Services Grid"
              required
            />
            <Input
              label="Badge / Eyebrow Pill"
              value={formData.badge}
              onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
              placeholder="e.g. ACCREDITED CARBON ADVISORY"
            />
          </div>

          <Input
            label="Section Main Headline"
            value={formData.heading}
            onChange={(e) => setFormData({ ...formData, heading: e.target.value })}
            placeholder="e.g. Defending Climate Integrity with Rigorous Carbon Assurance"
            required
          />

          <Textarea
            label="Section Subheading / Description"
            value={formData.subheading}
            onChange={(e) => setFormData({ ...formData, subheading: e.target.value })}
            rows={3}
            placeholder="Supporting narrative or contextual paragraph..."
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <Input
              label="CTA Button Text"
              value={formData.cta_text}
              onChange={(e) => setFormData({ ...formData, cta_text: e.target.value })}
              placeholder="e.g. Explore Services"
            />
            <Input
              label="Destination URL"
              value={formData.cta_url}
              onChange={(e) => setFormData({ ...formData, cta_url: e.target.value })}
              placeholder="e.g. /services or /contact"
            />
          </div>
        </div>
      </div>
    </Modal>
  );
}
