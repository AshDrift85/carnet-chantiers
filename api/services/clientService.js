const db = require('../db');

async function listerClients() {
    const [lignes] = await db.query('SELECT * FROM client');
    return lignes;
}

module.exports = {listerClients};