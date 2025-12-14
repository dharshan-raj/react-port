import React, { useEffect } from 'react';
import './Education.css';

const Education = () => {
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

    const elements = document.querySelectorAll('.education-card, .timeline-item');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const educationData = [
    {
      degree: 'Bachelor of Engneering in Computer Science',
      institution: 'Agni College of Technology',
      location: 'Tamil Nadu, India',
      period: '2023 - 2027',
      grade: 'CGPA: 8.5/10',
      description: 'Specialized in Software Engineering, Data Structures, and Algorithms. Active member of coding club and participated in various hackathons.',
      achievements: [
        'First place in University Hackathon 2021',
        'Dean\'s List for Academic Excellence',
        'Published research paper on Machine Learning'
      ]
    },
    {
      degree: 'Higher Secondary Education',
      institution: 'Anjuham Higher Secondary School',
      location: 'Tamil Nadu, India',
      period: '2021 - 2023',
      grade: 'Percentage: 92%',
      description: 'Focused on Mathematics, Physics, and Computer Science. Led the school robotics team to regional championships.',
      achievements: [
        'School Topper in Computer Science',
        'Science Fair Winner',
        'Student Council President'
      ]
    }
  ];

  

  return (
    <section className="education-section" id="education">
      <div className="education-container">
        <h2 className="section-title">
          <span className="title-number">03.</span> Education
        </h2>
        <p className="section-subtitle">
          My academic journey and achievements
        </p>

        <div className="education-timeline">
          {educationData.map((edu, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content education-card">
                <div className="education-header">
                  <div className="education-icon">🎓</div>
                  <div className="education-info">
                    <h3 className="degree-title">{edu.degree}</h3>
                    <div className="institution-details">
                      <span className="institution">{edu.institution}</span>
                      <span className="separator">•</span>
                      <span className="location">{edu.location}</span>
                    </div>
                  </div>
                </div>
                <div className="education-meta">
                  <span className="period">📅 {edu.period}</span>
                  <span className="grade">🏆 {edu.grade}</span>
                </div>
                <p className="education-description">{edu.description}</p>
                <div className="achievements">
                  <h4 className="achievements-title">Key Achievements:</h4>
                  <ul className="achievements-list">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx}>
                        <span className="achievement-bullet">▹</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Professional Certifications removed per request */}

        
      </div>
    </section>
  );
};

export default Education;
