const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['audio', 'video', 'commercial'],
    },
    price: { type: Number, required: true },
    unit: { type: String, required: true },
    priceLabel: { type: String, required: true },
    shortDescription: { type: String, required: true },
    turnaround: { type: String, default: '24–48 hrs' },
    popular: { type: Boolean, default: false },
    features: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
