const mongoose = require('mongoose');
const dotenv = require('dotenv');
const HOD = require('./models/HOD');
const Tutor = require('./models/Tutor');
const Student = require('./models/Student');
const Batch = require('./models/Batch');
const Marks = require('./models/Marks');
const Attendance = require('./models/Attendance');
const Announcement = require('./models/Announcement');
const connectDB = require('./config/db');

dotenv.config();
connectDB();



const seedData = async () => {
  try {
    // Wait for connection
    if (mongoose.connection.readyState !== 1) {
      await new Promise((resolve, reject) => {
        mongoose.connection.once('open', resolve);
        mongoose.connection.once('error', reject);
      });
    }
    // Drop the entire database to ensure clean slate
    await mongoose.connection.db.dropDatabase();
    console.log('Database dropped successfully.');

    // Batch data for all batches
    const batchData = [
      {
        rolls: Array.from({ length: 64 }, (_, i) => `252050${(i + 1).toString().padStart(2, '0')}`),
        names: [
          'Aarav Kumar','Priya Natarajan','Aditya Sharma','Sneha Reddy','Rahul Iyer','Kavya Rajan','Arjun Mehta','Diya Pillai','Rohan Patel','Aishwarya Menon',
          'Vivek Narayanan','Nisha Joseph','Sandeep Ramesh','Meera Balaji','Karthik Srinivas','Ananya Krishnan','Vishal Das','Harini Suresh','Manish Verma','Pooja Sekar',
          'Akash Bhat','Divya Chandran','Sanjay Ghosh','Lakshmi Murugan','Rohit Kannan','Swathi Ramesh','Deepak Anand','Revathi Kripa','Abhinav Shetty','Keerthana Devi',
          'Nikhil Raj','Sneha Lakshman','Gaurav Nair','Shalini Baskar','Harini Jegan','Ajay Kumar','Rithika Vasan','Varun Prakash','Nivedha Subramani','Aravind Siva',
          'Janani Mohan','Sriram Dinesh','Lavanya Rajesh','Kiran Reddy','Snehalatha Das','Pranav Keshav','Ishwarya Binu','Abhishek Thomas','Gayathri Shree','Surya Nathan',
          'Meenakshi Devi','Lokesh Nandakumar','Dhivya Arul','Arav Kumar','Keerthi Manohar','Prakash Nithin','Shruthi Ram','Bala Murali','Ramya Vijay','Harish Selvam',
          'Monica Devi','Vijay Krishna','Anjali Joseph','Saravanan Raj'
        ],
        emails: Array.from({ length: 64 }, (_, i) => `252050${(i + 1).toString().padStart(2, '0')}@nec.edu.in`)
      },
      {
        rolls: Array.from({ length: 64 }, (_, i) => `242050${(i + 1).toString().padStart(2, '0')}`),
        names: [
          'DARIKA S','GOKUL M','VIJAY ARVIND M','JEEN.J.ANGEL LEENA','NAVEENKUMAR T','BALA MURUGAN S','ANTO JANISH B','RADHA R','MANASHA K','NITHIYASREE S',
          'ARAVIN DAKHSAN R M S','SNOWLYN GIFTIYA A','SAHANA V','THARUN SAKTHIVEL K','JEYAPIRIYA J','JEEVITHA A M','PANDI DHARSANA A','KASTHURI S','KRITHIKA S','AVANTHIKA N',
          'SIVADARSHINI S','SABARISASTHA V','PRAGATHIJA S','MOHAMEDNAFEES R','MOHAMMED KAIS IBRAHIM','LINGESH SURIYA B','GAYATHRI K','SIVA SANKARI R','VIJAYA LAKSHMI R','THANGAMALAR R',
          'INFANT SHERIN VIBI M','SRI DEVI P','SUDALAI MUTHU T','RAMONA JESSICA P','SHARUMATHI M','HAAMIDH KAJA MOHIDEEN K B','BALASUBRAMANIAN G','MOHAMED IRFAN K','BALA NITHYA M','KAVIYA G',
          'ABINAYA A','MEDAI DHARSHAN G','BALA VIGNESH I','MAYAVATHI E','BALAMURUGAN R','BAVANI R','D R AJITHA','KIRUTHIKA B','VASANTHA KUMAR S','SOWBARNIKA S',
          'AKALYA V','INFHANT JOSEPH T','PON SHAILAJA M','HARIPRIYA V','PRIYADHARSHINI M','AMIT THAKUR','LATHISHRI B','ANAND T','REVATHI M','SUJAN KUMAR G S',
          'SRI HARINI S','DEVIGA G','VIJAY CHOCKALINGAM A','ARAVINDH T','ASHOK KUMAR P','LARANCE FRANCIS B','SHAILESH S'
        ],
        emails: Array.from({ length: 64 }, (_, i) => `242050${(i + 1).toString().padStart(2, '0')}@nec.edu.in`)
      },
      {
        rolls: Array.from({ length: 64 }, (_, i) => `2315${(i + 1).toString().padStart(3, '0')}`),
        names: [
          'ABARNAA SREE N','ABINAYA M','ASWIN KUMARAN M','BARANIDHARAN M','ESAKKI ATHI VISHNU G','GANESH RAM','HARINI A','HARNI J','JANANI J','APSARA K',
          'KANTHASAMY K N','LARDSON JABEZ R','POOJA P','PRASITHA V','RAGURAM S','SHYLAJA M','SUDHAN M','SUJITHA P','SUKANTHA R S','SURYA R',
          'TAMIL SELVAN R S','B UMA NANDHINI','SHYAMALA MARY J','G.MEGHA','BARATH RAJA A','SHRIN FATHIMA T','BARETH S K','VASUNDHARA P S','MOHAMED ISMAIL S','HAJAR NAMEERA S',
          'PACKIAVARSHINI A','SIVASANKARI G','RAJESWARI R S','MADHUMITHA S','PREMA SUNDARI S','YOGESHWARI D','NISMA SUHARA M','SUBHAINDUJA B','DEEPIKA J','SONIYA LINGAM M',
          'PRIYASELVI S','MANICKA VASAGAN I','KAJAMUTHULAKSHMI M','PON GOPI KRISHNAN P','ABI.E','RAMPRIYA R','RANJINI R','R.SIVA RANJINI','GANESH B','PALANI KATHIRVEL P',
          'KESAVAN R','PAVITHRA K','DEVAVIGNESH','NIKITA RANI A','RITHIYA M','NIRMALA R','S SAHAYA ANTHO JENIFER','R THAMIZHARASAN','MALINI A','PRIYADHARSHINI S',
          'SURESH M','S SAKTHI PRIYA','ANUSHA V','DHANUSH KUMAR V'
        ],
        emails: Array.from({ length: 64 }, (_, i) => `2315${(i + 1).toString().padStart(3, '0')}@nec.edu.in`)
      },
      {
        rolls: Array.from({ length: 64 }, (_, i) => `2215${(i + 1).toString().padStart(3, '0')}`),
        names: [
          'SARATHA M','KALAISELVE G','SAMANTHA S','DEEPIGA S','PRASANTH M','SIVASUBRAMANI M','SADHASIVAM M','INFANT DIKSHA J','GURU VELLAPANDI G','JUDITH VISHAL KANTH S R',
          'JINOPHER S','AKALYA K','JUDE IYADURAI I','RAHUL','REXCY MEDONA W','PRATHISHA S','NANDHINI V','JEGATHEESH S','AMAR PON RAM L','AKKASH DALMETHA R',
          'LOGA NARESH N','KEERTHIK V','MANIKANDAN A','KARISHMA P','ADHI LAKSHMI S','VARSHINI RAMITHAA G','GAUTHAM S N','ALEX S','ISHWARYA R','UMA MAKESHWARI M',
          'CELCIAH J','ABINAYA R','SRI GANGA HARINI K','HARI RAJESH B','SHEIK RASEETH ANSAR A','KARTHICKA K','PETCHIAMMAL T','THANGA NAVEEN B','VIGNESH E','PARTHASARATHY M',
          'M MADHUMITHA','VISHWA R','RAJESH M','VASANTHA SUBA S P','AKHIL R','SATISH K','PAVITHRA M','MUTHUKRISHNAN M','AKSHAYA SHREE C','PRIYANKA R R',
          'AKASH VELAN A','NIVETHA K','CHRIS JONES M','GOBIKA S','SUMANRAJ P','AKSHAI A','MAHALAKSHMI P','FATHIMA RASHEEQA K','KAVYA A','SUBHA SHANMUGAA T',
          'MEGA NITHILA S','SARANYA MEENATCHI M','VISHAL GANAPATHY S','MANOJKUMAR B'
        ],
        emails: Array.from({ length: 64 }, (_, i) => `2215${(i + 1).toString().padStart(3, '0')}@nec.edu.in`)
      }
    ];

    // Subjects for each semester (4-year course = 8 semesters)
    const subjectsBySemester = [
      // Semester 1
      [
        { name: 'Technical English', code: '23SH14C' },
        { name: 'Engineering Physics', code: '23SH15C' },
        { name: 'Problem Solving Technique', code: '23IT11C' },
        { name: 'Engineering Chemistry', code: '23IT16C' },
        { name: 'Introduction to Engineering', code: '25SH13C' },
        { name: 'Heritage of Tamil', code: '25SH11C' },
        { name: 'Mathematical Foundation for Engineers', code: '23SH12C' },
        { name: 'Engineering Graphics', code: '23ME11C' },
      ],
      // Semester 2
      [
        { name: 'Discrete Mathematics', code: '23IT21C' },
        { name: 'Semiconductor Physics and Digital Electronics', code: '25IT21C' },
        { name: 'Tamil and Technology', code: '23SH21C' },
        { name: 'Professional Ethics and Human Values', code: '23IT60C' },
        { name: 'Design Thinking', code: '23SH60C' },
        { name: 'OOPS', code: '23IT52C' },
      ],
      // Semester 3
      [
        { name: 'Software Engineering', code: '23IT31C' },
        { name: 'Data Structures', code: '23IT32C' },
        { name: 'Computer Organization and Architecture', code: '23IT33C' },
        { name: 'Operating System', code: '23IT34C' },
        { name: 'Constitution of India', code: '23MC01C' },
        { name: 'Computer Networks', code: '23IT35C' },
        { name: 'Probability and Statistics', code: '23IT38C' },
        { name: 'Data Structures Laboratory', code: '23IT36C' },
        { name: 'Linux System Administration', code: '23IT37C' },
        { name: 'Intellectual Property Rights Study', code: '23GN03C' },
      ],
      // Semester 4
      [
        { name: 'Java for Developers', code: '23IT41C' },
        { name: 'Business Process Modelling', code: '23IT42C' },
        { name: 'Design and Analysis of Algorithm', code: '23IT44C' },
        { name: 'Aptitude Excellence', code: '23GN043' },
        { name: 'System Signals', code: '23IT42C' },
        { name: 'Database Management System', code: '23IT45C' },
        { name: 'System Modelling Project', code: '23IT47C' },
        { name: 'Linear Structures and Transformations', code: '23SH02E' },
        { name: 'Environmental Science and Engineering', code: '23MC02C' },
      ],
      // Semester 5
      [
        { name: 'Web Framework using Python', code: '23CS11E' },
        { name: 'No SQL Databases', code: '23CS12E' },
        { name: 'Project Management and Finance', code: '23GN06C' },
        { name: 'Climate Change Adaptation Mitigation and Management', code: '23CE16E' },
        { name: 'Artificial Intelligence', code: '23IT52C' },
        { name: 'Modern Web Technology', code: '23CS54C' },
        { name: 'Simulation using Model Tools', code: '23IT56C' },
        { name: 'Cryptography and Network Security', code: '23IT59C' },
      ],
      // Semester 6
      [
        { name: 'Internet of Things (IoT)', code: '23IT80C' },
        { name: 'Cloud Computing', code: '23IT78C' },
        { name: 'Data Analytics', code: '23IT92C' },
        { name: 'Internet of Things Laboratory', code: '23IT84C' },
        { name: 'Cloud Computing Laboratory', code: '23IT89C' },
        { name: 'Product Development Laboratory', code: '23IT98C' },
      ],
      // Semester 7
      [
        { name: 'Data Visualization', code: '23IT99C' },
        { name: 'Data Engineering', code: '23IT97C' },
        { name: 'AI Tools for NLP', code: '23IT60C' },
        { name: 'Blockchain Technology', code: '23IT69C' },
        { name: 'Digital Forensics', code: '23IT00C' },
      ],
      // Semester 8
      [
        { name: 'Project 1', code: 'PRJ801' },
        { name: 'Project 2', code: 'PRJ802' },
      ],
    ];

    // Create HOD
    const hod = await HOD.create({
      name: 'Dr. KGS',
      email: 'hodit@nec.edu.in',
      password: 'hod123',
      department: 'IT',
    });

    console.log('HOD created: hodit@nec.edu.in / hod123');

    // Create Batches
    const batches = await Batch.insertMany([
      { name: 'IT 2025-2029', yearStart: 2025, yearEnd: 2029 },
      { name: 'IT 2024-2028', yearStart: 2024, yearEnd: 2028 },
      { name: 'IT 2023-2027', yearStart: 2023, yearEnd: 2027 },
      { name: 'IT 2022-2026', yearStart: 2022, yearEnd: 2026 },
    ]);

    // Tutor names for each batch (4 tutors per batch)
    const tutorNames = [
      ['basitha parveen', 'ganapathy', 'chithirai', 'jeba'],
      ['beno', 'suguna', 'gowthami', 'anitha'],
      ['rajagopal', 'akila', 'ajitha', 'chidambaram'],
      ['mani megalai', 'malathi', 'santhi', 'manimaran']
    ];

    // Custom tutor emails for each batch (4 tutors per batch)
    const tutorEmails = [
      ['basithaparveensit@nec.edu.in', 'ganapathyit@nec.edu.in', 'chithiraiit@nec.edu.in', 'jebait@nec.edu.in'],
      ['benoit@nec.edu.in', 'sugunait@nec.edu.in', 'gowthamiit@nec.edu.in', 'anithait@nec.edu.in'],
      ['rajagopalit@nec.edu.in', 'akilait@nec.edu.in', 'ajithait@nec.edu.in', 'chidambaramit@nec.edu.in'],
      ['manimegalaiit@nec.edu.in', 'malathiit@nec.edu.in', 'santhiit@nec.edu.in', 'manimaranit@nec.edu.in']
    ];

    const tutors = [];
    const students = [];

    // Create Tutors and Students for each batch
    for (let batchIndex = 0; batchIndex < batches.length; batchIndex++) {
      const batch = batches[batchIndex];
      const batchTutors = [];
      const batchDataItem = batchData[batchIndex];

      // Create 4 tutors per batch
      for (let tutorIndex = 0; tutorIndex < 4; tutorIndex++) {
        const tutorEmail = tutorEmails[batchIndex][tutorIndex];
        const tutor = await Tutor.create({
          name: tutorNames[batchIndex][tutorIndex],
          email: tutorEmail,
          password: 'tutor123',
          batch: batch._id,
          students: [],
        });
        batchTutors.push(tutor);
        tutors.push(tutor);
        console.log(`Tutor created: ${tutorEmail} / tutor123`);
      }

      // Create 64 students per batch, assigned to 4 tutors (16 per tutor)
      for (let studentIndex = 0; studentIndex < 64; studentIndex++) {
        const tutorIndex = studentIndex % 4;
        const tutor = batchTutors[tutorIndex];
        const rollNumber = batchDataItem.rolls[studentIndex];
        const customName = batchDataItem.names[studentIndex];
        const customEmail = batchDataItem.emails[studentIndex];

        const yearOfStudy = batchIndex + 1; // Batch 0: Year 1, Batch 1: Year 2, etc.
        const parentGuardian = ''; // Will be updated by student
        const gender = '';
        const emergencyContact = '';
        const bloodGroup = '';
        const hostellerDayScholar = '';
        const religion = '';
        const nationality = '';
        const dateOfBirth = null;

        const student = await Student.create({
          name: customName,
          rollNumber: rollNumber,
          email: customEmail,
          password: 'student123',
          batch: batch._id,
          tutor: tutor._id,
          cgpa: 8.5,
          fatherName: '',
          motherName: '',
          age: null,
          address: '',
          phone: '',
          yearOfStudy: yearOfStudy,
          parentGuardian: parentGuardian,
          gender: gender,
          emergencyContact: emergencyContact,
          bloodGroup: bloodGroup,
          hostellerDayScholar: hostellerDayScholar,
          religion: religion,
          nationality: nationality,
          dateOfBirth: dateOfBirth,
          emailVerified: true,
        });

        students.push(student);
        console.log(`Student created: ${customEmail} / student123 (Roll: ${rollNumber})`);
      }

      // Update tutors with their students
      for (let tutorIndex = 0; tutorIndex < 4; tutorIndex++) {
        const tutorStudents = students.filter(s => s.tutor.equals(batchTutors[tutorIndex]._id)).map(s => s._id);
        await Tutor.findByIdAndUpdate(batchTutors[tutorIndex]._id, { students: tutorStudents });
      }
    }

    // Create Marks and Attendance for all students
    for (let i = 0; i < students.length; i++) {
      const student = students[i];
      const batch = batches.find(b => b._id.equals(student.batch));
      const batchIndex = batches.findIndex(b => b._id.equals(student.batch));
      let numSemesters;
      if (batchIndex === 0) numSemesters = 2;
      else if (batchIndex === 1) numSemesters = 4;
      else if (batchIndex === 2) numSemesters = 6;
      else numSemesters = 8;
      const semesterCGPAs = [];

      // Create marks for all 8 semesters (4-year course)
      for (let semester = 1; semester <= 8; semester++) {
        const selectedSubjects = subjectsBySemester[semester - 1];
        const semesterSubjects = selectedSubjects.map(subject => {
          const pta1 = Math.floor(Math.random() * 61) + 40; // 40-100
          const iat1 = Math.floor(Math.random() * 61) + 40;
          const pta2 = Math.floor(Math.random() * 61) + 40;
          const iat2 = Math.floor(Math.random() * 61) + 40;
          const marks = Math.round((pta1 + iat1 + pta2 + iat2) / 4); // average out of 100
          let grade = '';
          if (marks >= 90) grade = 'O';
          else if (marks >= 80) grade = 'A+';
          else if (marks >= 70) grade = 'A';
          else if (marks >= 60) grade = 'B+';
          else if (marks >= 50) grade = 'B';
          else grade = 'U';
          return {
            name: subject.name,
            code: subject.code,
            pta1,
            iat1,
            pta2,
            iat2,
            marks,
            grade
          };
        });

        const totalMarks = semesterSubjects.reduce((sum, subj) => sum + subj.marks, 0);
        const cgpa = (totalMarks / semesterSubjects.length / 10).toFixed(2); // Assuming 100 scale to 10
        semesterCGPAs.push(parseFloat(cgpa));

        await Marks.create({
          student: student._id,
          semester: semester,
          subjects: semesterSubjects,
          cgpa: parseFloat(cgpa),
        });

        // Create attendance for the semester
        const subjectAttendance = selectedSubjects.map(subject => {
          const isLab = subject.name.toLowerCase().includes('laboratory');
          const totalClasses = isLab ? 30 : 60;
          const attendedClasses = isLab ? Math.floor(Math.random() * 6) + 25 : Math.floor(Math.random() * 16) + 45; // Labs: 25-30, Theory: 45-60
          const attendancePercentage = ((attendedClasses / totalClasses) * 100).toFixed(2);
          return {
            subjectName: subject.name,
            subjectCode: subject.code,
            totalClasses,
            attendedClasses,
            attendancePercentage: parseFloat(attendancePercentage)
          };
        });

        const totalAttended = subjectAttendance.reduce((sum, subj) => sum + subj.attendedClasses, 0);
        const totalClasses = subjectAttendance.reduce((sum, subj) => sum + subj.totalClasses, 0);
        const totalAttendancePercentage = ((totalAttended / totalClasses) * 100).toFixed(2);

        await Attendance.create({
          student: student._id,
          semester: semester,
          subjectAttendance: subjectAttendance,
          totalAttendancePercentage: parseFloat(totalAttendancePercentage),
        });
      }

      // Calculate overall CGPA with varied values like 6, 7, 8.9, 6.1, 7.9
      const overallCGPA = (Math.random() * 3 + 6).toFixed(1);
      await Student.findByIdAndUpdate(student._id, { cgpa: parseFloat(overallCGPA) });
    }

    // Create sample announcements
    await Announcement.insertMany([
      {
        title: 'Welcome to College Management System',
        message: 'Welcome to the new academic year. Please check your profiles and update information.',
        postedBy: hod.name,
        batches: [], // All batches
        date: new Date(),
      },
      {
        title: 'Semester 1 Results Published',
        message: 'Semester 1 examination results have been published. Check your marks in the student dashboard.',
        postedBy: tutors[0].name,
        batches: [batches[0]._id],
        date: new Date(),
      },
      {
        title: 'Tutor Meeting Scheduled',
        message: 'All tutors are requested to attend the meeting on Friday at 3 PM.',
        postedBy: hod.name,
        batches: [],
        date: new Date(),
      },
    ]);
    
    // Create Marks and Attendance for Tutors (8 semesters for consistency)
    for (let i = 0; i < tutors.length; i++) {
      const tutor = tutors[i];
      for (let semester = 1; semester <= 8; semester++) {
        const tutorSubjects = [
          { name: 'Teaching Methodology', code: 'TM101', marks: 90, grade: 'A' },
          { name: 'Curriculum Development', code: 'CD102', marks: 90, grade: 'A' },
        ];
        const totalMarks = tutorSubjects.reduce((sum, subj) => sum + subj.marks, 0);
        const cgpa = (totalMarks / tutorSubjects.length / 10).toFixed(2);
        await Marks.create({
          student: tutor._id,
          semester: semester,
          subjects: tutorSubjects,
          cgpa: parseFloat(cgpa),
        });
        const tutorAttendance = tutorSubjects.map(subject => ({
          subjectName: subject.name,
          subjectCode: subject.code,
          totalClasses: 30,
          attendedClasses: 28.5, // 95% of 30
          attendancePercentage: 95,
        }));
        const totalAttendancePercentage = tutorAttendance.reduce((sum, subj) => sum + subj.attendancePercentage, 0) / tutorAttendance.length;
        await Attendance.create({
          student: tutor._id,
          semester: semester,
          subjectAttendance: tutorAttendance,
          totalAttendancePercentage: parseFloat(totalAttendancePercentage.toFixed(2)),
        });
      }
    }

    console.log('\n=== SUMMARY ===');
    console.log(`HOD: 1 (hodit@nec.edu.in / hod123)`);
    console.log(`Tutors: ${tutors.length} (custom emails @nec.edu.in / tutor123)`);
    console.log(`Students: ${students.length} (roll@nec.edu.in / student123)`);
    console.log(`Batches: ${batches.length}`);
    console.log('Sample data seeded successfully!');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

if (require.main === module) {
  seedData().then(() => {
    process.exit(0);
  }).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = { seedData };
