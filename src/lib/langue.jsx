/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import fr from '../data/fr';
import en from '../data/en';
import { site } from '../data/projets';

const Langue = createContext(null);
export const useLangue = () => useContext(Langue);

// La langue est dans l'adresse (?lang=en) : un lien envoyé s'ouvre dans la bonne langue
const lire = () => (new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'fr');

export function FournisseurLangue({ children }) {
  const [code, setCode] = useState(lire);
  const t = code === 'en' ? en : fr;

  useEffect(() => {
    document.documentElement.lang = code;
    document.title = t.titrePage;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.accroche);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', code === 'en' ? `${site}/?lang=en` : `${site}/`);
  }, [code, t]);

  useEffect(() => {
    const retour = () => setCode(lire());
    window.addEventListener('popstate', retour);
    return () => window.removeEventListener('popstate', retour);
  }, []);

  const valeur = useMemo(() => ({
    t,
    changer: () => {
      const suivant = code === 'fr' ? 'en' : 'fr';
      const url = new URL(window.location.href);
      if (suivant === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      window.history.pushState(null, '', url);
      setCode(suivant);
    },
  }), [code, t]);
  return <Langue.Provider value={valeur}>{children}</Langue.Provider>;
}
