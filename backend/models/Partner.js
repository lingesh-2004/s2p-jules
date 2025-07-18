const mongoose = require('mongoose');

const partnerSchema = new mongoose.Schema({
  institutionName: { type: String, required: true },
  contactPerson: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  website: { type: String, required: true },
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Partner || mongoose.model('Partner', partnerSchema);
