const Product = require('../models/Product');
const Review = require('../models/Review');
const { uploadToCloudinary } = require('../config/cloudinary');
const fs = require('fs');

const createProduct = async (req, res) => {
  try {
    const { title, description, category, originalPrice } = req.body;

    if (!title || !description || !category || !originalPrice) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const images = [];
    
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        try {
          if (process.env.CLOUDINARY_CLOUD_NAME) {
            const result = await uploadToCloudinary(file.path, 'products');
            images.push(result);
            fs.unlinkSync(file.path);
          } else {
            images.push({ url: `/uploads/${file.filename}`, publicId: file.filename });
          }
        } catch (error) {
          console.error('Upload error:', error);
        }
      }
    }

    const product = await Product.create({
      sellerId: req.user._id,
      title,
      description,
      category,
      originalPrice,
      images,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const { status, category, verified, page = 1, limit = 10 } = req.query;
    
    const query = {};
    
    if (status) query.status = status;
    if (category) query.category = category;
    if (verified === 'true') query.status = 'approved';
    
    const skip = (page - 1) * limit;
    
    const products = await Product.find(query)
      .populate('sellerId', 'name email')
      .populate('technicianId', 'name email')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);
    
    const total = await Product.countDocuments(query);
    
    res.json({
      products,
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('sellerId', 'name email phone')
      .populate('technicianId', 'name email');
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    const review = await Review.findOne({ productId: product._id })
      .populate('technicianId', 'name email');
    
    res.json({ product, review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProductStatus = async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;
    
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    product.status = status;
    if (rejectionReason) product.rejectionReason = rejectionReason;
    
    await product.save();
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProductStatus,
};
