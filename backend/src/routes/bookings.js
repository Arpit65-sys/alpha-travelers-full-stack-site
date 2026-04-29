const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { createBooking, getMyBookings, getAllBookings, updateBookingStatus } = require('../controllers/bookingController');

// @route   POST /api/bookings
// @desc    Create new booking
// @access  Private
router.post('/', protect, createBooking);

// @route   GET /api/bookings/mybookings
// @desc    Get logged in user bookings
// @access  Private
router.get('/mybookings', protect, getMyBookings);

// @route   GET /api/bookings
// @desc    Get all bookings
// @access  Private/Admin
router.get('/', protect, admin, getAllBookings);

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status
// @access  Private/Admin
router.put('/:id/status', protect, admin, updateBookingStatus);

module.exports = router;
