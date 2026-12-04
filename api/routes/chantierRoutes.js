const express = require('express');
const chantierController = require('../controllers/chantierController');

const router = express.Router();

router.get('/', chantierController.getChantiers);
router.post('/', chantierController.creerChantier);
router.get('/:id', chantierController.getChantier);
router.put('/:id', chantierController.modifierChantier);
router.delete('/:id', chantierController.supprimerChantier);

module.exports = router;        