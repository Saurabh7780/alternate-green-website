import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import HomeFAQSection from '../components/earthood/HomeFAQSection';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import EarthoodFooter from '../components/earthood/EarthoodFooter';
import PageBreadcrumb from '../components/common/PageBreadcrumb';
import { apiClient } from '../api/client';
import { usePageContent } from '../hooks/usePageContent';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileCheck2,
  Users2,
  CalendarCheck2,
  Building2,
  Clock,
  Compass,
  MessageSquare,
  ShieldCheck,
  Award,
  Globe,
} from 'lucide-react';

export default function ContactPage() {
  const { blocks, getBlockContent } = usePageContent('contact');

  // Block 1: Contact Form & Hero
  const contactFormContent = getBlockContent('contact_form', {
    badge: 'CONTACT ALTERNATE GREEN',
    heading: "Let's Start a Conversation About Your Climate Goals.",
    subheading: 'Whether you are developing a carbon project, assessing greenhouse gas emissions, or strengthening your sustainability strategy, our team is here to understand your requirements and guide you towards the right solutions.',
    checklist: [
      'Discuss Your Climate Project',
      'Explore Our Advisory Services',
      'Connect With Our Technical Team',
    ],
    cards: [
      {
        title: 'General Enquiries',
        desc: 'For general questions, business enquiries, and information about Alternate Green.',
        link_text: 'enquiry@alternategreenproject.com',
        link_url: 'mailto:enquiry@alternategreenproject.com',
      },
      {
        title: 'Project Enquiries',
        desc: 'Connect with our team to discuss carbon projects, GHG assessments, environmental evaluations, and advisory requirements.',
        link_text: 'Discuss Your Project',
        link_url: '#contact-form',
      },
    ],
    form_title: 'Tell Us About Your Project',
    form_subtitle: 'Share a few details about your requirements. Our team will review your enquiry and get in touch.',
    submit_btn_text: 'Send Your Enquiry',
    area_options: [
      'Carbon Project Validation & Verification',
      'GHG Accounting & Assessment',
      'ESG & Sustainability Advisory',
      'Net Zero & Decarbonization',
      'Agriculture & FPO Advisory',
      'Environmental Due Diligence',
      'Energy & Environmental Audits',
      'Carbon Credit Advisory',
      'Other Enquiries',
    ],
  });

  // Block 2: Contact Info & Desk
  const contactInfoContent = getBlockContent('contact_info', {
    badge: 'ASSURANCE & ADVISORY DESK',
    heading: 'Connect With the Right Team.',
    subheading: 'Reach out to Alternate Green for enquiries related to carbon project assessments, greenhouse gas accounting, environmental consulting, and sustainability advisory.',
    items: [
      {
        label: 'GENERAL ENQUIRIES',
        value: 'enquiry@alternategreenproject.com',
        type: 'email',
      },
      {
        label: 'PHONE ENQUIRIES',
        value: '+91 9327549577',
        type: 'phone',
      },
      {
        label: 'OFFICE LOCATION',
        value: '601, 6th Floor, K Star Business Hub, Nr White Pelican, Dahegam Cross Road, Ahmedabad - 382330',
        type: 'location',
      },
    ],
    office_title: 'Our Office Location',
    office_address: '601, 6th Floor, K Star Business Hub, Nr White Pelican, Dahegam Cross Road, Ahmedabad - 382330',
    directions_text: 'Get Directions',
    directions_url: 'https://maps.google.com/?q=K+Star+Business+Hub,+Nr+White+Pelican,+Dahegam+Cross+Road,+Ahmedabad+382330',
    office_hours: 'Mon–Fri: 9:00 AM – 6:30 PM IST',
    office_logistics: 'Visitor parking & reception desk available',
  });

  // Block 3: Engagement Process
  const engagementProcessContent = getBlockContent('engagement_process', {
    badge: 'OUR ENGAGEMENT PROCESS',
    heading: 'A Clear Process From Enquiry to Engagement.',
    subheading: 'We follow a structured approach to understand your requirements, define the appropriate scope, and identify the next steps for your project.',
    steps: [
      {
        step: 'STEP 01',
        title: 'Initial Enquiry Review',
        desc: 'Our team reviews your enquiry to understand your organization, project objectives, service requirements, and initial expectations.',
      },
      {
        step: 'STEP 02',
        title: 'Project Discussion & Scoping',
        desc: 'We discuss the relevant technical requirements, available documentation, applicable methodologies, and potential engagement scope.',
      },
      {
        step: 'STEP 03',
        title: 'Next Steps & Engagement',
        desc: 'Following the initial discussion, we outline the proposed scope, required information, and an appropriate way forward based on your project needs.',
      },
    ],
  });

  // Block 4: FAQ
  const faqContent = getBlockContent('faq', {
    badge: 'FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Tell us about your climate or sustainability objectives. Our team can help clarify the relevant scope, information needs, and potential next steps.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_url: '#contact-form',
    faqs: [],
  });

  // Block 5: CTA
  const ctaContent = getBlockContent('cta', {
    badge: "LET'S WORK TOGETHER",
    heading: "Let's Create Meaningful Climate Impact Together.",
    subheading: 'Have a carbon project, environmental assessment, or sustainability initiative in mind? Connect with Alternate Green to explore how we can support your objectives.',
    cta_text: 'Discuss Your Project',
    cta_url: '#contact-form',
    secondary_cta_text: 'Explore Our Services',
    secondary_cta_url: '/services',
    points: [
      'Clear Project Scope',
      'Evidence-Based Assessment',
      'Transparent Communication',
    ],
    cards: [
      {
        title: 'Carbon Assessment',
        desc: 'Project Scope & Evidence',
      },
      {
        title: 'GHG Accounting',
        desc: 'Emissions Data & Reporting',
      },
      {
        title: 'Climate Expertise',
        desc: 'Methodology-Led Review',
      },
      {
        title: 'Environmental Integrity',
        desc: 'Quality & Transparency',
      },
    ],
  });

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    organization: '',
    country: '',
    areaOfInterest: 'Carbon Project Validation & Verification',
    message: '',
    website_url: '', // Honeypot spam trap
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // 9 Area of Interest dropdown options (Section 1)
  const areaOptions = [
    'Carbon Project Validation & Verification',
    'GHG Accounting & Assessment',
    'ESG & Sustainability Advisory',
    'Net Zero & Decarbonization',
    'Agriculture & FPO Advisory',
    'Environmental Due Diligence',
    'Energy & Environmental Audits',
    'Carbon Credit Advisory',
    'Other Enquiries',
  ];

  // 3-step structured engagement process (Section 3)
  const engagementSteps = [
    {
      step: 'STEP 01',
      title: 'Initial Enquiry Review',
      desc: 'Our team reviews your enquiry to understand your organization, project objectives, service requirements, and initial expectations.',
      icon: FileCheck2,
    },
    {
      step: 'STEP 02',
      title: 'Project Discussion & Scoping',
      desc: 'We discuss the relevant technical requirements, available documentation, applicable methodologies, and potential engagement scope.',
      icon: Users2,
    },
    {
      step: 'STEP 03',
      title: 'Next Steps & Engagement',
      desc: 'Following the initial discussion, we outline the proposed scope, required information, and an appropriate way forward based on your project needs.',
      icon: CalendarCheck2,
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('enquiry@alternategreenproject.com');
      }
    } catch (e) {
      // Graceful fallback for non-secure contexts
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const scrollToForm = () => {
    const el = document.getElementById('contact-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      const firstInput = document.getElementById('contact-first-name');
      if (firstInput) firstInput.focus();
    }
  };

  // Form submission with strict validation and backend persistence
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot spam check
    if (formData.website_url) {
      setSubmitStatus('success');
      setStatusMessage('Thank you for contacting Alternate Green. Your enquiry has been submitted successfully.');
      return;
    }

    // Required fields validation
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setSubmitStatus('error');
      setStatusMessage('Please provide both your First Name and Last Name.');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setSubmitStatus('error');
      setStatusMessage('Please enter a valid business email address.');
      return;
    }

    // Message validation
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setSubmitStatus('error');
      setStatusMessage('Please provide a brief project message (at least 10 characters).');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    setStatusMessage('');

    try {
      const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();
      let fullMessage = formData.message.trim();
      if (formData.country.trim()) {
        fullMessage = `Country: ${formData.country.trim()}\n\n${fullMessage}`;
      }

      const payload = {
        name: fullName,
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim() || undefined,
        organization: formData.organization.trim() || undefined,
        service_interest: formData.areaOfInterest,
        message: fullMessage,
      };

      const res = await apiClient.post('/api/v1/contact', payload);

      if (res && (res.status === 200 || res.status === 201 || res.data?.success || res.data?.data)) {
        setSubmitStatus('success');
        setStatusMessage('Thank you for contacting Alternate Green. Your enquiry has been submitted successfully.');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          organization: '',
          country: '',
          areaOfInterest: 'Carbon Project Validation & Verification',
          message: '',
          website_url: '',
        });
      } else {
        setSubmitStatus('error');
        setStatusMessage("We couldn't submit your enquiry. Please check your details and try again.");
      }
    } catch (err) {
      // Never show fake success - report error accurately
      setSubmitStatus('error');
      setStatusMessage("We couldn't submit your enquiry. Please check your details and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const STEP_ICON_MAP = [FileCheck2, Users2, CalendarCheck2];
  const TRUST_CARD_ICONS = [
    <ShieldCheck size={18} color="#21865A" />,
    <FileCheck2 size={18} color="#21865A" />,
    <Award size={18} color="#21865A" />,
    <Globe size={18} color="#21865A" />,
  ];

  const hasDynamicBlocks = Array.isArray(blocks) && blocks.length > 0;

  const renderContactForm = (key) => (
    <section key={key} style={styles.heroSection} className="contact-hero-section">
      <div style={styles.container} className="contact-hero-container">
        {/* Top Breadcrumb */}
        <PageBreadcrumb items={[{ label: 'Contact Us' }]} style={{ marginBottom: '18px' }} />

        {/* Boxed Inner Card */}
        <div style={styles.heroBoxedCard} className="contact-hero-boxed-card">
          {/* Soft background ambient gradient glows inside the box */}
          <div style={styles.heroPeachGlow} />
          <div style={styles.heroCyanGlow} />

          <div className="contact-hero-grid">
            {/* Left Column: Heading, Subtitle, Checklist & Micro-Cards */}
            <div style={styles.heroLeft} className="contact-hero-left">
              {/* Small Label */}
              <span style={styles.eyebrow}>{contactFormContent.badge || 'CONTACT ALTERNATE GREEN'}</span>

              {/* Main Headline */}
              <h1 style={styles.mainTitle} className="contact-hero-title">
                {contactFormContent.heading || "Let's Start a Conversation About Your Climate Goals."}
              </h1>

              {/* Description */}
              <p style={styles.subtitle}>
                {contactFormContent.subheading || 'Whether you are developing a carbon project, assessing greenhouse gas emissions, or strengthening your sustainability strategy, our team is here to understand your requirements and guide you towards the right solutions.'}
              </p>

              {/* Three Supporting Points */}
              <div style={styles.checklistWrap}>
                {(contactFormContent.checklist || [
                  'Discuss Your Climate Project',
                  'Explore Our Advisory Services',
                  'Connect With Our Technical Team',
                ]).map((item, idx) => (
                  <div key={idx} style={styles.checklistItem}>
                    <span style={styles.checkIconCircle}>
                      <Check size={11} color="#21865A" strokeWidth={3} />
                    </span>
                    <span style={styles.checklistText}>{item}</span>
                  </div>
                ))}
              </div>

              {/* Bottom 2 micro-cards */}
              <div style={styles.bottomCardsGrid} className="contact-bottom-cards-grid">
                {(contactFormContent.cards && Array.isArray(contactFormContent.cards) && contactFormContent.cards.length > 0 ? contactFormContent.cards : [
                  {
                    title: 'General Enquiries',
                    desc: 'For general questions, business enquiries, and information about Alternate Green.',
                    link_text: 'enquiry@alternategreenproject.com',
                    link_url: 'mailto:enquiry@alternategreenproject.com',
                  },
                  {
                    title: 'Project Enquiries',
                    desc: 'Connect with our team to discuss carbon projects, GHG assessments, environmental evaluations, and advisory requirements.',
                    link_text: 'Discuss Your Project',
                    link_url: '#contact-form',
                  },
                ]).map((card, idx) => (
                  <div key={idx} style={styles.bottomCard} className="contact-bottom-card">
                    <div>
                      <h4 style={styles.bottomCardTitle}>{card.title}</h4>
                      <p style={styles.bottomCardDesc}>{card.desc}</p>
                    </div>
                    {card.link_url && card.link_url.startsWith('mailto:') ? (
                      <a href={card.link_url} style={styles.bottomCardLink}>
                        <Mail size={13.5} color="#185C43" />
                        <span>{card.link_text || card.link_url.replace('mailto:', '')}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={scrollToForm}
                        style={{ ...styles.bottomCardLink, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                      >
                        <span>{card.link_text || 'Discuss Your Project'}</span>
                        <ArrowRight size={13.5} color="#185C43" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Floating Form Card */}
            <div style={styles.salesFormCard} id="contact-form" className="contact-sales-form-card">
              <h3 style={styles.salesFormTitle}>{contactFormContent.form_title || 'Tell Us About Your Project'}</h3>
              <p style={styles.salesFormSubtitle}>
                {contactFormContent.form_subtitle || 'Share a few details about your requirements. Our team will review your enquiry and get in touch.'}
              </p>

              {submitStatus === 'success' && (
                <div style={styles.successAlert}>
                  <CheckCircle2 size={16} color="#185C43" style={{ flexShrink: 0 }} />
                  <div style={{ fontSize: '13px', lineHeight: '1.4' }}>{statusMessage}</div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div style={styles.errorAlert}>
                  <AlertCircle size={16} color="#DC2626" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '13px', lineHeight: '1.4' }}>{statusMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} style={styles.salesForm}>
                {/* Honeypot field for bot spam trap */}
                <input
                  type="text"
                  name="website_url"
                  value={formData.website_url}
                  onChange={handleChange}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* 1 & 2: First name & Last name row */}
                <div className="contact-form-row2" style={{ gap: '14px' }}>
                  <div className="contact-notched-field">
                    <label className="contact-notched-label" htmlFor="contact-first-name">First Name *</label>
                    <input
                      id="contact-first-name"
                      type="text"
                      name="firstName"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="contact-notched-input"
                    />
                  </div>
                  <div className="contact-notched-field">
                    <label className="contact-notched-label" htmlFor="contact-last-name">Last Name *</label>
                    <input
                      id="contact-last-name"
                      type="text"
                      name="lastName"
                      placeholder="Smith"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="contact-notched-input"
                    />
                  </div>
                </div>

                {/* 3 & 4: Business Email & Phone number */}
                <div className="contact-form-row2" style={{ gap: '14px' }}>
                  <div className="contact-notched-field">
                    <label className="contact-notched-label" htmlFor="contact-email">Business Email *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="john.smith@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="contact-notched-input"
                    />
                  </div>
                  <div className="contact-notched-field">
                    <label className="contact-notched-label" htmlFor="contact-phone">Phone Number</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      placeholder="+91 9327549577"
                      value={formData.phone}
                      onChange={handleChange}
                      className="contact-notched-input"
                    />
                  </div>
                </div>

                {/* 5 & 6: Organization / Company & Country */}
                <div className="contact-form-row2" style={{ gap: '14px' }}>
                  <div className="contact-notched-field">
                    <label className="contact-notched-label" htmlFor="contact-org">Organization / Company</label>
                    <input
                      id="contact-org"
                      type="text"
                      name="organization"
                      placeholder="Company name"
                      value={formData.organization}
                      onChange={handleChange}
                      className="contact-notched-input"
                    />
                  </div>
                  <div className="contact-notched-field">
                    <label className="contact-notched-label" htmlFor="contact-country">Country</label>
                    <input
                      id="contact-country"
                      type="text"
                      name="country"
                      placeholder="Your country"
                      value={formData.country}
                      onChange={handleChange}
                      className="contact-notched-input"
                    />
                  </div>
                </div>

                {/* 7: Area of Interest */}
                <div className="contact-notched-field">
                  <label className="contact-notched-label" htmlFor="contact-area">Area of Interest *</label>
                  <select
                    id="contact-area"
                    name="areaOfInterest"
                    value={formData.areaOfInterest}
                    onChange={handleChange}
                    className="contact-notched-select"
                  >
                    {(contactFormContent.area_options || areaOptions).map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 8: Project Details / Message */}
                <div className="contact-notched-field">
                  <label className="contact-notched-label" htmlFor="contact-message">Project Details / Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    placeholder="Share key requirements, project location, standards, or objectives..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="contact-notched-textarea"
                    style={{ resize: 'vertical', minHeight: '80px' }}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="contact-dark-submit-btn"
                  style={isSubmitting ? { opacity: 0.7, cursor: 'not-allowed' } : {}}
                >
                  <span>{isSubmitting ? 'Submitting Enquiry...' : (contactFormContent.submit_btn_text || 'Send Your Enquiry')}</span>
                  <ArrowRight size={15} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const renderContactInfo = (key) => (
    <section key={key} style={styles.scopingSection} className="contact-scoping-section">
      <div style={styles.container} className="contact-hero-container">
        <div className="contact-scoping-grid">
          {/* Left Column: Heading, Subtitle & Direct Contact Cards */}
          <div style={styles.scopingLeft} className="contact-scoping-left">
            <span style={styles.eyebrow}>{contactInfoContent.badge || 'ASSURANCE & ADVISORY DESK'}</span>

            <h2 style={styles.scopingTitle}>
              {contactInfoContent.heading || 'Connect With the Right Team.'}
            </h2>

            <p style={styles.scopingSubtitle}>
              {contactInfoContent.subheading || 'Reach out to Alternate Green for enquiries related to carbon project assessments, greenhouse gas accounting, environmental consulting, and sustainability advisory.'}
            </p>

            {/* 3 Contact Cards */}
            <div style={styles.infoCardsWrap} className="contact-info-cards-wrap">
              {(contactInfoContent.items && Array.isArray(contactInfoContent.items) && contactInfoContent.items.length > 0 ? contactInfoContent.items : [
                {
                  label: 'GENERAL ENQUIRIES',
                  value: 'enquiry@alternategreenproject.com',
                  type: 'email'
                },
                {
                  label: 'PHONE ENQUIRIES',
                  value: '+91 9327549577',
                  type: 'phone'
                },
                {
                  label: 'OFFICE LOCATION',
                  value: '601, 6th Floor, K Star Business Hub, Nr White Pelican, Dahegam Cross Road, Ahmedabad - 382330',
                  type: 'location'
                }
              ]).map((item, idx) => (
                <div key={idx} className="contact-card-interactive" style={styles.infoCard}>
                  <div style={styles.infoIconBox}>
                    {item.type === 'phone' ? (
                      <Phone size={20} color="#185C43" />
                    ) : item.type === 'location' ? (
                      <MapPin size={20} color="#185C43" />
                    ) : (
                      <Mail size={20} color="#185C43" />
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={styles.infoCardHeader}>
                      <span style={styles.infoCardLabel}>{item.label}</span>
                    </div>
                    <div style={styles.infoCardValueRow}>
                      {item.type === 'email' ? (
                        <>
                          <a href={`mailto:${item.value}`} style={styles.infoCardLink}>
                            {item.value}
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            style={styles.copyBtn}
                            title="Copy email address"
                          >
                            {copiedEmail ? <Check size={14} color="#185C43" /> : <Copy size={14} color="#6B7280" />}
                          </button>
                        </>
                      ) : item.type === 'phone' ? (
                        <a href={`tel:${String(item.value).replace(/\s+/g, '')}`} style={styles.infoCardLink}>
                          {item.value}
                        </a>
                      ) : (
                        <span style={{ fontSize: '13.5px', color: '#475569', fontWeight: '500' }}>
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Google Maps Location Card (Client Location) */}
          <div style={styles.mapCard} className="contact-map-card">
            <div style={styles.mapCardHeader}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: '220px' }}>
                <div style={styles.mapPinBadge}>
                  <MapPin size={18} color="#185C43" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <h3 style={styles.mapCardTitle}>{contactInfoContent.office_title || 'Our Office Location'}</h3>
                  <p style={styles.mapCardSubtitle}>{contactInfoContent.office_address || '601, 6th Floor, K Star Business Hub, Nr White Pelican, Dahegam Cross Road, Ahmedabad - 382330'}</p>
                </div>
              </div>

              <a
                href={contactInfoContent.directions_url || "https://maps.google.com/?q=K+Star+Business+Hub,+Nr+White+Pelican,+Dahegam+Cross+Road,+Ahmedabad+382330"}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.directionsBtn}
                className="contact-btn-hover"
                title="Open in Google Maps"
              >
                <span>{contactInfoContent.directions_text || "Get Directions"}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div style={styles.mapFrameWrap}>
              <iframe
                title="Alternate Green Office Location Map"
                src="https://maps.google.com/maps?q=K%20Star%20Business%20Hub,%20Nr%20White%20Pelican,%20Dahegam%20Cross%20Road,%20Ahmedabad,%20Gujarat%20382330&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={styles.mapIframe}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Map Footer Bar with Office Hours & Logistics */}
            <div style={styles.mapCardFooter}>
              <div style={styles.mapFooterItem}>
                <Clock size={13} color="#185C43" />
                <span>{contactInfoContent.office_hours || "Mon–Fri: 9:00 AM – 6:30 PM IST"}</span>
              </div>
              <div style={styles.mapFooterDivider} />
              <div style={styles.mapFooterItem}>
                <Building2 size={13} color="#185C43" />
                <span>{contactInfoContent.office_logistics || "Visitor parking & reception desk available"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const renderEngagementProcess = (key) => (
    <section key={key} style={styles.stepsSection}>
      <div style={styles.container} className="contact-hero-container">
        <div style={styles.stepsInnerCard} className="contact-steps-inner-card">
          {/* Concentric Circular Lines decoration */}
          <svg
            style={styles.stepsConcentricSvg}
            viewBox="0 0 300 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="150" cy="150" r="40" stroke="#185C43" strokeWidth="1.2" strokeOpacity="0.12" strokeDasharray="3 3" />
            <circle cx="150" cy="150" r="75" stroke="#185C43" strokeWidth="1.2" strokeOpacity="0.1" />
            <circle cx="150" cy="150" r="110" stroke="#185C43" strokeWidth="1.2" strokeOpacity="0.08" strokeDasharray="5 5" />
            <circle cx="150" cy="150" r="145" stroke="#185C43" strokeWidth="1.2" strokeOpacity="0.06" />
          </svg>

          <div style={styles.stepsHeader}>
            <span style={styles.stepsBadge}>{engagementProcessContent.badge || 'OUR ENGAGEMENT PROCESS'}</span>
            <h3 style={styles.stepsTitle}>{engagementProcessContent.heading || 'A Clear Process From Enquiry to Engagement.'}</h3>
            <p style={styles.stepsSubtitle}>
              {engagementProcessContent.subheading || 'We follow a structured approach to understand your requirements, define the appropriate scope, and identify the next steps for your project.'}
            </p>
          </div>

          <div style={styles.stepsGrid} className="contact-steps-grid">
            {(engagementProcessContent.steps && Array.isArray(engagementProcessContent.steps) && engagementProcessContent.steps.length > 0 ? engagementProcessContent.steps : engagementSteps).map((s, idx) => {
              const IconComponent = s.icon || STEP_ICON_MAP[idx % STEP_ICON_MAP.length];
              return (
                <div key={idx} className="contact-card-interactive" style={styles.stepItemCard}>
                  <div style={styles.stepNumPill}>{s.step || `STEP 0${idx + 1}`}</div>
                  <div style={styles.stepIconWrap}>
                    <IconComponent size={22} color="#185C43" />
                  </div>
                  <h4 style={styles.stepItemTitle}>{s.title}</h4>
                  <p style={styles.stepItemDesc}>{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );

  const renderFAQ = (key) => (
    <HomeFAQSection
      key={key}
      eyebrow={faqContent.badge || 'FAQS'}
      mainHeading={faqContent.heading}
      callCardTitle={faqContent.call_card_title}
      callCardSub={faqContent.call_card_sub}
      callCardBtnText={faqContent.call_card_btn_text}
      callCardBtnLink={faqContent.call_card_btn_url || '#contact-form'}
      faqs={Array.isArray(faqContent.faqs) && faqContent.faqs.length > 0 ? faqContent.faqs.map(f => ({ q: f.question || f.q, a: f.answer || f.a })) : undefined}
    />
  );

  const renderCTA = (key) => (
    <EarthoodFinalCTA
      key={key}
      eyebrow={ctaContent.badge || "LET'S WORK TOGETHER"}
      heading={ctaContent.heading || "Let's Create Meaningful Climate Impact Together."}
      description={ctaContent.subheading || "Have a carbon project, environmental assessment, or sustainability initiative in mind? Connect with Alternate Green to explore how we can support your objectives."}
      primaryBtnText={ctaContent.cta_text || "Discuss Your Project"}
      primaryBtnLink={ctaContent.cta_url || "#contact-form"}
      secondaryBtnText={ctaContent.secondary_cta_text || "Explore Our Services"}
      secondaryBtnLink={ctaContent.secondary_cta_url || "/services"}
      supportingPoints={ctaContent.points || [
        'Clear Project Scope',
        'Evidence-Based Assessment',
        'Transparent Communication',
      ]}
      trustCards={ctaContent.cards ? ctaContent.cards.map((c, i) => ({
        title: c.title,
        desc: c.desc,
        icon: TRUST_CARD_ICONS[i % TRUST_CARD_ICONS.length],
      })) : [
        {
          title: 'Carbon Assessment',
          desc: 'Project Scope & Evidence',
          icon: <ShieldCheck size={18} color="#21865A" />,
        },
        {
          title: 'GHG Accounting',
          desc: 'Emissions Data & Reporting',
          icon: <FileCheck2 size={18} color="#21865A" />,
        },
        {
          title: 'Climate Expertise',
          desc: 'Methodology-Led Review',
          icon: <Award size={18} color="#21865A" />,
        },
        {
          title: 'Environmental Integrity',
          desc: 'Quality & Transparency',
          icon: <Globe size={18} color="#21865A" />,
        },
      ]}
    />
  );

  const BLOCK_COMPONENT_MAP = {
    contact_form: (key) => renderContactForm(key),
    contact_info: (key) => renderContactInfo(key),
    engagement_process: (key) => renderEngagementProcess(key),
    faq: (key) => renderFAQ(key),
    cta: (key) => renderCTA(key),
  };

  return (
    <div style={styles.page}>
      {/* Scoped CSS for responsive layout, micro-interactions & form notches */}
      <style>{`
        .contact-hero-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 48px;
          align-items: center;
          position: relative;
          z-index: 2;
        }
        .contact-hero-left {
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 100%;
          justify-content: center;
        }
        .contact-scoping-grid {
          display: grid;
          grid-template-columns: 1.05fr 1.05fr;
          gap: 40px;
          align-items: stretch;
          position: relative;
          z-index: 2;
        }
        .contact-scoping-left {
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 100%;
        }
        .contact-info-cards-wrap {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-top: 6px;
          margin-bottom: 20px;
        }
        .contact-bottom-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          margin-top: auto;
        }
        .contact-bottom-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .contact-bottom-card:hover {
          transform: translateY(-2px);
          border-color: #CBD5E1 !important;
          box-shadow: 0 8px 24px -4px rgba(15, 23, 42, 0.08) !important;
        }
        .contact-notched-field {
          position: relative;
          width: 100%;
        }
        .contact-notched-label {
          position: absolute;
          top: -8px;
          left: 14px;
          background-color: #FFFFFF;
          padding: 0 6px;
          font-size: 11px;
          font-weight: 600;
          color: #475569;
          pointer-events: none;
          z-index: 2;
          line-height: 1;
        }
        .contact-notched-input,
        .contact-notched-select,
        .contact-notched-textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 12px 14px;
          font-size: 13.5px;
          color: #0F172A;
          background-color: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 10px;
          outline: none;
          transition: border-color 0.18s ease, box-shadow 0.18s ease;
          font-family: inherit;
        }
        .contact-notched-input::placeholder,
        .contact-notched-textarea::placeholder {
          color: #94A3B8;
          font-weight: 400;
        }
        .contact-notched-input:focus,
        .contact-notched-select:focus,
        .contact-notched-textarea:focus {
          border-color: #185C43 !important;
          box-shadow: 0 0 0 3px rgba(24, 92, 67, 0.12) !important;
        }
        .contact-dark-submit-btn {
          width: 100%;
          padding: 13px 24px;
          background: linear-gradient(180deg, #185C43 0%, #123D2B 100%);
          color: #FFFFFF;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.16s ease, box-shadow 0.16s ease, filter 0.16s ease;
          box-shadow: 0 4px 14px rgba(18, 61, 43, 0.22);
          font-family: inherit;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .contact-dark-submit-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          filter: brightness(1.06);
          box-shadow: 0 6px 20px rgba(18, 61, 43, 0.32);
        }
        .contact-form-row2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }
        .contact-card-interactive {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .contact-card-interactive:hover {
          transform: translateY(-2px);
          border-color: #185C43 !important;
          box-shadow: 0 12px 28px -6px rgba(24, 92, 67, 0.1) !important;
        }
        .contact-btn-hover {
          transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
        }
        .contact-btn-hover:hover {
          transform: translateY(-2px);
          filter: brightness(1.04);
          box-shadow: 0 8px 24px rgba(24, 92, 67, 0.26) !important;
        }

        @media (max-width: 992px) {
          .contact-hero-boxed-card {
            padding: 32px 24px !important;
            border-radius: 20px !important;
          }
          .contact-hero-section {
            padding: 24px 0 36px 0 !important;
          }
          .contact-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
          .contact-hero-left {
            height: auto !important;
          }
          .contact-scoping-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .contact-scoping-left {
            height: auto !important;
          }
          .contact-bottom-cards-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
        }
        @media (max-width: 640px) {
          .contact-hero-grid > *,
          .contact-scoping-grid > *,
          .contact-steps-grid > * {
            min-width: 0 !important;
            max-width: 100% !important;
          }
          .contact-hero-container {
            padding: 0 12px !important;
          }
          .contact-scoping-section {
            padding: 40px 0 !important;
          }
          .contact-map-card {
            padding: 16px !important;
            min-height: auto !important;
            width: 100% !important;
          }
          .contact-steps-inner-card {
            padding: 28px 14px !important;
            border-radius: 18px !important;
          }
          .contact-steps-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .contact-hero-left {
            padding-right: 0 !important;
          }
          .contact-hero-title {
            font-size: 25px !important;
            line-height: 1.22 !important;
          }
          .contact-hero-boxed-card {
            padding: 20px 12px !important;
            border-radius: 16px !important;
          }
          .contact-sales-form-card {
            padding: 22px 16px !important;
            width: 100% !important;
            min-width: 0 !important;
          }
          .contact-form-row2 {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
        }
      `}</style>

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
        /* Fallback canonical layout */
        <>
          {renderContactForm('canonical-form')}
          {renderContactInfo('canonical-info')}
          {renderEngagementProcess('canonical-process')}
          {renderFAQ('canonical-faq')}
          {renderCTA('canonical-cta')}
        </>
      )}

      {/* Standard Site Footer */}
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
    color: '#101828',
    WebkitFontSmoothing: 'antialiased',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 2,
  },

  /* 1. Hero & Form Section ("How can We Help?" Boxed Theme) */
  heroSection: {
    padding: '24px 0 36px 0',
    backgroundColor: '#FAFBF8',
    position: 'relative',
    boxSizing: 'border-box',
  },
  heroBoxedCard: {
    backgroundColor: '#F6FAF7',
    background: 'radial-gradient(circle at 12% 35%, rgba(189, 232, 208, 0.45) 0%, transparent 48%), radial-gradient(circle at 88% 45%, rgba(206, 240, 222, 0.4) 0%, transparent 48%), linear-gradient(180deg, #F5FAF6 0%, #FFFFFF 50%, #F4F9F5 100%)',
    borderRadius: '28px',
    border: '1px solid #DFEBE1',
    boxShadow: '0 16px 40px -10px rgba(18, 61, 43, 0.06)',
    padding: '44px 44px',
    position: 'relative',
    overflow: 'hidden',
    boxSizing: 'border-box',
  },
  heroPeachGlow: {
    position: 'absolute',
    top: '-30px',
    left: '-30px',
    width: '450px',
    height: '450px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(189, 232, 208, 0.65) 0%, rgba(220, 246, 230, 0.35) 45%, transparent 70%)',
    filter: 'blur(60px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  heroCyanGlow: {
    position: 'absolute',
    bottom: '-30px',
    right: '-30px',
    width: '450px',
    height: '450px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(206, 240, 222, 0.55) 0%, rgba(235, 248, 240, 0.25) 50%, transparent 70%)',
    filter: 'blur(60px)',
    pointerEvents: 'none',
    zIndex: 0,
  },

  heroLeft: {
    paddingRight: '12px',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    boxSizing: 'border-box',
  },
  eyebrow: {
    fontSize: '11.5px',
    fontWeight: '800',
    letterSpacing: '0.08em',
    color: '#21865A',
    textTransform: 'uppercase',
    marginBottom: '8px',
  },
  mainTitle: {
    fontSize: 'clamp(32px, 3.6vw, 46px)',
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
    margin: '0 0 16px 0',
  },
  subtitle: {
    fontSize: '14.5px',
    lineHeight: '1.6',
    color: '#475569',
    margin: '0 0 24px 0',
    maxWidth: '480px',
  },
  checklistWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '32px',
  },
  checklistItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  checkIconCircle: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    border: '1.5px solid #21865A',
    backgroundColor: '#EDF7F1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  checklistText: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#1E293B',
  },

  bottomCardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '14px',
    marginTop: 'auto',
  },
  bottomCard: {
    backgroundColor: '#FFFFFF',
    border: '1px solid #E2E8F0',
    borderRadius: '16px',
    padding: '18px 20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '124px',
    boxSizing: 'border-box',
  },
  bottomCardTitle: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#0F172A',
    margin: '0 0 6px 0',
  },
  bottomCardDesc: {
    fontSize: '12px',
    lineHeight: '1.5',
    color: '#64748B',
    margin: '0 0 12px 0',
  },
  bottomCardLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: '#185C43',
    fontSize: '12.5px',
    fontWeight: '600',
    textDecoration: 'none',
  },

  /* Right Side Form Card */
  salesFormCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    border: '1px solid #E2E8F0',
    boxShadow: '0 20px 45px -12px rgba(15, 23, 42, 0.12)',
    padding: '30px 28px',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 2,
  },
  salesFormTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#0F172A',
    margin: '0 0 6px 0',
  },
  salesFormSubtitle: {
    fontSize: '13px',
    color: '#64748B',
    margin: '0 0 18px 0',
    lineHeight: '1.45',
  },
  salesForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '13px',
  },
  successAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#EDF7F1',
    border: '1px solid #C4E5D4',
    borderRadius: '10px',
    padding: '11px 14px',
    color: '#185C43',
    marginBottom: '14px',
  },
  errorAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#FEF2F2',
    border: '1px solid #FECACA',
    borderRadius: '10px',
    padding: '11px 14px',
    color: '#DC2626',
    marginBottom: '14px',
  },

  /* 2. Scoping & Office Section */
  scopingSection: {
    padding: '64px 0 72px 0',
    backgroundColor: '#FAFBF8',
    position: 'relative',
    boxSizing: 'border-box',
  },
  scopingLeft: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  scopingTitle: {
    fontSize: 'clamp(28px, 3.2vw, 38px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    margin: '0 0 14px 0',
  },
  scopingSubtitle: {
    fontSize: '14.5px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: '0 0 24px 0',
  },
  infoCardsWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    border: '1px solid #E8ECE6',
    borderRadius: '16px',
    padding: '16px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    boxShadow: '0 4px 14px rgba(18, 61, 43, 0.03)',
  },
  infoIconBox: {
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    backgroundColor: '#EDF5F0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  infoCardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '3px',
  },
  infoCardLabel: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.06em',
    color: '#6B7280',
    textTransform: 'uppercase',
  },
  infoCardValueRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  infoCardLink: {
    fontSize: '14.5px',
    fontWeight: '600',
    color: '#185C43',
    textDecoration: 'none',
    overflowWrap: 'anywhere',
    wordBreak: 'break-word',
  },
  infoCardAddress: {
    fontSize: '13.5px',
    color: '#374151',
    lineHeight: '1.45',
    margin: 0,
  },
  copyBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Office Card */
  mapCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    padding: '24px',
    border: '1px solid #E2E8F0',
    boxShadow: '0 20px 45px -12px rgba(15, 23, 42, 0.08), 0 0 1px rgba(15, 23, 42, 0.1)',
    position: 'relative',
    zIndex: 2,
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    height: '100%',
    minHeight: '490px',
  },
  mapCardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    marginBottom: '16px',
    flexWrap: 'wrap',
  },
  mapPinBadge: {
    width: '38px',
    height: '38px',
    borderRadius: '11px',
    backgroundColor: '#E8F5EE',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  mapCardTitle: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#0F172A',
    margin: '0 0 2px 0',
    letterSpacing: '-0.01em',
  },
  mapCardSubtitle: {
    fontSize: '12px',
    color: '#64748B',
    margin: 0,
  },
  directionsBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    borderRadius: '8px',
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    fontSize: '12.5px',
    fontWeight: '600',
    textDecoration: 'none',
    boxShadow: '0 2px 8px rgba(24, 92, 67, 0.2)',
    transition: 'all 0.18s ease',
    flexShrink: 0,
    whiteSpace: 'nowrap',
  },
  mapFrameWrap: {
    flex: 1,
    minHeight: '340px',
    width: '100%',
    borderRadius: '16px',
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E2E8F0',
    border: '1px solid #E2E8F0',
  },
  mapIframe: {
    border: 0,
    width: '100%',
    height: '100%',
    minHeight: '340px',
    display: 'block',
  },
  mapCardFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    marginTop: '16px',
    paddingTop: '12px',
    borderTop: '1px solid #F1F5F9',
    flexWrap: 'wrap',
  },
  mapFooterItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '11.5px',
    color: '#475569',
    fontWeight: '500',
  },
  mapFooterDivider: {
    width: '1px',
    height: '14px',
    backgroundColor: '#E2E8F0',
  },

  /* 3. Steps Section */
  stepsSection: {
    padding: '48px 0 72px 0',
    backgroundColor: '#FAFBF8',
  },
  stepsInnerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '28px',
    border: '1px solid #E8ECE6',
    boxShadow: '0 8px 30px rgba(18, 61, 43, 0.04)',
    padding: '48px 40px',
    position: 'relative',
    overflow: 'hidden',
  },
  stepsConcentricSvg: {
    position: 'absolute',
    top: '-60px',
    right: '-60px',
    width: '260px',
    height: '260px',
    pointerEvents: 'none',
  },
  stepsHeader: {
    textAlign: 'center',
    maxWidth: '680px',
    margin: '0 auto 40px auto',
    position: 'relative',
    zIndex: 2,
  },
  stepsBadge: {
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.08em',
    color: '#21865A',
    textTransform: 'uppercase',
    display: 'inline-block',
    marginBottom: '8px',
  },
  stepsTitle: {
    fontSize: 'clamp(26px, 3vw, 34px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.25',
    letterSpacing: '-0.02em',
    margin: '0 0 12px 0',
  },
  stepsSubtitle: {
    fontSize: '14.5px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: 0,
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
    gap: '24px',
    position: 'relative',
    zIndex: 2,
  },
  stepItemCard: {
    backgroundColor: '#F9FAF9',
    border: '1px solid #E5EBE5',
    borderRadius: '20px',
    padding: '30px 26px',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  stepNumPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#EDF5F0',
    color: '#185C43',
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.06em',
    padding: '4px 10px',
    borderRadius: '999px',
    marginBottom: '16px',
  },
  stepIconWrap: {
    width: '46px',
    height: '46px',
    borderRadius: '12px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E5EBE5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '18px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
  },
  stepItemTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#123D2B',
    margin: '0 0 10px 0',
    lineHeight: '1.3',
  },
  stepItemDesc: {
    fontSize: '13.5px',
    lineHeight: '1.6',
    color: '#55645A',
    margin: 0,
  },
};
