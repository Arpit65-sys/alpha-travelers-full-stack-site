const express = require('express');
const router = express.Router();
const { getLocations, createLocation, updateLocation } = require('../controllers/locationController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getLocations);
router.post('/', protect, admin, createLocation);
router.put('/:id', protect, admin, updateLocation);

module.exports = router;
