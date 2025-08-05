const express = require('express');
const router = express.Router();
const { getAllVehicles, getVehicleById } = require('../controllers/vehicle.controller');

router.get('/', getAllVehicles);
router.get('/:id', getVehicleById);

module.exports = router;