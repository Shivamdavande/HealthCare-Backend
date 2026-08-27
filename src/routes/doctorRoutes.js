const express = require('express');
const { getDoctors, getDoctorById, getAllDoctorsAdmin, verifyDoctor } = require('../controllers/doctorController');
const { getDoctorReviews } = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/admin/all', protect, authorize('ADMIN'), getAllDoctorsAdmin);
router.patch('/:id/verify', protect, authorize('ADMIN'), verifyDoctor);

router.get('/', getDoctors);
router.get('/:id', getDoctorById);
router.get('/:doctorId/reviews', getDoctorReviews);

module.exports = router;
