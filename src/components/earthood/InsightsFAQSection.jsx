import React from 'react';
import HomeFAQSection from './HomeFAQSection';

export default function InsightsFAQSection({
  eyebrow,
  heading,
  callCardTitle,
  callCardSub,
  callCardBtnText,
  callCardBtnLink,
  faqs: faqsProp,
}) {
  const defaultFaqs = [
    {
      q: 'What kind of insights does Alternate Green publish?',
      a: 'We share educational content, industry perspectives, and practical information related to carbon markets, GHG accounting, climate action, environmental assessment, and sustainability.',
    },
    {
      q: 'How often are new articles published?',
      a: 'New articles and updates are published as relevant research, industry developments, and company-approved insights become available.',
    },
    {
      q: 'Can I contribute an article or collaborate with Alternate Green?',
      a: 'Yes. Professionals and organizations can contact our team to discuss relevant knowledge-sharing and collaboration opportunities.',
    },
    {
      q: 'Are the articles suitable for beginners?',
      a: 'Yes. Our content aims to explain important environmental and carbon-market concepts in an accessible and informative manner.',
    },
    {
      q: 'Can I use the information for professional or academic purposes?',
      a: 'Articles may be used as general educational resources. Readers should consult the relevant standards, methodologies, and official documentation before making professional decisions.',
    },
    {
      q: 'How can I stay updated with new insights?',
      a: "Subscribe to our newsletter or follow Alternate Green's official communication channels for updates.",
    },
  ];

  const faqs = Array.isArray(faqsProp) && faqsProp.length > 0
    ? faqsProp.map((item) => ({
        q: item.question || item.q || '',
        a: item.answer || item.a || '',
      }))
    : defaultFaqs;

  return (
    <HomeFAQSection
      eyebrow={eyebrow || 'INSIGHTS FAQS'}
      mainHeading={
        heading ? (
          typeof heading === 'string' && heading.includes('<br') ? (
            <span dangerouslySetInnerHTML={{ __html: heading }} />
          ) : (
            heading
          )
        ) : (
          <>
            Frequently<br />Asked<br />Questions
          </>
        )
      }
      callCardTitle={callCardTitle || 'Discuss Your Project'}
      callCardSub={
        callCardSub ||
        'Have questions regarding our published insights or looking to explore climate consultancy for your organization? Connect with our team.'
      }
      callCardBtnText={callCardBtnText || 'Contact Our Team'}
      callCardBtnLink={callCardBtnLink || '/contact'}
      faqs={faqs}
    />
  );
}
