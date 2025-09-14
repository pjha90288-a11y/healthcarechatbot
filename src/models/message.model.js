const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  stepId: { type: mongoose.Schema.Types.ObjectId, ref: 'Step', required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: false },
  userInput: { type: String },
  botResponse: { type: String },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Message', messageSchema);
