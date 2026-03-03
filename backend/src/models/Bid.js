const mongoose = require('mongoose');

const bidSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  buyerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  amount: {
    type: Number,
    required: [true, 'Bid amount is required'],
    min: 0,
  },
  status: {
    type: String,
    enum: ['open', 'accepted', 'rejected'],
    default: 'open',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

bidSchema.index({ productId: 1, createdAt: -1 });
bidSchema.index({ buyerId: 1 });

module.exports = mongoose.model('Bid', bidSchema);
