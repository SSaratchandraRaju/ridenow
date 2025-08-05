const Booking = require('../models/booking.model');
const Vehicle = require('../models/vehicle.model');

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  const { vehicleId, startDate, endDate, pickupOption, deliveryLocation } = req.body;
  const userId = req.user._id;

  try {
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    
    // Basic availability check (a more robust solution would check for overlapping dates)
    // For now, we assume a vehicle is available if not explicitly marked otherwise.
    if(!vehicle.isAvailable) {
        return res.status(400).json({ message: 'Vehicle is not available for booking.' });
    }

    // Calculate duration and total price
    const start = new Date(startDate);
    const end = new Date(endDate);
    const durationInDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    
    if (durationInDays <= 0) {
        return res.status(400).json({ message: 'End date must be after start date.'})
    }
    const totalPrice = durationInDays * vehicle.pricePerDay;

    const booking = new Booking({
      user: userId,
      vehicle: vehicleId,
      startDate,
      endDate,
      totalPrice,
      pickupOption,
      deliveryLocation: pickupOption === 'delivery' ? deliveryLocation : undefined,
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get bookings for the logged-in user
// @route   GET /api/bookings/mybookings
// @access  Private
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('vehicle', 'brand model imageUrl type') // Populate with vehicle details
      .sort({ createdAt: -1 }); // Show latest bookings first
      
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createBooking,
  getUserBookings,
};