const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // e.g. "2023-2027"
  yearStart: { type: Number, required: true },
  yearEnd: { type: Number, required: true },
  tutors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tutor' }],
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
}, { timestamps: true });

module.exports = mongoose.model('Batch', batchSchema);
