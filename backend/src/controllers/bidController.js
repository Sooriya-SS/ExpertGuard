const Bid = require('../models/Bid');
const Product = require('../models/Product');

const createBid = async (req, res) => {
  try {
    const { amount } = req.body;
    const { id: productId } = req.params;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Please provide a valid bid amount' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.status !== 'approved') {
      return res.status(400).json({ message: 'Product is not available for bidding' });
    }

    const highestBid = await Bid.findOne({ productId }).sort({ amount: -1 });
    
    if (highestBid && amount <= highestBid.amount) {
      return res.status(400).json({ 
        message: `Bid must be higher than current highest bid of ${highestBid.amount}` 
      });
    }

    const bid = await Bid.create({
      productId,
      buyerId: req.user._id,
      amount,
    });

    const populatedBid = await Bid.findById(bid._id)
      .populate('buyerId', 'name email');

    res.status(201).json(populatedBid);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBidsByProduct = async (req, res) => {
  try {
    const bids = await Bid.find({ productId: req.params.id })
      .populate('buyerId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(bids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const acceptBid = async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.bidId);
    
    if (!bid) {
      return res.status(404).json({ message: 'Bid not found' });
    }

    const product = await Product.findById(bid.productId);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.sellerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the seller can accept bids' });
    }

    bid.status = 'accepted';
    await bid.save();

    product.status = 'sold';
    await product.save();

    await Bid.updateMany(
      { productId: product._id, _id: { $ne: bid._id } },
      { status: 'rejected' }
    );

    res.json({ bid, product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBid, getBidsByProduct, acceptBid };
