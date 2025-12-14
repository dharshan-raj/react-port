import React, { useEffect } from 'react';
import './About.css';
import aboutImage from './assesset/WhatsApp Image 2025-12-13 at 21.43.46_cca76e24.jpg';

const About = () => {
  useEffect(() => {
    // Intersection Observer for scroll animations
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

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    // Inject Spline viewer script if not already present
    if (!document.querySelector('script[data-spline-viewer]')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://unpkg.com/@splinetool/viewer@1.12.16/build/spline-viewer.js';
      script.setAttribute('data-spline-viewer', '');
      document.body.appendChild(script);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <h2 className="section-title animate-on-scroll">
          <span className="title-number">01.</span> About Me
        </h2>
        <div className="about-content">
          <div className="about-image animate-on-scroll">
            <div className="image-frame">
              <img src={aboutImage} alt="About Dharshan" className="about-photo" />
              <div className="image-border"></div>
            </div>
          </div>
          <div className="about-text animate-on-scroll">
            <p className="about-description">
              <span className="highlight">Hello!</span> I'm <strong>Dharshan</strong>, a passionate Full Stack Developer
              who thrives on transforming ideas into elegant digital experiences. With a keen eye for detail and
              a love for clean code, I specialize in building responsive, user-centric web applications that
              make an impact.
            </p>
            <p className="about-description">
              My journey in web development started with curiosity and has evolved into a career where I get to
              solve complex problems daily. I believe in writing code that's not just functional, but also
              maintainable, scalable, and beautiful.
            </p>
            <p className="about-description">
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects,
              or sharing my knowledge with the developer community. I'm always eager to learn, collaborate, and
              push the boundaries of what's possible on the web.
            </p>
            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-icon">🎯</span>
                <span>Problem Solver</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">💡</span>
                <span>Creative Thinker</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🚀</span>
                <span>Fast Learner</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🤝</span>
                <span>Team Player</span>
              </div>
            </div>
          </div>
        </div>
        <div className="about-stats animate-on-scroll">
          <div className="stat-card">
            <div className="stat-number" data-target="50">2</div>
            <div className="stat-label">Projects Completed</div>
            <div className="stat-bar"></div>
          </div>
          <div className="stat-card">
            <div className="stat-number" data-target="3">0</div>
            <div className="stat-label">Years Experience</div>
            <div className="stat-bar"></div>
          </div>
          <div className="stat-card">
            <div className="stat-number" data-target="100">0</div>
            <div className="stat-label">Client Satisfaction</div>
            <div className="stat-bar"></div>
          </div>
          <div className="stat-card">
            <div className="stat-number" data-target="25">5</div>
            <div className="stat-label">Technologies Mastered</div>
            <div className="stat-bar"></div>
          </div>
        </div>
        <div className="about-spline animate-on-scroll">
          <spline-viewer url="https://prod.spline.design/xuI78Z6ID2tFJ-l5/scene.splinecode"></spline-viewer>
        </div>
      </div>
    </section>
  );
};

export default About;
