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

async function trouverClientParId(id) {
    const [lignes] = await db.query('SELECT * FROM client WHERE id = ?', [id]);
    return lignes[0]; // Undefined si le client n'existe pas
}

module.exports = { listerClients, ajouterClient, trouverClientParId };