const jwt = require('jsonwebtoken');
const Message = require('../models/Message');
const Bid = require('../models/Bid');
const Product = require('../models/Product');

const socketHandler = (io) => {
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    
    if (!token) {
      return next(new Error('Authentication error'));
    }
    
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.userId}`);

    socket.on('joinProductRoom', async (productId) => {
      socket.join(`product_${productId}`);
      console.log(`User ${socket.userId} joined room: product_${productId}`);
      
      const messages = await Message.find({ productId })
        .populate('senderId', 'name')
        .sort({ createdAt: 1 })
        .limit(50);
      
      socket.emit('previousMessages', messages);
    });

    socket.on('leaveProductRoom', (productId) => {
      socket.leave(`product_${productId}`);
      console.log(`User ${socket.userId} left room: product_${productId}`);
    });

    socket.on('newMessage', async (data) => {
      try {
        const { productId, text } = data;
        
        const message = await Message.create({
          productId,
          senderId: socket.userId,
          text,
        });
        
        const populatedMessage = await Message.findById(message._id)
          .populate('senderId', 'name');
        
        io.to(`product_${productId}`).emit('messageReceived', populatedMessage);
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('newBid', async (data) => {
      try {
        const { productId, amount } = data;
        
        const product = await Product.findById(productId);
        if (!product || product.status !== 'approved') {
          return socket.emit('error', { message: 'Product not available for bidding' });
        }
        
        const highestBid = await Bid.findOne({ productId }).sort({ amount: -1 });
        
        if (highestBid && amount <= highestBid.amount) {
          return socket.emit('error', { 
            message: `Bid must be higher than ${highestBid.amount}` 
          });
        }
        
        const bid = await Bid.create({
          productId,
          buyerId: socket.userId,
          amount,
        });
        
        const populatedBid = await Bid.findById(bid._id)
          .populate('buyerId', 'name email');
        
        io.to(`product_${productId}`).emit('bidReceived', populatedBid);
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('acceptBid', async (data) => {
      try {
        const { bidId, productId } = data;
        
        const bid = await Bid.findById(bidId);
        if (!bid) {
          return socket.emit('error', { message: 'Bid not found' });
        }
        
        const product = await Product.findById(productId);
        if (product.sellerId.toString() !== socket.userId) {
          return socket.emit('error', { message: 'Only seller can accept bids' });
        }
        
        bid.status = 'accepted';
        await bid.save();
        
        product.status = 'sold';
        await product.save();
        
        await Bid.updateMany(
          { productId, _id: { $ne: bidId } },
          { status: 'rejected' }
        );
        
        io.to(`product_${productId}`).emit('bidAccepted', { bidId, productId });
        io.to(`product_${productId}`).emit('purchaseComplete', { 
          bidId, 
          productId,
          buyerId: bid.buyerId 
        });
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.userId}`);
    });
  });
};

module.exports = socketHandler;
