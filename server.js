const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const articleRoutes = require('./routes/articles');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Configuration Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API - TAF 1 INF222',
      version: '1.0.0',
      description: 'API Backend pour la gestion d\'un blog simple avec Express et SQLite. Réalisé dans le cadre du projet TAF 1 (Développement Backend).',
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
        description: 'Serveur Local'
      },
    ],
  },
  apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/articles', articleRoutes);

// Route par défaut
app.get('/', (req, res) => {
  res.send('Bienvenue sur l\'API Blog du TAF 1. Documentation disponible sur /api-docs');
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Le serveur écoute sur http://localhost:${PORT}`);
  console.log(`Documentation Swagger disponible sur http://localhost:${PORT}/api-docs`);
});
