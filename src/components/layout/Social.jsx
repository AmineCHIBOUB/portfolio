import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import { email } from '../../data/coordonnees';
import { github, linkedin } from '../../data/projets';
import { useLangue } from '../../lib/langue.jsx';

const Social = ({ className }) => {
  const { t } = useLangue();
  return (
    <div className={className}>
      <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn (${t.ui.nouvelOnglet})`}><FaLinkedin aria-hidden="true" /></a>
      <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub (${t.ui.nouvelOnglet})`}><FaGithub aria-hidden="true" /></a>
      <a href={`mailto:${email}`} aria-label={t.ui.ecrire}><FaEnvelope aria-hidden="true" /></a>
    </div>
  );
};

export default Social;
