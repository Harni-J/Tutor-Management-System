const mongoose = require('mongoose');
const Marks = require('./models/Marks');
const Attendance = require('./models/Attendance');
const Tutor = require('./models/Tutor');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const tutor = await Tutor.findOne({ email: 'basithaparveensit@nec.edu.in' });
    console.log('Tutor:', tutor);
    if (tutor && tutor.students) {
      const marks = await Marks.find({ student: { $in: tutor.students } }).limit(5);
      console.log('Marks count:', marks.length);
      const attendance = await Attendance.find({ student: { $in: tutor.students } }).limit(5);
      console.log('Attendance count:', attendance.length);
    } else {
      console.log('No tutor found or no students');
    }
    process.exit(0);
  })
  .catch(console.error);
