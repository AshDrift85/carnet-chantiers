const express = require('express');
const chantierController = require('../controllers/chantierController');
const materielController = require('../controllers/materielController');

const router = express.Router();

router.get('/', chantierController.getChantiers);
router.post('/', chantierController.creerChantier);
router.get('/:id', chantierController.getChantier);
router.put('/:id', chantierController.modifierChantier);
router.delete('/:id', chantierController.supprimerChantier);
router.get('/:id/materiel', materielController.getMateriel);
router.post('/:id/materiel', materielController.creerMateriel);

module.exports = router;        