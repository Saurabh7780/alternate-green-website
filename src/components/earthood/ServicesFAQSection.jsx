import React from 'react';
import HomeFAQSection from './HomeFAQSection';
import usePageContent from '../../hooks/usePageContent';

export default function ServicesFAQSection() {
  const { getBlockContent } = usePageContent('services');
  const faqContent = getBlockContent('faq', {
    badge: 'SERVICES FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Have questions about our climate, carbon, or environmental consultancy services? Connect with our team to discuss your project requirements.',
    call_card_btn_text: 'Discuss Your Project',
    call_card_btn_url: '/contact',
  });

  const faqs = [
    {
      q: 'What climate and environmental services does Alternate Green provide?',
      a: 'Alternate Green focuses on climate and environmental consultancy, including carbon project assessment, greenhouse gas accounting, ESG and sustainability advisory, decarbonization support, environmental due diligence, and relevant project advisory. The exact scope depends on the requirements of each engagement.',
    },
    {
      q: 'What is the difference between carbon validation and verification?',
      a: 'Validation generally evaluates whether a proposed climate project is designed in accordance with applicable requirements and methodologies. Verification assesses reported project information and outcomes against the relevant criteria. Both processes depend on the applicable carbon program and the authorized scope of the assessment body.',
    },
    {
      q: 'What is GHG accounting, and why is it important?',
      a: "Greenhouse gas accounting involves identifying, measuring, and reporting emissions associated with an organization's activities. It helps organizations understand their emissions footprint, identify significant sources, and make informed decisions about emissions reduction.",
    },
    {
      q: 'What information is needed to begin a carbon project assessment?',
      a: 'The information depends on the project type and applicable methodology. It may include project descriptions, boundaries, baseline information, monitoring data, technical documentation, activity records, and other supporting evidence.',
    },
    {
      q: 'Can Alternate Green support organizations with ESG and sustainability reporting?',
      a: "Alternate Green can discuss ESG and sustainability-related requirements, including relevant environmental information, reporting considerations, and sustainability improvement priorities. The scope and deliverables are determined according to the organization's needs and applicable frameworks.",
    },
    {
      q: 'Which carbon standards and methodologies are relevant to your services?',
      a: "Depending on the project and engagement, relevant frameworks may include the GHG Protocol, ISO 14064 standards, UNFCCC-related methodologies, and applicable voluntary carbon program requirements. The appropriate framework is identified according to the project's scope and eligibility.",
    },
  ];

  const formattedFaqs = Array.isArray(faqContent.faqs) && faqContent.faqs.length > 0
    ? faqContent.faqs.map(f => ({ q: f.question || f.q, a: f.answer || f.a }))
    : faqs;

  return (
    <HomeFAQSection
      eyebrow={faqContent.badge || 'SERVICES FAQS'}
      mainHeading={faqContent.heading ? (
        faqContent.heading.includes('Asked') ? (
          <>
            {faqContent.heading.split('Asked')[0]}<br />Asked<br />{faqContent.heading.split('Asked')[1]?.trim() || 'Questions'}
          </>
        ) : faqContent.heading
      ) : (<>Frequently<br />Asked<br />Questions</>)}
      callCardTitle={faqContent.call_card_title || 'Discuss Your Project'}
      callCardSub={faqContent.call_card_sub || 'Have questions about our climate, carbon, or environmental consultancy services? Connect with our team to discuss your project requirements.'}
      callCardBtnText={faqContent.call_card_btn_text || 'Discuss Your Project'}
      callCardBtnLink={faqContent.call_card_btn_url || '/contact'}
      faqs={formattedFaqs}
    />
  );
}
