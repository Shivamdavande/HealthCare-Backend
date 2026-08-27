const mongoose = require('mongoose');

const doctorProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  dateOfBirth: { type: Date, required: true },
  medicalRegistrationNumber: { type: String, required: true, unique: true },
  qualification: { type: String, required: true },
  specialization: { type: String, required: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  yearsOfExperience: { type: Number, required: true },
  languages: [{ type: String }],
  aboutDoctor: { type: String },
  consultationFeeChat: { type: Number, required: true, min: 0 },
  consultationFeeVideo: { type: Number, required: true, min: 0 },
  profilePhoto: { type: String },
  verificationStatus: {
    type: String,
    enum: ['Pending', 'Verified', 'Rejected'],
    default: 'Verified'
  },
  averageRating: { type: Number, default: 0 },
  totalConsultations: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('DoctorProfile', doctorProfileSchema);
