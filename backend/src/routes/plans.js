const express = require('express');
const router = express.Router();
const { getPlans, getPlanById, createPlan, updatePlan, deletePlan } = require('../controllers/planController');
const { protect, admin } = require('../middleware/auth');

// @route   GET /api/plans
// @desc    Get all travel plans
// @access  Public
router.get('/', getPlans);

// @route   GET /api/plans/:id
// @desc    Get single travel plan
// @access  Public
router.get('/:id', getPlanById);

// @route   POST /api/plans
// @desc    Create a travel plan
// @access  Private/Admin
router.post('/', protect, admin, createPlan);

// @route   PUT /api/plans/:id
// @desc    Update a travel plan
// @access  Private/Admin
router.put('/:id', protect, admin, updatePlan);

// @route   DELETE /api/plans/:id
// @desc    Delete a travel plan
// @access  Private/Admin
router.delete('/:id', protect, admin, deletePlan);

module.exports = router;
