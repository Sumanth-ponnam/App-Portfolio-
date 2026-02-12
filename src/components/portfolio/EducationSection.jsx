import React from 'react';
import { education } from '../../mock';
import '../../styles/EducationSection.css';

const EducationSection = () => {
  return (
    <section id="education" className="education-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">ACADEMIC BACKGROUND</span>
          <h2 className="section-title">Education</h2>
        </div>

        <div className="education-grid">
          {education.map((edu) => (
            <div key={edu.id} className="education-card">
              <div className="edu-header">
                <h4 className="edu-degree">{edu.degree}</h4>
                <span className="edu-gpa">GPA: {edu.gpa}</span>
              </div>
              <p className="edu-school">{edu.school}</p>
              <p className="edu-period">{edu.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
