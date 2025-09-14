const express = require('express');
const router = express.Router();
const stepController = require('../controllers/step.controller');

router.post('/', stepController.createStep);

module.exports = router;
