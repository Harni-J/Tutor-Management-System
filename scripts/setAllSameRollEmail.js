const dotenv = require('dotenv');
const connectDB = require('../config/db');
const mongoose = require('mongoose');
const Student = require('../models/Student');

dotenv.config();

const run = async () => {
  try {
    await connectDB();
    console.warn('WARNING: This will set ALL students rollNumber and email to the same value. This is destructive.');

    // Attempt to drop unique indexes on email and rollNumber if they exist
    try {
      await Student.collection.dropIndex('email_1');
      console.log('Dropped index email_1');
    } catch (e) {
      // ignore
    }
    try {
      await Student.collection.dropIndex('rollNumber_1');
      console.log('Dropped index rollNumber_1');
    } catch (e) {
      // ignore
    }

    const fixedRoll = '2315008';
    const fixedEmail = '2315008@nec.edu.in';

    const res = await Student.updateMany({}, { $set: { rollNumber: fixedRoll, email: fixedEmail } });
    console.log(`Matched ${res.matchedCount}, Modified ${res.modifiedCount}`);
    process.exit(0);
  } catch (err) {
    console.error('Error setting all roll/emails:', err);
    process.exit(1);
  }
};

run();
