const HOD = require('../models/HOD');
const Tutor = require('../models/Tutor');
const Student = require('../models/Student');
const Batch = require('../models/Batch');
const Marks = require('../models/Marks');
const Attendance = require('../models/Attendance');
const Announcement = require('../models/Announcement');

// Get all tutors
const getTutors = async (req, res) => {
  const tutors = await Tutor.find({}).populate('batch students');
  res.json(tutors);
};

// Add tutor
const addTutor = async (req, res) => {
  const { name, email, password = 'tutor123', batchId } = req.body;
  if (!batchId) {
    return res.status(400).json({ message: 'Batch is required' });
  }
  const tutor = new Tutor({ name, email, password, batch: batchId });
  await tutor.save();
  await Batch.findByIdAndUpdate(batchId, { $push: { tutors: tutor._id } });
  res.status(201).json(tutor);
};

// Update tutor
const updateTutor = async (req, res) => {
  const tutor = await Tutor.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(tutor);
};

// Delete tutor
const deleteTutor = async (req, res) => {
  const tutor = await Tutor.findById(req.params.id);
  if (!tutor) {
    return res.status(404).json({ message: 'Tutor not found' });
  }

  if (tutor.batch) {
    await Batch.findByIdAndUpdate(tutor.batch, { $pull: { tutors: tutor._id } });
  }
  if (tutor._id) {
    await Student.updateMany({ tutor: tutor._id }, { tutor: null });
  }
  await Tutor.findByIdAndDelete(req.params.id);
  res.json({ message: 'Tutor deleted' });
};

// Get all students
const getStudents = async (req, res) => {
  const students = await Student.find({}).populate('batch tutor');
  res.json(students);
};

// Add student
const addStudent = async (req, res) => {
  const { name, rollNumber, email, password, batchId, tutorId } = req.body;

  // Validate roll number prefix based on batch duration
  const batch = await Batch.findById(batchId);
  if (!batch) {
    return res.status(400).json({ message: 'Invalid batch' });
  }
  const durationYears = batch.yearEnd - batch.yearStart + 1;
  const prefixMap = { 4: '22', 3: '23', 2: '24', 1: '25' };
  const expectedPrefix = prefixMap[durationYears];
  if (!expectedPrefix || !rollNumber.startsWith(expectedPrefix)) {
    return res.status(400).json({ message: `Roll number must start with ${expectedPrefix} for ${durationYears}-year batch` });
  }

  const student = new Student({ name, rollNumber, email, password, batch: batchId, tutor: tutorId });
  await student.save();
  await Batch.findByIdAndUpdate(batchId, { $push: { students: student._id } });
  await Tutor.findByIdAndUpdate(tutorId, { $push: { students: student._id } });
  res.status(201).json(student);
};

// Update student
const updateStudent = async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(student);
};

// Delete student
const deleteStudent = async (req, res) => {
  const student = await Student.findById(req.params.id);
  await Batch.findByIdAndUpdate(student.batch, { $pull: { students: student._id } });
  await Tutor.findByIdAndUpdate(student.tutor, { $pull: { students: student._id } });
  await Marks.deleteMany({ student: student._id });
  await Attendance.deleteMany({ student: student._id });
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Student deleted' });
};

// Get all batches
const getBatches = async (req, res) => {
  const batches = await Batch.find({}).populate('tutors students');
  res.json(batches);
};

// Add batch
const addBatch = async (req, res) => {
  const { name, yearStart, yearEnd } = req.body;
  const batch = new Batch({ name, yearStart, yearEnd });
  await batch.save();
  res.status(201).json(batch);
};

// Update batch
const updateBatch = async (req, res) => {
  const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(batch);
};

// Delete batch
const deleteBatch = async (req, res) => {
  const batch = await Batch.findById(req.params.id);
  await Tutor.updateMany({ batch: batch._id }, { batch: null });
  await Student.updateMany({ batch: batch._id }, { batch: null });
  await Batch.findByIdAndDelete(req.params.id);
  res.json({ message: 'Batch deleted' });
};

// Get all announcements
const getAnnouncements = async (req, res) => {
  const announcements = await Announcement.find({}).populate('batches');
  res.json(announcements);
};

// Add announcement
const addAnnouncement = async (req, res) => {
  const { title, message, batchId, target } = req.body;
  const announcement = new Announcement({
    title,
    message,
    postedBy: 'HOD - IT',
    batch: batchId || null,
    target: target || 'all',
  });
  await announcement.save();
  res.status(201).json(announcement);
};

// Update announcement
const updateAnnouncement = async (req, res) => {
  const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(announcement);
};

// Delete announcement
const deleteAnnouncement = async (req, res) => {
  await Announcement.findByIdAndDelete(req.params.id);
  res.json({ message: 'Announcement deleted' });
};

// Search students by roll number, name, CGPA
const searchStudents = async (req, res) => {
  const { query } = req.query;
  const students = await Student.find({
    $or: [
      { rollNumber: new RegExp(query, 'i') },
      { name: new RegExp(query, 'i') },
    ],
  }).populate('batch tutor');
  res.json(students);
};

// Get tutor performance (average CGPA)
const getTutorPerformance = async (req, res) => {
  const tutors = await Tutor.find({}).populate('students');
  const performance = await Promise.all(
    tutors.map(async (tutor) => {
      const marks = await Marks.find({ student: { $in: tutor.students } });
      const avgCgpa = marks.length ? marks.reduce((sum, m) => sum + m.cgpa, 0) / marks.length : 0;
      return { tutor: tutor.name, avgCgpa };
    })
  );
  res.json(performance);
};

// Assign student to tutor
const assignStudent = async (req, res) => {
  const { studentId, tutorId } = req.params;
  const student = await Student.findById(studentId);
  const tutor = await Tutor.findById(tutorId);
  if (!student || !tutor) {
    return res.status(404).json({ message: 'Student or Tutor not found' });
  }
  // Remove from old tutor if any
  if (student.tutor) {
    await Tutor.findByIdAndUpdate(student.tutor, { $pull: { students: studentId } });
  }
  // Assign to new tutor
  student.tutor = tutorId;
  await student.save();
  await Tutor.findByIdAndUpdate(tutorId, { $push: { students: studentId } });
  res.json({ message: 'Student assigned to tutor' });
};

// Reset password for tutor/student
const resetPassword = async (req, res) => {
  const { id, role, newPassword } = req.body;
  if (role === 'tutor') {
    await Tutor.findByIdAndUpdate(id, { password: newPassword });
  } else if (role === 'student') {
    await Student.findByIdAndUpdate(id, { password: newPassword });
  }
  res.json({ message: 'Password reset' });
};

module.exports = {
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
};
