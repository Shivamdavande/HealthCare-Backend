const User = require('../models/User');
const PatientProfile = require('../models/PatientProfile');
const DoctorProfile = require('../models/DoctorProfile');
const generateToken = require('../utils/generateToken');

// @desc    Register a new patient
// @route   POST /api/auth/register/patient
// @access  Public
const registerPatient = async (req, res) => {
  try {
    const { email, password, fullName, phone, dateOfBirth, gender, bloodGroup, address } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ email, password, role: 'PATIENT' });

    const patientProfile = await PatientProfile.create({
      user: user._id,
      fullName,
      phone,
      dateOfBirth,
      gender,
      bloodGroup,
      address
    });

    generateToken(res, user._id, user.role);

    res.status(201).json({
      _id: user._id,
      email: user.email,
      role: user.role,
      profile: patientProfile
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register a new doctor
// @route   POST /api/auth/register/doctor
// @access  Public
const registerDoctor = async (req, res) => {
  try {
    const { email, password, fullName, phone, gender, dateOfBirth, medicalRegistrationNumber, qualification, specialization, department, yearsOfExperience, consultationFeeChat, consultationFeeVideo } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ email, password, role: 'DOCTOR' });

    const doctorProfile = await DoctorProfile.create({
      user: user._id,
      fullName,
      phone,
      gender,
      dateOfBirth,
      medicalRegistrationNumber,
      qualification,
      specialization,
      department,
      yearsOfExperience,
      consultationFeeChat,
      consultationFeeVideo
    });

    generateToken(res, user._id, user.role);

    res.status(201).json({
      _id: user._id,
      email: user.email,
      role: user.role,
      profile: doctorProfile
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.comparePassword(password))) {
      generateToken(res, user._id, user.role);
      
      // Fetch profile based on role to return in response
      let profile = null;
      if (user.role === 'PATIENT') profile = await PatientProfile.findOne({ user: user._id });
      if (user.role === 'DOCTOR') profile = await DoctorProfile.findOne({ user: user._id });

      res.json({
        _id: user._id,
        email: user.email,
        role: user.role,
        profile
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
// @access  Public
const logoutUser = (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0)
  });
  res.status(200).json({ message: 'Logged out successfully' });
};

module.exports = {
  registerPatient,
  registerDoctor,
  loginUser,
  logoutUser
};
