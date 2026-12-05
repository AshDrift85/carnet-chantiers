const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connecte'))
    .catch((erreur) => console.error('Erreur MongoDB :', erreur.message));

module.exports = mongoose;
