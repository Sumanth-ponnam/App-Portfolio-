import React from 'react';
import { Code2, Users, Zap, Award } from 'lucide-react';
import { about } from '../../mock';
import '../../styles/AboutSection.css';
import profileImage from './Screenshot 2026-02-11 at 10.50.55 PM.png';

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">WHO I AM</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-image-wrapper">
            <img 
              src={profileImage}
              alt="Sai Sumanth Ponnam - Professional"
              className="about-profile-img"
            />
          </div>

          <div className="about-text">
            <p className="about-summary">{about.summary}</p>
            
            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">
                  <Code2 size={24} />
                </div>
                <div className="highlight-content">
                  <h3>Frontend Architecture</h3>
                  <p>Expert in building scalable React applications with modern tooling and best practices</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <Zap size={24} />
                </div>
                <div className="highlight-content">
                  <h3>Performance Optimization</h3>
                  <p>Proven track record of improving Lighthouse scores and reducing load times</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <Users size={24} />
                </div>
                <div className="highlight-content">
                  <h3>Team Leadership</h3>
                  <p>Mentoring developers and establishing frontend best practices across teams</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <Award size={24} />
                </div>
                <div className="highlight-content">
                  <h3>Accessibility Expert</h3>
                  <p>Champion of WCAG 2.1 compliance with semantic HTML and inclusive design</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-metrics">
            {about.highlights.map((highlight, index) => (
              <div key={index} className="metric-card">
                <div className="metric-value">{highlight.metric}</div>
                <div className="metric-label">{highlight.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
