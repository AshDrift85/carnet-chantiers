const express = require('express');
const chantierController = require('../controllers/chantierController');

const router = express.Router();

router.get('/', chantierController.getChantiers);
router.post('/', chantierController.creerChantier);

module.exports = router;
