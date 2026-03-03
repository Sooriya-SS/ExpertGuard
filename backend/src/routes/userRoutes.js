const express = require('express');
const { getUserById, updateUser } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/:id', protect, getUserById);
router.patch('/:id', protect, updateUser);

module.exports = router;
