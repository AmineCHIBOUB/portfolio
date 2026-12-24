// Textes du CV, volontairement simples : un ATS lit de haut en bas, sans colonne ni tableau.
export default {
  fr: {
    fichier: 'CV-Amine-CHIBOUB', lang: 'fr-FR', sujet: 'CV',
    titre: 'Consultant technico-fonctionnel ERP (Dolibarr, Odoo)',
    ville: 'Bordeaux, France | Mobile en Nouvelle-Aquitaine, Île-de-France et Toulouse',
    sections: [
      ['Profil', [{ texte: 'Consultant ERP chez AeroDIODE et étudiant en Master 2 MIAGE. J’interviens sur Dolibarr et Odoo, du recueil des besoins à la mise en production et à la formation des utilisateurs.' }]],
      ['Compétences', [
        { nom: 'ERP', texte: 'Dolibarr, Odoo, paramétrage, modules sur mesure, migration, multi-sociétés, Factur-X, SEPA' },
        { nom: 'Conseil et projet', texte: 'AMOA, analyse des besoins, cahier des charges, spécifications fonctionnelles, recette' },
        { nom: 'Technique', texte: 'PHP, SQL, MySQL, Laravel, React.js, Angular, API REST, Git, GitLab, CI/CD, Docker, UML, MERISE' },
      ]],
      ['Expériences professionnelles', [
        { poste: 'Consultant technico-fonctionnel ERP', lieu: 'AeroDIODE, Bègles', dates: 'Octobre 2026 – Aujourd’hui', points: ['Paramétrage de Dolibarr et développement de modules sur mesure en PHP et SQL', 'Préparation et recette de la migration vers une nouvelle version majeure', 'Mise en place de la facture électronique Factur-X, en vue de l’obligation de 2027', 'Automatisation des virements fournisseurs SEPA et suivi des restes à payer'] },
        { poste: 'Consultant ERP / AMOA SI', lieu: 'RAKOPS SOLUTIONS', dates: 'Mai 2026 – Août 2026', points: ['Ateliers avec les utilisateurs, analyse des besoins et cahier des charges pour Odoo', 'Paramétrage des modules Facturation et Ressources Humaines : workflows, droits, données', 'Tests fonctionnels et suivi des anomalies jusqu’à leur correction'] },
        { poste: 'Assistant chef de projet IT', lieu: 'RAKOPS SOLUTIONS, Casablanca', dates: 'Mai 2025 – Août 2025', points: ['Animation du projet en Scrum : sprints, backlog, réunions et rétrospectives', 'Rédaction de plus de 30 user stories et formation de plus de 10 utilisateurs'] },
        { poste: 'Développeur full stack', lieu: 'Yulia Group, Casablanca', dates: 'Janvier 2024 – Juin 2024', points: ['Application de gestion de chantiers avec Laravel, React.js, MySQL et API REST'] },
        { poste: 'Développeur web full stack', lieu: 'RADEETA, Taza', dates: 'Avril 2023 – Mai 2023', points: ['Application de gestion du matériel informatique, utilisée en production'] },
      ]],
      ['Formation', [
        { nom: 'Master MIAGE (Master 2 en cours)', texte: 'Université de Bordeaux, 2025 – 2027' },
        { nom: 'Bachelor en développement d’applications', texte: 'ECE Paris, 2024 – 2025' },
        { nom: 'Licence professionnelle, ingénierie logicielle', texte: 'ENSA Kénitra, 2023 – 2024' },
        { nom: 'Technicien spécialisé, développement digital', texte: 'ISTA Taza, 2021 – 2023' },
      ]],
      ['Projets', [{ texte: 'Gestion RH (Laravel, Angular) et gestion de chantier (Laravel, React) : chiboubamine.netlify.app' }]],
      ['Langues', [{ texte: 'Français : courant. Anglais : intermédiaire (B2). Arabe : langue maternelle.' }]],
    ],
  },
  en: {
    fichier: 'Resume-Amine-CHIBOUB', lang: 'en-GB', sujet: 'Resume',
    titre: 'Techno-functional ERP Consultant (Dolibarr, Odoo)',
    ville: 'Bordeaux, France | Open to Nouvelle-Aquitaine, Paris area and Toulouse',
    sections: [
      ['Profile', [{ texte: 'ERP Consultant at AeroDIODE and second-year Master’s student in MIAGE (computer science and management). I work on Dolibarr and Odoo from requirements to user training: specifications, configuration, PHP and SQL development, testing and release.' }]],
      ['Skills', [
        { nom: 'ERP', texte: 'Dolibarr, Odoo, configuration, custom modules, migration, multi-company, Factur-X, SEPA' },
        { nom: 'Consulting and projects', texte: 'business analysis, requirements, specifications, acceptance testing' },
        { nom: 'Technical', texte: 'PHP, SQL, MySQL, Laravel, React.js, Angular, REST API, Git, GitLab, CI/CD, Docker, UML' },
      ]],
      ['Work Experience', [
        { poste: 'Techno-functional ERP Consultant', lieu: 'AeroDIODE, Bègles, France', dates: 'October 2026 – Present', points: ['Configure Dolibarr and develop custom modules in PHP and SQL', 'Prepare and test the migration to a new major version', 'Set up Factur-X electronic invoicing ahead of the 2027 French requirement', 'Automate SEPA supplier payments and improve tracking of outstanding amounts'] },
        { poste: 'ERP Consultant / Business Analyst', lieu: 'RAKOPS SOLUTIONS', dates: 'May 2026 – August 2026', points: ['Ran user workshops, analysed needs and wrote the specifications for Odoo', 'Configured the Invoicing and Human Resources modules: workflows, permissions, data', 'Ran functional tests and tracked issues until they were fixed'] },
        { poste: 'Assistant IT Project Manager', lieu: 'RAKOPS SOLUTIONS, Casablanca', dates: 'May 2025 – August 2025', points: ['Led the project in Scrum: sprints, backlog, meetings and retrospectives', 'Wrote more than 30 user stories and trained more than 10 users'] },
        { poste: 'Full Stack Developer', lieu: 'Yulia Group, Casablanca', dates: 'January 2024 – June 2024', points: ['Built a construction site management application with Laravel, React.js, MySQL and REST APIs'] },
        { poste: 'Full Stack Web Developer', lieu: 'RADEETA, Taza', dates: 'April 2023 – May 2023', points: ['Built an IT equipment management application used in production'] },
      ]],
      ['Education', [
        { nom: 'Master’s in MIAGE (second year in progress)', texte: 'University of Bordeaux, 2025 – 2027' },
        { nom: 'Bachelor in application development', texte: 'ECE Paris, 2024 – 2025' },
        { nom: 'Professional bachelor’s degree, software engineering', texte: 'ENSA Kenitra, 2023 – 2024' },
        { nom: 'Specialised technician diploma, digital development', texte: 'ISTA Taza, 2021 – 2023' },
      ]],
      ['Projects', [{ texte: 'HR (Laravel, Angular) and construction site management (Laravel, React): chiboubamine.netlify.app' }]],
      ['Languages', [{ texte: 'French: fluent. English: intermediate (B2). Arabic: native.' }]],
    ],
  },
};
