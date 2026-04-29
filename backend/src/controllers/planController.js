const TravelPlan = require('../models/TravelPlan');

const getPlans = async (req, res) => {
  try {
    const plans = await TravelPlan.find({});
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const getPlanById = async (req, res) => {
  try {
    const plan = await TravelPlan.findById(req.params.id);
    if (plan) {
      res.json(plan);
    } else {
      res.status(404).json({ message: 'Plan not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const createPlan = async (req, res) => {
  try {
    const { title, description, destination, price, durationDays, image, highlights } = req.body;

    const plan = new TravelPlan({
      title,
      description,
      destination,
      price,
      durationDays,
      image,
      highlights
    });

    const createdPlan = await plan.save();
    res.status(201).json(createdPlan);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const updatePlan = async (req, res) => {
  try {
    const { title, description, destination, price, durationDays, image, highlights } = req.body;

    const plan = await TravelPlan.findById(req.params.id);

    if (plan) {
      plan.title = title || plan.title;
      plan.description = description || plan.description;
      plan.destination = destination || plan.destination;
      plan.price = price || plan.price;
      plan.durationDays = durationDays || plan.durationDays;
      plan.image = image || plan.image;
      plan.highlights = highlights || plan.highlights;

      const updatedPlan = await plan.save();
      res.json(updatedPlan);
    } else {
      res.status(404).json({ message: 'Plan not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const deletePlan = async (req, res) => {
  try {
    const plan = await TravelPlan.findById(req.params.id);

    if (plan) {
      await TravelPlan.deleteOne({ _id: plan._id });
      res.json({ message: 'Plan removed' });
    } else {
      res.status(404).json({ message: 'Plan not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getPlans,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan
};
