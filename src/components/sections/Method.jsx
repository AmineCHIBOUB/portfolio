import React from 'react';
import { useLangue } from '../../lib/langue.jsx';
import './Method.css';

const Method = () => {
  const { method } = useLangue().t;
  return (
    <section id="method" className="method">
      <div className="container">
        <h2 className="section-title">{method.titre}</h2>
        <ol className="method-steps">
          {method.etapes.map(([etape, texte], index) => (
            <li key={index} className="method-step card">
              <span className="method-number" aria-hidden="true">{index + 1}</span>
              <h3 className="method-title">{etape}</h3>
              <p className="method-text">{texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Method;
