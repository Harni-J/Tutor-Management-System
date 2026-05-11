const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Student = require('./models/Student');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const verifyData = async () => {
  try {
    // Wait for connection
    if (mongoose.connection.readyState !== 1) {
      await new Promise((resolve, reject) => {
        mongoose.connection.once('open', resolve);
        mongoose.connection.once('error', reject);
      });
    }

    // Count students
    const studentCount = await Student.countDocuments();
    console.log(`Total Students: ${studentCount}`);

    // Sample 5 students and check CGPA
    const students = await Student.find().limit(5);
    console.log('Sample Student CGPAs:');
    students.forEach(student => {
      console.log(`${student.name}: ${student.cgpa}`);
    });

    // Check if CGPA is between 6 and 9
    const allStudents = await Student.find({}, 'cgpa');
    const cgpas = allStudents.map(s => s.cgpa);
    const minCGPA = Math.min(...cgpas);
    const maxCGPA = Math.max(...cgpas);
    console.log(`CGPA Range: ${minCGPA} - ${maxCGPA}`);

    // Check marks for one student
    const Marks = require('./models/Marks');
    const marks = await Marks.findOne({ semester: 1 }).populate('student');
    if (marks) {
      console.log('Sample Marks for Semester 1:');
      marks.subjects.forEach(sub => {
        console.log(`${sub.name}: PTA1=${sub.pta1}, IAT1=${sub.iat1}, PTA2=${sub.pta2}, IAT2=${sub.iat2}, Marks=${sub.marks}`);
      });
    }

    process.exit(0);
  } catch (error) {
    console.error('Error verifying data:', error);
    process.exit(1);
  }
};

verifyData();
