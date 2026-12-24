// Liens et projets, communs aux deux langues. Les textes sont dans fr.js et en.js.
export const site = 'https://chiboubamine.netlify.app';
export const linkedin = 'https://www.linkedin.com/in/mohamed-amine-chiboub/';
export const github = 'https://github.com/AmineCHIBOUB';

const certificat = (fichier) => `${github}/certificats/blob/main/${encodeURIComponent(fichier)}`;
export const liensAttestations = {
  itil: 'https://simpli-web.app.link/e/IlI4T0aOxXb',
  nocode: certificat('Building Data Workflows with No-Code.pdf'),
  airtable: certificat('Airtable Examen Mi Parcours TechAway niv2 (FR).pdf'),
  python: certificat('PCAP Programming Essentials in Python.pdf'),
  javascript: certificat('JavaScript Essentials.pdf'),
};

// `site` : démonstration en ligne. `telechargement` : logiciel à lancer.
// `repo` : code public, null tant que le dépôt est privé. `groupe` : filtre de la page.
export const projets = [
  { id: 'rh', groupe: 'gestion', titre: 'Gestion RH', image: 'gestion-rh', stack: ['Laravel', 'Angular', 'MySQL'], site: 'https://gestion-rh-demo.onrender.com', repo: `${github}/-gestion-RH-` },
  { id: 'chantier', groupe: 'gestion', titre: { fr: 'Gestion de chantier', en: 'Site management' }, image: 'gestion-chantier', stack: ['Laravel', 'React', 'MySQL', 'JWT'], site: 'https://gestion-chantier-demo.onrender.com', repo: `${github}/gestion-chantier` },
  { id: 'cursus', groupe: 'gestion', titre: 'Cursus', image: 'cursus', stack: ['Java', 'JavaFX', 'JUnit'], telechargement: `${github}/formation-management/releases/latest/download/Cursus-Windows.zip`, repo: `${github}/formation-management` },
  { id: 'sushi', groupe: 'gestion', titre: 'Tapis Rond', image: 'tapis-rond', stack: ['Java', 'Servlets', 'JSP', 'Tomcat'], site: 'https://sushi-demo-7x40.onrender.com', repo: `${github}/SushiProjet` },
  { id: 'geordv', groupe: 'public', titre: 'GeoRDV', image: 'geordv', stack: ['React', 'Leaflet', 'Android', 'Java'], site: 'https://geordv-demo.onrender.com', repo: `${github}/rendez-vous-geolocalises` },
  { id: 'youmusic', groupe: 'public', titre: 'YouMusic', image: 'youmusic', stack: ['Symfony', 'Doctrine', 'Twig'], site: 'https://youmusic-demo.onrender.com', repo: `${github}/symfony-main` },
  { id: 'palabre', groupe: 'public', titre: 'Palabre', image: 'palabre', stack: ['React', 'Firebase', 'Vite'], site: 'https://palabre-demo.onrender.com', repo: null },
  { id: 'pesee', groupe: 'public', titre: 'Pesée', image: 'pesee', stack: ['Ruby on Rails', 'SQLite'], site: 'https://pesee-demo.onrender.com', repo: `${github}/Ruby1-master` },
  { id: 'portfolio', groupe: 'public', titre: 'Portfolio', image: 'portfolio', stack: ['React', 'Vite', 'Netlify'], repo: `${github}/portfolio` },
];
export const aEssayer = projets.filter((p) => p.site || p.telechargement).length;
