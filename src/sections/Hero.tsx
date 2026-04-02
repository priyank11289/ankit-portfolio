import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="hero" id="home" aria-label="Hero section">
      {/* Abstract geometric pattern overlay */}
      <svg className="hero-pattern" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#ffffff" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <circle cx="200" cy="200" r="150" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.3" />
        <circle cx="1000" cy="600" r="200" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.2" />
        <line x1="0" y1="400" x2="1200" y2="400" stroke="#ffffff" strokeWidth="0.3" opacity="0.2" />
        <line x1="600" y1="0" x2="600" y2="800" stroke="#ffffff" strokeWidth="0.3" opacity="0.2" />
      </svg>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2Z" />
            </svg>
            Chartered Accountant · ICAI Certified
          </div>

          <h1 className="hero-title">Ankit Shrivastava</h1>
          <p className="hero-subtitle">Audit | Taxation | Financial Reporting | Compliance</p>
          <p className="hero-bio">
            A results-driven CA with 3 years of articleship at a leading firm - delivering precision across audits, tax filings, and financial advisory for clients with ₹300Cr – ₹2,000Cr turnover.
          </p>

          <div className="hero-buttons">
            <a href="#" className="btn btn-primary" aria-label="Download Resume" onClick={(e) => e.preventDefault()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume
            </a>
            <a href="#contact" className="btn btn-secondary" aria-label="Get In Touch">
              Get In Touch
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-profile">
            <img src="/images/profile-photo.jpg" alt="CA Ankit Shrivastava - Chartered Accountant" loading="eager" />
          </div>
        </div>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
