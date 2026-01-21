const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
  name: { type: String, required: true },
  batch: { type: Number, required: true },
  company: { type: String, required: true },
  role: { type: String, required: true },
  linkedin: { type: String, required: true },
  photo: { type: String },
  verified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Alumni', alumniSchema);
