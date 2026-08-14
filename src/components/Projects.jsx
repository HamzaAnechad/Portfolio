import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import podImg from '../assets/pod.png';
import portfolioImg from '../assets/portfolio.png';

function Projects() {
  const { locale, t } = useLanguage();
  const [filter, setFilter] = useState('all');

  // Hna candy-ro data l-static (technologies, links, category) 
  // w ghadi n-jme3oha m3a texts translated (title, desc) mn t.projects.items
  const projectsConfig = [
    { 
      id: 1, 
      tech: ['React', 'TypeScript', 'Symfony', 'MySQL', 'Docker', 'Vite'], 
      category: 'fullstack', 
      github: '', // Khawya hit ma-tla3ch l Git
      demo: 'https://drive.google.com/file/d/1CRSz6d60nPmJPwCpLWAzYUuLgZQqx34j/view?usp=sharing',
      image: podImg // <-- Hna
    },
    { 
      id: 2, 
      tech: ['React', 'Custom CSS', 'Vite'], 
      category: 'frontend', 
      github: 'https://github.com/HamzaAnechad/Portfolio', 
      demo: 'https://hamzaanechad.vercel.app',
      image: portfolioImg // <-- Hna
    }
  ];

  const projectsData = t.projects.items.map(item => {
    const config = projectsConfig.find(c => c.id === item.id);
    return {
      ...item,
      ...config
    };
  });

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2 className="section-title">
          {t.projects.title1}<span>{t.projects.title2}</span>
        </h2>
        
        {/* Category Filters */}
        <div className="filters-container">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            {t.projects.filterAll}
          </button>
          <button 
            className={`filter-btn ${filter === 'frontend' ? 'active' : ''}`}
            onClick={() => setFilter('frontend')}
          >
            {t.projects.filterFrontend}
          </button>
          <button 
            className={`filter-btn ${filter === 'backend' ? 'active' : ''}`}
            onClick={() => setFilter('backend')}
          >
            {t.projects.filterBackend}
          </button>
          <button 
            className={`filter-btn ${filter === 'fullstack' ? 'active' : ''}`}
            onClick={() => setFilter('fullstack')}
          >
            {t.projects.filterFullstack}
          </button>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-cover">
                <div className="cover-glow"></div>
                {project.image ? (
                  <img src={project.image} alt={project.title} className="project-cover-img" />
                ) : (
                  <div className="cover-icon">{project.title ? project.title[0] : 'P'}</div>
                )}
              </div>
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tech">
                  {project.tech?.map((t, idx) => (
                    <span key={idx} className="tech-badge">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link demo-link">
                      {project.id === 2 
                        ? (locale === 'ar' ? 'زيارة الموقع' : locale === 'fr' ? 'Visiter le site' : 'Visit Site') 
                        : t.projects.btnDemo
                      }
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link github-link">
                      {t.projects.btnGithub}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
