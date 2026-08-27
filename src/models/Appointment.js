const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  },
  date: {
    type: Date, // The date of the appointment
    required: true
  },
  timeSlot: {
    type: String, // e.g., "10:30 AM"
    required: true
  },
  consultationType: {
    type: String,
    enum: ['Chat', 'Video'],
    required: true
  },
  fee: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: [
      'PENDING_PAYMENT',
      'PAYMENT_FAILED',
      'BOOKED',
      'ACCEPTED',
      'REJECTED',
      'CANCELLED',
      'RESCHEDULE_REQUESTED',
      'IN_PROGRESS',
      'AWAITING_PRESCRIPTION',
      'COMPLETED',
      'NO_SHOW'
    ],
    default: 'PENDING_PAYMENT'
  },
  paymentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Payment'
  },
  prescriptionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Prescription'
  },
  meetingLink: {
    type: String
  },
  doctorCompletedChat: {
    type: Boolean,
    default: false
  },
  patientCompletedChat: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

// Prevent double booking at db level
appointmentSchema.index({ doctor: 1, date: 1, timeSlot: 1 }, { 
  unique: true, 
  partialFilterExpression: { status: { $in: ['BOOKED', 'ACCEPTED', 'IN_PROGRESS', 'AWAITING_PRESCRIPTION', 'COMPLETED'] } } 
});

module.exports = mongoose.model('Appointment', appointmentSchema);
