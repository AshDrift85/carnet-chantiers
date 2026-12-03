const db = require('../db');

async function listerClients() {
    const [lignes] = await db.query('SELECT * FROM client');
    return lignes;
}

async function ajouterClient(nom, telephone, email, adresse) {
    const [resultat] = await db.query(
        'INSERT INTO client (nom, telephone, email, adresse) VALUES (?, ?, ?, ?)',
        [nom, telephone, email, adresse]
    );
    return resultat.insertId; // l'indentifiant du nouveau client
}

module.exports = {listerClients, ajouterClient};