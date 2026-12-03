const clientService = require('../services/clientService');

async function getClients(req, res) {
    const clients = await clientService.listerClients();
    res.json(clients);
}

async function creerClient(req, res) {
    const { nom, telephone, email, adresse } = req.body;

    // Verification cote serveur
    if (!nom || !email) {
        return res.status(400).json({ message: 'Nom et email obligatoire'});
    }
    if (!email.includes('@')) {
        return res.status(400).json({ message: 'email invalide' });
    }

    const id = await clientService.ajouterClient(nom, telephone, email, adresse);
    res.status(201).json({ id, message: 'Client ajoute' });
}

module.exports = { getClients, creerClient };