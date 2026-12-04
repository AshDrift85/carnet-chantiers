const chantierService =require('../services/chantierServices');

const STATUTS = ['a_planifier', 'en_cours', 'termine'];

async function getChantiers(req, res) {
    const chantiers = await chantierService.listerChantiers();
    res.json(chantiers);
}

async function creerChantier(req, res) {
    const { client_id, titre, description, statut, date_debut } = req.body;

    //Verifications cote serveur
    if (!client_id || !titre) {
        return res.status(400).json({ message: 'Client et titre obligatoire' });
    }
    const statutChoisi = statut || 'a_planifier';
    if (!STATUTS.includes(statutChoisi)) {
        return res.status(400).json({ message: 'Statut invalide' });
    }

    const id = await chantierService.ajouterChantier(
        client_id, titre, description, statutChoisi, date_debut
    );
    res.status(201).json({ id, message: 'Chantier ajoute'});
}

module.exports = {getChantiers, creerChantier};