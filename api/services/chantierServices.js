const db = require('../db');

async function listerChantiers() {
    //JOIN: recupere le nom du client de chaque chantier
    const [lignes] = await db.query(
        `SELECT chantier.*, client.nom AS client_nom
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

async function trouverChantierParId(id) {
    const [lignes] = await db.query(
        `SELECT chantier.*, client.nom as client_nom
        FROM chantier
        JOIN client ON chantier.client_id = client.id
        WHERE chantier.id = ?`,
        [id]
    );
    return lignes[0]; //undefined si le chantier n'existe pas
}

async function modifierChantier(id, titre, description, statut, dateDebut) {
    await db.query(
        `UPDATE chantier
        SET titre = ?, description = ?, statut = ?, date_debut = ?
        WHERE id = ?`,
        [titre, description, statut, dateDebut, id]
    );
}

async function supprimerChantier(id) {
    await db.query('DELETE FROM chantier WHERE id = ?', [id]);
}

module.exports = { listerChantiers, ajouterChantier, trouverChantierParId, modifierChantier, supprimerChantier};