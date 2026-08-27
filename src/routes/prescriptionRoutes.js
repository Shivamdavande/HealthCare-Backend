const express = require('express');
const { createPrescription, getPrescriptionByAppointment } = require('../controllers/prescriptionController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, authorize('DOCTOR'), createPrescription);
router.get('/appointment/:appointmentId', protect, getPrescriptionByAppointment);

module.exports = router;
