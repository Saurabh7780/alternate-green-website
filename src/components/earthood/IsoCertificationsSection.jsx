import React, { useState, useEffect } from 'react';
import { Award, ShieldCheck, ZoomIn, X, Calendar, FileCheck2 } from 'lucide-react';

const ISO_CERTIFICATES = [
  {
    id: 'iso-45001',
    standard: 'ISO 45001 : 2018',
    title: 'Occupational Health & Safety Management System',
    certNumber: 'E20261055778',
    issuer: 'ACPL (EGAC • IAF Accredited)',
    issueDate: '26/10/2026',
    expiryDate: '25/10/2029',
    image: '/certificates/iso-45001-2018.jpg',
  },
  {
    id: 'iso-14001',
    standard: 'ISO 14001 : 2015',
    title: 'Environmental Management System',
    certNumber: 'E20261055777',
    issuer: 'ACPL (EGAC • IAF Accredited)',
    issueDate: '26/10/2026',
    expiryDate: '25/10/2029',
    image: '/certificates/iso-14001-2015.jpg',
  },
  {
    id: 'iso-9001',
    standard: 'ISO 9001 : 2015',
    title: 'Quality Management System',
    certNumber: 'E20261055776',
    issuer: 'ACPL (EGAC • IAF Accredited)',
    issueDate: '26/10/2026',
    expiryDate: '25/10/2029',
    image: '/certificates/iso-9001-2015.jpg',
  },
  {
    id: 'iso-27001',
    standard: 'ISO/IEC 27001 : 2022',
    title: 'Information Security Management System',
    certNumber: '3050261029148IS',
    issuer: 'QRO (EGAC • IAF Accredited)',
    issueDate: '29/10/2026',
    expiryDate: '28/10/2029',
    image: '/certificates/iso-27001-2022.jpg',
  },
  {
    id: 'iso-14064-1',
    standard: 'ISO 14064-1 : 2018',
    title: 'Greenhouse Gases — Organization Level',
    certNumber: 'PRO-U-ALT-L1057',
    issuer: 'Prolix Certifications LLP',
    issueDate: '26/10/2026',
    expiryDate: '25/10/2029',
    image: '/certificates/iso-14064-1-2018.jpg?v=2',
  },
  {
    id: 'iso-14064-2',
    standard: 'ISO 14064-2 : 2019',
    title: 'Greenhouse Gases — Project Level',
    certNumber: 'PRO-U-ALT-L1058',
    issuer: 'Prolix Certifications LLP',
    issueDate: '26/10/2026',
    expiryDate: '25/10/2029',
    image: '/certificates/iso-14064-2-2019.jpg?v=2',
  },
];

