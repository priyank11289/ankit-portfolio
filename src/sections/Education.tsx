import React from 'react';

const educationData = [
  {
    title: 'CA Final',
    institution: 'ICAI',
    date: 'Jan 2026',
    score: 'Score: 53.33% (320/600)',
    type: 'ca'
  },
  {
    title: 'B.Com',
    institution: 'Barkatullah University, Bhopal',
    date: 'Jul 2019',
    type: 'bcom'
  },
  {
    title: 'Higher Secondary (12th)',
    institution: 'CBSE',
    date: '2016',
    type: 'school'
  },
  {
    title: 'Secondary (10th)',
    institution: 'CBSE',
    date: '2014',
    type: 'school'
  }
];

const Education: React.FC = () => {
  return (
    <section className="education" id="education" aria-label="Education section">
      <div className="container">
        <p className="section-label fade-in">Academic Background</p>
        <h2 className="section-heading fade-in">Education</h2>

        <div className="education-scroll">
          {educationData.map((item, index) => (
            <div key={index} className={`education-card ${item.type} fade-in`}>
              <div className="education-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <h3 className="education-title">{item.title}</h3>
              <p className="education-institution">{item.institution}</p>
              <p className="education-date">{item.date}</p>
              {item.score && <p className="education-score">{item.score}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
