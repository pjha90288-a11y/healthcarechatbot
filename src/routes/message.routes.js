const express = require('express');
const router = express.Router();
const messageController = require('../controllers/message.controller');

router.post('/', messageController.createMessage);
router.get('/', messageController.getMessages);
router.get('/:id', messageController.getMessageById);
router.delete('/:id', messageController.deleteMessage);

module.exports = router;
