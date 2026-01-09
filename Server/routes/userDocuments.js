// routes/userDocuments.js
const express = require('express');
const authenticate = require('../middleware/authenticate');
const Document = require('../models/Document');

const router = express.Router();

router.get('/documents', authenticate, async (req, res) => {
  try {
    // req.user.userId comes from your authenticate middleware after JWT verification
    const documents = await Document.find({ user: req.user.userId }).sort({ createdAt: -1 });

    res.json({ documents });
  } catch (err) {
    console.error('Error fetching user documents:', err);
    res.status(500).json({ error: 'Failed to fetch documents' });
  }
});

module.exports = router;
