import React from 'react';
import { useLangue } from '../../lib/langue.jsx';
import './Skills.css';

const Skills = () => {
  const { skills } = useLangue().t;
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">{skills.titre}</h2>
        <div className="skills-grid">
          {skills.groupes.map(([titre, liste], index) => (
            <div key={index} className="skill-category">
              <h3 className="skill-category-title">{titre}</h3>
              <ul className="skill-items">{liste.map((s) => <li key={s} className="skill-badge">{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
