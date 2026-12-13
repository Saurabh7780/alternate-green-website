import React from 'react';
import { FileText, Command, Eye } from 'lucide-react';

export default function ValueProposition() {
  const valueItems = [
    {
      icon: <FileText size={20} strokeWidth={2.2} />,
      title: 'Works with all your apps',
      description: 'Fits naturally into every app you use each day, without setup or friction.',
    },
    {
      icon: <Command size={20} strokeWidth={2.2} />,
      title: 'Your thoughts set the pace',
      description: 'Keeps up with your ideas so you can focus on thinking, not typing.',
    },
    {
      icon: <Eye size={20} strokeWidth={2.2} />,
      title: 'Your screen is its dictionary',
      description: 'Understands what’s on your screen, from code syntax to everyday text.',
    },
  ];

  return (
    <section className="value-prop-section">
      {/* Decorative Grid Guideline Box */}
      <div className="grid-frame-top" />
      <div className="grid-frame-bottom" />

      <div className="section-container">
        {/* Corner crosshairs matching screenshots */}
        <div className="grid-cross gc-top-left" />
        <div className="grid-cross gc-top-col1" />
        <div className="grid-cross gc-top-col2" />
        <div className="grid-cross gc-top-right" />
        
        <div className="grid-cross gc-bot-left" />
        <div className="grid-cross gc-bot-col1" />
        <div className="grid-cross gc-bot-col2" />
        <div className="grid-cross gc-bot-right" />

        <div className="value-grid">
          {valueItems.map((item, index) => (
            <div key={index} className={`value-column ${index < 2 ? 'has-divider' : ''}`}>
              <div className="value-icon-circle">
                {item.icon}
              </div>
              <h3 className="value-title">{item.title}</h3>
              <p className="value-description">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .value-prop-section {
          position: relative;
          padding: 80px 0;
        }

        @media (max-width: 768px) {
          .value-prop-section {
            padding: 50px 0;
          }
        }

        .grid-frame-top,
        .grid-frame-bottom {
          position: absolute;
          left: 0;
          right: 0;
          height: 1px;
          background: #E8EAEF;
        }

        .grid-frame-top { top: 0; }
        .grid-frame-bottom { bottom: 0; }

        /* Crosshairs */
        .gc-top-left { top: -80px; left: 0; }
        .gc-top-col1 { top: -80px; left: 33.333%; }
        .gc-top-col2 { top: -80px; left: 66.666%; }
        .gc-top-right { top: -80px; right: 0; transform: translate(5px, -5px); }

        .gc-bot-left { bottom: -80px; left: 0; }
        .gc-bot-col1 { bottom: -80px; left: 33.333%; }
        .gc-bot-col2 { bottom: -80px; left: 66.666%; }
        .gc-bot-right { bottom: -80px; right: 0; transform: translate(5px, 5px); }

        @media (max-width: 900px) {
          .grid-cross {
            display: none;
          }
        }

        .value-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          position: relative;
        }

        .value-column {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 32px 36px;
          position: relative;
        }

        .value-column.has-divider::after {
          content: '';
          position: absolute;
          right: 0;
          top: 15%;
          height: 70%;
          width: 1px;
          background: #EAECEF;
        }

        .value-icon-circle {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid #E5E7EB;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #374151;
          margin-bottom: 22px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          transition: transform 0.2s ease;
        }

        .value-column:hover .value-icon-circle {
          transform: scale(1.1);
          color: #111827;
        }

        .value-title {
          font-size: 20px;
          font-weight: 550;
          color: var(--text-primary);
          margin-bottom: 12px;
          letter-spacing: -0.015em;
        }

        .value-description {
          font-size: 15px;
          line-height: 1.55;
          color: var(--text-secondary);
          max-width: 320px;
        }

        @media (max-width: 900px) {
          .value-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .value-column.has-divider::after {
            display: none;
          }

          .value-column {
            padding: 20px 16px;
          }
        }
      `}</style>
    </section>
  );
}
