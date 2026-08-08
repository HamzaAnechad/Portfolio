import React from 'react';
import { useLanguage } from '../context/LanguageContext';

function About() {
  const { t } = useLanguage();

  const skills = [
    { name: 'React.js', category: 'Frontend' },
    { name: 'JavaScript (ES6+)', category: 'Frontend' },
    { name: 'HTML5 & CSS3', category: 'Frontend' },
    { name: 'Tailwind CSS', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'PHP & Laravel', category: 'Backend' },
    { name: 'SQL & MongoDB', category: 'Database' },
    { name: 'Git & GitHub', category: 'Tools' },
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2 className="section-title">
          {t.about.title1}<span>{t.about.title2}</span>
        </h2>
        
        <div className="about-grid">
          <div className="about-bio">
            <h3>{t.about.bioTitle}</h3>
            <p>{t.about.bioP1}</p>
            <p>{t.about.bioP2}</p>
          </div>
          
          <div className="about-skills">
            <h3>{t.about.skillsTitle}</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={index}>
                  <div className="skill-name">{skill.name}</div>
                  <span className="skill-category">{skill.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
