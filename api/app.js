require('dotenv').config();
const express = require('express');
const clientsRoutes = require('./routes/clientRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(express.json());

app.use('/api/clients', clientsRoutes);
app.use('/api', authRoutes);

app.listen(process.env.PORT, () => {
    console.log('serveur lance sur le port:' +process.env.PORT);
});
