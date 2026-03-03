const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['electronics', 'furniture', 'vehicles', 'appliances', 'tools', 'other'],
  },
  images: [{
    url: String,
    publicId: String,
  }],
  originalPrice: {
    type: Number,
    required: [true, 'Original price is required'],
    min: 0,
  },
  status: {
    type: String,
    enum: ['pending', 'under_review', 'approved', 'rejected', 'sold'],
    default: 'pending',
  },
  technicianId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  suggestedPrice: {
    type: Number,
    min: 0,
  },
  rejectionReason: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

productSchema.index({ status: 1, createdAt: -1 });
productSchema.index({ sellerId: 1 });
productSchema.index({ category: 1, status: 1 });

productSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Product', productSchema);
