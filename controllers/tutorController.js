const Tutor = require('../models/Tutor');
const Student = require('../models/Student');
const Batch = require('../models/Batch');
const Marks = require('../models/Marks');
const Attendance = require('../models/Attendance');
const Announcement = require('../models/Announcement');

// Get announcements for tutor's batch
const getAnnouncements = async (req, res) => {
  const tutor = await Tutor.findById(req.user.id);
  const announcements = await Announcement.find({
    $and: [
      { $or: [{ batch: tutor.batch }, { batch: null }] },
      { target: { $in: ['all', 'tutor'] } },
    ],
  }).sort({ date: -1 });
  res.json(announcements);
};

// Get tutor's students
const getMyStudents = async (req, res) => {
  const tutor = await Tutor.findById(req.user.id).populate('students');
  if (!tutor) {
    return res.status(404).json({ message: 'Tutor not found' });
  }
  res.json(tutor.students);
};

// Add student
const addStudent = async (req, res) => {
  const { name, rollNumber, email, password, batchId } = req.body;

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

  const student = new Student({
    name,
    rollNumber,
    email,
    password,
    batch: batchId,
    tutor: req.user.id,
  });
  await student.save();
  await Tutor.findByIdAndUpdate(req.user.id, { $push: { students: student._id } });
  res.status(201).json(student);
};

// Update student
const updateStudent = async (req, res) => {
  const student = await Student.findOneAndUpdate(
    { _id: req.params.id, tutor: req.user.id },
    req.body,
    { new: true }
  );
  res.json(student);
};

// Delete student
const deleteStudent = async (req, res) => {
  const student = await Student.findOneAndDelete({ _id: req.params.id, tutor: req.user.id });
  await Marks.deleteMany({ student: student._id });
  await Attendance.deleteMany({ student: student._id });
  await Tutor.findByIdAndUpdate(req.user.id, { $pull: { students: student._id } });
  res.json({ message: 'Student deleted' });
};

// Get marks for a student
const getStudentMarks = async (req, res) => {
  const marks = await Marks.find({ student: req.params.id }).sort({ semester: 1 });
  res.json(marks);
};

// Add/update marks
const updateMarks = async (req, res) => {
  const { semester, subjects, cgpa } = req.body;
  const marks = await Marks.findOneAndUpdate(
    { student: req.params.id, semester },
    { subjects, cgpa },
    { new: true, upsert: true }
  );
  // Update student's CGPA
  await Student.findByIdAndUpdate(req.params.id, { cgpa });
  res.json(marks);
};

// Get attendance for a student
const getStudentAttendance = async (req, res) => {
  const attendance = await Attendance.find({ student: req.params.id }).sort({ semester: 1 });
  res.json(attendance);
};

// Add/update attendance
const updateAttendance = async (req, res) => {
  const { semester, subjectAttendance, totalAttendancePercentage } = req.body;
  const attendance = await Attendance.findOneAndUpdate(
    { student: req.params.id, semester },
    { subjectAttendance, totalAttendancePercentage },
    { new: true, upsert: true }
  );
  res.json(attendance);
};

// Get batch analytics
const getBatchAnalytics = async (req, res) => {
  const tutor = await Tutor.findById(req.user.id).populate('students');
  const students = tutor.students;
  const marks = await Marks.find({ student: { $in: students.map(s => s._id) } });
  const avgCgpa = marks.length ? marks.reduce((sum, m) => sum + m.cgpa, 0) / marks.length : 0;
  res.json({
    totalStudents: students.length,
    avgCgpa,
  });
};

// Post internal note for HOD
const postNote = async (req, res) => {
  const { note } = req.body;
  await Tutor.findByIdAndUpdate(req.user.id, { $push: { notes: note } });
  res.json({ message: 'Note posted' });
};

// Search students by roll number, name, CGPA
const searchStudents = async (req, res) => {
  const { query } = req.query;
  const students = await Student.find({
    tutor: req.user.id,
    $or: [
      { rollNumber: new RegExp(query, 'i') },
      { name: new RegExp(query, 'i') },
      { cgpa: parseFloat(query) || 0 },
    ],
  });
  res.json(students);
};

// Get all marks for tutor's students
const getAllStudentMarks = async (req, res) => {
  const tutor = await Tutor.findById(req.user.id).populate('students');
  const marks = await Marks.find({ student: { $in: tutor.students.map(s => s._id) } }).populate('student', 'name rollNumber').sort({ 'student.name': 1, semester: 1 });
  res.json(marks);
};

// Delete marks for a student semester
const deleteMarks = async (req, res) => {
  const { id, semester } = req.params;
  try {
    const deleted = await Marks.findOneAndDelete({ student: id, semester });
    if (!deleted) {
      return res.status(404).json({ message: 'Marks not found' });
    }

    // Recalculate student's overall CGPA
    const remainingMarks = await Marks.find({ student: id });
    let newCgpa = 0;
    if (remainingMarks.length > 0) {
      const totalCgpa = remainingMarks.reduce((sum, mark) => sum + mark.cgpa, 0);
      newCgpa = totalCgpa / remainingMarks.length;
    }

    await Student.findByIdAndUpdate(id, { cgpa: newCgpa });

    res.json({ message: 'Marks deleted successfully', cgpa: newCgpa });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMyStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getStudentMarks,
  updateMarks,
  getStudentAttendance,
  updateAttendance,
  getBatchAnalytics,
  postNote,
  searchStudents,
  getAllStudentMarks,
  deleteMarks,
  getAnnouncements,
};
