const Review = require('../models/Review');
const Product = require('../models/Product');
const { uploadToCloudinary } = require('../config/cloudinary');
const fs = require('fs');

const createReview = async (req, res) => {
  try {
    const { reportText, suggestedPrice } = req.body;
    const { id: productId } = req.params;

    if (!reportText || !suggestedPrice) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.status !== 'pending' && product.status !== 'under_review') {
      return res.status(400).json({ message: 'Product cannot be reviewed in current status' });
    }

    const verifiedImages = [];
    
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        try {
          if (process.env.CLOUDINARY_CLOUD_NAME) {
            const result = await uploadToCloudinary(file.path, 'reviews');
            verifiedImages.push(result);
            fs.unlinkSync(file.path);
          } else {
            verifiedImages.push({ url: `/uploads/${file.filename}`, publicId: file.filename });
          }
        } catch (error) {
          console.error('Upload error:', error);
        }
      }
    }

    const review = await Review.create({
      productId,
      technicianId: req.user._id,
      reportText,
      verifiedImages,
      suggestedPrice,
    });

    product.status = 'approved';
    product.technicianId = req.user._id;
    product.suggestedPrice = suggestedPrice;
    await product.save();

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReviewByProduct = async (req, res) => {
  try {
    const review = await Review.findOne({ productId: req.params.id })
      .populate('technicianId', 'name email');
    
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createReview, getReviewByProduct };
