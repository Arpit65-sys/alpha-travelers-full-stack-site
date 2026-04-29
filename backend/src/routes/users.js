const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { getAllUsers, createUser, toggleUserStatus } = require('../controllers/userController');

// @route   GET /api/users
// @desc    Get all users
// @access  Private/Admin
router.get('/', protect, admin, getAllUsers);

// @route   POST /api/users
// @desc    Create a user
// @access  Private/Admin
router.post('/', protect, admin, createUser);

// @route   PUT /api/users/:id/status
// @desc    Toggle user active/disabled status
// @access  Private/Admin
router.put('/:id/status', protect, admin, toggleUserStatus);

module.exports = router;
