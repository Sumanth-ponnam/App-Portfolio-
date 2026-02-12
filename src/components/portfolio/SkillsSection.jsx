import React, { useState } from 'react';
import { skills } from '../../mock';
import '../../styles/SkillsSection.css';

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState('frameworks');

  const categories = [
    { id: 'frameworks', label: 'Frameworks & Libraries', data: skills.frameworks },
    { id: 'languages', label: 'Languages', data: skills.languages },
    { id: 'tools', label: 'Tools & Testing', data: skills.tools },
    { id: 'cloud', label: 'Cloud & DevOps', data: skills.cloud }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">TECHNICAL EXPERTISE</span>
          <h2 className="section-title">Skills & Technologies</h2>
        </div>

        <div className="skills-content">
          <div className="skills-categories">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="skills-grid">
            {categories
              .find((cat) => cat.id === activeCategory)
              ?.data.map((skill, index) => (
                <div key={index} className="skill-card">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-fill" 
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>

          <div className="expertise-section">
            <h3 className="expertise-title">Core Competencies</h3>
            <div className="expertise-grid">
              {skills.expertise.map((item, index) => (
                <div key={index} className="expertise-badge">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
