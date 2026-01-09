const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Schema
const InstitutionalDetailSchema = new mongoose.Schema({
  applicationNo: String,
  academicYear: String,
  contactPerson: String,
  designation: String,
  location: String,
  totalTerCharges: Number,
}, { timestamps: true });

const InstitutionalDetail = mongoose.model('InstitutionalDetail', InstitutionalDetailSchema);

// POST Route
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

    const newRecord = new InstitutionalDetail({
      applicationNo,
      academicYear,
      contactPerson,
      designation,
      location,
      totalTerCharges
    });

    const savedRecord = await newRecord.save();

    res.status(201).json({
      success: true,
      message: 'Institutional details saved successfully!',
      data: savedRecord
    });
  } catch (err) {
    console.error('❌ Error saving institutional detail:', err);
    res.status(500).json({
      success: false,
      message: 'Server error while saving details',
      error: err.message
    });
  }
});

module.exports = router;
