import React from 'react';
import { FaCertificate, FaExternalLinkAlt, FaGraduationCap, FaLanguage } from 'react-icons/fa';
import { liensAttestations } from '../../data/projets';
import { useLangue } from '../../lib/langue.jsx';
import './Journey.css';

const Journey = () => {
  const { t } = useLangue();
  const j = t.journey;
  return (
    <section id="journey" className="journey">
      <div className="container">
        <h2 className="section-title">{j.titre}</h2>
        <div className="journey-grid">
          <div className="journey-education">
            <h3 className="journey-subtitle"><FaGraduationCap aria-hidden="true" /> {j.formation}</h3>
            <div className="timeline">
              {j.ecoles.map((e) => (
                <div key={e.id} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content card">
                    <h4 className="timeline-degree">{e.degree}</h4>
                    <div className="timeline-institution">
                      <span className="institution-name">{e.institution}</span>
                      <span className="timeline-period">{e.period}</span>
                      <span className="timeline-location">{e.location}</span>
                    </div>
                    {e.description && <p className="timeline-description">{e.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="journey-side">
            <div className="certifications card">
              <h3 className="journey-subtitle"><FaCertificate aria-hidden="true" /> {j.attestations}</h3>
              <ul className="certifications-list">
                {j.certificats.map(([id, nom, organisme]) => (
                  <li key={id}>
                    <a href={liensAttestations[id]} target="_blank" rel="noopener noreferrer" className="certification-link">
                      <span><strong>{nom}</strong><span>{organisme}</span></span><FaExternalLinkAlt aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="languages card">
              <h3 className="journey-subtitle"><FaLanguage aria-hidden="true" /> {j.langues}</h3>
              <ul className="languages-grid">
                {j.niveaux.map(([langue, niveau]) => <li key={langue} className="language-item"><span className="language-name">{langue}</span><span className="language-level">{niveau}</span></li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
