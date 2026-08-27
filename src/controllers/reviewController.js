const Review = require('../models/Review');
const Appointment = require('../models/Appointment');
const DoctorProfile = require('../models/DoctorProfile');

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private/Patient
const createReview = async (req, res) => {
  try {
    const { appointmentId, rating, comment } = req.body;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    
    if (appointment.patient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    if (appointment.status !== 'COMPLETED') {
      return res.status(400).json({ message: 'Can only review completed appointments' });
    }

    const review = await Review.create({
      appointment: appointmentId,
      patient: req.user._id,
      doctor: appointment.doctor,
      rating,
      comment
    });

    // Update doctor's average rating
    const reviews = await Review.find({ doctor: appointment.doctor });
    const avgRating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;
    
    await DoctorProfile.findOneAndUpdate(
      { user: appointment.doctor },
      { averageRating: avgRating }
    );

    res.status(201).json(review);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You have already reviewed this appointment' });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews for a doctor
// @route   GET /api/doctors/:doctorId/reviews
// @access  Public
const getDoctorReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ doctor: req.params.doctorId })
      .populate('patient', 'email')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReview,
  getDoctorReviews
};
