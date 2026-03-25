# Backend API Blog - INF222 TAF 1

Ce projet est la Partie 2 du TAF 1 pour l'UE INF222 – EC1 (Développement Backend).
Il s'agit d'une API RESTful développée en Node.js (Express) avec une base de données SQLite pour la gestion d'articles de blog.

## Prérequis
- [Node.js](https://nodejs.org/) (version > 14 recommandée)
- npm (installé avec Node.js)

## Installation

1. Mettez-vous dans le dossier `backend`.
2. Installez les dépendances :
   ```bash
   npm install
   ```

## Démarrage du serveur

Pour lancer le serveur en développement :
```bash
npm run dev
```
*(Ou `node server.js` pour un lancement classique)*

Le serveur tournera par défaut sur `http://localhost:3000`.
**La base de données SQLite (`blog.db`) et la table `articles` sont créées automatiquement au démarrage.**

## Documentation de l'API (Swagger)

L'API est entièrement documentée avec Swagger.
Une fois le serveur démarré, rendez-vous sur :
[http://localhost:3000/api-docs](http://localhost:3000/api-docs)

Vous pouvez tester tous les endpoints directement depuis cette interface.

## Endpoints disponibles

- **POST /api/articles** : Créer un nouvel article
- **GET /api/articles** : Lire tous les articles (filtres possibles : `?categorie=X&auteur=Y&date=Z`)
- **GET /api/articles/search** : Rechercher dans le titre ou contenu via `?query=texte`
- **GET /api/articles/{id}** : Lire un article spécifique
- **PUT /api/articles/{id}** : Modifier un article
- **DELETE /api/articles/{id}** : Supprimer un article

## Technologies utilisées
- **Node.js** & **Express** : Serveur web et routage
- **SQLite** (`sqlite3`) : Base de données légère et sans configuration serveur
- **Swagger** (`swagger-ui-express`, `swagger-jsdoc`) : Documentation interactive de l'API
# TP-INF222
