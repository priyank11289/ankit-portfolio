import React from 'react';

const services = [
  {
    title: 'Audit & Assurance',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
    description: 'Statutory audits, tax audits, internal audits, limited reviews, and CARO report preparation across sectors including manufacturing, retail, real estate, and logistics.'
  },
  {
    title: 'Taxation & Compliance',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="8" y1="10" x2="16" y2="10" />
        <line x1="8" y1="14" x2="12" y2="14" />
        <path d="M16 14v6" />
        <path d="M19 17l-3 3l-3-3" />
      </svg>
    ),
    description: 'Income tax return filing, TDS/TCS compliance, GST return preparation & reconciliation, responding to tax notices, scrutiny assessment, and tax planning advisory.'
  },
  {
    title: 'Financial Reporting',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
        <path d="M3 20h18" />
      </svg>
    ),
    description: 'Preparation of standalone & consolidated financial statements under AS and Ind AS, MIS reports, variance analysis, projected financials, and CMA reports for funding proposals.'
  },
  {
    title: 'Advisory & Certification',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <circle cx="12" cy="15" r="2" />
        <path d="M12 13v-2" />
        <path d="M10 17l-1 2" />
        <path d="M14 17l1 2" />
      </svg>
    ),
    description: 'Net worth certificates, tender certifications, debtor ageing analysis, export incentive compliance, no-dues certificates, and working capital assessments.'
  },
  {
    title: 'Regulatory Compliance',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    description: 'End-to-end statutory compliance management, departmental submissions, coordination with regulatory authorities, and support for scrutiny and search assessments.'
  },
  {
    title: 'Financial Analysis',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
    description: 'Ledger scrutiny, bank reconciliations, budget vs actual variance analysis, and preparation of management presentations to support strategic decision-making.'
  }
];

const Services: React.FC = () => {
  return (
    <section className="services" id="services" aria-label="Services section">
      <div className="container">
        <p className="section-label fade-in">What I Offer</p>
        <h2 className="section-heading fade-in">Professional Services</h2>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card fade-in">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
