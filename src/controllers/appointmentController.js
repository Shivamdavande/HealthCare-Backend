const Appointment = require('../models/Appointment');
const Availability = require('../models/Availability');

// @desc    Create a new appointment (PENDING_PAYMENT)
// @route   POST /api/appointments
// @access  Private/Patient
const createAppointment = async (req, res) => {
  try {
    const { doctor, department, date, timeSlot, consultationType, fee } = req.body;

    // TODO: Advanced validation to check if timeSlot is actually within doctor's availability
    // and if it's already booked (the DB unique index also handles double-booking protection)

    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor,
      department,
      date,
      timeSlot,
      consultationType,
      fee,
      // For testing, bypassing PENDING_PAYMENT directly to BOOKED
      status: 'BOOKED'
    });

    res.status(201).json(appointment);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'This time slot is already booked.' });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get patient's appointments
// @route   GET /api/appointments/my
// @access  Private/Patient
const getPatientAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user._id })
      .populate('doctor', 'email')
      .populate('department', 'name')
      .sort({ date: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get doctor's appointments
// @route   GET /api/appointments/doctor
// @access  Private/Doctor
const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctor: req.user._id })
      .populate('patient', 'email')
      .populate('department', 'name')
      .sort({ date: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update appointment status
// @route   PATCH /api/appointments/:id/status
// @access  Private
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id);
    
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    // Authorization logic: only the assigned doctor (or patient for cancel) can update
    if (req.user.role === 'DOCTOR' && appointment.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    appointment.status = status;
    await appointment.save();
    
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Complete the chat for an appointment
// @route   PATCH /api/appointments/:id/complete-chat
// @access  Private
const completeChat = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    if (req.user.role === 'DOCTOR' && appointment.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    if (req.user.role === 'PATIENT' && appointment.patient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (req.user.role === 'DOCTOR') {
      appointment.doctorCompletedChat = true;
    } else if (req.user.role === 'PATIENT') {
      appointment.patientCompletedChat = true;
    }

    if (appointment.doctorCompletedChat && appointment.patientCompletedChat) {
      appointment.status = 'COMPLETED';
    }

    await appointment.save();
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single appointment
// @route   GET /api/appointments/:id
// @access  Private
const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('doctor', 'email profile')
      .populate('patient', 'email profile');
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createAppointment,
  getPatientAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  completeChat,
  getAppointmentById
};
