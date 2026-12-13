import React from 'react';
import HomeFAQSection from './HomeFAQSection';
import usePageContent from '../../hooks/usePageContent';

export default function ProjectsFAQSection() {
  const { getBlockContent } = usePageContent('projects');
  const faqContent = getBlockContent('faq', {
    badge: 'PROJECT FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Have a climate, carbon, or environmental project in mind? Connect with our team to understand the relevant services and possible next steps.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_url: '/contact',
  });

  const defaultFaqs = [
    {
      q: 'What types of projects does Alternate Green support?',
      a: 'We support projects across renewable energy, nature-based solutions, agriculture and forestry, industrial energy efficiency, carbon management, and environmental assessment. The exact scope depends on the objectives of the engagement.',
    },
    {
      q: 'Does Alternate Green work across different industries?',
      a: 'Yes. We work with organizations across energy, manufacturing, agriculture, infrastructure, and commercial sectors seeking to understand emissions, improve sustainability performance, or advance climate projects.',
    },
    {
      q: 'Can I discuss a project before starting an engagement?',
      a: 'Yes. We encourage early discussions to understand your project scope, timeline, data availability, and applicable requirements before outlining a formal scope of work.',
    },
    {
      q: 'What information is needed to evaluate a project?',
      a: 'Key information typically includes project documentation, baseline data, monitoring records, technical specifications, and relevant regulatory or standard requirements, depending on the assessment.',
    },
    {
      q: 'Which environmental frameworks do you consider?',
      a: 'The relevant frameworks depend on the project and service requirements. These may include applicable GHG accounting standards, carbon program methodologies, environmental guidelines, and sustainability reporting frameworks.',
    },
    {
      q: 'How does Alternate Green maintain transparency?',
      a: 'We emphasize clearly defined project scopes, relevant supporting documentation, structured assessment processes, and transparent communication throughout the engagement.',
    },
  ];

  const formattedFaqs = Array.isArray(faqContent.faqs) && faqContent.faqs.length > 0
    ? faqContent.faqs.map(f => ({ q: f.question || f.q, a: f.answer || f.a }))
    : defaultFaqs;

  return (
    <HomeFAQSection
      eyebrow={faqContent.badge || 'PROJECT FAQS'}
      mainHeading={faqContent.heading ? (
        faqContent.heading.includes('Asked') ? (
          <>
            {faqContent.heading.split('Asked')[0]}<br />Asked<br />{faqContent.heading.split('Asked')[1]?.trim() || 'Questions'}
          </>
        ) : faqContent.heading
      ) : (<>Frequently<br />Asked<br />Questions</>)}
      callCardTitle={faqContent.call_card_title || 'Discuss Your Project'}
      callCardSub={faqContent.call_card_sub || 'Have a climate, carbon, or environmental project in mind? Connect with our team to understand the relevant services and possible next steps.'}
      callCardBtnText={faqContent.call_card_btn_text || 'Contact Our Team'}
      callCardBtnLink={faqContent.call_card_btn_url || '/contact'}
      faqs={formattedFaqs}
    />
  );
}
