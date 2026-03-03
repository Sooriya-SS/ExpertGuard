const express = require('express');
const { createReview, getReviewByProduct } = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.post('/:id/review', protect, authorize('technician'), upload.array('verifiedImages', 5), createReview);
router.get('/:id/review', getReviewByProduct);

module.exports = router;
