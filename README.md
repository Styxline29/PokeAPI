# Pokémon Team Builder

## Présentation du projet

Application web permettant de rechercher des Pokémon,
de consulter leurs caractéristiques et de composer
une équipe personnalisée de six Pokémon maximum.

## Fonctionnalités

- Recherche par nom ou numéro.
- Consultation des caractéristiques d'un Pokémon.
- Ajout et suppression de Pokémon dans une équipe.
- Limitation à six Pokémon par équipe.
- Gestion des doublons.
- Sauvegarde de l'équipe dans le localStorage.
- Gestion des erreurs et des pages introuvables.
- Interface responsive.

## Technologies utilisées

- React
- TypeScript
- Vite
- React Router
- Context API
- useReducer
- CSS
- PokéAPI

## Installation

Installer les dépendances :

    npm install

Lancer le serveur de développement :

    npm run dev

Compiler le projet :

    npm run build

Tester la version de production :

    npm run preview

## Architecture du projet

    src/
    ├── assets/
    ├── components/
    │   └── Layout.tsx
    ├── context/
    │   └── TeamContext.tsx
    ├── hooks/
    │   └── usePokemon.ts
    ├── pages/
    │   ├── SearchPage.tsx
    │   ├── PokemonPage.tsx
    │   ├── TeamPage.tsx
    │   └── NotFoundPage.tsx
    ├── reducers/
    │   └── teamReducer.ts
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    └── routes.tsx

## API utilisée

PokéAPI : https://pokeapi.co/

## Auteur

Lucas VIGILE

## IA
Utilisation de l'ia concernant le css