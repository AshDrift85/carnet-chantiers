const db = require('../db');

async function listerMateriel(chantierId) {
    const [lignes] = await db.query(
        'SELECT * FROM materiel WHERE chantier_id = ?',
        [chantierId]
    );
    return lignes;
}

async function ajouterMateriel(chantierId, designation, quantite, prixUnitaire) {
    const [resultat] = await db.query(
        `INSERT INTO materiel (chantier_id, designation, quantite, prix_unitaire)
        VALUES (?, ?, ?, ?)`,
        [chantierId,designation, quantite, prixUnitaire]
    );
    return resultat.insertId;
}

module.exports = { listerMateriel, ajouterMateriel };