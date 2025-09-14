const Intent = require('../models/intent.model');

exports.createIntent = async (req, res) => {
  try {
    const intent = new Intent(req.body);
    const saved = await intent.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getIntents = async (req, res) => {
  try {
    const intents = await Intent.find();
    res.status(200).json(intents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
