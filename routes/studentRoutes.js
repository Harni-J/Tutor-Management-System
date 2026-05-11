const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getMarks,
  updateMarks,
  getAttendance,
  updateAttendance,
  getCgpa,
  updateCgpa,
  getAnnouncements,
  getActivities
} = require('../controllers/studentController');

const { protect, studentHodAndTutor } = require('../middleware/authMiddleware');

router.use(protect);
router.use(studentHodAndTutor);


router.route('/profile')
  .get(getProfile)
  .put(updateProfile);

router.route('/marks')
  .get(getMarks)
  .put(updateMarks);

router.route('/attendance')
  .get(getAttendance)
  .put(updateAttendance);

router.route('/cgpa')
  .get(getCgpa)
  .put(updateCgpa);

router.route('/announcements')
  .get(getAnnouncements);

router.route('/activities')
  .get(getActivities)
  // .put(updateActivities);

module.exports = router;
