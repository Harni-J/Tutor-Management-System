const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  code: { type: String, required: true },
  name: { type: String, required: true },
  pta1: { type: Number, default: 0 },
  iat1: { type: Number, default: 0 },
  pta2: { type: Number, default: 0 },
  iat2: { type: Number, default: 0 },
  marks: { type: Number, required: true },
  grade: { type: String, default: '' },
});

const marksSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  semester: { type: Number, required: true },
  subjects: [subjectSchema],
  cgpa: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Marks', marksSchema);
