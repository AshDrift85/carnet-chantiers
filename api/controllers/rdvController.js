const lienRdvService = require('../services/lienRdvService');
const clientService = require('../services/clientService');
const rdvService = require('../services/rdvService');

async function creerLienRdv(req, res) {
    const client = await clientService.trouverClientParId(req.params.id);
    if(!client) {
        return res.status(404).json({ message: 'Client introuvable' });
    }
    const lien = await lienRdvService.creerLien(req.params.id);
    res.status(201).json(lien);
}

async function getCreneaux(req, res) {
    const lien = await lienRdvService.trouverLienValide(req.params.code);
    if (!lien) {
        return res.status(400).json({ message: 'Lien invalide ou expire' });
    }
    const creneaux = await rdvService.listerCreneauxLibres();
    res.json(creneaux);
}

async function choisirCreneau(req, res) {
    const lien = await lienRdvService.trouverLienValide(req.params.code);
    if (!lien) {
        return res.status(400).json({ message: 'Lien invalide ou expire' });
    }
    const { date, heure } = req.body;
    if (!date || !heure) {
        return res.status(400).json({ message: 'Date et heure obligatoires' });
    }
    //Le creneau demande doit faire partie des creneaux libres
    const libres = await rdvService.listerCreneauxLibres();
    const estLibre = libres.some((c) => c.date === date && c.heure === heure);
    if (!estLibre) {
        return res.status(409).json({ message: 'Creneau indisponible' });
    }
    try {
        const id = await rdvService.ajouterRdv(lien.client_id, date, heure);
        await lienRdvService.marqueUtilise(lien.id);
        res.status(201).json({ id, message: 'Rendez-vous confirme' });
    } catch (erreur) {
        //2 clients ont choisi le meme creneau au meme moment
        if (erreur.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'Creneau deja pris' });
        }
        throw erreur;
    }
}

async function getRendezVous(req, res) {
    const rendezVous = await rdvService.listerRdv();
    res.json(rendezVous);
}

async function annulerRdv(req, res) {
    const rdv = await rdvService.trouverRdvParId(req.params.id);
    if (!rdv) {
        return res.status(404).json({ message: 'Rendez-vous introuvable' });
    }
    await rdvService.supprimerRdv(req.params.id);
    res.json({ message: 'Rendez-vous annule'});
}

module.exports = {creerLienRdv, getCreneaux, choisirCreneau, getRendezVous, annulerRdv};
