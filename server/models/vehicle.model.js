const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  type: { type: String, enum: ['bike', 'car'], required: true },
  brand: { type: String, required: true },
  model: { type: String, required: true },
  imageUrl: { type: String, required: true },
  pricePerDay: { type: Number, required: true },
  kmLimitPerDay: { type: Number, default: 200 },
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);