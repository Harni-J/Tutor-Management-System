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

const generateFatherName = (num) => {
  const firstNames = ['Rajesh', 'Suresh', 'Mahesh', 'Ramesh', 'Ganesh', 'Vijay', 'Kumar', 'Arjun', 'Sunil', 'Anil'];
  const lastNames = ['Kumar', 'Sharma', 'Singh', 'Patel', 'Gupta', 'Jain', 'Mehta', 'Reddy', 'Das', 'Nair'];
  return `${firstNames[num % firstNames.length]} ${lastNames[num % lastNames.length]}`;
};

const generateMotherName = (num) => {
  const firstNames = ['Sita', 'Radha', 'Lakshmi', 'Parvati', 'Gita', 'Anita', 'Kavita', 'Sunita', 'Meena', 'Rekha'];
  const lastNames = ['Kumari', 'Devi', 'Sharma', 'Patel', 'Gupta', 'Jain', 'Mehta', 'Reddy', 'Das', 'Nair'];
  return `${firstNames[num % firstNames.length]} ${lastNames[num % lastNames.length]}`;
};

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

    // Custom student rolls for batch 0 (students 1-64)
    const customStudentRollsBatch0 = [
      '25205001','25205002','25205003','25205004','25205005','25205006','25205007','25205008','25205009','25205010',
      '25205011','25205012','25205013','25205014','25205015','25205016','25205017','25205018','25205019','25205020',
      '25205021','25205022','25205023','25205024','25205025','25205026','25205027','25205028','25205029','25205030',
      '25205031','25205032','25205033','25205034','25205035','25205036','25205037','25205038','25205039','25205040',
      '25205041','25205042','25205043','25205044','25205045','25205046','25205047','25205048','25205049','25205050',
      '25205051','25205052','25205053','25205054','25205055','25205056','25205057','25205058','25205059','25205060',
      '25205061','25205062','25205063','25205064'
    ];

    // Custom student names for batch 0 (students 1-64)
    const customStudentNamesBatch0 = [
      'Aarav Kumar','Priya Natarajan','Aditya Sharma','Sneha Reddy','Rahul Iyer','Kavya Rajan','Arjun Mehta','Diya Pillai','Rohan Patel','Aishwarya Menon',
      'Vivek Narayanan','Nisha Joseph','Sandeep Ramesh','Meera Balaji','Karthik Srinivas','Ananya Krishnan','Vishal Das','Harini Suresh','Manish Verma','Pooja Sekar',
      'Akash Bhat','Divya Chandran','Sanjay Ghosh','Lakshmi Murugan','Rohit Kannan','Swathi Ramesh','Deepak Anand','Revathi Kripa','Abhinav Shetty','Keerthana Devi',
      'Nikhil Raj','Sneha Lakshman','Gaurav Nair','Shalini Baskar','Harini Jegan','Ajay Kumar','Rithika Vasan','Varun Prakash','Nivedha Subramani','Aravind Siva',
      'Janani Mohan','Sriram Dinesh','Lavanya Rajesh','Kiran Reddy','Snehalatha Das','Pranav Keshav','Ishwarya Binu','Abhishek Thomas','Gayathri Shree','Surya Nathan',
      'Meenakshi Devi','Lokesh Nandakumar','Dhivya Arul','Arav Kumar','Keerthi Manohar','Prakash Nithin','Shruthi Ram','Bala Murali','Ramya Vijay','Harish Selvam',
      'Monica Devi','Vijay Krishna','Anjali Joseph','Saravanan Raj'
    ];

    // Custom student emails for batch 0 (students 1-64)
    const customStudentEmailsBatch0 = [
      '25205001@nec.edu.in','25205002@nec.edu.in','25205003@nec.edu.in','25205004@nec.edu.in','25205005@nec.edu.in','25205006@nec.edu.in','25205007@nec.edu.in','25205008@nec.edu.in','25205009@nec.edu.in','25205010@nec.edu.in',
      '25205011@nec.edu.in','25205012@nec.edu.in','25205013@nec.edu.in','25205014@nec.edu.in','25205015@nec.edu.in','25205016@nec.edu.in','25205017@nec.edu.in','25205018@nec.edu.in','25205019@nec.edu.in','25205020@nec.edu.in',
      '25205021@nec.edu.in','25205022@nec.edu.in','25205023@nec.edu.in','25205024@nec.edu.in','25205025@nec.edu.in','25205026@nec.edu.in','25205027@nec.edu.in','25205028@nec.edu.in','25205029@nec.edu.in','25205030@nec.edu.in',
      '25205031@nec.edu.in','25205032@nec.edu.in','25205033@nec.edu.in','25205034@nec.edu.in','25205035@nec.edu.in','25205036@nec.edu.in','25205037@nec.edu.in','25205038@nec.edu.in','25205039@nec.edu.in','25205040@nec.edu.in',
      '25205041@nec.edu.in','25205042@nec.edu.in','25205043@nec.edu.in','25205044@nec.edu.in','25205045@nec.edu.in','25205046@nec.edu.in','25205047@nec.edu.in','25205048@nec.edu.in','25205049@nec.edu.in','25205050@nec.edu.in',
      '25205051@nec.edu.in','25205052@nec.edu.in','25205053@nec.edu.in','25205054@nec.edu.in','25205055@nec.edu.in','25205056@nec.edu.in','25205057@nec.edu.in','25205058@nec.edu.in','25205059@nec.edu.in','25205060@nec.edu.in',
      '25205061@nec.edu.in','25205062@nec.edu.in','25205063@nec.edu.in','25205064@nec.edu.in'
    ];

    // Full student list for batch 1 (rolls and names)
    const customStudentRollsBatch1 = [
      '24205001','24205002','24205003','24205004','24205005','24205006','24205007','24205008','24205009','24205010',
      '24205011','24205012','24205013','24205014','24205015','24205016','24205017','24205018','24205019','24205020',
      '24205021','24205022','24205023','24205024','24205025','24205026','24205027','24205028','24205029','24205030',
      '24205031','24205032','24205033','24205034','24205035','24205036','24205037','24205038','24205039','24205040',
      '24205041','24205042','24205043','24205044','24205045','24205046','24205047','24205048','24205049','24205050',
      '24205051','24205052','24205053','24205054','24205055','24205056','24205058','24205059','24205060','24205061',
      '24205062','24205063','24205064','24205401','24205402','24205403','24205404'
    ];

    const customStudentNamesBatch1 = [
      'DARIKA S','GOKUL M','VIJAY ARVIND M','JEEN.J.ANGEL LEENA','NAVEENKUMAR T','BALA MURUGAN S','ANTO JANISH B','RADHA R','MANASHA K','NITHIYASREE S',
      'ARAVIN DAKHSAN R M S','SNOWLYN GIFTIYA A','SAHANA V','THARUN SAKTHIVEL K','JEYAPIRIYA J','JEEVITHA A M','PANDI DHARSANA A','KASTHURI S','KRITHIKA S','AVANTHIKA N',
      'SIVADARSHINI S','SABARISASTHA V','PRAGATHIJA S','MOHAMEDNAFEES R','MOHAMMED KAIS IBRAHIM','LINGESH SURIYA B','GAYATHRI K','SIVA SANKARI R','VIJAYA LAKSHMI R','THANGAMALAR R',
      'INFANT SHERIN VIBI M','SRI DEVI P','SUDALAI MUTHU T','RAMONA JESSICA P','SHARUMATHI M','HAAMIDH KAJA MOHIDEEN K B','BALASUBRAMANIAN G','MOHAMED IRFAN K','BALA NITHYA M','KAVIYA G',
      'ABINAYA A','MEDAI DHARSHAN G','BALA VIGNESH I','MAYAVATHI E','BALAMURUGAN R','BAVANI R','D R AJITHA','KIRUTHIKA B','VASANTHA KUMAR S','SOWBARNIKA S',
      'AKALYA V','INFHANT JOSEPH T','PON SHAILAJA M','HARIPRIYA V','PRIYADHARSHINI M','AMIT THAKUR','LATHISHRI B','ANAND T','REVATHI M','SUJAN KUMAR G S',
      'SRI HARINI S','DEVIGA G','VIJAYCHOCKALINGAM A','ARAVINDH T','ASHOK KUMAR P','LARANCE FRANCIS B','SHAILESH S'
    ];

    // Custom student emails for batch 1
    const customStudentEmailsBatch1 = customStudentRollsBatch1.map(roll => `${roll}@nec.edu.in`);

    // Full student list for batch 2 (rolls and names)
    const customStudentRollsBatch2 = [
      '2315001','2315002','2315003','2315004','2315005','2315006','2315007','2315008','2315009','2315010',
      '2315011','2315012','2315013','2315014','2315015','2315016','2315017','2315018','2315019','2315020',
      '2315021','2315022','2315023','2315024','2315025','2315026','2315027','2315028','2315029','2315030',
      '2315031','2315032','2315033','2315034','2315035','2315036','2315037','2315038','2315039','2315040',
      '2315041','2315042','2315043','2315044','2315045','2315046','2315047','2315048','2315049','2315050',
      '2315051','2315052','2315053','2315054','2315055','2315056','2315057','2315058','2315059','2315060',
      '2315061','2315062','2315063','2315064'
    ];

    const customStudentNamesBatch2 = [
      'ABARNAA SREE N','ABINAYA M','ASWIN KUMARAN M','BARANIDHARAN M','ESAKKI ATHI VISHNU G','GANESH RAM','HARINI A','HARNI J','JANANI J','APSARA K',
      'KANTHASAMY K N','LARDSON JABEZ R','POOJA P','PRASITHA V','RAGURAM S','SHYLAJA M','SUDHAN M','SUJITHA P','SUKANTHA R S','SURYA R',
      'TAMIL SELVAN R S','B UMA NANDHINI','SHYAMALA MARY J','G.MEGHA','BARATH RAJA A','SHRIN FATHIMA T','BARETH S K','VASUNDHARA P S','MOHAMED ISMAIL S','HAJAR NAMEERA S',
      'PACKIAVARSHINI A','SIVASANKARI G','RAJESWARI R S','MADHUMITHA S','PREMA SUNDARI S','YOGESHWARI D','NISMA SUHARA M','SUBHAINDUJA B','DEEPIKA J','SONIYA LINGAM M',
      'PRIYASELVI S','MANICKA VASAGAN I','KAJAMUTHULAKSHMI M','PON GOPI KRISHNAN P','ABI.E','RAMPRIYA R','RANJINI R','R.SIVA RANJINI','GANESH B','PALANI KATHIRVEL P',
      'KESAVAN R','PAVITHRA K','DEVAVIGNESH','NIKITA RANI A','RITHIYA M','NIRMALA R','S SAHAYA ANTHO JENIFER','R THAMIZHARASAN','MALINI A','PRIYADHARSHINI S',
      'SURESH M','S SAKTHI PRIYA','ANUSHA V','DHANUSH KUMAR V'
    ];

    // Custom student emails for batch 2
    const customStudentEmailsBatch2 = customStudentRollsBatch2.map(roll => `${roll}@nec.edu.in`);

    // Custom student rolls for batch 3 (students 1-64)
    const customStudentRollsBatch3 = [
      '2215001','2215002','2215003','2215004','2215005','2215006','2215007','2215008','2215009','2215010',
      '2215011','2215012','2215013','2215014','2215015','2215016','2215017','2215018','2215019','2215020',
      '2215021','2215022','2215023','2215024','2215025','2215026','2215027','2215028','2215029','2215030',
      '2215031','2215032','2215033','2215034','2215035','2215036','2215037','2215038','2215039','2215040',
      '2215041','2215042','2215043','2215044','2215045','2215046','2215047','2215048','2215049','2215050',
      '2215051','2215052','2215053','2215054','2215055','2215056','2215057','2215058','2215059','2215060',
      '2215061','2215062','2215063','2215064'
    ];

    // Custom student names for batch 3 (students 1-64)
    const customStudentNamesBatch3 = [
      'Aarav Kumar','Priya Ramesh','Aditya Sharma','Sneha Rajan','Rahul Iyer','Kavya Menon','Arjun Mehta','Diya Pillai','Rohan Patel','Aishwarya Nair',
      'Vivek Narayanan','Nisha Joseph','Sandeep Ramesh','Meera Balaji','Karthik Srinivas','Ananya Krishnan','Vishal Das','Harini Suresh','Manish Verma','Pooja Sekar',
      'Akash Bhat','Divya Chandran','Sanjay Ghosh','Lakshmi Murugan','Rohit Kannan','Swathi Ramesh','Deepak Anand','Revathi Kripa','Abhinav Shetty','Keerthana Devi',
      'Nikhil Raj','Sneha Lakshman','Gaurav Nair','Shalini Baskar','Harini Jegan','Ajay Kumar','Rithika Vasan','Varun Prakash','Nivedha Subramani','Aravind Siva',
      'Janani Mohan','Sriram Dinesh','Lavanya Rajesh','Kiran Reddy','Snehalatha Das','Pranav Keshav','Ishwarya Binu','Abhishek Thomas','Gayathri Shree','Surya Nathan',
      'Meenakshi Devi','Lokesh Nandakumar','Dhivya Arul','Arav Kumar','Keerthi Manohar','Prakash Nithin','Shruthi Ram','Bala Murali','Ramya Vijay','Harish Selvam',
      'Monica Devi','Vijay Krishna','Anjali Joseph','Saravanan Raj'
    ];

    // Custom student emails for batch 3 (students 1-64)
    const customStudentEmailsBatch3 = [
      '2215001@nec.edu.in','2215002@nec.edu.in','2215003@nec.edu.in','2215004@nec.edu.in','2215005@nec.edu.in','2215006@nec.edu.in','2215007@nec.edu.in','2215008@nec.edu.in','2215009@nec.edu.in','2215010@nec.edu.in',
      '2215011@nec.edu.in','2215012@nec.edu.in','2215013@nec.edu.in','2215014@nec.edu.in','2215015@nec.edu.in','2215016@nec.edu.in','2215017@nec.edu.in','2215018@nec.edu.in','2215019@nec.edu.in','2215020@nec.edu.in',
      '2215021@nec.edu.in','2215022@nec.edu.in','2215023@nec.edu.in','2215024@nec.edu.in','2215025@nec.edu.in','2215026@nec.edu.in','2215027@nec.edu.in','2215028@nec.edu.in','2215029@nec.edu.in','2215030@nec.edu.in',
      '2215031@nec.edu.in','2215032@nec.edu.in','2215033@nec.edu.in','2215034@nec.edu.in','2215035@nec.edu.in','2215036@nec.edu.in','2215037@nec.edu.in','2215038@nec.edu.in','2215039@nec.edu.in','2215040@nec.edu.in',
      '2215041@nec.edu.in','2215042@nec.edu.in','2215043@nec.edu.in','2215044@nec.edu.in','2215045@nec.edu.in','2215046@nec.edu.in','2215047@nec.edu.in','2215048@nec.edu.in','2215049@nec.edu.in','2215050@nec.edu.in',
      '2215051@nec.edu.in','2215052@nec.edu.in','2215053@nec.edu.in','2215054@nec.edu.in','2215055@nec.edu.in','2215056@nec.edu.in','2215057@nec.edu.in','2215058@nec.edu.in','2215059@nec.edu.in','2215060@nec.edu.in',
      '2215061@nec.edu.in','2215062@nec.edu.in','2215063@nec.edu.in','2215064@nec.edu.in'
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
      name: 'Dr.K.G.S',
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
      ['basitha parveen', 'ganapathy', 'chithirai', 'jeba'],
      ['beno', 'suguna', 'gowthami', 'anitha'],
      ['rajagopal', 'akila', 'ajitha', 'chidambaram'],
      ['mani megalai', 'malathi', 'santhi', 'manimaran']
    ];

    // Custom tutor emails for each batch
    const tutorEmails = [
      ['ajithait@nec.edu.in', 'rajatarget@nec.edu.in', 'akilait@nec.edu.in', 'jebait@nec.edu.in'],
      ['gowthamiit@nec.edu.in', 'benoit@nec.edu.in', 'sugunait@nec.edu.in', 'anithait@nec.edu.in'],
      ['santhiit@nec.edu.in', 'maniit@nec.edu.in', 'malathiit@nec.edu.in', 'chidambaramit@nec.edu.in'],
      ['anitha2@nec.edu.in', 'basitha@nec.edu.in', 'ganapathyit@nec.edu.in', 'manimaranit@nec.edu.in']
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

      if (batchIndex === 0) {
        // Special handling for batch 0: 64 students
        const tutorStudentsMap = [[], [], [], []]; // For each tutor

        for (let studentIndex = 0; studentIndex < 64; studentIndex++) {
          const tutorIndex = studentIndex % 4;
          const tutor = batchTutors[tutorIndex];
          const rollNumber = customStudentRollsBatch0[studentIndex];
          const customName = customStudentNamesBatch0[studentIndex];
          const customEmail = customStudentEmailsBatch0[studentIndex];

          const yearOfStudy = 1; // Year 1
          const parentGuardian = generateFatherName(studentIndex + 1);
          const gender = (studentIndex + 1) % 2 === 0 ? 'Male' : 'Female';
          const emergencyContact = `+91 98765 43${((studentIndex + 1) % 100).toString().padStart(2, '0')}`;
          const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
          const bloodGroup = bloodGroups[(studentIndex + 1) % bloodGroups.length];
          const hostellerDayScholar = ((studentIndex + 1) % 2 === 0) ? 'Hosteller' : 'Day Scholar';
          const religions = ['Hindu', 'Christian', 'Muslim', 'Sikh', 'Others'];
          const religion = religions[(studentIndex + 1) % religions.length];
          const nationality = 'Indian';
          const dateOfBirth = new Date(2003 + Math.floor(Math.random() * 3), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);

          const student = await Student.create({
            name: customName,
            rollNumber: rollNumber,
            email: customEmail,
            password: rollNumber,
            batch: batch._id,
            tutor: tutor._id,
            cgpa: 8.5,
            fatherName: generateFatherName(studentIndex + 1),
            motherName: generateMotherName(studentIndex + 1),
            age: 20,
            address: `Address ${studentIndex + 1}, City 1`,
            phone: `98765432${(studentIndex + 1).toString().padStart(2, '0')}`,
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

          tutorStudentsMap[tutorIndex].push(student._id);
          students.push(student);
          console.log(`Student created: ${customEmail} / ${rollNumber} (Roll: ${rollNumber})`);
        }

        // Update tutors with students
        for (let tutorIndex = 0; tutorIndex < 4; tutorIndex++) {
          await Tutor.findByIdAndUpdate(batchTutors[tutorIndex]._id, { students: tutorStudentsMap[tutorIndex] });
        }
      } else {
        // Create 5 students per tutor (15 students per batch) for other batches
        for (let tutorIndex = 0; tutorIndex < 3; tutorIndex++) {
          const tutor = batchTutors[tutorIndex];
          const tutorStudents = [];

          for (let studentIndex = 0; studentIndex < 5; studentIndex++) {
            const studentNumber = (batchIndex * 15) + (tutorIndex * 5) + studentIndex + 1;
            let rollNumber = `23IT${studentNumber.toString().padStart(3, '0')}`;

            let customName = `Student ${studentNumber}`;
            let customEmail = `student${studentNumber}@it.college.edu`;

            if (batchIndex === 1 && studentNumber >= 16 && studentNumber <= 30) {
              const index = studentNumber - 16;
              customName = customStudentNamesBatch1[index];
              customEmail = customStudentEmailsBatch1[index];
            } else if (batchIndex === 2 && studentNumber >= 31 && studentNumber <= 45) {
              const index = studentNumber - 31;
              customName = customStudentNamesBatch2[index];
              customEmail = customStudentEmailsBatch2[index];
            } else if (batchIndex === 3 && studentNumber >= 46 && studentNumber <= 60) {
              const index = studentNumber - 46;
              customName = customStudentNamesBatch3[index];
              customEmail = customStudentEmailsBatch3[index];
            }

            const yearOfStudy = batchIndex + 1; // Batch 0: Year 1, Batch 1: Year 2, etc.
            const parentGuardian = generateFatherName(studentNumber); // Use father's name as guardian
            const gender = studentNumber % 2 === 0 ? 'Male' : 'Female';
            const emergencyContact = `+91 98765 43${(studentNumber % 100).toString().padStart(2, '0')}`;
            const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
            const bloodGroup = bloodGroups[studentNumber % bloodGroups.length];
            const hostellerDayScholar = (studentNumber % 2 === 0) ? 'Hosteller' : 'Day Scholar';
            const religions = ['Hindu', 'Christian', 'Muslim', 'Sikh', 'Others'];
            const religion = religions[studentNumber % religions.length];
            const nationality = 'Indian';
            const dateOfBirth = new Date(2003 + Math.floor(Math.random() * 3), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);

            const student = await Student.create({
              name: customName,
              rollNumber: rollNumber,
              email: customEmail,
              password: rollNumber,
              batch: batch._id,
              tutor: tutor._id,
              cgpa: 8.5,
              fatherName: generateFatherName(studentNumber),
              motherName: generateMotherName(studentNumber),
              age: 20,
              address: `Address ${studentNumber}, City ${batchIndex + 1}`,
              phone: `98765432${studentNumber.toString().padStart(2, '0')}`,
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

            tutorStudents.push(student._id);
            students.push(student);
            console.log(`Student created: ${customEmail} / ${rollNumber} (Roll: ${rollNumber})`);
          }

          // Update tutor with students
          await Tutor.findByIdAndUpdate(tutor._id, { students: tutorStudents });
        }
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
          marks: 85,
          grade: 'A' // Simplified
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

      // Calculate overall CGPA
      const overallCGPA = (semesterCGPAs.reduce((sum, cgpa) => sum + cgpa, 0) / semesterCGPAs.length).toFixed(2);
      await Student.findByIdAndUpdate(student._id, { cgpa: parseFloat(overallCGPA) });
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
    console.log(`HOD: 1 (hod@it.college.edu / hod123)`);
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
