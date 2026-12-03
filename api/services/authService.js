const db = require('../db');

async function trouverUtilisateurParEmail(email) {
    const [lignes] = await db.query(
        'SELECT * FROM utilisateur WHERE email =?',
        [email]
    );
    return lignes[0];
}


module.exports = { trouverUtilisateurParEmail };

