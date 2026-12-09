require('dotenv').config();
require('./mongo');
const express = require('express');
const clientsRoutes = require('./routes/clientRoutes');
const authRoutes = require('./routes/authRoutes');
const verifierJeton = require('./middlewares/verifierJeton');
const chantierRoutes = require('./routes/chantierRoutes');
const rdvRoutes = require('./routes/rdvRoutes');
const rendezVousRoutes = require('./routes/rendezVousRoutes');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname,'..','frontend')));

app.use('/api', authRoutes);
app.use('/api/clients',verifierJeton, clientsRoutes);
app.use('/api/chantiers', verifierJeton, chantierRoutes);
app.use('/api/rdv', rdvRoutes);
app.use('/api/rendez-vous', verifierJeton, rendezVousRoutes);
// Gestionnaire d'erreur : attrape toute erreur non prevue
app.use((erreur, req, res, next) => {
    console.error(erreur); // le detail dans le terminal
    res.status(500).json({ message: 'erreur serveur' }); // le client ne voit rien de sensible
});

app.listen(process.env.PORT, () => {
    console.log('serveur lance sur le port:' +process.env.PORT);
});
