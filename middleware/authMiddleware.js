const jwt = require('jsonwebtoken');
const HOD = require('../models/HOD');
const Tutor = require('../models/Tutor');
const Student = require('../models/Student');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

const hodOnly = async (req, res, next) => {
  if (req.user.role === 'hod') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied, HOD only' });
  }
};

const tutorOnly = async (req, res, next) => {
  if (req.user.role === 'tutor') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied, Tutor only' });
  }
};

const studentOnly = async (req, res, next) => {
  if (req.user.role === 'student') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied, Student only' });
  }
};

const studentHodAndTutor = async (req, res, next) => {
  if (req.user.role === 'student' || req.user.role === 'hod' || req.user.role === 'tutor') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied, Students and HOD only' });
  }
};

module.exports = { protect, hodOnly, tutorOnly, studentOnly, studentHodAndTutor };
