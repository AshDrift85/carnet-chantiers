const crypto = require('crypto');
const db = require('../db');

async function creerLien(clientId) {
    // 32 octets aleatoires = code impossible a deviner
    const code = crypto.randomBytes(32).toString('hex');

    // lien expire dans 7 jours
    const expiration = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await db.query(
        'INSERT INTO lien_rdv (client_id, code, expiration) VALUES (?, ?, ?)',
        [clientId, code, expiration]
    );
    return { code, expiration };
}

async function trouverLienValide(code) {
    const [lignes] = await db.query(
        `SELECT * FROM lien_rdv
        WHERE code = ? AND utilise = 0 AND expiration > NOW()`,
        [code]
    );
    return lignes[0]; // undifined si lien est faux, utilise ou expire
}

async function marqueUtilise(id) {
    await db.query('UPDATE lien_rdv SET utilise = 1 WHERE id = ?', [id]);
}

module.exports = { creerLien, trouverLienValide, marqueUtilise };
