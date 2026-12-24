import React from 'react';
import { FaLinkedin, FaGithub, FaMapMarkerAlt, FaFileDownload } from 'react-icons/fa';
import { github, linkedin } from '../../data/projets';
import { useLangue } from '../../lib/langue.jsx';
import Typewriter from '../ui/Typewriter';
import './Hero.css';

const Hero = () => {
  const { t } = useLangue();
  return (
    <section id="hero" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-badge"><span className="availability-pulse" aria-hidden="true"></span>{t.poste}</p>
          <h1 className="hero-name">
            <span className="hero-lastname">Amine </span>
            <span className="hero-firstname">CHIBOUB</span>
          </h1>
          <p className="hero-status">{t.metier}</p>
          <p className="hero-titles"><Typewriter key={t.code} words={t.machine} /></p>
          <p className="hero-pitch">{t.accroche}</p>
          {t.recherche && <p className="hero-recherche">{t.recherche}</p>}
          <p className="hero-location"><FaMapMarkerAlt aria-hidden="true" /> <span>{t.lieu}. {t.contact.mobilite} : {t.mobilite}</span></p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">{t.ui.contacter}</a>
            <a href={t.cv} download className="btn btn-outline"><FaFileDownload aria-hidden="true" /> {t.ui.cv}</a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
            <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><FaGithub aria-hidden="true" /> GitHub</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-photo-container">
            <img src="/images/profile.jpg" alt={t.ui.photo} width="400" height="400" fetchPriority="high" className="profile-photo" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
