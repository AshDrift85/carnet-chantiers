const mongoose = require('../mongo');

const noteSchema = new mongoose.Schema(
    {
        chantier_id: { type: Number, required: true },
        contenu: { type: String, required: true, trim: true },
    },
    { timestamps: true } 
);

module.exports = mongoose.model('Note', noteSchema);
