const db = require('../database');

/**
 * @function createArticle
 * @description Crée un nouvel article dans la base de données.
 * @param {Object} req - L'objet de requête Express contenant le corps de l'article (titre, contenu, auteur, categorie, tags).
 * @param {Object} res - L'objet de réponse Express.
 * @returns {Object} JSON avec un message de confirmation et l'ID du nouvel article (Code 201), ou une erreur (400, 500).
 */
exports.createArticle = (req, res) => {
  const { titre, contenu, auteur, categorie, tags } = req.body;
  if (!titre || !contenu || !auteur) {
    return res.status(400).json({ error: 'Le titre, le contenu et l\'auteur sont obligatoires.' });
  }

  const date = new Date().toISOString().split('T')[0];
  const query = `INSERT INTO articles (titre, contenu, auteur, date, categorie, tags) VALUES (?, ?, ?, ?, ?, ?)`;
  const params = [titre, contenu, auteur, date, categorie || '', tags || ''];

  db.run(query, params, function (err) {
    if (err) {
      return res.status(500).json({ error: "Erreur lors de la création de l'article." });
    }
    res.status(201).json({ message: 'Article créé avec succès', id: this.lastID });
  });
};

/**
 * @function getArticles
 * @description Récupère la liste de tous les articles. Permet également de filtrer par catégorie, auteur ou date via les query parameters.
 * @param {Object} req - L'objet de requête Express (peut contenir req.query.categorie, req.query.auteur, req.query.date).
 * @param {Object} res - L'objet de réponse Express.
 * @returns {Array} Tableau JSON contenant toutes les données des articles (Code 200).
 */
exports.getArticles = (req, res) => {
  const { categorie, auteur, date } = req.query;
  let query = 'SELECT * FROM articles WHERE 1=1';
  const params = [];

  if (categorie) {
    query += ' AND categorie = ?';
    params.push(categorie);
  }
  if (auteur) {
    query += ' AND auteur = ?';
    params.push(auteur);
  }
  if (date) {
    query += ' AND date = ?';
    params.push(date);
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Erreur lors de la récupération des articles." });
    }
    res.status(200).json(rows);
  });
};

/**
 * @function getArticleById
 * @description Récupère un seul article en fonction de son ID.
 * @param {Object} req - L'objet de requête Express contenant l'ID en paramètre (req.params.id).
 * @param {Object} res - L'objet de réponse Express.
 * @returns {Object} JSON contenant les données de l'article (Code 200), ou une erreur 404 si non trouvé.
 */
exports.getArticleById = (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM articles WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Erreur lors de la récupération de l'article." });
    }
    if (!row) {
      return res.status(404).json({ error: 'Article non trouvé.' });
    }
    res.status(200).json(row);
  });
};

/**
 * @function updateArticle
 * @description Met à jour un article existant dans la base de données.
 * @param {Object} req - L'objet de requête Express contenant l'ID (req.params.id) et les données à mettre à jour (titre, contenu, categorie, tags).
 * @param {Object} res - L'objet de réponse Express.
 * @returns {Object} JSON de confirmation (Code 200), ou erreur (404, 500).
 */
exports.updateArticle = (req, res) => {
  const id = req.params.id;
  const { titre, contenu, categorie, tags } = req.body;

  db.get('SELECT * FROM articles WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Erreur lors de la vérification de l'article." });
    }
    if (!row) {
      return res.status(404).json({ error: 'Article non trouvé.' });
    }

    const updatedTitre = titre || row.titre;
    const updatedContenu = contenu || row.contenu;
    const updatedCategorie = categorie || row.categorie;
    const updatedTags = tags || row.tags;

    const query = `UPDATE articles SET titre = ?, contenu = ?, categorie = ?, tags = ? WHERE id = ?`;
    const params = [updatedTitre, updatedContenu, updatedCategorie, updatedTags, id];

    db.run(query, params, function (err) {
      if (err) {
        return res.status(500).json({ error: "Erreur lors de la mise à jour de l'article." });
      }
      res.status(200).json({ message: 'Article mis à jour avec succès.' });
    });
  });
};

/**
 * @function deleteArticle
 * @description Supprime un article existant de la base de données à partir de son ID.
 * @param {Object} req - L'objet de requête Express contenant l'ID (req.params.id).
 * @param {Object} res - L'objet de réponse Express.
 * @returns {Object} JSON de confirmation (Code 200), ou erreur (404, 500).
 */
exports.deleteArticle = (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM articles WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: "Erreur lors de la suppression de l'article." });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Article non trouvé.' });
    }
    res.status(200).json({ message: 'Article supprimé avec succès.' });
  });
};

/**
 * @function searchArticles
 * @description Recherche des articles dont le titre ou le contenu correspond à un terme spécifique.
 * @param {Object} req - L'objet de requête Express contenant le terme de recherche (req.query.query).
 * @param {Object} res - L'objet de réponse Express.
 * @returns {Array} Tableau JSON des articles correspondants à la recherche (Code 200).
 */
exports.searchArticles = (req, res) => {
  const queryText = req.query.query;
  if (!queryText) {
    return res.status(400).json({ error: 'Le paramètre query est requis pour la recherche.' });
  }

  const query = `SELECT * FROM articles WHERE titre LIKE ? OR contenu LIKE ?`;
  const likeQueryText = `%${queryText}%`;

  db.all(query, [likeQueryText, likeQueryText], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Erreur lors de la recherche des articles." });
    }
    res.status(200).json(rows);
  });
};
