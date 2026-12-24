import React, { useEffect, useRef, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useLangue } from '../../lib/langue.jsx';
import Social from './Social';
import './Header.css';

const SECTIONS = ['about', 'projects', 'realisations', 'skills', 'journey', 'contact'];

const Header = () => {
  const { t, changer } = useLangue();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const bouton = useRef(null);

  useEffect(() => {
    // Section active : la dernière dont le haut a dépassé le tiers supérieur de l'écran
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const line = window.innerHeight / 3;
      let current = '';
      SECTIONS.forEach((id) => {
        if (document.getElementById(id)?.getBoundingClientRect().top <= line) current = id;
      });
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? 'contact' : current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menu ouvert : la page ne défile plus derrière, et Échap le ferme
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setIsMenuOpen(false);
      bouton.current?.focus();
    };
    document.body.classList.add('menu-ouvert');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-ouvert');
      window.removeEventListener('keydown', onKey);
    };
  }, [isMenuOpen]);

  return (
    <header className={`header${isScrolled || isMenuOpen ? ' scrolled' : ''}`}>
      <div className="header-container">
        <a href="#hero" className="logo" onClick={() => setIsMenuOpen(false)}>
          <img src="/images/logo_AC.png" alt={t.ui.accueil} width="56" height="45" className="logo-image" />
        </a>
        <nav id="menu" className={`nav-menu${isMenuOpen ? ' active' : ''}`} aria-label={t.ui.menu}>
          <ul className="nav-list">
            {SECTIONS.map((id) => (
              <li key={id} className="nav-item">
                <a href={`#${id}`} onClick={() => setIsMenuOpen(false)} className={active === id ? 'active' : undefined} aria-current={active === id ? 'true' : undefined}>
                  {t.menu[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <button type="button" className="lang-btn" onClick={changer} aria-label={t.ui.langue} lang={t.code === 'fr' ? 'en' : 'fr'}>{t.ui.codeLangue}</button>
          <Social className="nav-social" />
          <button ref={bouton} type="button" className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen} aria-controls="menu" aria-label={isMenuOpen ? t.ui.fermer : t.ui.ouvrir}>
            {isMenuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
