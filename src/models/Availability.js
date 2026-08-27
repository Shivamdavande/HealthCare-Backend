const mongoose = require('mongoose');

const availabilitySchema = new mongoose.Schema({
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Referencing User (role DOCTOR)
    required: true,
  },
  dayOfWeek: {
    type: Number, // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    required: true,
    min: 0,
    max: 6
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  startTime: {
    type: String, // e.g. "09:00"
  },
  endTime: {
    type: String, // e.g. "17:00"
  },
  slotDuration: {
    type: Number, // duration in minutes, e.g. 30
    default: 30
  }
}, { timestamps: true });

// Ensure a doctor has only one config per day
availabilitySchema.index({ doctor: 1, dayOfWeek: 1 }, { unique: true });

module.exports = mongoose.model('Availability', availabilitySchema);
