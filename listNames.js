const mongoose = require('mongoose');
const Tutor = require('./models/Tutor');
const Student = require('./models/Student');
const connectDB = require('./config/db');

connectDB();

const listNames = async () => {
  try {
    const tutors = await Tutor.find({}).select('name');
    const students = await Student.find({}).select('name');

    console.log('Tutors:');
    tutors.forEach(tutor => console.log(tutor.name));

    console.log('\nStudents:');
    students.forEach(student => console.log(student.name));

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

listNames();
