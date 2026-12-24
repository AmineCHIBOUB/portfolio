import React, { useEffect } from 'react';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Stats from './components/sections/Stats';
import Method from './components/sections/Method';
import Projects from './components/sections/Projects';
import Realisations from './components/sections/Realisations';
import Skills from './components/sections/Skills';
import Journey from './components/sections/Journey';
import Contact from './components/sections/Contact';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Background from './components/layout/Background';
import ScrollExtras from './components/layout/ScrollExtras';
import { useLangue } from './lib/langue.jsx';

const App = () => {
  const { t } = useLangue();

  // Apparition au défilement
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }),
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.card, .skill-category, .timeline-item').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <a className="skip-link" href="#contenu">{t.ui.contenu}</a>
      <Background />
      <ScrollExtras />
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <About />
        <Stats />
        <Projects />
        <Realisations />
        <Method />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
