const mongoose = require('mongoose');

const musicClassSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    level: { type: String, required: true },
    duration: { type: String, required: true },
    monthlyFee: { type: Number, required: true },
    feeLabel: { type: String, required: true },
    schedule: { type: String, required: true },
    description: { type: String, required: true },
    highlights: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MusicClass', musicClassSchema);
