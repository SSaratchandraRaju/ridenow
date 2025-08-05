const Vehicle = require('../models/vehicle.model');

// @desc    Fetch all vehicles with optional filtering
// @route   GET /api/vehicles
// @access  Public
const getAllVehicles = async (req, res) => {
  try {
    const filter = {};
    // Example filter by type: /api/vehicles?type=bike
    if (req.query.type) {
      filter.type = req.query.type;
    }
    // Add more filters as needed (e.g., brand)
    if (req.query.brand) {
        filter.brand = req.query.brand;
    }

    const vehicles = await Vehicle.find(filter);
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Fetch a single vehicle by ID
// @route   GET /api/vehicles/:id
// @access  Public
const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (vehicle) {
      res.json(vehicle);
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getAllVehicles,
  getVehicleById,
};