import React, { useEffect, useRef, useState } from 'react';

const technicalSkills = [
  { name: 'MS Office', percent: 90 },
  { name: 'Tally ERP', percent: 85 },
  { name: 'SAP', percent: 70 },
  { name: 'GST Portal & Income Tax Portal', percent: 90 },
  { name: 'Financial Statement Preparation', percent: 95 },
  { name: 'Taxation & Audit', percent: 90 },
];

const softSkills = [
  'Analytical Thinking', 'Team Leadership', 'Effective Communication', 
  'Problem Solving', 'Attention to Detail', 'Time Management', 'Deadline Management'
];

const SkillItem: React.FC<{ name: string; percent: number }> = ({ name, percent }) => {
  const [width, setWidth] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setWidth(percent);
        observer.disconnect();
      }
    }, { threshold: 0.5 });

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, [percent]);

  return (
    <div className="skill-item">
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{percent}%</span>
      </div>
      <div className="skill-bar" ref={barRef}>
        <div className="skill-progress" style={{ width: `${width}%` }}></div>
      </div>
    </div>
  );
};

const Skills: React.FC = () => {
  return (
    <section className="skills" id="skills" aria-label="Skills section">
      <div className="container">
        <p className="section-label fade-in">Proficiencies</p>
        <h2 className="section-heading fade-in">Skills & Tools</h2>
        
        <div className="skills-container">
          <div className="skills-left fade-in">
            <h3 className="competency-title">Technical Skills</h3>
            {technicalSkills.map((skill, index) => (
              <SkillItem key={index} name={skill.name} percent={skill.percent} />
            ))}
          </div>
          
          <div className="skills-right fade-in">
            <h3 className="soft-skills-title">Soft Skills</h3>
            <div className="soft-skills-grid">
              {softSkills.map((skill, index) => (
                <span key={index} className="soft-skill-badge">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
