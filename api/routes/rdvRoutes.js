const express = require('express');
const rdvController = require('../controllers/rdvController');

const router = express.Router();

router.get('/:code', rdvController.getCreneaux);
router.post('/:code', rdvController.choisirCreneau);

module.exports = router;