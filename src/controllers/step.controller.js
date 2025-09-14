const Step = require('../models/step.model');

exports.createStep = async (req, res) => {
  try {
    const step = new Step(req.body);
    const saved = await step.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
