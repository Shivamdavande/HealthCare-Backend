const express = require('express');
const { createAppointment, getPatientAppointments, getDoctorAppointments, updateAppointmentStatus, completeChat, getAppointmentById } = require('../controllers/appointmentController');
const { getMessagesForAppointment } = require('../controllers/messageController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, authorize('PATIENT'), createAppointment);
router.get('/my', protect, authorize('PATIENT'), getPatientAppointments);
router.get('/doctor', protect, authorize('DOCTOR'), getDoctorAppointments);
router.patch('/:id/status', protect, authorize('DOCTOR', 'PATIENT', 'ADMIN'), updateAppointmentStatus);
router.patch('/:id/complete-chat', protect, authorize('DOCTOR', 'PATIENT'), completeChat);
router.get('/:id/messages', protect, authorize('DOCTOR', 'PATIENT'), getMessagesForAppointment);
router.get('/:id', protect, authorize('DOCTOR', 'PATIENT'), getAppointmentById);

module.exports = router;
