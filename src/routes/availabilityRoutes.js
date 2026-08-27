const express = require('express');
const { getAvailability, setAvailability } = require('../controllers/availabilityController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/:doctorId', getAvailability);
router.post('/', protect, authorize('DOCTOR'), setAvailability);

module.exports = router;
