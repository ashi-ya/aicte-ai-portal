const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Define schema
const InstitutionalDetailSchema = new mongoose.Schema({
  applicationNo: String,
  academicYear: String,
  contactPerson: String,
  designation: String,
  location: String,
  totalTerCharges: Number,
}, { timestamps: true });

// Create model
const InstitutionalDetail = mongoose.model('InstitutionalDetail', InstitutionalDetailSchema);

// POST route to submit institutional details
router.post('/submit-institutional-details', async (req, res) => {
  try {
    const {
      applicationNo,
      academicYear,
      contactPerson,
      designation,
      location,
      totalTerCharges
    } = req.body;

    const newDetail = new InstitutionalDetail({
      applicationNo,
      academicYear,
      contactPerson,
      designation,
      location,
      totalTerCharges
    });

    const savedDetail = await newDetail.save();

    res.status(201).json({
      message: 'Institutional details saved successfully',
      data: savedDetail
    });
  } catch (error) {
    console.error('Error saving institutional details:', error.message);
    res.status(500).json({
      message: 'Error saving institutional details',
      error: error.message
    });
  }
});

// GET route to fetch all institutional details
router.get('/institutional-details', async (req, res) => {
  try {
    const details = await InstitutionalDetail.find().sort({ createdAt: -1 });
    res.json(details);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching data', error: error.message });
  }
});

module.exports = router;
