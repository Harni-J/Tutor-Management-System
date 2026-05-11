const mongoose = require('mongoose');
require('dotenv').config();

const Tutor = require('../models/Tutor');
const Student = require('../models/Student');
const Batch = require('../models/Batch');
const connectDB = require('../config/db');

const run = async () => {
  try {
    await connectDB();

    const namesToRemove = ['IT 2025-2029', 'IT 2024-2028', 'IT 2023-2027', 'IT 2022-2026'];
    const batches = await Batch.find({ name: { $in: namesToRemove } });
    if (batches.length === 0) {
      console.log('No matching batches found');
      process.exit(0);
    }

    const batchIds = batches.map(b => b._id);

    // Unset batch from tutors and students
    const tutorRes = await Tutor.updateMany({ batch: { $in: batchIds } }, { $unset: { batch: '' } });
    const studentRes = await Student.updateMany({ batch: { $in: batchIds } }, { $unset: { batch: '' } });
    console.log(`Cleared batch field from tutors: ${tutorRes.modifiedCount}, students: ${studentRes.modifiedCount}`);

    // Delete batches
    const deleteRes = await Batch.deleteMany({ _id: { $in: batchIds } });
    console.log(`Deleted ${deleteRes.deletedCount} batches`);

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
