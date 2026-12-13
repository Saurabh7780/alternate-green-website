import React, { useState } from 'react';
import { Check, Sparkles, Tag, ArrowRight } from 'lucide-react';

export default function PricingSection() {
  const [annualBilling, setAnnualBilling] = useState(true);

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      badge: null,
      description: 'Your writing partner. Unlock instant, world-class voice-to-text with a simple monthly free plan.',
      price: '$0',
      period: 'forever',
      features: [
        '2,000 words per day voice input',
        'Standard transcription speed',
        'Works with all desktop apps',
        'Custom dictionary (up to 50 terms)',
        'Community support',
      ],
      cta: 'Get Started Free',
      highlighted: false,
    },
    {
      id: 'pro',
      name: 'Pro Plan',
      badge: 'Most Popular',
      description: 'Your writing partner. Unlock instant, world-class voice-to-text with more control and advanced capabilities.',
      price: annualBilling ? '$16' : '$20',
      period: 'per month',
      features: [
        'Unlimited words & continuous transcription',
        'Real-time grammar & style adaptation',
        '49 languages auto-detection',
        'Unlimited custom dictionary terms',
        'Priority low-latency cloud model',
        'macOS & Windows desktop deep integration',
      ],
      cta: 'Start 14-Day Free Trial',
      highlighted: true,
    },
    {
      id: 'team',
      name: 'Team Plan',
      badge: null,
      description: 'Your team writing partner. Unlock instant, world-class voice-to-text for your whole team.',
      price: annualBilling ? '$32' : '$39',
      period: 'per seat / mo',
      features: [
        'Everything in Pro included',
        'Shared team dictionary & style guides',
        'Centralized billing & seat management',
        'SOC 2 compliance & privacy controls',
        'Admin audit logs & usage analytics',
        'Dedicated onboarding & SLA support',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <section className="pricing-section" id="pricing">
      {/* Horizontal Divider Line */}
      <div className="section-divider-h" />

      <div className="section-container">
        {/* Header */}
        <div className="pricing-header">
          <div className="section-badge-wrap">
            <span className="section-badge">
              <Tag size={13} />
              <span>Our Pricing Plan</span>
            </span>
          </div>
          <h2 className="section-title text-center">
            Get started for free
          </h2>
          <p className="pricing-subtitle">
            Transparent plans for individuals, power writers, and fast-moving teams.
          </p>

          {/* Billing cycle toggle */}
          <div className="billing-toggle-pill">
            <button
              type="button"
              className={`toggle-btn ${!annualBilling ? 'active' : ''}`}
              onClick={() => setAnnualBilling(false)}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`toggle-btn ${annualBilling ? 'active' : ''}`}
              onClick={() => setAnnualBilling(true)}
            >
              <span>Annual</span>
              <span className="save-badge">Save 20%</span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards Row */}
        <div className="pricing-cards-row">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}
            >
              {plan.badge && (
                <div className="card-top-badge">
                  <Sparkles size={12} className="badge-sparkle" />
                  <span>{plan.badge}</span>
                </div>
              )}

              <div className="pricing-card-header">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-desc">{plan.description}</p>
              </div>

              <div className="plan-price-wrap">
                <span className="price-num">{plan.price}</span>
                <span className="price-period">/ {plan.period}</span>
              </div>

              {/* Feature List */}
              <ul className="plan-features-list" role="list">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="feature-item">
                    <div className="check-bullet">
                      <Check size={13} strokeWidth={2.8} />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <div className="plan-cta-wrap">
                <button
                  type="button"
                  className={`plan-cta-btn ${plan.highlighted ? 'btn-highlighted' : 'btn-normal'}`}
                  onClick={() => alert(`Selected ${plan.name}`)}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .pricing-section {
          position: relative;
          padding-top: 100px;
          padding-bottom: 110px;
        }

        @media (max-width: 768px) {
          .pricing-section {
            padding-top: 60px;
            padding-bottom: 70px;
          }
        }

        .pricing-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 64px;
        }

        .section-badge-wrap {
          margin-bottom: 20px;
        }

        .pricing-subtitle {
          font-size: 17px;
          color: var(--text-secondary);
          margin-top: 12px;
          margin-bottom: 30px;
        }

        .billing-toggle-pill {
          display: inline-flex;
          align-items: center;
          background: #EAECEF;
          border-radius: var(--radius-pill);
          padding: 5px;
        }

        .toggle-btn {
          padding: 8px 20px;
          border-radius: var(--radius-pill);
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background-color 0.15s ease, color 0.15s ease;
        }

        .toggle-btn.active {
          background: #FFFFFF;
          color: var(--text-primary);
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
        }

        .save-badge {
          background: #EEF2FF;
          color: #526BFF;
          font-size: 11.5px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 999px;
        }

        /* 3 Cards Row */
        .pricing-cards-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          align-items: stretch;
        }

        .pricing-card {
          background: #FFFFFF;
          border: 1px solid #ECEEF2;
          border-radius: 24px;
          padding: 36px 32px 30px;
          box-shadow: 0 4px 20px rgba(16, 17, 22, 0.03);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .pricing-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 34px rgba(16, 17, 22, 0.07);
        }

        .pricing-card.highlighted {
          border-color: #526BFF;
          box-shadow: 
            0 16px 40px -4px rgba(82, 107, 255, 0.16),
            0 2px 8px rgba(16, 17, 22, 0.03);
        }

        .card-top-badge {
          position: absolute;
          top: -13px;
          left: 50%;
          transform: translateX(-50%);
          background: #111217;
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 550;
          padding: 4px 14px;
          border-radius: var(--radius-pill);
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        .badge-sparkle {
          color: #FFBD2E;
        }

        .pricing-card-header {
          margin-bottom: 24px;
        }

        .plan-name {
          font-size: 24px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 10px;
          letter-spacing: -0.02em;
        }

        .plan-desc {
          font-size: 14.5px;
          color: var(--text-secondary);
          line-height: 1.55;
          min-height: 44px;
        }

        .plan-price-wrap {
          display: flex;
          align-items: baseline;
          gap: 8px;
          margin-bottom: 28px;
          padding-bottom: 24px;
          border-bottom: 1px solid #F1F3F6;
        }

        .price-num {
          font-size: 42px;
          font-weight: 650;
          color: var(--text-primary);
          letter-spacing: -0.03em;
        }

        .price-period {
          font-size: 14px;
          color: #92959E;
        }

        .plan-features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 34px;
          flex: 1;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 14.5px;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .check-bullet {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #ECFDF5;
          color: #10B981;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .plan-cta-wrap {
          margin-top: auto;
        }

        .plan-cta-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 13px 22px;
          border-radius: var(--radius-pill);
          font-size: 14.5px;
          font-weight: 550;
          transition: transform 0.15s ease, background-color 0.15s ease;
        }

        .btn-normal {
          background: #F3F4F6;
          color: #1F2937;
        }

        .btn-normal:hover {
          background: #E5E7EB;
          transform: translateY(-1px);
        }

        .btn-highlighted {
          background: #111217;
          color: #FFFFFF;
          box-shadow: 0 4px 14px rgba(17, 18, 23, 0.22);
        }

        .btn-highlighted:hover {
          background: #23252E;
          transform: translateY(-1px);
        }

        @media (max-width: 1024px) {
          .pricing-cards-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
