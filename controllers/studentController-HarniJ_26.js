const Student = require('../models/Student');
const Marks = require('../models/Marks');
const Attendance = require('../models/Attendance');
const Announcement = require('../models/Announcement');

// Get student profile
const getProfile = async (req, res) => {
  const student = await Student.findById(req.user.id).populate('batch tutor');
  res.json(student);
};

// Update student profile (only personal details)
const updateProfile = async (req, res) => {
  const { name, fatherName, motherName, age, address, phone, profilePicture } = req.body;
  const student = await Student.findByIdAndUpdate(
    req.user.id,
    { name, fatherName, motherName, age, address, phone, profilePicture },
    { new: true }
  );
  res.json(student);
};

// Get marks by semester
const getMarks = async (req, res) => {
  const { semester } = req.query;
  const marks = semester
    ? await Marks.findOne({ student: req.user.id, semester })
    : await Marks.find({ student: req.user.id }).sort({ semester: 1 });
  res.json(marks);
};

// Get attendance by semester
const getAttendance = async (req, res) => {
  const { semester } = req.query;
  const attendance = semester
    ? await Attendance.findOne({ student: req.user.id, semester })
    : await Attendance.find({ student: req.user.id }).sort({ semester: 1 });
  res.json(attendance);
};

// Get CGPA
const getCgpa = async (req, res) => {
  const student = await Student.findById(req.user.id);
  res.json({ cgpa: student.cgpa });
};

// Get announcements for student's batch
const getAnnouncements = async (req, res) => {
  const student = await Student.findById(req.user.id);
  const announcements = await Announcement.find({
    $and: [
      { $or: [{ batch: student.batch }, { batch: null }] },
      { target: { $in: ['all', 'student'] } },
    ],
  }).sort({ date: -1 });
  res.json(announcements);
};

module.exports = {
  getProfile,
  updateProfile,
  getMarks,
  getAttendance,
  getCgpa,
  getAnnouncements,
};
