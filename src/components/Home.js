import React from 'react';
import './Home.css';
import profileImage from './assesset/WhatsApp Image 2025-12-13 at 21.45.14_ff9b8072.jpg';
import githubLogo from './assesset/OIP.webp';
import instagramLogo from './assesset/instagram-icon-logo-free-png.webp';
import linkedinLogo from './assesset/microsoft-linkedin1742289593.png';
import xLogo from './assesset/twitter-brand-new-logo-3-d-with-new-x-shaped-graphic-of-the-world-s-most-popular-social-media-free-png.webp';
import facebookLogo from './assesset/fb_icon_325x325.png';

const Home = () => {

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="home-section" id="home">
      <div className="home-content">
        <div className="home-text">
          <div className="greeting">
            <span className="wave">👋</span>
            <span className="hello">Hello, I'm</span>
          </div>
          <h1 className="name">
            <span className="name-text">Dharshan</span>
            <span className="cursor">_</span>
          </h1>
          <h2 className="role">
            <span className="role-text">Full Stack Developer</span>
          </h2>
          <p className="tagline">
            Crafting beautiful, scalable, and innovative web solutions
            that bring ideas to life through elegant code and stunning design.
          </p>
          <div className="home-buttons">
            <button className="btn-primary" onClick={() => scrollToSection('projects')}>
              View My Work
            </button>
            <button className="btn-secondary" onClick={() => scrollToSection('contact')}>
              Get In Touch
            </button>
          </div>
          <div className="social-links">
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
              <img src={githubLogo} alt="GitHub" className="social-img" />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <img src={linkedinLogo} alt="LinkedIn" className="social-img" />
            </a>
            <a href="https://facebook.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
              <img src={facebookLogo} alt="Facebook" className="social-img" />
            </a>
            <a href="https://x.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="X">
              <img src={xLogo} alt="X" className="social-img" />
            </a>
            <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <img src={instagramLogo} alt="Instagram" className="social-img" />
            </a>
          </div>
        </div>
        <div className="home-image">
          <div className="image-wrapper">
            <div className="image-placeholder">
              <img src={profileImage} alt="Profile" className="profile-photo" />
              <div className="image-overlay"></div>
            </div>
            <div className="floating-elements">
              <div className="float-item float-1">💻</div>
              <div className="float-item float-2">⚡</div>
              <div className="float-item float-3">🚀</div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span className="scroll-text">Scroll Down</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Home;
