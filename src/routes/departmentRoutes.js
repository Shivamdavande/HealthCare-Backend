const express = require('express');
const { getDepartments, createDepartment } = require('../controllers/departmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(getDepartments)
  .post(protect, authorize('ADMIN'), createDepartment);

module.exports = router;
