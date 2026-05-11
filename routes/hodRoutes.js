const express = require('express');
const router = express.Router();
const {
  getTutors,
  addTutor,
  updateTutor,
  deleteTutor,
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getBatches,
  addBatch,
  updateBatch,
  deleteBatch,
  getAnnouncements,
  addAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  searchStudents,
  getTutorPerformance,
  assignStudent,
  resetPassword,
} = require('../controllers/hodController');
const { protect, hodOnly } = require('../middleware/authMiddleware');

router.use(protect);
router.use(hodOnly);

router.route('/tutors')
  .get(getTutors)
  .post(addTutor);

router.route('/tutors/:id')
  .put(updateTutor)
  .delete(deleteTutor);

router.route('/students')
  .get(getStudents)
  .post(addStudent);

router.route('/students/:id')
  .put(updateStudent)
  .delete(deleteStudent);

router.route('/batches')
  .get(getBatches)
  .post(addBatch);

router.route('/batches/:id')
  .put(updateBatch)
  .delete(deleteBatch);

router.route('/announcements')
  .get(getAnnouncements)
  .post(addAnnouncement);

router.route('/announcements/:id')
  .put(updateAnnouncement)
  .delete(deleteAnnouncement);

router.get('/search/students', searchStudents);
router.get('/tutor-performance', getTutorPerformance);
router.put('/assign-student/:studentId/:tutorId', assignStudent);
router.post('/reset-password', resetPassword);

module.exports = router;
