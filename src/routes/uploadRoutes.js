const express = require('express');
const multer = require('multer');
const path = require('path');
const MedicalReport = require('../models/MedicalReport');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// Setup Multer for local storage (fallback if cloud storage is not configured)
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/'); // Ensure this directory exists
  },
  filename(req, file, cb) {
    cb(null, `${req.user._id}-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5000000 }, // 5MB limit
  fileFilter(req, file, cb) {
    const filetypes = /jpeg|jpg|png|pdf/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Images and PDFs only!'));
    }
  }
});

// @desc    Upload a medical report
// @route   POST /api/upload/report
// @access  Private/Patient
router.post('/report', protect, authorize('PATIENT'), upload.single('report'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // In a real app, you would upload to S3/Cloudinary here instead of local storage
    const fileUrl = `/uploads/${req.file.filename}`;

    const report = await MedicalReport.create({
      patient: req.user._id,
      title: req.body.title || 'Medical Report',
      fileUrl,
      fileType: req.file.mimetype,
      appointment: req.body.appointmentId || null
    });

    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get patient reports
// @route   GET /api/upload/reports
// @access  Private
router.get('/reports', protect, async (req, res) => {
  try {
    // If doctor, they should pass patientId in query, and we verify they have an appointment
    let queryPatientId = req.user._id;
    
    if (req.user.role === 'DOCTOR' && req.query.patientId) {
      queryPatientId = req.query.patientId;
      // TODO: verify this doctor has an appointment with this patient
    }
    
    const reports = await MedicalReport.find({ patient: queryPatientId }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
