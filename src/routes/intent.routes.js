const express = require('express');
const router = express.Router();
const intentController = require('../controllers/intent.controller');

router.post('/', intentController.createIntent);
router.get('/', intentController.getIntents);

module.exports = router;
