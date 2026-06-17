## Sommaire

1. [Présentation](#présentation)
2. [Fonctionnalités et pages](#fonctionnalités-et-pages)
3. [Technologies et outils](#technologies-et-outils)
4. [Installation et configuration](#installation-et-configuration)
   - [Pré-requis](#pré-requis)
   - [Installation du projet](#installation-du-projet)
   - [Lancement en développement](#lancement-en-développement)
   - [Compilation pour la production](#compilation-pour-la-production)
5. [Auteur](#auteur)
6. [Licence](#licence)

---

## Présentation

Application de gestion de recette. Ce projet à été réalisé pour un Partiel d'école.

---

## Fonctionnalités et pages

- **Accueil** : One page qui permet la création d'une recette, cette recette peut être envoyée en cuisine. Une fois en cuisine, elle sera accompagnée d'un timer et d'une sauce. Une fois validée, la commande disparaît. Supprimer la recette pendant qu'une commande en cuisine existe supprimera celle-ci.
---

## Technologies et outils

- **React 18** : Framework principal pour la construction de l'interface et la gestion d'état (`useState`, `useEffect`, `useContext`).
- **Vite** : Bundler et serveur de développement ultra-rapide.
- **TailwindCSS v4** : Framework CSS utilitaire pour un design moderne et responsive.

---

## Installation et configuration

### Pré-requis

- [Node.js](https://nodejs.org/) (version 18 ou supérieure recommandée)
- [npm](https://www.npmjs.com/) (fourni avec Node.js)
- Un terminal (cmd, PowerShell, ou terminal intégré VS Code)

### Installation du projet

1. **Cloner le dépôt :**
   ```sh
   git clone https://github.com/yrieix-cisterne-nws/partiel_js_A2
   cd partiel_js_A2
   ```

2. **Installer les dépendances :**
   ```sh
   npm install
   ```

   Cela installera toutes les librairies nécessaires, dont :
   - react
   - tailwindcss

### Lancement en développement

```sh
npm run dev
```
Le site sera accessible sur [http://localhost:5173](http://localhost:5173).

### Compilation pour la production

```sh
npm run build
```
Les fichiers optimisés seront générés dans le dossier `dist/`.

---

## Auteur

**Yrieix Cisterne**  
Étudiant à la Normandie Web School

- [LinkedIn](https://www.linkedin.com/in/yrieix-cisterne)
- [GitHub](https://github.com/yrieix-cisterne-nws)
- [Site](https://yrieix-cisterne.fr/)


---

## Licence

Projet réalisé dans le cadre d'un Partiel.  
Toute reproduction ou utilisation doit mentionner l'auteur.
