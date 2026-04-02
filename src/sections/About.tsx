import React from 'react';

const About: React.FC = () => {
  return (
    <section className="about" id="about" aria-label="About section">
      <div className="container">
        <p className="section-label fade-in">Who I Am</p>
        <h2 className="section-heading fade-in">About Me</h2>
        
        <div className="about-container">
          <div className="about-left fade-in">
            <p className="about-text">
              I am a Chartered Accountant with comprehensive experience in audit, taxation, and financial reporting. During my 3-year articleship at M/s. MAK and Associates, I developed expertise across diverse sectors including manufacturing, retail, real estate, and logistics. I have successfully handled statutory audits, tax audits, GST compliance, and financial statement preparation for clients ranging from mid-sized enterprises to large corporations with turnovers up to ₹2,000 Crores.
            </p>
            <p className="about-text">
              My approach combines technical precision with practical business understanding, ensuring compliance while optimizing financial outcomes. I am committed to staying updated with the latest regulatory changes and delivering value-driven solutions to every client engagement.
            </p>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">3</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">100+</div>
                <div className="stat-label">Tax Returns Filed</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">₹2,000Cr</div>
                <div className="stat-label">Max Client Turnover</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">10+</div>
                <div className="stat-label">Sectors Served</div>
              </div>
            </div>
          </div>
          
          <div className="about-right fade-in">
            <div className="about-image">
              <img src="/images/about-workspace.jpg" alt="Professional workspace" loading="lazy" />
            </div>
            <h3 className="competency-title">Core Competencies</h3>
            <div className="competency-tags">
              {[
                'Statutory Audit', 'Tax Audit', 'GST Compliance', 'Income Tax', 
                'TDS/TCS', 'Financial Statements', 'Ind AS / AS', 'CMA Reports', 
                'Internal Audit', 'MIS Reporting', 'Variance Analysis', 'Bank Reconciliation'
              ].map((tag) => (
                <span key={tag} className="competency-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
