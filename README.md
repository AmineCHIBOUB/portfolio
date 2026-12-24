# Portfolio d'Amine CHIBOUB

**[chiboubamine.netlify.app](https://chiboubamine.netlify.app)** ([English version](https://chiboubamine.netlify.app/?lang=en))

Mon parcours de consultant technico-fonctionnel ERP, et des applications à essayer.

![Le portfolio](public/images/projets/portfolio.webp)

## Contenu

- Deux langues, avec la langue dans l'adresse
- Fiches de projet : le besoin, les fonctions, les choix techniques et le lien avec un ERP
- CV à télécharger, sur une seule colonne pour être lu par les logiciels de recrutement
- Clavier, lecteurs d'écran, téléphone, et animations coupées si l'appareil le demande

## Modifier

| Pour changer | Fichier |
|---|---|
| Textes en français, en anglais | `src/data/fr.js`, `src/data/en.js` |
| Projets et liens | `src/data/projets.js` |
| CV | `scripts/cv-textes.mjs`, puis `npm run cv` et enregistrer en PDF dans `public/cv/` |

Dans `fr.js` et `en.js`, remplir `recherche` affiche en haut de la page ce que je cherche.

## Lancer

```bash
npm install
npm run dev
npm run lint
npm run build
```

React et Vite, sans bibliothèque d'interface. Netlify publie le site à chaque envoi sur `main`. Le formulaire passe par Formspree. Police Inter (OFL).
