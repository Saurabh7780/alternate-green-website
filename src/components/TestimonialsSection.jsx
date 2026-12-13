import React from 'react';
import { ShieldCheck, FileCheck, Layers, Scale, Sparkles, Users } from 'lucide-react';
import usePageContent from '../hooks/usePageContent';

export default function TestimonialsSection() {
  const { getBlockContent } = usePageContent('home');
  const testimonialsContent = getBlockContent('testimonials', {
    badge: 'OUR COMMITMENT',
    heading: 'Confidence Built on Technical Rigor.',
  });
  const commitments = [
    {
      title: 'Evidence-Based Reviews',
      category: 'Methodical Evaluation',
      icon: FileCheck,
      iconBg: '#E8F5EE',
      iconColor: '#185C43',
      content: 'Assessments grounded in documented evidence, clear criteria, and methodical technical review.',
    },
    {
      title: 'Methodology Alignment',
      category: 'Standards & Frameworks',
      icon: Scale,
      iconBg: '#E8F5EE',
      iconColor: '#185C43',
      content: 'Assessments guided by applicable standards, methodologies, and agreed project requirements.',
    },
    {
      title: 'Independent Perspective',
      category: 'Objective Scrutiny',
      icon: Sparkles,
      iconBg: '#E8F5EE',
      iconColor: '#185C43',
      content: 'Objective technical evaluation designed to support credible environmental claims.',
    },
    {
      title: 'Transparent Processes',
      category: 'Clear Scope & Communication',
      icon: Layers,
      iconBg: '#E8F5EE',
      iconColor: '#185C43',
      content: 'Clear scope definition, documented findings, and practical communication throughout the engagement.',
    },
    {
      title: 'Quality & Integrity',
      category: 'Evidence-Led Practice',
      icon: ShieldCheck,
      iconBg: '#E8F5EE',
      iconColor: '#185C43',
      content: 'Clear documentation, traceable evidence, and careful review support confidence in assessment outcomes.',
    },
    {
      title: 'Practical Collaboration',
      category: 'Constructive Engagement',
      icon: Users,
      iconBg: '#E8F5EE',
      iconColor: '#185C43',
      content: 'Constructive engagement helps teams understand findings, resolve information gaps, and move forward.',
    },
  ];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="section-container">
        {/* Header */}
        <div className="testimonials-header">
          <div className="section-badge-wrap">
            <span className="section-badge">
              <ShieldCheck size={14} color="#185C43" />
              <span>{testimonialsContent.badge || 'OUR COMMITMENT'}</span>
            </span>
          </div>
          <h2 className="section-title text-center">
            {testimonialsContent.heading || 'Confidence Built on Technical Rigor.'}
          </h2>
        </div>

        {/* 6 Clean Equal Cards in a 3-Column Grid */}
        <div className="commitments-grid">
          {commitments.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div key={idx} className="testimonial-card">
                <div className="card-author-row">
                  <div className="author-avatar" style={{ backgroundColor: item.iconBg }}>
                    <IconComp size={20} color={item.iconColor} strokeWidth={2} />
                  </div>
                  <div className="author-info">
                    <div className="author-name">{item.title}</div>
                    <div className="author-handle">{item.category}</div>
                  </div>
                </div>
                <p className="card-text">{item.content}</p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .testimonials-section {
          position: relative;
          padding: clamp(64px, 7vh, 96px) 0;
          background-color: #FAFBF8;
          font-family: "Outfit", "Inter", -apple-system, sans-serif;
          box-sizing: border-box;
          border: none;
        }

        .testimonials-section .section-container {
          max-width: 1240px;
          width: 100%;
          margin: 0 auto;
          box-sizing: border-box;
          padding: 0 24px;
          border: none;
        }

        .testimonials-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: clamp(36px, 4.2vh, 52px);
        }

        .section-badge-wrap {
          margin-bottom: 14px;
        }

        .section-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background-color: #F0F8F2;
          border: 1px solid #D5E7DB;
          border-radius: 9999px;
          padding: 6px 16px;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #185C43;
        }

        .section-title {
          font-size: clamp(30px, 3.6vw, 44px);
          font-weight: 800;
          color: #111827;
          letter-spacing: -0.03em;
          line-height: 1.16;
          margin: 0;
        }

        .text-center {
          text-align: center;
        }

        /* 3-Column Symmetrical Grid */
        .commitments-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(20px, 2vw, 26px);
          align-items: stretch;
        }

        .testimonial-card {
          background: #FFFFFF;
          border: 1px solid #E3EAE4;
          border-radius: 22px;
          padding: clamp(26px, 2.4vw, 32px);
          min-height: 220px;
          box-shadow: 0 4px 18px rgba(18, 61, 43, 0.04);
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          box-sizing: border-box;
        }

        .testimonial-card:hover {
          transform: translateY(-4px);
          border-color: #BDE0C7;
          box-shadow: 0 14px 32px rgba(18, 61, 43, 0.08);
        }

        .card-author-row {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 16px;
        }

        .author-avatar {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          overflow: hidden;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .author-info {
          display: flex;
          flex-direction: column;
        }

        .author-name {
          font-size: 16.5px;
          font-weight: 700;
          color: #111827;
          letter-spacing: -0.01em;
          margin-bottom: 2px;
        }

        .author-handle {
          font-size: 13px;
          color: #6B7280;
          line-height: 1.35;
        }

        .card-text {
          font-size: 14.5px;
          line-height: 1.62;
          color: #374151;
          margin: 0;
        }

        @media (max-width: 980px) {
          .testimonials-section {
            padding: 44px 0;
          }

          .commitments-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }

          .testimonial-card {
            min-height: auto;
            padding: 24px 20px;
          }
        }

        @media (max-width: 640px) {
          .commitments-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `}</style>
    </section>
  );
}
