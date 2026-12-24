import React from 'react';
import { useLangue } from '../../lib/langue.jsx';
import './About.css';

const About = () => {
  const { about } = useLangue().t;
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">{about.titre}</h2>
        <div className="about-content">
          <div className="about-text">{about.texte.map((p) => <p key={p}>{p}</p>)}</div>
          <dl className="about-facts">
            {about.reperes.map(([nom, valeur], i) => <div key={i}><dt>{nom}</dt><dd>{valeur}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default About;
