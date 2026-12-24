import React from 'react';
import { FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { email } from '../../data/coordonnees';
import { useLangue } from '../../lib/langue.jsx';
import Social from './Social';
import './Footer.css';

const Footer = () => {
  const { t } = useLangue();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <p className="footer-name">Amine CHIBOUB</p>
            <p className="footer-status">{t.metier}</p>
          </div>
          <div className="footer-contact">
            <div className="footer-contact-item"><FaEnvelope aria-hidden="true" /><a href={`mailto:${email}`}>{email}</a></div>
            <div className="footer-contact-item"><FaMapMarkerAlt aria-hidden="true" /><span>{t.lieu}</span></div>
          </div>
          <Social className="footer-social" />
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Amine CHIBOUB</p>
          <a href={t.cv} download>{t.ui.cv}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
