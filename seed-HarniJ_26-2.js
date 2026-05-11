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
    // Clear existing data
    await HOD.deleteMany();
    await Tutor.deleteMany();
    await Student.deleteMany();
    await Batch.deleteMany();
    await Marks.deleteMany();
    await Attendance.deleteMany();
    await Announcement.deleteMany();

    // Custom student names for batch 0 (students 1-64)
    const customStudentNamesBatch0 = [
      'Aarav',
      'Priya',
      'Aditya',
      'Sneha Rajan',
      'Rahul Iyer',
      'Kavya Menon',
      'Arjun Mehta',
      'Diya Pillai',
      'Rohan Patel',
      'Aishwarya Nair',
      'Vivek Narayanan',
      'Nisha Joseph',
      'Sandeep Ramesh',
      'Meera Balaji',
      'Karthik Srinivas',
      'Ananya Krishnan',
      'Vishal Das',
      'Harini Suresh',
      'Manish Verma',
      'Pooja',
      'Akash',
      'Divya ',
      'Sanjay',
      'Lakshmi Murugan',
      'Rohit Kannan',
      'Swathi Ramesh',
      'Deepak Anand',
      'Revathi Kripa',
      'Abhinav Shetty',
      'Keerthana Devi',
      'Nikhil Raj',
      'Sneha Lakshman',
      'Gaurav Nair',
      'Shalini Baskar',
      'Harini Jegan',
      'Ajay Kumar',
      'Rithika Vasan',
      'Varun Prakash',
      'Nivedha Subramani',
      'Aravind Siva',
      'Janani Mohan',
      'Sriram Dinesh',
      'Lavanya Rajesh',
      'Kiran Reddy',
      'Snehalatha Das',
      'Pranav Keshav',
      'Ishwarya Binu',
      'Abhishek Thomas',
      'Gayathri Shree',
      'Surya Nathan',
      'Meenakshi Devi',
      'Lokesh Nandakumar',
      'Dhivya Arul',
      'Arav Kumar',
      'Keerthi Manohar',
      'Prakash Nithin',
      'Shruthi Ram',
      'Bala Murali',
      'Ramya Vijay',
      'Harish Selvam',
      'Monica Devi',
      'Vijay Krishna',
      'Anjali Joseph',
      'Saravanan Raj',
    ];

    // Custom student emails for batch 0 (students 1-64)
    const customStudentEmailsBatch0 = [
      '2215001@nec.edu.in',
      '2215002@nec.edu.in',
      '2215003@nec.edu.in',
      '2215004@nec.edu.in',
      '2215005@nec.edu.in',
      '2215006@nec.edu.in',
      '2215007@nec.edu.in',
      '2215008@nec.edu.in',
      '2215009@nec.edu.in',
      '2215010@nec.edu.in',
      '2215011@nec.edu.in',
      '2215012@nec.edu.in',
      '2215013@nec.edu.in',
      '2215014@nec.edu.in',
      '2215015@nec.edu.in',
      '2215016@nec.edu.in',
      '2215017@nec.edu.in',
      '2215018@nec.edu.in',
      '2215019@nec.edu.in',
      '2215020@nec.edu.in',
      '2215021@nec.edu.in',
      '2215022@nec.edu.in',
      '2215023@nec.edu.in',
      '2215024@nec.edu.in',
      '2215025@nec.edu.in',
      '2215026@nec.edu.in',
      '2215027@nec.edu.in',
      '2215028@nec.edu.in',
      '2215029@nec.edu.in',
      '2215030@nec.edu.in',
      '2215031@nec.edu.in',
      '2215032@nec.edu.in',
      '2215033@nec.edu.in',
      '2215034@nec.edu.in',
      '2215035@nec.edu.in',
      '2215036@nec.edu.in',
      '2215037@nec.edu.in',
      '2215038@nec.edu.in',
      '2215039@nec.edu.in',
      '2215040@nec.edu.in',
      '2215041@nec.edu.in',
      '2215042@nec.edu.in',
      '2215043@nec.edu.in',
      '2215044@nec.edu.in',
      '2215045@nec.edu.in',
      '2215046@nec.edu.in',
      '2215047@nec.edu.in',
      '2215048@nec.edu.in',
      '2215049@nec.edu.in',
      '2215050@nec.edu.in',
      '2215051@nec.edu.in',
      '2215052@nec.edu.in',
      '2215053@nec.edu.in',
      '2215054@nec.edu.in',
      '2215055@nec.edu.in',
      '2215056@nec.edu.in',
      '2215057@nec.edu.in',
      '2215058@nec.edu.in',
      '2215059@nec.edu.in',
      '2215060@nec.edu.in',
      '2215061@nec.edu.in',
      '2215062@nec.edu.in',
      '2215063@nec.edu.in',
      '2215064@nec.edu.in',
    ];

    // Custom student names for batch 1 (students 16-30)
    const customStudentNamesBatch1 = [
      'SHYLAJA M',
      'SUDHAN M',
      'SUJITHA P',
      'SUKANTHA R S',
      'SURYA R',
      'TAMIL SELVAN R S',
      'B UMA NANDHINI',
      'SHYAMALA MARY J',
      'G.MEGHA',
      'BARATH RAJA A',
      'SHRIN FATHIMA T',
      'BARETH S K',
      'VASUNDHARA P S',
      'MOHAMED ISMAIL S',
      'HAJAR NAMEERA S',
    ];

    // Custom student emails for batch 1 (students 16-30)
    const customStudentEmailsBatch1 = [
      'shylaja@nec.edu.in',
      'sudhan@nec.edu.in',
      'sujitha@nec.edu.in',
      'sukantha.r.s@nec.edu.in',
      'surya@nec.edu.in',
      'tamil.selvan.r.s@nec.edu.in',
      'b.uma.nandhini@nec.edu.in',
      'shyamala.mary@nec.edu.in',
      'g.megha@nec.edu.in',
      'barath.raja@nec.edu.in',
      'shrin.fathima@nec.edu.in',
      'bareth.s.k@nec.edu.in',
      'vasundhara.p.s@nec.edu.in',
      'mohamed.ismail@nec.edu.in',
      'hajar.nameera@nec.edu.in',
    ];

    // Custom student names for batch 2 (students 31-45)
    const customStudentNamesBatch2 = [
      'PACKIAVARSHINI A',
      'SIVASANKARI G',
      'RAJESWARI R S',
      'MADHUMITHA S',
      'PREMA SUNDARI S',
      'YOGESHWARI D',
      'NISMA SUHARA M',
      'SUBHAINDUJA B',
      'DEEPIKA J',
      'SONIYA LINGAM M',
      'PRIYASELVI S',
      'MANICKA VASAGAN I',
      'KAJAMUTHULAKSHMI M',
      'PON GOPI KRISHNAN P',
      'ABI.E',
    ];

    // Custom student emails for batch 2 (students 31-45)
    const customStudentEmailsBatch2 = [
      'packiavarsini@nec.edu.in',
      'sivasankari@nec.edu.in',
      'rajeswari.r.s@nec.edu.in',
      'madhumitha@nec.edu.in',
      'prema.sundari@nec.edu.in',
      'yogeshwari@nec.edu.in',
      'nisma.suhara@nec.edu.in',
      'subhainduja@nec.edu.in',
      'deepika@nec.edu.in',
      'soniya.lingam@nec.edu.in',
      'priyaselvi@nec.edu.in',
      'manicka.vasagan@nec.edu.in',
      'kajamuthulakshmi@nec.edu.in',
      'pon.gopi.krishnan@nec.edu.in',
      'abi.e@nec.edu.in',
    ];

    // Custom student names for batch 3 (students 46-109, 64 students)
    const customStudentNamesBatch3 = [
      'Aarav Kumar',
      'Priya Ramesh',
      'Aditya Sharma',
      'Sneha Rajan',
      'Rahul Iyer',
      'Kavya Menon',
      'Arjun Mehta',
      'Diya Pillai',
      'Rohan Patel',
      'Aishwarya Nair',
      'Vivek Narayanan',
      'Nisha Joseph',
      'Sandeep Ramesh',
      'Meera Balaji',
      'Karthik Srinivas',
      'Ananya Krishnan',
      'Vishal Das',
      'Harini Suresh',
      'Manish Verma',
      'Pooja Sekar',
      'Akash Bhat',
      'Divya Chandran',
      'Sanjay Ghosh',
      'Lakshmi Murugan',
      'Rohit Kannan',
      'Swathi Ramesh',
      'Deepak Anand',
      'Revathi Kripa',
      'Abhinav Shetty',
      'Keerthana Devi',
      'Nikhil Raj',
      'Sneha Lakshman',
      'Gaurav Nair',
      'Shalini Baskar',
      'Harini Jegan',
      'Ajay Kumar',
      'Rithika Vasan',
      'Varun Prakash',
      'Nivedha Subramani',
      'Aravind Siva',
      'Janani Mohan',
      'Sriram Dinesh',
      'Lavanya Rajesh',
      'Kiran Reddy',
      'Snehalatha Das',
      'Pranav Keshav',
      'Ishwarya Binu',
      'Abhishek Thomas',
      'Gayathri Shree',
      'Surya Nathan',
      'Meenakshi Devi',
      'Lokesh Nandakumar',
      'Dhivya Arul',
      'Arav Kumar',
      'Keerthi Manohar',
      'Prakash Nithin',
      'Shruthi Ram',
      'Bala Murali',
      'Ramya Vijay',
      'Harish Selvam',
      'Monica Devi',
      'Vijay Krishna',
      'Anjali Joseph',
      'Saravanan Raj',
    ];

    // Custom student emails for batch 3 (students 46-109, 64 students)
    const customStudentEmailsBatch3 = [
      '22151001@nec.edu.in',
      '22151002@nec.edu.in',
      '22151003@nec.edu.in',
      '22151004@nec.edu.in',
      '22151005@nec.edu.in',
      '22151006@nec.edu.in',
      '22151007@nec.edu.in',
      '22151008@nec.edu.in',
      '22151009@nec.edu.in',
      '22151010@nec.edu.in',
      '22151011@nec.edu.in',
      '22151012@nec.edu.in',
      '22151013@nec.edu.in',
      '22151014@nec.edu.in',
      '22151015@nec.edu.in',
      '22151016@nec.edu.in',
      '22151017@nec.edu.in',
      '22151018@nec.edu.in',
      '22151019@nec.edu.in',
      '22151020@nec.edu.in',
      '22151021@nec.edu.in',
      '22151022@nec.edu.in',
      '22151023@nec.edu.in',
      '22151024@nec.edu.in',
      '22151025@nec.edu.in',
      '22151026@nec.edu.in',
      '22151027@nec.edu.in',
      '22151028@nec.edu.in',
      '22151029@nec.edu.in',
      '22151030@nec.edu.in',
      '22151031@nec.edu.in',
      '22151032@nec.edu.in',
      '22151033@nec.edu.in',
      '22151034@nec.edu.in',
      '22151035@nec.edu.in',
      '22151036@nec.edu.in',
      '22151037@nec.edu.in',
      '22151038@nec.edu.in',
      '22151039@nec.edu.in',
      '22151040@nec.edu.in',
      '22151041@nec.edu.in',
      '22151042@nec.edu.in',
      '22151043@nec.edu.in',
      '22151044@nec.edu.in',
      '22151045@nec.edu.in',
      '22151046@nec.edu.in',
      '22151047@nec.edu.in',
      '22151048@nec.edu.in',
      '22151049@nec.edu.in',
      '22151050@nec.edu.in',
      '22151051@nec.edu.in',
      '22151052@nec.edu.in',
      '22151053@nec.edu.in',
      '22151054@nec.edu.in',
      '22151055@nec.edu.in',
      '22151056@nec.edu.in',
      '22151057@nec.edu.in',
      '22151058@nec.edu.in',
      '22151059@nec.edu.in',
      '22151060@nec.edu.in',
      '22151061@nec.edu.in',
      '22151062@nec.edu.in',
      '22151063@nec.edu.in',
      '22151064@nec.edu.in',
    ];

    // Subjects for each semester (4-year course = 8 semesters, variable subjects)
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
        { name: 'System Signals', code: '23IT43C' },
        { name: 'Database Management System', code: '23IT45C' },
        { name: 'System Modelling Project', code: '23IT47C' },
        { name: 'LINEAR STRUCTURES AND TRANSFORMATIONS', code: '23SH02E' },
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
        { name: 'Project 1', code: '23ITP1' },
        { name: 'Project 2', code: '23ITP2' },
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

    // Tutor names for each batch
    const tutorNames = [
      ['Basitha Parveen', 'Ganapathy', 'Chithirai', 'Jeba'],
      ['Beno', 'Suguna', 'Gowthami', 'Anitha'],
      ['Rajagopal', 'Akila', 'Ajitha', 'Chidambaram'],
      ['Mani Megalai', 'Malathi', 'Santhi', 'Manimaran']
    ];

    // Custom tutor emails for each batch
    const tutorEmails = [
      ['basithaparveensit@nec.edu.in', 'ganapathyit@nec.edu.in', 'chithiraiit@nec.edu.in', 'jebait@nec.edu.in'],
      ['benoit@nec.edu.in', 'sugunait@nec.edu.in', 'gowthamiit@nec.edu.in', 'anithait@nec.edu.in'],
      ['rajatarget@nec.edu.in', 'akilait@nec.edu.in', 'ajithait@nec.edu.in', 'chidambaramit@nec.edu.in'],
      ['manimegalaiit@nec.edu.in', 'malathiit@nec.edu.in', 'santhiit@nec.edu.in', 'manimaranit@nec.edu.in']
    ];

    const tutors = [];
    const students = [];

    // Create Tutors and Students for each batch
    for (let batchIndex = 0; batchIndex < batches.length; batchIndex++) {
      const batch = batches[batchIndex];
      const batchTutors = [];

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

      // Create students per tutor (64 students per batch, 16 per tutor)
      for (let tutorIndex = 0; tutorIndex < 4; tutorIndex++) {
        const tutor = batchTutors[tutorIndex];
        const tutorStudents = [];
        const numStudents = 16;

        for (let studentIndex = 0; studentIndex < numStudents; studentIndex++) {
          const studentNumber = batchIndex * 64 + tutorIndex * 16 + studentIndex + 1;
          const rollNumber = batchIndex === 3 ? `2215${(studentNumber - 192).toString().padStart(3, '0')}` : `23IT${studentNumber.toString().padStart(3, '0')}`;

          let customName = `Student ${studentNumber}`;
          let customEmail = `student${studentNumber}@nec.edu.in`;

          if (batchIndex === 0 && studentNumber <= 64) {
            customName = customStudentNamesBatch0[studentNumber - 1] || `Student ${studentNumber}`;
            customEmail = customStudentEmailsBatch0[studentNumber - 1] || `student${studentNumber}@nec.edu.in`;
          } else if (batchIndex === 1 && studentNumber >= 65 && studentNumber <= 128) {
            const index = studentNumber - 65;
            customName = customStudentNamesBatch1[index] || `Student ${studentNumber}`;
            customEmail = customStudentEmailsBatch1[index] || `student${studentNumber}@nec.edu.in`;
          } else if (batchIndex === 2 && studentNumber >= 129 && studentNumber <= 192) {
            const index = studentNumber - 129;
            customName = customStudentNamesBatch2[index] || `Student ${studentNumber}`;
            customEmail = customStudentEmailsBatch2[index] || `student${studentNumber}@nec.edu.in`;
          } else if (batchIndex === 3 && studentNumber >= 193 && studentNumber <= 256) {
            const index = studentNumber - 193;
            customName = customStudentNamesBatch3[index] || `Student ${studentNumber}`;
            customEmail = customStudentEmailsBatch3[index] || `student${studentNumber}@nec.edu.in`;
          }

          const student = await Student.create({
            name: customName,
            rollNumber: rollNumber,
            email: customEmail,
            password: 'student123',
            batch: batch._id,
            tutor: tutor._id,
            emailVerified: true,
          });

          tutorStudents.push(student._id);
          students.push(student);
          console.log(`Student created: ${customEmail} / student123 (Roll: ${rollNumber})`);
        }

        // Update tutor with students
        await Tutor.findByIdAndUpdate(tutor._id, { students: tutorStudents });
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

      // Create marks for the appropriate number of semesters
      for (let semester = 1; semester <= numSemesters; semester++) {
        const selectedSubjects = subjectsBySemester[semester - 1];
        const semesterSubjects = selectedSubjects.map(subject => ({
          name: subject.name,
          code: subject.code,
          pta1: 0,
          iat1: 0,
          pta2: 0,
          iat2: 0,
          marks: 0,
          grade: ''
        }));

        const totalMarks = semesterSubjects.reduce((sum, subj) => sum + subj.marks, 0);
        const cgpa = (totalMarks / semesterSubjects.length / 10).toFixed(2);
        semesterCGPAs.push(parseFloat(cgpa));

        await Marks.create({
          student: student._id,
          semester: semester,
          subjects: semesterSubjects,
          cgpa: parseFloat(cgpa),
        });

        // Create attendance for the semester
        const subjectAttendance = selectedSubjects.map(subject => ({
          subject: subject.name,
          subjectCode: subject.code,
          totalClasses: 30,
          attendedClasses: 27,
          attendancePercentage: 0 // Will be calculated
        }));

        const totalAttended = subjectAttendance.reduce((sum, subj) => sum + subj.attendedClasses, 0);
        const totalClasses = subjectAttendance.length * 30;
        const totalAttendancePercentage = ((totalAttended / totalClasses) * 100).toFixed(2);

        subjectAttendance.forEach(subj => {
          subj.attendancePercentage = ((subj.attendedClasses / subj.totalClasses) * 100).toFixed(2);
        });

        await Attendance.create({
          student: student._id,
          semester: semester,
          subjectAttendance: subjectAttendance,
          totalAttendancePercentage: parseFloat(totalAttendancePercentage),
        });
      }


    }

    // Create sample announcements
    await Announcement.insertMany([
      {
        title: 'Welcome to College Management System',
        message: 'Welcome to the new academic year. Please check your profiles and update information.',
        postedBy: hod.name,
        batch: null, // All batches
        date: new Date(),
      },
      {
        title: 'Semester 1 Results Published',
        message: 'Semester 1 examination results have been published. Check your marks in the student dashboard.',
        postedBy: tutors[0].name,
        batch: batches[0]._id,
        date: new Date(),
      },
      {
        title: 'Tutor Meeting Scheduled',
        message: 'All tutors are requested to attend the meeting on Friday at 3 PM.',
        postedBy: hod.name,
        batch: null,
        date: new Date(),
      },
      {
        title: 'HOD Announcement',
        message: 'Please submit your monthly reports by the end of this week.',
        postedBy: hod.name,
        batch: null,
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
          subjectCode: subject.code,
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
    console.log(`Students: ${students.length} (student{number}@it.college.edu / student123)`);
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
