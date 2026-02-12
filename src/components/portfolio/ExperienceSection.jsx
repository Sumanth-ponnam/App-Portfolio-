import React from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { experience } from '../../mock';
import '../../styles/ExperienceSection.css';

const ExperienceSection = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">CAREER JOURNEY</span>
          <h2 className="section-title">Experience</h2>
        </div>

        <div className="experience-timeline">
          {experience.map((job, index) => (
            <div key={job.id} className="experience-card">
              <div className="experience-line" />
              <div className="experience-dot" />
              
              <div className="experience-content">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-role">{job.role}</h3>
                    <h4 className="experience-company">{job.company}</h4>
                  </div>
                  <div className="experience-meta">
                    <div className="meta-item">
                      <Calendar size={16} />
                      <span>{job.period}</span>
                    </div>
                    <div className="meta-item">
                      <MapPin size={16} />
                      <span>{job.location}</span>
                    </div>
                  </div>
                </div>

                <p className="experience-description">{job.description}</p>

                <ul className="experience-achievements">
                  {job.achievements.map((achievement, idx) => (
                    <li key={idx}>{achievement}</li>
                  ))}
                </ul>

                <div className="experience-tech">
                  {job.tech.map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
