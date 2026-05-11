const dotenv = require('dotenv');
const connectDB = require('../config/db');
const Student = require('../models/Student');

dotenv.config();

const run = async () => {
  try {
    await connectDB();
    // Find students with roll numbers like 23IT001, 23IT002, ...
    const students = await Student.find({ rollNumber: { $regex: /^23IT\d{3}$/i } });
    console.log(`Found ${students.length} students matching /^23IT\\d{3}$/i`);

    let updated = 0;
    for (const s of students) {
      const match = s.rollNumber.match(/(\d{3})$/);
      if (!match) continue;
      const suffix = match[1]; // e.g. '001'
      const newRoll = `2315${suffix}`; // e.g. '2315001'

      if (s.rollNumber === newRoll) {
        console.log(`Skipping (already): ${s.rollNumber} for student ${s.email}`);
        continue;
      }

      // Check uniqueness
      const exists = await Student.findOne({ rollNumber: newRoll });
      if (exists) {
        console.warn(`Conflict: target roll ${newRoll} already exists (student ${exists.email}). Skipping ${s.email}`);
        continue;
      }

  const oldEmail = s.email;
  s.rollNumber = newRoll;
  // update email to newRoll@nec.edu.in for students
  const newEmail = `${newRoll}@nec.edu.in`;
  s.email = newEmail;
  await s.save();
  console.log(`Updated ${oldEmail}: ${match[0]} -> ${newRoll}, email -> ${newEmail}`);
      updated++;
    }

    console.log(`Completed. Updated ${updated} documents.`);
    process.exit(0);
  } catch (err) {
    console.error('Error updating roll numbers:', err);
    process.exit(1);
  }
};

run();
