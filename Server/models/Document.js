
// const mongoose = require('mongoose');

// const documentSchema = new mongoose.Schema({
//   user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   filename: String,
//   originalName: String,
//   extractedText: String,
//   validationStatus: { type: String, enum: ['Valid', 'Invalid'], default: 'Invalid' },
//   validationErrors: [String],
//   createdAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model('Document', documentSchema);
const mongoose = require('mongoose');
const DocumentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  filename: String,
  originalName: String,
  extractedText: String,
  validationStatus: String,
  validationErrors: [String],
}, { timestamps: true });

module.exports = mongoose.model('Document', DocumentSchema);
//bhejna export 
