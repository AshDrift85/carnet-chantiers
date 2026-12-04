const chantierService = require('../services/chantierServices');
const clientService = require('../services/clientService');

const STATUTS = ['a_planifier', 'en_cours', 'termine'];

async function getChantiers(req, res) {
    const chantiers = await chantierService.listerChantiers();
    res.json(chantiers);
}

async function creerChantier(req, res) {
    const { client_id, titre, description, statut, date_debut } = req.body;

    // Verifications cote serveur
    if (!client_id || !titre) {
        return res.status(400).json({ message: 'Client et titre obligatoire' });
    }
    const statutChoisi = statut || 'a_planifier';
    if (!STATUTS.includes(statutChoisi)) {
        return res.status(400).json({ message: 'Statut invalide' });
    }

    const client = await clientService.trouverClientParId(client_id);
    if (!client) {
        return res.status(404).json({ message: 'Client introuvable' });
    }

    const id = await chantierService.ajouterChantier(
        client_id, titre, description, statutChoisi, date_debut
    );
    res.status(201).json({ id, message: 'Chantier ajoute' });
}

async function getChantier(req, res) {
    const chantier = await chantierService.trouverChantierParId(req.params.id);
    if (!chantier) {
        return res.status(404).json({ message: 'Chantier introuvable'});
    }
    res.json(chantier);
}

async function modifierChantier(req, res) {
    const { titre, description, statut, date_debut } = req.body;

    if (!titre) {
        return res.status(400).json({ message: 'Titre obligatoire' });
    }
    if (!STATUTS.includes(statut)) {
        return res.status(400).json({ message: 'Statut invalide' });
    }

    const chantier = await chantierService.trouverChantierParId(req.params.id);
    if (!chantier) {
        return res.status(404).json({ message: 'Chantier introuvable' });
    }

    await chantierService.modifierChantier(req.params.id, titre, description, statut, date_debut);
    res.json({ message: 'Chantier modifie' });
}

async function supprimerChantier(req,res) {
    const chantier = await chantierService.trouverChantierParId(req.params.id);
    if (!chantier) {
        return res.status(404).json({ message: 'Chantier introuvable' });
    }
    await chantierService.supprimerChantier(req.params.id);
    res.json({ message: 'Chantier supprime'});
}
module.exports = {getChantiers, creerChantier, getChantier, modifierChantier, supprimerChantier};
