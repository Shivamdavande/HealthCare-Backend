const Availability = require('../models/Availability');

// @desc    Get doctor's availability
// @route   GET /api/availability/:doctorId
// @access  Public
const getAvailability = async (req, res) => {
  try {
    const availability = await Availability.find({ doctor: req.params.doctorId });
    res.json(availability);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Set or update doctor's availability
// @route   POST /api/availability
// @access  Private/Doctor
const setAvailability = async (req, res) => {
  try {
    const { dayOfWeek, isAvailable, startTime, endTime, slotDuration } = req.body;
    
    let availability = await Availability.findOne({ doctor: req.user._id, dayOfWeek });
    
    if (availability) {
      availability.isAvailable = isAvailable;
      availability.startTime = startTime;
      availability.endTime = endTime;
      availability.slotDuration = slotDuration;
      await availability.save();
    } else {
      availability = await Availability.create({
        doctor: req.user._id,
        dayOfWeek,
        isAvailable,
        startTime,
        endTime,
        slotDuration
      });
    }
    
    res.json(availability);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAvailability,
  setAvailability
};
