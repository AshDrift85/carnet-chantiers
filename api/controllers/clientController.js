const clientService = require('../services/clientService');

async function getClients(req, res) {
    const clients = await clientService.listerClients();
    res.json(clients);
}

module.exports = { getClients };