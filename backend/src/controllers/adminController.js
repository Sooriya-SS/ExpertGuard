const User = require('../models/User');
const Product = require('../models/Product');
const Bid = require('../models/Bid');

const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const usersByRole = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
    ]);

    const totalProducts = await Product.countDocuments();
    const productsByStatus = await Product.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const totalBids = await Bid.countDocuments();
    const activeBids = await Bid.countDocuments({ status: 'open' });

    const recentProducts = await Product.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('sellerId', 'name email');

    res.json({
      users: {
        total: totalUsers,
        byRole: usersByRole,
      },
      products: {
        total: totalProducts,
        byStatus: productsByStatus,
      },
      bids: {
        total: totalBids,
        active: activeBids,
      },
      recentProducts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStats };
