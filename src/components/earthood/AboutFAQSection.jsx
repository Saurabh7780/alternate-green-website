import React from 'react';
import HomeFAQSection from './HomeFAQSection';
import usePageContent from '../../hooks/usePageContent';

export default function AboutFAQSection() {
  const { getBlockContent } = usePageContent('about');
  const faqContent = getBlockContent('faq', {
    badge: 'ABOUT FAQS',
    heading: 'Getting to Know Alternate Green.',
    call_card_title: 'Get to Know Our Team',
    call_card_sub: 'Have questions about our organization, expertise, or approach? Connect with our team to learn more about Alternate Green.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_url: '/contact',
  });

  const faqs = [
    {
      q: 'What is Alternate Green?',
      a: 'Alternate Green is an environmental and climate-focused consultancy working around carbon management, environmental assessment, and sustainability-related initiatives. We aim to support organizations with informed guidance, technical understanding, and responsible approaches to environmental challenges.',
    },
    {
      q: 'What is the vision behind Alternate Green?',
      a: 'Our vision is to contribute to a more environmentally responsible future by supporting credible climate initiatives, encouraging transparency, and helping organizations make informed sustainability decisions.',
    },
    {
      q: 'What makes Alternate Green different?',
      a: 'We emphasize a practical and evidence-led approach to environmental work. Our focus is on understanding project requirements, applying relevant technical knowledge, and communicating findings clearly and responsibly.',
    },
    {
      q: 'Which industries and organizations can work with Alternate Green?',
      a: 'Organizations, project developers, businesses, and stakeholders involved in carbon management, renewable energy, environmental initiatives, and sustainability-related activities may approach us to discuss their requirements.',
    },
    {
      q: 'Does Alternate Green follow international environmental standards?',
      a: 'Our work takes relevant international environmental and greenhouse gas frameworks into consideration, depending on the scope of an engagement. Applicable standards and methodologies are identified according to project requirements and the nature of the assessment.',
    },
    {
      q: 'How can I learn more about Alternate Green or collaborate with the company?',
      a: 'You can contact our team through the Contact Us page and share your organization details, project background, or collaboration interests. Our team can then understand your requirements and discuss suitable next steps.',
    },
  ];

  const formattedFaqs = Array.isArray(faqContent.faqs) && faqContent.faqs.length > 0
    ? faqContent.faqs.map(f => ({ q: f.question || f.q, a: f.answer || f.a }))
    : faqs;

  return (
    <HomeFAQSection
      eyebrow={faqContent.badge || 'ABOUT FAQS'}
      mainHeading={faqContent.heading ? (
        faqContent.heading.includes('Alternate Green') ? (
          <>
            {faqContent.heading.split('Alternate Green')[0]}<br />Alternate Green.
          </>
        ) : faqContent.heading
      ) : (<>Getting to Know<br />Alternate Green.</>)}
      callCardTitle={faqContent.call_card_title || 'Get to Know Our Team'}
      callCardSub={faqContent.call_card_sub || 'Have questions about our organization, expertise, or approach? Connect with our team to learn more about Alternate Green.'}
      callCardBtnText={faqContent.call_card_btn_text || 'Contact Our Team'}
      callCardBtnLink={faqContent.call_card_btn_url || '/contact'}
      faqs={formattedFaqs}
    />
  );
}
