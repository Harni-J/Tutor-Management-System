const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  semester: { type: Number, required: true },
  subjectAttendance: [{
    subjectCode: { type: String, required: true },
    subjectName: { type: String, required: true },
    totalClasses: { type: Number, required: true },
    attendedClasses: { type: Number, required: true },
  }],
  totalAttendancePercentage: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
