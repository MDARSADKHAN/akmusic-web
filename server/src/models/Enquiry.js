const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['class', 'service', 'general'],
      default: 'class',
    },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    email: { type: String, trim: true, lowercase: true, default: '' },
    interest: { type: String, required: true, trim: true },
    preferredBatch: { type: String, trim: true, default: 'Evening Batch' },
    preferredDate: { type: String, trim: true, default: '' },
    budget: { type: String, trim: true, default: '' },
    message: { type: String, trim: true, maxlength: 1000, default: '' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'confirmed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
