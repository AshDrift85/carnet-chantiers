require('dotenv').config();
const bcrypt = require('bcrypt');
const db = require('../db');

async function creerUtilisateur(){
    //lit l'email et le mot de passe
    const [email, password] = process.argv.slice(2);

    //chiffre le password
    const passwordCrypted = await bcrypt.hash(password, 10);

    await db.query(
        'INSERT INTO utilisateur (email, mot_de_passe) VALUES (?, ?)',
        [email, passwordCrypted]
    );

    console.log('Utilisateur cree');
    process.exit();
}

creerUtilisateur();
