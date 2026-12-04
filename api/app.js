require('dotenv').config();
const express = require('express');
const clientsRoutes = require('./routes/clientRoutes');
const authRoutes = require('./routes/authRoutes');
const verifierJeton = require('./middlewares/verifierJeton');
const chantierRoutes = require('./routes/chantierRoutes');

const app = express();
app.use(express.json());

app.use('/api', authRoutes);
app.use('/api/clients',verifierJeton, clientsRoutes);
app.use('/api/chantiers', verifierJeton, chantierRoutes);

app.listen(process.env.PORT, () => {
    console.log('serveur lance sur le port:' +process.env.PORT);
});
