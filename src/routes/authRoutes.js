const express = require('express');
const { registerPatient, registerDoctor, loginUser, logoutUser } = require('../controllers/authController');

const router = express.Router();

router.post('/register/patient', registerPatient);
router.post('/register/doctor', registerDoctor);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

module.exports = router;
