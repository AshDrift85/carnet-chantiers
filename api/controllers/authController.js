const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authService = require('../services/authService');

async function connexion(req, res) {
    const { email, password } = req.body;

    // Champs obligatoires

    if (!email || !password) {
        return res.status(400).json({ message: 'email et mot de passe obligatoire' });
    }
    
    //Cherche l'utilisateur, puis compare le mot de passe
    const utilisateur = await authService.trouverUtilisateurParEmail(email);
    const passwordOk = utilisateur && (await bcrypt.compare(password, utilisateur.mot_de_passe));

    if (!passwordOk) {
        return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }

    //Tout est ok: creer le jeton 
    const jeton = jwt.sign({ id: utilisateur.id }, process.env.JWT_SECRET, {
        expiresIn: '2h',
    });
    res.json({ jeton });
}
 module.exports = { connexion };