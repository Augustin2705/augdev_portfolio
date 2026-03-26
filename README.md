# augdev frontend

Frontend React du portfolio personnel `augdev`.

Ce projet met en avant une interface moderne, responsive et animee, connectee a un back-office WordPress headless pour la gestion des contenus.

## Apercu

Le portfolio permet de :

- presenter le profil et les competences
- afficher des projets de maniere dynamique
- ouvrir une vue detaillee pour chaque projet
- afficher les technologies utilisees
- integrer un lien GitHub par projet
- proposer une experience fluide sur desktop et mobile

## Stack technique

- React
- JavaScript
- CSS3
- WordPress Headless
- WordPress REST API
- ACF
- Git / GitHub

## Fonctionnalites principales

- interface moderne et responsive
- animations d'apparition au scroll
- loader personnalise
- section portfolio alimentee dynamiquement
- fiche detail projet avec technologies, features et lien GitHub
- section stack technique visuelle
- integration de donnees gerees depuis WordPress

## Structure du projet

```text
front/
├── public/
├── src/
│   ├── components/
│   ├── sections/
│   ├── api/
│   └── App.js
├── package.json
├── package-lock.json
├── .gitignore
└── .htaccess
```

## Installation

```bash
npm install
```

## Lancement en local

```bash
npm start
```

Le projet sera accessible sur :

```text
http://localhost:3000
```

## Build production

```bash
npm run build
```

Le build de production est genere dans :

```text
build/
```

## Deploiement

Le frontend est prevu pour etre deploye sur un hebergement web classique avec un build statique.

Procedure generale :

1. lancer `npm run build`
2. recuperer le contenu du dossier `build`
3. envoyer les fichiers sur l'hebergement
4. conserver le back-office WordPress et ses fichiers separes
5. verifier la presence de `index.html`, `static/` et `.htaccess`

## Gestion de contenu

Les contenus du portfolio sont administres depuis WordPress :

- projets
- technologies
- fonctionnalites
- lien GitHub via champ personnalise

Le frontend consomme ensuite ces donnees via l'API REST WordPress.

## Auteur

Augustin Agboton
