const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
  name: { type: String, required: true },
  batch: { type: Number, required: true },
  company: { type: String, required: true },
  role: { type: String, required: true },
  linkedin: { type: String }, // Optional now as per user flow? Keep required if strict, but maybe relax for easy register
  photo: { type: String },
  // New fields
  registrationNumber: { type: String, required: true },
  branch: { type: String, required: true },
  passingYear: { type: Number, required: true },
  address: { type: String, required: true },
  verified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Alumni', alumniSchema);
