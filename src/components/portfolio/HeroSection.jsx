import React from 'react';
import { ArrowRight, Github, Linkedin, Mail, Download } from 'lucide-react';
import { personalInfo } from '../../mock';
import '../../styles/HeroSection.css';
import profileImage from './Screenshot 2026-02-11 at 10.50.55 PM.png';

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content-wrapper">
          <div className="hero-profile-image">
            <img 
              src={profileImage}
              alt="Sai Sumanth Ponnam"
              className="profile-img"
            />
          </div>
          
          <div className="hero-content">
            <div className="hero-label">
              <span className="label-text">SENIOR FRONTEND ENGINEER</span>
            </div>
            
            <h1 className="hero-title">
              <span className="name-text">{personalInfo.name}</span>
            </h1>
            
            <p className="hero-subtitle">
              {personalInfo.tagline}
            </p>

            <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">4+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">1M+</span>
              <span className="stat-label">Users Impacted</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">97</span>
              <span className="stat-label">Lighthouse Score</span>
            </div>
          </div>

          <div className="hero-actions">
            <button className="btn-primary" onClick={scrollToProjects}>
              View Projects
              <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" onClick={scrollToContact}>
              Get In Touch
            </button>
          </div>

          <div className="hero-social">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
              <Github size={22} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <Linkedin size={22} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="social-link" aria-label="Email">
              <Mail size={22} />
            </a>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
