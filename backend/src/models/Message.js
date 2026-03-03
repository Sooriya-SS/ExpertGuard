const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  text: {
    type: String,
    required: [true, 'Message text is required'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

messageSchema.index({ productId: 1, createdAt: 1 });

module.exports = mongoose.model('Message', messageSchema);
