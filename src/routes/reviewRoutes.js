const express = require('express');
const { createReview } = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, authorize('PATIENT'), createReview);

module.exports = router;
