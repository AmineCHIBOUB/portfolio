import React, { useEffect, useRef, useState } from 'react';
import { FaDownload, FaExternalLinkAlt, FaGithub, FaTimes } from 'react-icons/fa';
import { projets } from '../../data/projets';
import { useLangue } from '../../lib/langue.jsx';
import './Realisations.css';

const nomDe = (p, t) => (typeof p.titre === 'string' ? p.titre : p.titre[t.code]);

const Actions = ({ projet, t }) => {
  const nom = nomDe(projet, t);
  return (
    <>
      {projet.site && (
        <a href={projet.site} target="_blank" rel="noopener noreferrer" className="btn btn-primary" aria-label={`${t.ui.voirSite} : ${nom} (${t.ui.nouvelOnglet})`}>
          <FaExternalLinkAlt aria-hidden="true" /> {t.ui.voirSite}
        </a>
      )}
      {projet.telechargement && (
        <a href={projet.telechargement} className="btn btn-primary" aria-label={`${t.ui.telecharger} : ${nom} (Windows, 30 Mo)`}>
          <FaDownload aria-hidden="true" /> {t.ui.telecharger}
        </a>
      )}
      {projet.repo && (
        <a href={projet.repo} target="_blank" rel="noopener noreferrer" className="btn btn-outline" aria-label={`${t.ui.code} : ${nom} (${t.ui.nouvelOnglet})`}>
          <FaGithub aria-hidden="true" /> {t.ui.code}
        </a>
      )}
    </>
  );
};

// Fiche détaillée, ouverte dans une fenêtre : le navigateur gère Échap et le retour du focus
const Fiche = ({ projet, fermer }) => {
  const { t } = useLangue();
  const ref = useRef(null);
  const d = t.realisations.projets[projet.id];
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
    document.body.classList.add('menu-ouvert');
    return () => document.body.classList.remove('menu-ouvert');
  }, []);
  return (
    <dialog ref={ref} className="fiche" onClose={fermer} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="fiche-titre">
      <div className="fiche-contenu">
        <button type="button" className="fiche-fermer" onClick={() => ref.current.close()} aria-label={t.ui.fermerFiche}><FaTimes aria-hidden="true" /></button>
        <img src={`/images/projets/${projet.image}.webp`} alt={`${t.ui.ecran} ${nomDe(projet, t)}`} width="960" height="600" />
        <div className="fiche-texte">
          <h3 id="fiche-titre">{nomDe(projet, t)}</h3>
          <ul className="stack-tags">{projet.stack.map((s) => <li key={s} className="badge">{s}</li>)}</ul>
          <h4>{t.ui.besoin}</h4><p>{d.besoin}</p>
          <h4>{t.ui.fonctions}</h4><ul className="fiche-liste">{d.fonctions.map((f) => <li key={f}>{f}</li>)}</ul>
          {d.erp && <div className="fiche-erp"><h4>{t.ui.erp}</h4><p>{d.erp}</p></div>}
          <h4>{t.ui.choix}</h4><ul className="fiche-liste">{d.choix.map((f) => <li key={f}>{f}</li>)}</ul>
          <h4>{t.ui.tests}</h4><p>{d.tests}</p>
          <div className="realisation-actions"><Actions projet={projet} t={t} />{!projet.repo && <span className="realisation-type">{t.ui.prive}</span>}</div>
        </div>
      </div>
    </dialog>
  );
};

const Realisations = () => {
  const { t } = useLangue();
  const [groupe, setGroupe] = useState('tous');
  const [ouvert, setOuvert] = useState(null);
  const compte = (g) => projets.filter((p) => g === 'tous' || p.groupe === g).length;

  return (
    <section id="realisations" className="realisations">
      <div className="container">
        <h2 className="section-title">{t.realisations.titre}</h2>
        <p className="realisations-note">{t.realisations.note}</p>
        <div className="filtres" role="group" aria-label={t.ui.filtrer}>
          {['tous', 'gestion', 'public'].map((g) => (
            <button key={g} type="button" aria-pressed={groupe === g} onClick={() => setGroupe(g)}>{t.ui[g]} <span>{compte(g)}</span></button>
          ))}
        </div>
        <div className="realisations-grille">
          {projets.map((p) => {
            const nom = nomDe(p, t);
            return (
              <article key={p.id} className="realisation-card card" hidden={groupe !== 'tous' && p.groupe !== groupe}>
                <button type="button" className="realisation-visuel" onClick={() => setOuvert(p)} aria-label={`${t.ui.details} : ${nom}`}>
                  <img src={`/images/projets/${p.image}.webp`} alt="" width="960" height="600" loading="lazy" />
                </button>
                <h3 className="realisation-title">{nom}</h3>
                <p className="realisation-text">{t.realisations.projets[p.id].resume}</p>
                <ul className="stack-tags">{p.stack.map((s) => <li key={s} className="badge">{s}</li>)}</ul>
                <div className="realisation-actions"><Actions projet={p} t={t} /></div>
                <button type="button" className="realisation-details" onClick={() => setOuvert(p)} aria-label={`${t.ui.details} : ${nom}`}>{t.ui.details}</button>
              </article>
            );
          })}
        </div>
      </div>
      {ouvert && <Fiche projet={ouvert} fermer={() => setOuvert(null)} />}
    </section>
  );
};

export default Realisations;
