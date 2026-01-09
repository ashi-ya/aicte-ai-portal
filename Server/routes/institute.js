const express = require('express');
const router = express.Router();
const Institution = require('../models/institution');

// POST route for form submission
router.post('/', async (req, res) => {
  try {
    const institution = new Institution(req.body);
    await institution.save();
    res.status(201).json({ message: 'Institution saved successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save institution', details: err.message });
  }
});

module.exports = router;
