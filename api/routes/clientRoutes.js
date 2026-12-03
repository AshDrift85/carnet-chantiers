const express = require('express');
const clientController = require('../controllers/clientController');

const router = express.Router();

router.get('/',clientController.getClients);
router.post('/', clientController.creerClient);

module.exports = router;
