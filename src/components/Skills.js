import React, { useEffect } from 'react';
import './Skills.css';

const Skills = () => {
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

    const elements = document.querySelectorAll('.skill-card, .skill-category');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: '💻',
      skills: [
        { name: 'React', level: 95, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'JavaScript', level: 90, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        
        { name: 'HTML', level: 95, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
        { name: 'CSS', level: 90, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
       
       
        
      ]
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 90, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
       
        { name: 'Python', level: 80, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        
        { name: 'MongoDB', level: 85, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
        
        { name: 'MySQL', level: 80, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
        
      ]
    },
    {
      title: 'Tools & Technologies',
      icon: '🛠️',
      skills: [
        { name: 'Git', level: 90, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
       
        { name: 'AWS', level: 75, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
        { name: 'Firebase', level: 80, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
        { name: 'Figma', level: 85, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
        { name: 'VS Code', level: 95, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
       
      ]
    }
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <h2 className="section-title">
          <span className="title-number">02.</span> Skills & Expertise
        </h2>
        <p className="section-subtitle">
          Technologies I've been working with recently
        </p>
        
        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className="skill-category">
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3 className="category-title">{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-card">
                    <div className="skill-icon-wrapper">
                      <img 
                        src={skill.image} 
                        alt={skill.name}
                        className="skill-icon"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="skill-icon-fallback" style={{display: 'none'}}>
                        {skill.name.charAt(0)}
                      </div>
                    </div>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <div className="skill-level-container">
                        <div 
                          className="skill-level-bar"
                          style={{'--skill-level': `${skill.level}%`}}
                        >
                          <span className="skill-percentage">{skill.level}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-summary">
          <div className="summary-card">
            <div className="summary-icon">🎯</div>
            <h4>Always Learning</h4>
            <p>Constantly exploring new technologies and staying updated with industry trends</p>
          </div>
          <div className="summary-card">
            <div className="summary-icon">💪</div>
            <h4>Problem Solver</h4>
            <p>Tackling complex challenges with creative and efficient solutions</p>
          </div>
          <div className="summary-card">
            <div className="summary-icon">🚀</div>
            <h4>Performance Focused</h4>
            <p>Building fast, optimized, and scalable applications</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
