

const express = require('express');
const multer = require('multer');
const Tesseract = require('tesseract.js');
const path = require('path');
const authenticate = require('../middleware/authenticate');
const Document = require('../models/Document');

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });

// AI validation logic
function validateExtractedText(text) {
  const errors = [];
  const lines = text.toLowerCase();

  if (!lines.includes('institution name')) errors.push("Missing 'Institution Name'");
  if (!lines.includes('accreditation number')) errors.push("Missing 'Accreditation Number'");
  if (!lines.includes('accreditation validity')) errors.push("Missing 'Accreditation Validity'");

  return {
    validationStatus: errors.length === 0 ? 'Valid' : 'Invalid',
    validationErrors: errors
  };
}

// Upload route
router.post('/', authenticate, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    // OCR extraction
    const result = await Tesseract.recognize(req.file.path, 'eng');
    const extractedText = result.data.text || '';

    // AI validation
    const { validationStatus, validationErrors } = validateExtractedText(extractedText);

    // Save to DB
    const doc = new Document({
      user: req.user.userId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      extractedText,
      validationStatus,
      validationErrors,
      createdAt: new Date()
    });

    await doc.save();

    res.json({
      message: 'Document uploaded and processed successfully',
      validationStatus,
      validationErrors
    });

  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'Upload failed' });
  }
});

module.exports = router;
