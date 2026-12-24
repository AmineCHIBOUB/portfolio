import React, { useState } from 'react';
import { FaCopy, FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaTrain } from 'react-icons/fa';
import { email } from '../../data/coordonnees';
import { github, linkedin } from '../../data/projets';
import { useLangue } from '../../lib/langue.jsx';
import './Contact.css';

const VIDE = { name: '', email: '', phone: '', subject: '', message: '', _gotcha: '' };

const Contact = () => {
  const { t } = useLangue();
  const c = t.contact;
  const [form, setForm] = useState(VIDE);
  const [etat, setEtat] = useState('repos'); // repos, envoi, ok, ko
  const [copie, setCopie] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const envoyer = async (e) => {
    e.preventDefault();
    if (etat === 'envoi') return;
    setEtat('envoi');
    try {
      const r = await fetch('https://formspree.io/f/xaqdenkn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
        signal: AbortSignal.timeout(15000),
      });
      if (!r.ok) throw new Error(String(r.status));
      setForm(VIDE);
      setEtat('ok');
    } catch {
      setEtat('ko'); // le texte saisi reste dans le formulaire
    }
  };
  const copier = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopie(true);
      setTimeout(() => setCopie(false), 2500);
    } catch { /* copie bloquée : l'adresse reste lisible à côté */ }
  };
  const champ = (name, label, props = {}, facultatif = false) => (
    <div className="form-group">
      <label htmlFor={name}>{label}{facultatif && <span> ({c.facultatif})</span>}</label>
      <input id={name} name={name} value={form[name]} onChange={change} required={!facultatif} maxLength={150} {...props} />
    </div>
  );

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">{c.titre}</h2>
        <p className="contact-intro">{c.intro}</p>
        <div className="contact-grid">
          <div className="contact-info card">
            <h3 className="contact-info-title">{c.infos}</h3>
            <div className="contact-details">
              <div className="contact-detail-item"><FaEnvelope className="contact-icon" aria-hidden="true" />
                <div><span className="contact-label">{c.email}</span><a href={`mailto:${email}`} className="contact-value">{email}</a>
                  <button type="button" className="copy-btn" onClick={copier}><FaCopy aria-hidden="true" /> <span aria-live="polite">{copie ? t.ui.copie : t.ui.copier}</span></button></div></div>
              <div className="contact-detail-item"><FaMapMarkerAlt className="contact-icon" aria-hidden="true" /><div><span className="contact-label">{c.lieu}</span><span className="contact-value">{t.lieu}</span></div></div>
              <div className="contact-detail-item"><FaTrain className="contact-icon" aria-hidden="true" /><div><span className="contact-label">{c.mobilite}</span><span className="contact-value">{t.mobilite}</span></div></div>
            </div>
            <div className="social-links">
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="social-link"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
              <a href={github} target="_blank" rel="noopener noreferrer" className="social-link"><FaGithub aria-hidden="true" /> GitHub</a>
            </div>
          </div>
          <div className="contact-form-container card">
            <form className="contact-form" onSubmit={envoyer}>
              <h3 className="form-title">{c.formulaire}</h3>
              {champ('name', c.nom, { autoComplete: 'name' })}
              <div className="form-row">
                {champ('email', c.votreEmail, { type: 'email', autoComplete: 'email' })}
                {champ('phone', c.telephone, { type: 'tel', autoComplete: 'tel' }, true)}
              </div>
              {champ('subject', c.sujet)}
              <div className="form-group">
                <label htmlFor="message">{c.message}</label>
                <textarea id="message" name="message" rows="5" maxLength={5000} value={form.message} onChange={change} required></textarea>
              </div>
              {/* piège à robots : invisible, une personne ne le remplit pas */}
              <input className="piege" name="_gotcha" value={form._gotcha} onChange={change} tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <button type="submit" className="btn btn-primary form-submit" disabled={etat === 'envoi'}>{etat === 'envoi' ? c.envoi : c.envoyer}</button>
              <div role="status">
                {etat === 'ok' && <p className="form-success">{c.ok}</p>}
                {etat === 'ko' && <p className="form-error">{c.ko}</p>}
              </div>
              <p className="form-prive">{c.prive}</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
