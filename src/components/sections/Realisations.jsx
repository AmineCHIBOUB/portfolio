import React, { useEffect, useRef, useState } from 'react';
import { FaGithub, FaCode, FaChevronLeft, FaChevronRight, FaDownload, FaExternalLinkAlt, FaThLarge } from 'react-icons/fa';
import { realisations } from '../../data/portfolioData';
import './Realisations.css';

const Realisations = () => {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [all, setAll] = useState(false); // false : carrousel, true : tous les projets en grille
  const [edges, setEdges] = useState({ start: true, end: false });

  // Met à jour le point actif et l'état des flèches pendant le défilement
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild;
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0) : 1;
    setActive(Math.round(track.scrollLeft / step));
    setEdges({
      start: track.scrollLeft <= 2,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2,
    });
  };

  useEffect(() => {
    onScroll();
    window.addEventListener('resize', onScroll);
    return () => window.removeEventListener('resize', onScroll);
  }, [all]);

  const goTo = (index) => {
    const card = trackRef.current?.children[index];
    if (card) trackRef.current.scrollTo({ left: card.offsetLeft - trackRef.current.offsetLeft, behavior: 'smooth' });
  };

  const scrollBy = (direction) => {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth * 0.9, behavior: 'smooth' });
  };

  return (
    <section id="realisations" className="realisations">
      <div className="container">
        <div className="realisations-head">
          <h2 className="section-title">Réalisations</h2>
          <button type="button" className="btn btn-outline" onClick={() => setAll(!all)} aria-expanded={all} aria-controls="liste-projets">
            <FaThLarge /> {all ? 'Réduire' : `Voir les ${realisations.length} projets`}
          </button>
        </div>
        <p className="realisations-note">
          Les sites sont des démonstrations avec des données fictives. Le premier chargement peut prendre une minute.
        </p>

        <div className="realisations-carousel">
          <div id="liste-projets" className={`realisations-track${all ? ' en-grille' : ''}`} ref={trackRef} onScroll={onScroll}>
            {realisations.map((item) => (
              <article key={item.title} className="realisation-card card">
                <div className="realisation-visuel">
                  {item.image ? (
                    <img src={item.image} alt={`Écran de l'application ${item.title}`} width="960" height="600" loading="lazy" />
                  ) : (
                    <FaCode aria-hidden="true" />
                  )}
                </div>
                <h3 className="realisation-title">{item.title}</h3>
                <p className="realisation-text">{item.description}</p>
                <div className="stack-tags">
                  {item.stack.map((tech) => (
                    <span key={tech} className="badge">{tech}</span>
                  ))}
                </div>
                <div className="realisation-actions">
                  {item.site ? (
                    <a href={item.site} target="_blank" rel="noopener noreferrer" className="btn btn-primary" aria-label={`Voir le site ${item.title}`}>
                      <FaExternalLinkAlt /> Voir le site
                    </a>
                  ) : item.telechargement ? (
                    <a href={item.telechargement} className="btn btn-primary" aria-label={`Télécharger ${item.title} pour Windows`}>
                      <FaDownload /> Télécharger
                    </a>
                  ) : (
                    <span className="realisation-type">{item.type}</span>
                  )}
                  {item.repo && (
                    <a href={item.repo} target="_blank" rel="noopener noreferrer" className="btn btn-outline" aria-label={`Voir le code de ${item.title}`}>
                      <FaGithub /> Code
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {!all && <div className="carousel-nav">
            <button type="button" className="carousel-arrow" onClick={() => scrollBy(-1)} disabled={edges.start} aria-label="Projets précédents">
              <FaChevronLeft />
            </button>
            <div className="carousel-dots">
              {realisations.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  className={`carousel-dot${i === active ? ' active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Aller au projet ${item.title}`}
                />
              ))}
            </div>
            <button type="button" className="carousel-arrow" onClick={() => scrollBy(1)} disabled={edges.end} aria-label="Projets suivants">
              <FaChevronRight />
            </button>
          </div>}
        </div>
      </div>
    </section>
  );
};

export default Realisations;