export default function IsoCertificationsSection() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section style={styles.section} id="iso-certifications" className="ag-iso-section">
      <style>{`
        .ag-iso-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .ag-iso-card {
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .ag-iso-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 44px rgba(18, 61, 43, 0.1) !important;
          border-color: rgba(24, 92, 67, 0.32) !important;
        }
        .ag-iso-card:hover .ag-iso-zoom-badge {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        @media (max-width: 1024px) {
          .ag-iso-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }
        @media (max-width: 640px) {
          .ag-iso-section {
            padding: 56px 16px !important;
          }
          .ag-iso-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }
        }
      `}</style>

      <div style={styles.container}>
        <div style={styles.headerWrap}>
          <div style={styles.eyebrowRow}>
            <Award size={14} color="#185C43" />
            <span style={styles.eyebrow}>ISO CERTIFICATIONS</span>
          </div>
          <h2 style={styles.heading}>
            Internationally Accredited ISO Certifications.
          </h2>
          <p style={styles.subheading}>
            Alternate Green Project Private Limited operates under independently audited management
            systems covering quality, environment, occupational health &amp; safety, information
            security, and organizational &amp; project-level greenhouse gas accounting.
          </p>
        </div>

        <div className="ag-iso-grid">
          {ISO_CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className="ag-iso-card"
              style={styles.card}
              onClick={() => setSelectedCert(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedCert(cert);
                }
              }}
              aria-label={`View ${cert.standard} certificate`}
            >
              <div style={styles.thumbWrap}>
                <img
                  src={cert.image}
                  alt={`${cert.standard} — ${cert.title}`}
                  style={styles.thumbImg}
                  loading="lazy"
                />
                <div className="ag-iso-zoom-badge" style={styles.zoomBadge}>
                  <ZoomIn size={14} color="#FFFFFF" />
                  <span>View Certificate</span>
                </div>
              </div>

              <div style={styles.cardBody}>
                <div style={styles.standardPill}>
                  <ShieldCheck size={13} color="#185C43" />
                  <span>{cert.standard}</span>
                </div>

                <h3 style={styles.cardTitle}>{cert.title}</h3>

                <div style={styles.metaList}>
                  <div style={styles.metaRow}>
                    <FileCheck2 size={13} color="#5B6960" style={{ flexShrink: 0 }} />
                    <span>Cert No: <strong>{cert.certNumber}</strong></span>
                  </div>
                  <div style={styles.metaRow}>
                    <Calendar size={13} color="#5B6960" style={{ flexShrink: 0 }} />
                    <span>Valid: {cert.issueDate} – {cert.expiryDate}</span>
                  </div>
                </div>

                <div style={styles.issuerText}>{cert.issuer}</div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for full certificate preview */}
      {selectedCert && (
        <div
          style={styles.modalBackdrop}
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCert.standard} Certificate Preview`}
        >
          <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <div style={styles.modalStandard}>{selectedCert.standard}</div>
                <div style={styles.modalTitle}>{selectedCert.title}</div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                style={styles.closeBtn}
                aria-label="Close certificate preview"
              >
                <X size={18} color="#123D2B" />
              </button>
            </div>

            <div style={styles.modalImgWrap}>
              <img
                src={selectedCert.image}
                alt={`${selectedCert.standard} — ${selectedCert.title}`}
                style={styles.modalImg}
              />
            </div>

            <div style={styles.modalFooter}>
              <span>Certificate No: <strong>{selectedCert.certNumber}</strong></span>
              <span>Issued by: <strong>{selectedCert.issuer}</strong></span>
              <span>Valid until: <strong>{selectedCert.expiryDate}</strong></span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const styles = {
  section: {
    padding: '88px 6%',
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid #E3EAE4',
    borderBottom: '1px solid #E3EAE4',
    position: 'relative',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
  },
  headerWrap: {
    maxWidth: '760px',
    marginBottom: '48px',
  },
  eyebrowRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    backgroundColor: '#EAF5EE',
    border: '1px solid #CFE6D7',
    padding: '6px 14px',
    borderRadius: '9999px',
    marginBottom: '16px',
  },
  eyebrow: {
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.09em',
    color: '#185C43',
    textTransform: 'uppercase',
  },
  heading: {
    fontSize: 'clamp(30px, 3.6vw, 44px)',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.16',
    letterSpacing: '-0.025em',
    margin: '0 0 14px 0',
  },
  subheading: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#5B6960',
    margin: 0,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    border: '1px solid #E1E9E3',
    overflow: 'hidden',
    boxShadow: '0 10px 28px rgba(18, 61, 43, 0.04)',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
  },
  thumbWrap: {
    position: 'relative',
    backgroundColor: '#F4F7F5',
    padding: '16px',
    height: '290px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottom: '1px solid #E8EFEA',
    overflow: 'hidden',
  },
  thumbImg: {
    maxWidth: '100%',
    maxHeight: '100%',
    width: 'auto',
    height: 'auto',
    objectFit: 'contain',
    borderRadius: '6px',
    boxShadow: '0 6px 18px rgba(18, 61, 43, 0.12)',
  },
  zoomBadge: {
    position: 'absolute',
    bottom: '12px',
    right: '12px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'rgba(18, 61, 43, 0.9)',
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: '600',
    padding: '6px 12px',
    borderRadius: '9999px',
    opacity: 0,
    transform: 'translateY(4px)',
    transition: 'opacity 0.2s ease, transform 0.2s ease',
  },
  cardBody: {
    padding: '20px 20px 22px 20px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  standardPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    alignSelf: 'flex-start',
    backgroundColor: '#EAF5EE',
    color: '#185C43',
    fontSize: '12.5px',
    fontWeight: '700',
    padding: '4px 10px',
    borderRadius: '8px',
    marginBottom: '10px',
  },
  cardTitle: {
    fontSize: '16.5px',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.35',
    margin: '0 0 12px 0',
  },
  metaList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '12px',
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    fontSize: '13px',
    color: '#4F5D54',
  },
  issuerText: {
    marginTop: 'auto',
    paddingTop: '10px',
    borderTop: '1px solid #EEF3EF',
    fontSize: '12px',
    fontWeight: '600',
    color: '#185C43',
  },
  modalBackdrop: {
    position: 'fixed',
    inset: 0,
    zIndex: 1200,
    backgroundColor: 'rgba(10, 28, 19, 0.72)',
    backdropFilter: 'blur(4px)',
    WebkitBackdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    maxWidth: '720px',
    width: '100%',
    maxHeight: '92vh',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    boxShadow: '0 28px 64px rgba(0, 0, 0, 0.32)',
  },
  modalHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    padding: '16px 20px',
    borderBottom: '1px solid #E3EAE4',
  },
  modalStandard: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#185C43',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  modalTitle: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#123D2B',
  },
  closeBtn: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    border: '1px solid #DCE5DE',
    backgroundColor: '#F5F8F6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  },
  modalImgWrap: {
    padding: '18px',
    backgroundColor: '#F4F7F5',
    overflowY: 'auto',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    flex: 1,
  },
  modalImg: {
    maxWidth: '100%',
    maxHeight: '68vh',
    width: 'auto',
    height: 'auto',
    objectFit: 'contain',
    borderRadius: '6px',
    boxShadow: '0 8px 24px rgba(18, 61, 43, 0.14)',
  },
  modalFooter: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px 24px',
    justifyContent: 'space-between',
    padding: '12px 20px',
    borderTop: '1px solid #E3EAE4',
    fontSize: '12.5px',
    color: '#4F5D54',
    backgroundColor: '#FFFFFF',
  },
};
