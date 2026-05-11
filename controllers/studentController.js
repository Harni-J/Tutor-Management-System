const Student = require('../models/Student');
const Marks = require('../models/Marks');
const Attendance = require('../models/Attendance');
const Announcement = require('../models/Announcement');

// Get student profile
const getProfile = async (req, res) => {
  try {
    const { studentId } = req.query;
    const id = studentId || req.user.id;

    const student = await Student.findById(id).populate('batch tutor');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    console.error('Error fetching student profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get student activities
const getActivities = async (req, res) => {
  try {
    const { studentId } = req.query;
    const id = studentId || req.user.id;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ activities: student.activities || [] });
  } catch (error) {
    console.error('Error fetching student activities:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update student activities
const updateActivities = async (req, res) => {
  const { activities } = req.body;
  const student = await Student.findByIdAndUpdate(
    req.user.id,
    { activities },
    { new: true }
  );
  res.json({ activities: student.activities });
};

// Update student profile (only personal details)
const updateProfile = async (req, res) => {
  const {
    name,
    fatherName,
    motherName,
    age,
    address,
    phone,
    profilePicture,
    yearOfStudy,
    parentGuardian,
    gender,
    emergencyContact,
    bloodGroup,
    hostellerDayScholar,
    religion,
    nationality,
    dateOfBirth
  } = req.body;
  const student = await Student.findByIdAndUpdate(
    req.user.id,
    {
      name,
      fatherName,
      motherName,
      age,
      address,
      phone,
      profilePicture,
      yearOfStudy,
      parentGuardian,
      gender,
      emergencyContact,
      bloodGroup,
      hostellerDayScholar,
      religion,
      nationality,
      dateOfBirth
    },
    { new: true }
  );
  res.json(student);
};

// Get marks by semester
const getMarks = async (req, res) => {
  try {
    const { semester, studentId } = req.query;
    const id = studentId || req.user.id;

    const marks = semester
      ? await Marks.findOne({ student: id, semester: parseInt(semester) })
      : await Marks.find({ student: id }).sort({ semester: 1 });

    res.json(marks || []);
  } catch (error) {
    console.error('Error fetching student marks:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update marks by semester
const updateMarks = async (req, res) => {
  const { semester, subjects } = req.body;
  // Calculate CGPA from subjects (simple average for now, adjust as needed)
  const totalMarks = subjects.reduce((sum, subject) => sum + (parseFloat(subject.marks) || 0), 0);
  const cgpa = subjects.length > 0 ? (totalMarks / subjects.length / 10).toFixed(2) : 0; // Assuming marks out of 100, CGPA out of 10
  const marks = await Marks.findOneAndUpdate(
    { student: req.user.id, semester },
    { subjects, cgpa },
    { new: true, upsert: true }
  );
  res.json(marks);
};

// Get attendance by semester
const getAttendance = async (req, res) => {
  try {
    const { semester, studentId } = req.query;
    const id = studentId || req.user.id;

    const attendance = semester
      ? await Attendance.findOne({ student: id, semester: parseInt(semester) })
      : await Attendance.find({ student: id }).sort({ semester: 1 });

    // Set totalClasses based on subject name (always override to ensure correct values)
    const setTotalClasses = (att) => {
      if (att && att.subjectAttendance) {
        att.subjectAttendance.forEach(sub => {
          sub.totalClasses = sub.subjectName.toLowerCase().includes('laboratory') ? 120 : 270;
        });
      }
    };

    if (Array.isArray(attendance)) {
      attendance.forEach(att => setTotalClasses(att));
    } else if (attendance) {
      setTotalClasses(attendance);
    }

    res.json(attendance || []);
  } catch (error) {
    console.error('Error fetching student attendance:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update attendance by semester
const updateAttendance = async (req, res) => {
  const { semester, subjectAttendance } = req.body;
  // Calculate attendedClasses from attendancePercentage if provided
  const updatedSubjectAttendance = subjectAttendance.map(subject => {
    if (subject.attendancePercentage !== undefined) {
      const attendedClasses = Math.round((subject.attendancePercentage / 100) * subject.totalClasses);
      return { ...subject, attendedClasses };
    }
    return subject;
  });
  // Calculate total attendance percentage
  const totalAttended = updatedSubjectAttendance.reduce((sum, subject) => sum + subject.attendedClasses, 0);
  const totalClasses = updatedSubjectAttendance.reduce((sum, subject) => sum + subject.totalClasses, 0);
  const totalAttendancePercentage = totalClasses > 0 ? parseFloat(((totalAttended / totalClasses) * 100).toFixed(2)) : 0;
  const attendance = await Attendance.findOneAndUpdate(
    { student: req.user.id, semester },
    { subjectAttendance: updatedSubjectAttendance, totalAttendancePercentage },
    { new: true, upsert: true }
  );
  res.json(attendance);
};

// Get CGPA
const getCgpa = async (req, res) => {
  try {
    const { studentId } = req.query;
    const id = studentId || req.user.id;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ cgpa: student.cgpa });
  } catch (error) {
    console.error('Error fetching student CGPA:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update CGPA
const updateCgpa = async (req, res) => {
  const { cgpa } = req.body;
  const student = await Student.findByIdAndUpdate(
    req.user.id,
    { cgpa },
    { new: true }
  );
  res.json({ cgpa: student.cgpa });
};

// Get announcements for student's batch
const getAnnouncements = async (req, res) => {
  const student = await Student.findById(req.user.id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  const announcements = await Announcement.find({
    $or: [
      { batches: { $size: 0 } }, // all batches
      { batches: student.batch },
      { tutors: { $size: 0 } }, // all tutors
      { tutors: student.tutor }
    ],
  }).sort({ date: -1 });
  res.json(announcements);
};

module.exports = {
  getProfile,
  updateProfile,
  getActivities,
  updateActivities,
  getMarks,
  updateMarks,
  getAttendance,
  updateAttendance,
  getCgpa,
  updateCgpa,
  getAnnouncements,
};
