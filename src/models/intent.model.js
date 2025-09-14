const mongoose = require('mongoose');

const intentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
});

module.exports = mongoose.model('Intent', intentSchema);
