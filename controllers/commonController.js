const jwt = require('jsonwebtoken');
const HOD = require('../models/HOD');
const Tutor = require('../models/Tutor');
const Student = require('../models/Student');

// Generate JWT
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Login for HOD
const loginHOD = async (req, res) => {
  const { email, password } = req.body;
  const hod = await HOD.findOne({ email });
  if (hod && (await hod.matchPassword(password))) {
    res.json({
      _id: hod._id,
      name: hod.name,
      email: hod.email,
      role: 'hod',
      token: generateToken(hod._id, 'hod'),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

// Login for Tutor
const loginTutor = async (req, res) => {
  const { email, password } = req.body;
  const tutor = await Tutor.findOne({ email }).populate('batch');
  if (tutor && (await tutor.matchPassword(password))) {
    res.json({
      _id: tutor._id,
      name: tutor.name,
      email: tutor.email,
      role: 'tutor',
      batch: tutor.batch,
      token: generateToken(tutor._id, 'tutor'),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

// Login for Student
const loginStudent = async (req, res) => {
  const { email, password } = req.body;
  const student = await Student.findOne({ email }).populate('batch tutor');
  if (student && (await student.matchPassword(password))) {
    res.json({
      _id: student._id,
      name: student.name,
      email: student.email,
      rollNumber: student.rollNumber,
      role: 'student',
      batch: student.batch,
      tutor: student.tutor,
      token: generateToken(student._id, 'student'),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

module.exports = { loginHOD, loginTutor, loginStudent };
