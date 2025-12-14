import React, { useEffect } from 'react';
import './Projects.css';

const Projects = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Created a simple e-commerce website using HTML, CSS, and JavaScript with a responsive design and basic interactivity for browsing products.',
      image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      technologies: ['Html', 'Css', 'js'],
      demoLink: 'https://demo-ecommerce.vercel.app',
      codeLink: 'https://github.com/username/ecommerce-platform'
    },
    {
      id: 2,
      title: 'Gaming UI Design',
      description: 'Designed a gaming UI using Figma with a modern layout, smooth visuals, and user-friendly navigation.',
      image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      technologies: ['Figma'],
      demoLink: 'https://taskmanager-demo.netlify.app',
      codeLink: 'https://github.com/username/task-manager'
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'Created a personal portfolio website using HTML, CSS, and JavaScript with a responsive layout and interactive sections.',
      image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      technologies: ['Html', 'css','js'],
      demoLink: 'https://weather-dashboard-demo.herokuapp.com',
      codeLink: 'https://github.com/username/weather-dashboard'
    },
   
    
  
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <h2 className="section-title">
          <span className="title-number">04.</span> Featured Projects
        </h2>
        <p className="section-subtitle">
          Some of the projects I've worked on recently
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div
                className="project-image"
                style={{ background: project.image }}
              >
                <span className="project-placeholder">Project Preview</span>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-link btn-demo"
                  >
                    View Project
                  </a>
                  <a
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-link btn-code"
                  >
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
