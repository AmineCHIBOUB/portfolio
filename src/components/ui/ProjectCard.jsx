import React from 'react';
import { useLangue } from '../../lib/langue.jsx';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  const { ui } = useLangue().t;
  return (
    <div className="project-card card">
      {/* Colonne gauche : poste, entreprise, dates et compétences */}
      <div className="project-aside">
        <h3 className="project-title">{project.title}</h3>
        <div className="project-meta">
          <span className="project-company">{project.company}</span>
          <span className="project-period">{project.period}</span>
          {project.location && <span className="project-location">{project.location}</span>}
        </div>

        <div className="project-stack">
          <h4>{ui.competences}</h4>
          <div className="stack-tags">
            {project.stack.map((tech, index) => (
              <span key={index} className="badge">{tech}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Colonne droite : contexte et missions */}
      <div className="project-body">
        <p className="project-context">{project.context}</p>

        <div className="project-missions">
          <h4>{ui.missions}</h4>
          <ul>
            {project.missions.map((mission, index) => (
              <li key={index}>{mission}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default ProjectCard;
