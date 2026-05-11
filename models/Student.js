const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNumber: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fatherName: { type: String },
  motherName: { type: String },
  age: { type: Number },
  address: { type: String },
  phone: { type: String },
  profilePicture: { type: String }, // URL or path
  yearOfStudy: { type: Number },
  parentGuardian: { type: String },
  gender: { type: String },
  emergencyContact: { type: String },
  bloodGroup: { type: String },
  hostellerDayScholar: { type: String },
  religion: { type: String },
  nationality: { type: String },
  dateOfBirth: { type: Date },
  batch: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true },
  tutor: { type: mongoose.Schema.Types.ObjectId, ref: 'Tutor', required: true },
  cgpa: { type: Number, default: 0 },
  activities: { type: Object, default: {} }, // Store activities per semester
}, { timestamps: true });

studentSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

studentSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Student', studentSchema);
