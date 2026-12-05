const noteService = require('../services/noteService');
const chantierService = require('../services/chantierServices');

async function getNotes(req, res) {
    const chantier = await chantierService.trouverChantierParId(req.params.id);
    if (!chantier) {
        return res.status(404).json({ message: 'Chantier introuvable' });
    }
    const notes = await noteService.listerNotes(req.params.id);
    res.json(notes);
}

async function creerNote(req, res) {
    const { contenu } = req.body;
    if (!contenu || !contenu.trim()) {
        return res.status(400).json({ message: 'Contenu obligatoire' });
    }
    const chantier = await chantierService.trouverChantierParId(req.params.id);
    if (!chantier) {
        return res.status(404).json({ message: 'Chantier introuvable' });
    }
    const note = await noteService.ajouterNote(req.params.id, contenu);
    res.status(201).json(note);
}

module.exports = { getNotes, creerNote };