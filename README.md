
# ArgentBank — Application bancaire

## Présentation du projet

ArgentBank est une application bancaire développée dans le cadre de ma formation Intégrateur Web chez OpenClassrooms.

L'objectif est de créer une application React permettant aux utilisateurs de se connecter de manière sécurisée, de consulter leur profil et de modifier leur nom d'utilisateur.

Le projet est divisé en deux phases :

- Phase 1 : développement de l'application React et gestion de l'authentification avec Redux.
- Phase 2 : conception et documentation des futurs endpoints de gestion des transactions bancaires avec Swagger 2.0.

## Technologies utilisées

- React
- Vite
- JavaScript
- React Router
- Redux Toolkit
- React Redux
- HTML5 / CSS3
- ESLint
- API REST
- JWT
- Node.js / Express
- MongoDB
- Swagger 2.0
- Git / GitHub

## Fonctionnalités

- Page d'accueil responsive.
- Authentification via l'API REST.
- Gestion des erreurs de connexion.
- Gestion de l'état global avec Redux Toolkit.
- Maintien de la session utilisateur.
- Fonctionnalité Remember Me.
- Protection des routes privées.
- Consultation du profil utilisateur.
- Modification du nom d'utilisateur.
- Gestion des erreurs lors de la modification du profil.
- Déconnexion et suppression du token.
- Interface adaptée aux ordinateurs, tablettes et mobiles.

## Prérequis

- Node.js (version 22 utilisée pour le développement)
- npm
- MongoDB
- Git

## Installation

### 1. Backend

Cloner le dépôt backend :

```bash
git clone https://github.com/marrietbenoit/ArgentBank-Backend.git
cd ArgentBank-Backend
npm ci
```

Démarrer MongoDB, puis initialiser la base de données lors de la première installation :

```bash
npm run populate-db
```

Démarrer le serveur :

```bash
npm run dev:server
```

Le serveur backend est accessible à l'adresse :

http://localhost:3001

### 2. Frontend

Cloner le dépôt frontend :

```bash
git clone https://github.com/marrietbenoit/ArgentBank-Frontend.git
cd ArgentBank-Frontend
npm ci
npm run dev
```

L'application est accessible à l'adresse :

http://localhost:5173

## Comptes de démonstration

| Utilisateur | Email | Mot de passe |
|---|---|---|
| Tony Stark | tony@stark.com | password123 |
| Steve Rogers | steve@rogers.com | password456 |

Ces comptes sont exclusivement destinés aux tests de l'application.

## Architecture du frontend

```text
src/
├── assets/
├── components/
├── pages/
├── redux/
├── router/
├── services/
├── styles/
├── App.jsx
└── main.jsx
```

- assets : ressources graphiques optimisées.
- components : composants React réutilisables.
- pages : différentes pages de l'application.
- redux : store et gestion de l'état global.
- router : navigation et protection des routes.
- services : communication avec l'API REST.
- styles : feuilles de style de l'application.

## Gestion de l'état avec Redux

Redux Toolkit centralise les informations liées à l'authentification :

- Token JWT.
- Informations utilisateur.
- Statut de connexion.
- États de chargement.
- Gestion des erreurs.
- Mise à jour du profil.

Les appels asynchrones à l'API sont gérés avec createAsyncThunk.

Les états propres aux composants, comme les champs de formulaire et le mode édition, sont gérés localement avec useState.

## Green Code et optimisation

Plusieurs mesures ont été mises en place afin de limiter le poids de l'application et d'améliorer sa maintenabilité :

- Conversion des images au format WebP.
- Redimensionnement des icônes.
- Réduction du poids des ressources graphiques d'environ 69 %.
- Création de composants réutilisables.
- Limitation de la duplication du code.
- Séparation des responsabilités.
- Utilisation d'un build de production optimisé avec Vite.

## Phase 2 — Documentation de l'API

La deuxième phase consiste à proposer les futurs endpoints nécessaires à la gestion des transactions bancaires.

Les fonctionnalités documentées sont :

- Consultation des comptes bancaires.
- Consultation des transactions du mois en cours.
- Consultation des détails d'une transaction.
- Ajout et modification de la catégorie et de la note.
- Suppression de la catégorie.
- Suppression de la note.

Les transactions bancaires elles-mêmes ne peuvent pas être créées, modifiées ou supprimées par l'utilisateur.

La documentation respecte la spécification Swagger 2.0 et a été validée avec Swagger Editor.

Le fichier swagger-transactions.yaml est disponible dans le dépôt backend :

https://github.com/marrietbenoit/ArgentBank-Backend

Cette phase concerne uniquement la conception de l'API. Les nouveaux endpoints ne sont pas implémentés.

## Vérification de la qualité du code

Vérification ESLint :

```bash
npm run lint
```

Compilation de production :

```bash
npm run build
```

Les tests fonctionnels manuels ont également permis de vérifier l'authentification, la modification du profil, la persistance de la session, la navigation et la protection des routes.

## Limites du projet

- Les comptes bancaires affichés utilisent des données statiques de démonstration.
- La gestion des transactions est documentée mais non implémentée.
- Le backend fourni par OpenClassrooms utilise des dépendances anciennes présentant des vulnérabilités connues.
- Le stockage du token dans localStorage ou sessionStorage est utilisé dans le cadre pédagogique du projet. Une application bancaire réelle nécessiterait des mécanismes de sécurité renforcés.

Cette application est destinée à un usage pédagogique et local, et non à une utilisation bancaire en production.

## Auteur

Marriet Benoit

Formation Intégrateur Web — OpenClassrooms

GitHub : https://github.com/marrietbenoit
