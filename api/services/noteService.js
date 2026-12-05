const Note = require('../models/Note');

async function listerNotes(chantierId) {
    return Note.find({ chantier_id: chantierId}).sort({ createdAt: -1 });
}

async function ajouterNote(chantierId, contenu) {
    return Note.create({ chantier_id: chantierId, contenu });
}

module.exports = { listerNotes, ajouterNote };

