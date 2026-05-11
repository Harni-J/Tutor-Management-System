const dotenv = require('dotenv');
const connectDB = require('../config/db');
const Student = require('../models/Student');

dotenv.config();

const pattern = [7, 8, 9, 10];

const run = async () => {
  try {
    await connectDB();
    // Fetch all students in a deterministic order (by rollNumber then _id)
    const students = await Student.find({}).sort({ rollNumber: 1, _id: 1 });
    console.log(`Found ${students.length} students`);

    let updated = 0;
    for (let i = 0; i < students.length; i++) {
      const s = students[i];
      const newCgpa = pattern[i % pattern.length];
      if (s.cgpa === newCgpa) continue;
      s.cgpa = newCgpa;
      await s.save();
      updated++;
      if (updated % 50 === 0) console.log(`Updated ${updated} students...`);
    }

    console.log(`Completed. Updated ${updated} students.`);
    process.exit(0);
  } catch (err) {
    console.error('Error setting CGPA pattern:', err);
    process.exit(1);
  }
};

run();
