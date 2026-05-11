const mongoose = require('mongoose');
require('dotenv').config();

const Tutor = require('../models/Tutor');
const Batch = require('../models/Batch');
const connectDB = require('../config/db');

const run = async () => {
  try {
    await connectDB();

    const batchNames = [
      { name: '2025-2029', yearStart: 2025, yearEnd: 2029 },
      { name: '2024-2028', yearStart: 2024, yearEnd: 2028 },
      { name: '2023-2027', yearStart: 2023, yearEnd: 2027 },
      { name: '2022-2026', yearStart: 2022, yearEnd: 2026 },
    ];

    // Ensure batches exist
    const batches = [];
    for (const b of batchNames) {
      let batch = await Batch.findOne({ name: b.name });
      if (!batch) {
        batch = await Batch.create({ name: b.name, yearStart: b.yearStart, yearEnd: b.yearEnd });
        console.log('Created batch', batch.name);
      }
      batches.push(batch);
    }

    // Get tutors in a deterministic order (by createdAt)
    const tutors = await Tutor.find().sort({ createdAt: 1 });
    console.log(`Found ${tutors.length} tutors`);

    // Assign tutors in groups of 4 to the batches in order
    for (let i = 0; i < tutors.length; i++) {
      const tutor = tutors[i];
      const batchIndex = Math.floor(i / 4);
      const targetBatch = batches[batchIndex] || batches[batches.length - 1];

      tutor.batch = targetBatch._id;
      await tutor.save();

      // add tutor to batch.tutors array if not present
      if (!targetBatch.tutors.includes(tutor._id)) {
        targetBatch.tutors.push(tutor._id);
        await targetBatch.save();
      }
      console.log(`Assigned tutor ${tutor.name} to batch ${targetBatch.name}`);
    }

    console.log('Done assigning tutors to batches');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
