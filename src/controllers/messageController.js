const Message = require('../models/Message');
const Appointment = require('../models/Appointment');

exports.getMessagesForAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Ensure the user is part of this appointment
    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.patient.toString() !== req.user.userId && appointment.doctor.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to view these messages' });
    }

    const messages = await Message.find({ appointment: id }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
