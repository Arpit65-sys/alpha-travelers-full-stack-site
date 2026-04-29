const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { createContactMessage, getContactMessages } = require('../controllers/contactController');

// @route   POST /api/contact
// @desc    Submit a contact message
// @access  Public
router.post('/', createContactMessage);

// @route   GET /api/contact
// @desc    Get all contact messages
// @access  Private/Admin
router.get('/', protect, admin, getContactMessages);

module.exports = router;
