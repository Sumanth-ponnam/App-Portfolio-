import React from 'react';
import { Cloud, Code, Palette, Layout, Code2 } from 'lucide-react';
import { certifications, education } from '../../mock';
import '../../styles/CertificationsSection.css';

const iconMap = {
  Cloud: Cloud,
  Code: Code,
  Palette: Palette,
  Layout: Layout,
  Code2: Code2
};

const CertificationsSection = () => {
  return (
    <section id="certifications" className="certifications-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">CREDENTIALS</span>
          <h2 className="section-title">Certifications & Education</h2>
        </div>

        <div className="certifications-content">
          <div className="certifications-subsection">
            <h3 className="subsection-title">Professional Certifications</h3>
            <div className="certifications-grid">
              {certifications.map((cert) => {
                const IconComponent = iconMap[cert.icon];
                return (
                  <div key={cert.id} className="certification-card">
                    <div className="cert-icon">
                      <IconComponent size={32} />
                    </div>
                    <div className="cert-content">
                      <h4 className="cert-name">{cert.name}</h4>
                      <p className="cert-issuer">{cert.issuer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="education-subsection">
            <h3 className="subsection-title">Education</h3>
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
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
