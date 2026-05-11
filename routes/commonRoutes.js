const express = require('express');
const router = express.Router();
const { loginHOD, loginTutor, loginStudent } = require('../controllers/commonController');

router.post('/login/hod', loginHOD);
router.post('/login/tutor', loginTutor);
router.post('/login/student', loginStudent);

module.exports = router;
