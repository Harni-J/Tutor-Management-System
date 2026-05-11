const express = require('express');
const router = express.Router();
const {
  getMyStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getStudentMarks,
  updateMarks,
  deleteMarks,
  getStudentAttendance,
  updateAttendance,
  getBatchAnalytics,
  postNote,
  searchStudents,
  getAllStudentMarks,
} = require('../controllers/tutorController');
const { protect, tutorOnly } = require('../middleware/authMiddleware');

router.use(protect);
router.use(tutorOnly);

router.route('/students')
  .get(getMyStudents)
  .post(addStudent);

router.route('/students/:id')
  .put(updateStudent)
  .delete(deleteStudent);

router.route('/students/:id/marks')
  .get(getStudentMarks)
  .post(updateMarks);

router.delete('/students/:id/marks/:semester', deleteMarks);

router.route('/students/:id/attendance')
  .get(getStudentAttendance)
  .post(updateAttendance);

router.get('/analytics', getBatchAnalytics);
router.post('/notes', postNote);
router.get('/search/students', searchStudents);
router.get('/all-marks', getAllStudentMarks);
router.get('/announcements', require('../controllers/tutorController').getAnnouncements);

module.exports = router;
