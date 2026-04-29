const Location = require('../models/Location');
const TravelPlan = require('../models/TravelPlan');

const getLocations = async (req, res) => {
  try {
    const locations = await Location.find({});
    
    // Calculate dynamic plan count for each location
    const locationsWithCount = await Promise.all(
      locations.map(async (loc) => {
        const count = await TravelPlan.countDocuments({ destination: loc.name });
        return {
          ...loc.toObject(),
          planCount: count
        };
      })
    );

    res.json(locationsWithCount);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const createLocation = async (req, res) => {
  try {
    const { name, image, description } = req.body;
    const location = new Location({ name, image, description });
    const createdLocation = await location.save();
    
    // Default planCount for a new location is 0
    res.status(201).json({ ...createdLocation.toObject(), planCount: 0 });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const updateLocation = async (req, res) => {
  try {
    const { name, image, description } = req.body;
    const location = await Location.findById(req.params.id);

    if (location) {
      location.name = name || location.name;
      location.image = image || location.image;
      location.description = description || location.description;

      const updatedLocation = await location.save();
      
      const count = await TravelPlan.countDocuments({ destination: updatedLocation.name });
      res.json({ ...updatedLocation.toObject(), planCount: count });
    } else {
      res.status(404).json({ message: 'Location not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getLocations,
  createLocation,
  updateLocation
};
