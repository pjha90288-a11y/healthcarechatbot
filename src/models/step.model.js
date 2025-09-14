const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema({
  flowId: { type: mongoose.Schema.Types.ObjectId, ref: 'Intent', required: true },
  stepId: { type: Number, required: true },
  name: { type: String },
  message: { type: String },
  action: { type: String },
  intents: { type: String },
  branch_id: { type: Number },
});

module.exports = mongoose.model('Step', stepSchema);
