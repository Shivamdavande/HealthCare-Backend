const DoctorProfile = require('../models/DoctorProfile');

// @desc    Get all verified doctors (with optional filtering)
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
  try {
    const { department, search } = req.query;
    
    let query = { verificationStatus: 'Verified' };
    
    if (department) {
      query.department = department;
    }
    
    if (search) {
      query.fullName = { $regex: search, $options: 'i' };
    }

    const doctors = await DoctorProfile.find(query).populate('department', 'name');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single doctor by ID
// @route   GET /api/doctors/:id
// @access  Public
const getDoctorById = async (req, res) => {
  try {
    const doctor = await DoctorProfile.findById(req.params.id).populate('department', 'name');
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all doctors (Admin only)
// @route   GET /api/doctors/admin/all
// @access  Private/Admin
const getAllDoctorsAdmin = async (req, res) => {
  try {
    const doctors = await DoctorProfile.find({}).populate('department', 'name');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify or reject a doctor
// @route   PATCH /api/doctors/:id/verify
// @access  Private/Admin
const verifyDoctor = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Verified', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const doctor = await DoctorProfile.findByIdAndUpdate(req.params.id, { verificationStatus: status }, { new: true });
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDoctors,
  getDoctorById,
  getAllDoctorsAdmin,
  verifyDoctor
};
