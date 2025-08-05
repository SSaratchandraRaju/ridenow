const express = require('express');
const router = express.Router();
const { getUserProfile, uploadUserDocuments } = require('../controllers/user.controller');
const { protect } = require('../middlewares/auth.middleware');
const upload = require('../middlewares/upload.middleware');

router.get('/profile', protect, getUserProfile);

// Use upload.fields for multiple named file inputs
router.put(
  '/documents',
  protect,
  upload.fields([
    { name: 'aadhaar', maxCount: 1 },
    { name: 'drivingLicense', maxCount: 1 },
  ]),
  uploadUserDocuments
);

module.exports = router;