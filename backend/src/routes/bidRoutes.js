const express = require('express');
const { createBid, getBidsByProduct, acceptBid } = require('../controllers/bidController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/:id/bids', protect, authorize('buyer'), createBid);
router.get('/:id/bids', getBidsByProduct);
router.patch('/bids/:bidId/accept', protect, authorize('seller'), acceptBid);

module.exports = router;
