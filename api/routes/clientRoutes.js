const express = require('express');
const clientController = require('../controllers/clientController');
const rdvController = require('../controllers/rdvController');

const router = express.Router();

router.get('/',clientController.getClients);
router.post('/', clientController.creerClient);
router.post('/:id/lien-rdv', rdvController.creerLienRdv);

module.exports = router;
