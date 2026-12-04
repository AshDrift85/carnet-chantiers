const db = require('../db');

async function listerChantiers() {
    //JOIN: recupere le nom du client de chaque chantier
    const [lignes] = await db.query(
        `SELECT chantier.*,client.nom AS client_nom
         FROM chantier
         JOIN client ON chantier.client_id = client.id`
    );
    return lignes;    
}

async function ajouterChantier(clientId, titre, description, statut, dateDebut) {
    const [resultat] = await db.query(
        `INSERT INTO chantier (client_id, titre, description, statut, date_debut)
        VALUES (?, ?, ?, ?, ?)`,
        [clientId, titre, description, statut, dateDebut]
    );
    return resultat.insertId;
}

module.exports = { listerChantiers, ajouterChantier};