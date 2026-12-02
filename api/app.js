require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');

const app = express();

//  test : lire les clients dans la base
app.get('/api/clients', async (req, res) => {
    const connexion = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    });
    const [lignes] = await connexion.query('SELECT * FROM client')
    res.json(lignes);
});

app.listen(process.env.PORT, () => {
    console.log('serveur lance sur le port:' +process.env.PORT);
});
