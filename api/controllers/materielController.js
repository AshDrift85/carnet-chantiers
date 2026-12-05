const materielService = require('../services/materielService');
const chantierService = require('../services/chantierServices');

async function getMateriel(req, res) {
    const chantier = await chantierService.trouverChantierParId(req.params.id);
    if (!chantier) {
        return res.status(404).json({ message: 'Chantier introuvable'});
    }
    const materiel = await materielService.listerMateriel(req.params.id);
    res.json(materiel);
}

async function creerMateriel(req, res) {
    const { designation, quantite, prix_unitaire } = req.body;

    // Verifications cote serveur
    if (!designation || !quantite) {
        return res.status(400).json({ message: 'Designation et quantite obligatoires'});
    }
    if (quantite <= 0) {
        return res.status(400).json({ message: 'Quantite invalide'});
    }

    const chantier = await chantierService.trouverChantierParId(req.params.id);
    if (!chantier) {
        return res.status(404).json({ message: 'Chantier introuvable'});
    }

    const id = await materielService.ajouterMateriel(
        req.params.id, designation, quantite, prix_unitaire
    );
    res.status(201).json({ id, message: 'Materiel ajoute' });
}

module.exports = { getMateriel, creerMateriel };