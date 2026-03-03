const express = require('express');
const {
  createProduct,
  getProducts,
  getProductById,
  updateProductStatus,
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.post('/', protect, authorize('seller'), upload.array('images', 5), createProduct);
router.get('/', getProducts);
router.get('/:id', getProductById);
router.patch('/:id/status', protect, authorize('technician', 'admin'), updateProductStatus);

module.exports = router;
