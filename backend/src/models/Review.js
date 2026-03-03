const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  technicianId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  reportText: {
    type: String,
    required: [true, 'Report text is required'],
  },
  verifiedImages: [{
    url: String,
    publicId: String,
  }],
  suggestedPrice: {
    type: Number,
    required: [true, 'Suggested price is required'],
    min: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

reviewSchema.index({ productId: 1 });
reviewSchema.index({ technicianId: 1 });

module.exports = mongoose.model('Review', reviewSchema);
