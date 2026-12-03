const jwt = require('jsonwebtoken');

function verifierJeton(req, res, next) {
  // Le jeton arrive dans l'en-tête : Authorization: Bearer eyJ...
  const entete = req.headers.authorization;
  const jeton = entete && entete.split(' ')[1];

  if (!jeton) {
    return res.status(401).json({ message: 'Jeton manquant' });
  }

  try {
    // Vérifie la signature et la date d'expiration
    const contenu = jwt.verify(jeton, process.env.JWT_SECRET);
    req.utilisateur = contenu;
    next(); // Tout est bon : on passe à la suite
  } catch (erreur) {
    console.log(erreur.message); // pour comprendre l'erreur
    return res.status(401).json({ message: 'Jeton invalide ou expiré' });
  }
}

module.exports = verifierJeton;