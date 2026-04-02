import React, { useState } from 'react';

interface ExperienceSectionProps {
  title: string;
  items: string[];
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ title, items }) => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <div className="timeline-section">
      <h4 className="timeline-section-title">{title}</h4>
      <ul className={`timeline-bullets ${isCollapsed ? 'collapsed' : ''}`}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      {items.length > 4 && (
        <button 
          className="show-more-btn" 
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={`Show ${isCollapsed ? 'more' : 'less'} ${title.toLowerCase()}`}
        >
          {isCollapsed ? 'Show More ' : 'Show Less '}
          <svg 
            width="14" 
            height="14" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            style={{ transform: isCollapsed ? 'none' : 'rotate(180deg)' }}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      )}
    </div>
  );
};

const Experience: React.FC = () => {
  return (
    <section className="experience" id="experience" aria-label="Work experience section">
      <div className="container">
        <p className="section-label fade-in">My Journey</p>
        <h2 className="section-heading fade-in">Work Experience</h2>
        
        <div className="timeline">
          <div className="timeline-item fade-in">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <span className="timeline-date">Jan 2021 – Jan 2024</span>
              <h3 className="timeline-role">Articled Assistant</h3>
              <p className="timeline-company">M/s. MAK and Associates (Chartered Accountants), Indore</p>
              <p className="timeline-desc">A multidisciplinary firm with 1,000+ clients and 8 partners serving the business community since 1960.</p>
              
              <ExperienceSection 
                title="Audit & Assurance" 
                items={[
                  'Conducted statutory audits for manufacturing, retail, and real estate clients with turnovers ranging from ₹300 Cr to ₹2,000 Cr',
                  'Performed tax audits under Section 44AB of the Income Tax Act, 1961',
                  'Executed internal audits for logistics and manufacturing companies',
                  'Prepared CARO (Companies Auditor\'s Report Order) reports',
                  'Performed limited review procedures for quarterly financial results',
                  'Verified compliance with IND AS and Accounting Standards',
                  'Reviewed internal controls and documented audit findings',
                  'Coordinated with client management for audit queries and resolutions'
                ]} 
              />
              
              <ExperienceSection 
                title="Taxation" 
                items={[
                  'Filed income tax returns for individuals, firms, and companies',
                  'Handled TDS/TCS compliance including quarterly returns and corrections',
                  'Prepared and filed GST returns (GSTR-1, GSTR-3B, GSTR-9)',
                  'Responded to tax notices and assisted in scrutiny assessments',
                  'Provided tax planning advisory to optimize tax liabilities'
                ]} 
              />
              
              <ExperienceSection 
                title="Financial Reporting & Analysis" 
                items={[
                  'Prepared standalone and consolidated financial statements',
                  'Compiled MIS reports for management decision-making'
                ]} 
              />
              
              <ExperienceSection 
                title="Other Areas" 
                items={[
                  'Prepared CMA reports for bank funding proposals',
                  'Issued net worth certificates and tender certifications',
                  'Performed bank reconciliation and ledger scrutiny'
                ]} 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
