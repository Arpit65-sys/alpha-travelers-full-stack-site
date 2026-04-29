const Booking = require('../models/Booking');
const TravelPlan = require('../models/TravelPlan');

const createBooking = async (req, res) => {
  try {
    const { planId, travelersCount, bookingDate } = req.body;

    const plan = await TravelPlan.findById(planId);
    if (!plan) {
      return res.status(404).json({ message: 'Travel plan not found' });
    }

    const totalPrice = plan.price * travelersCount;

    const booking = new Booking({
      user: req.user.id,
      plan: planId,
      travelersCount,
      bookingDate,
      totalPrice
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('plan', 'title image price');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).populate('user', 'id name email').populate('plan', 'id title');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      booking.status = status;
      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus
};
