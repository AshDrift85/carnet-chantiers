const express = require('express');
const rdvController = require('../controllers/rdvController');

const router = express.Router();

router.get('/', rdvController.getRendezVous);
router.delete('/:id', rdvController.annulerRdv);

module.exports = router;