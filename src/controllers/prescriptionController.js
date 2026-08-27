const Prescription = require('../models/Prescription');
const Appointment = require('../models/Appointment');

// @desc    Create a new prescription
// @route   POST /api/prescriptions
// @access  Private/Doctor
const createPrescription = async (req, res) => {
  try {
    const { appointmentId, diagnosis, medicines, instructions, additionalNotes } = req.body;

    const appointment = await Appointment.findById(appointmentId);
    
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    if (appointment.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to prescribe for this appointment' });
    }

    const prescription = await Prescription.create({
      appointment: appointmentId,
      patient: appointment.patient,
      doctor: req.user._id,
      diagnosis,
      medicines,
      instructions,
      additionalNotes
    });

    // Update appointment status and link prescription
    appointment.prescriptionId = prescription._id;
    if (appointment.consultationType !== 'Chat') {
      appointment.status = 'COMPLETED'; 
    }
    await appointment.save();

    res.status(201).json(prescription);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Prescription already exists for this appointment' });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get prescription by appointment ID
// @route   GET /api/prescriptions/appointment/:appointmentId
// @access  Private
const getPrescriptionByAppointment = async (req, res) => {
  try {
    const prescription = await Prescription.findOne({ appointment: req.params.appointmentId })
      .populate('doctor', 'email')
      .populate('patient', 'email');
      
    if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
    
    // Auth check
    if (req.user.role === 'PATIENT' && prescription.patient._id.toString() !== req.user._id.toString()) {
       return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPrescription,
  getPrescriptionByAppointment
};
