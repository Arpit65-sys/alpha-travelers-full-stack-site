const mongoose = require('mongoose');

const travelPlanSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  destination: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  durationDays: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
    required: true,
    default: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  highlights: [{
    type: String
  }],
}, { timestamps: true });

module.exports = mongoose.model('TravelPlan', travelPlanSchema);
