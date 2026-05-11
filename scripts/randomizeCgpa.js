const dotenv = require('dotenv');
const connectDB = require('../config/db');
const Student = require('../models/Student');

dotenv.config();

function randomCgpa(min = 5.0, max = 10.0) {
  const val = Math.random() * (max - min) + min;
  return Math.round(val * 100) / 100; // two decimals
}

const run = async () => {
  try {
    await connectDB();
    const students = await Student.find({});
    console.log(`Found ${students.length} students`);
    let updated = 0;
    for (const s of students) {
      const cgpa = randomCgpa();
      s.cgpa = cgpa;
      await s.save();
      updated++;
      if (updated % 20 === 0) console.log(`Updated ${updated} students...`);
    }
    console.log(`Completed. Updated ${updated} students.`);
    process.exit(0);
  } catch (err) {
    console.error('Error randomizing CGPA:', err);
    process.exit(1);
  }
};

run();
