const mongoose = require('mongoose');

const InstitutionSchema = new mongoose.Schema({
  user: String,
  applicationNumber: String,
  academicYear: String,
  applicationDate: Date,
  title: String,
  firstName: String,
  middleName: String,
  lastName: String,
  address: String,
  designation: String,
  state: String,
  town: String,
  postalCode: String,
  stdCode: String,
  landline: String,
  applyNewODL: String,
  parentAppId: String,
  existingInstitute: String,
  landDetails: String,
  buildingDetails: String,
  totalCharges: Number,
  amountPaid: Number,
  lateFee: Number,
  balanceAmount: Number,
}, { timestamps: true });

module.exports = mongoose.model('Institute', InstitutionSchema);
