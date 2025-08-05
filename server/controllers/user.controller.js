const User = require('../models/user.model');
const cloudinary = require('cloudinary').v2;
const streamifier = require('streamifier');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Helper function to upload a file stream to Cloudinary
const streamUpload = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
        { folder: 'ridedocs' }, // Optional: organize uploads in a folder
        (error, result) => {
            if (result) {
                resolve(result);
            } else {
                reject(error);
            }
        }
    );
    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};


// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Upload or update user documents
// @route   PUT /api/users/documents
// @access  Private
const uploadUserDocuments = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Handle Aadhaar upload
    if (req.files.aadhaar) {
      const aadhaarFile = req.files.aadhaar[0];
      const result = await streamUpload(aadhaarFile.buffer);
      user.aadhaar = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    // Handle Driving License upload
    if (req.files.drivingLicense) {
      const licenseFile = req.files.drivingLicense[0];
      const result = await streamUpload(licenseFile.buffer);
      user.drivingLicense = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    const updatedUser = await user.save();

    res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        aadhaar: updatedUser.aadhaar,
        drivingLicense: updatedUser.drivingLicense,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error uploading documents' });
  }
};


module.exports = {
  getUserProfile,
  uploadUserDocuments,
};