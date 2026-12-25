export const DEMO_USERS = {
  student: {
    id: 'usr-student-01',
    email: 'aarav.sharma@polytechnic.edu',
    role: 'student',
    name: 'Aarav Sharma',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    title: 'Student & Aspiring Frontend Engineer'
  },
  employer: {
    id: 'usr-employer-01',
    email: 'priya.patel@tcs.com',
    role: 'employer',
    name: 'Priya Patel',
    companyName: 'Tata Consultancy Services (TCS)',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    title: 'Senior Technical Talent Partner'
  },
  admin: {
    id: 'usr-admin-01',
    email: 'placement.officer@polytechnic.edu',
    role: 'admin',
    name: 'Prof. Rajesh Verma',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    title: 'Head of Training & Placement Cell'
  }
};

export const INITIAL_STUDENT_PROFILE = {
  id: 'usr-student-01',
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@polytechnic.edu',
  phone: '+91 98765 43210',
  collegeName: 'Government Polytechnic & Institute of Technology',
  department: 'Computer Science & Engineering',
  qualification: 'B.Tech / B.E. in Computer Science',
  graduationYear: '2026',
  semester: '6th Semester',
  cgpa: '8.85',
  bio: 'Driven Computer Science student with strong foundations in React, modern JavaScript, and database systems. Passionate about building fast, accessible web applications and eager to contribute to collaborative engineering teams.',
  linkedin: 'https://linkedin.com/in/aarav-sharma-cse',
  github: 'https://github.com/aaravsharma-dev',
  portfolio: 'https://aaravsharma.dev',
  preferredJobType: 'Both', // 'Internship' | 'Full-time' | 'Both'
  preferredLocations: ['Remote', 'Bengaluru', 'Pune'],
  workplacePreference: 'Hybrid',
  expectedSalary: '₹4.5 - 6.5 LPA / ₹20,000/mo Intern',
  resumeUrl: '/sample-resume.pdf',
  resumeFileName: 'Aarav_Sharma_CSE_Resume.pdf',
  resumeUploadedAt: '2026-10-18T10:30:00Z',
  
  skills: [
    { name: 'React.js', level: 'Advanced', category: 'Frontend Development' },
    { name: 'JavaScript', level: 'Advanced', category: 'Programming Languages' },
    { name: 'HTML5', level: 'Advanced', category: 'Frontend Development' },
    { name: 'CSS3', level: 'Advanced', category: 'Frontend Development' },
    { name: 'Tailwind CSS', level: 'Advanced', category: 'Frontend Development' },
    { name: 'Node.js', level: 'Intermediate', category: 'Backend Development' },
    { name: 'Express.js', level: 'Intermediate', category: 'Backend Development' },
    { name: 'MySQL', level: 'Intermediate', category: 'Databases & Storage' },
    { name: 'Git & GitHub', level: 'Advanced', category: 'Cloud & DevOps' },
    { name: 'Python', level: 'Intermediate', category: 'Programming Languages' },
    { name: 'RESTful APIs', level: 'Intermediate', category: 'Backend Development' },
    { name: 'Technical Communication', level: 'Advanced', category: 'Soft Skills & Management' },
    { name: 'Team Collaboration', level: 'Advanced', category: 'Soft Skills & Management' }
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'Student Skill and Job Matching System',
      description: 'Full-stack Student Skill and Job Matching System connecting students to internships using skill extraction, gap analysis, and tailored compatibility scoring.',
      technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Supabase', 'PostgreSQL'],
      githubUrl: 'https://github.com/aaravsharma-dev/job-matching-system',
      liveUrl: 'https://skillmatch-demo.app',
      startDate: '2026-01',
      endDate: '2026-04'
    },
    {
      id: 'proj-2',
      title: 'Campus Event Management Portal',
      description: 'Web application allowing students to register for technical symposiums, workshops, and manage digital passes with QR codes.',
      technologies: ['React.js', 'JavaScript', 'MySQL', 'Express.js'],
      githubUrl: 'https://github.com/aaravsharma-dev/campus-events',
      liveUrl: 'https://campus-events-live.dev',
      startDate: '2025-08',
      endDate: '2025-11'
    },
    {
      id: 'proj-3',
      title: 'Real-time Markdown Notes & Task Manager',
      description: 'Productivity web app with markdown preview, localStorage synchronization, and task priority categorization.',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
      githubUrl: 'https://github.com/aaravsharma-dev/markdown-notes',
      liveUrl: 'https://notes-flow.vercel.app',
      startDate: '2025-03',
      endDate: '2025-05'
    }
  ],

  certifications: [
    {
      id: 'cert-1',
      name: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Coursera & Meta',
      issueDate: '2025-09-15',
      credentialUrl: 'https://coursera.org/verify/meta-frontend-aarav',
      credentialId: 'META-FE-98421'
    },
    {
      id: 'cert-2',
      name: 'Python for Problem Solving and Data Analysis',
      issuer: 'NPTEL / IIT Madras',
      issueDate: '2025-05-10',
      credentialUrl: 'https://nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS42',
      credentialId: 'NPTEL-CS-88190'
    }
  ],

  earnedBadges: [
    'React.js Certified Specialist',
    'SQL & Database Practitioner'
  ]
};

export const OTHER_STUDENT_PROFILES = [
  {
    id: 'usr-student-02',
    fullName: 'Sneha Kulkarni',
    email: 'sneha.k@polytechnic.edu',
    collegeName: 'Government Polytechnic & Institute of Technology',
    department: 'Computer Science & Engineering',
    qualification: 'B.Tech in Computer Science',
    graduationYear: '2026',
    cgpa: '9.2',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    skills: [
      { name: 'Python', level: 'Advanced' },
      { name: 'Machine Learning', level: 'Intermediate' },
      { name: 'Pandas & NumPy', level: 'Advanced' },
      { name: 'SQL', level: 'Advanced' },
      { name: 'Git & GitHub', level: 'Intermediate' }
    ],
    projects: [
      { title: 'Student Placement Predictor ML Model', technologies: ['Python', 'Pandas & NumPy', 'Machine Learning'] }
    ],
    earnedBadges: ['Python Problem Solving Pro']
  },
  {
    id: 'usr-student-03',
    fullName: 'Rohan Deshmukh',
    email: 'rohan.d@polytechnic.edu',
    collegeName: 'Shri Bhagubhai Mafatlal Polytechnic',
    department: 'Information Technology',
    qualification: 'B.E. in Information Technology',
    graduationYear: '2026',
    cgpa: '7.9',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    skills: [
      { name: 'Java', level: 'Advanced' },
      { name: 'Spring Boot', level: 'Intermediate' },
      { name: 'MySQL', level: 'Advanced' },
      { name: 'Object-Oriented Programming (OOP)', level: 'Advanced' },
      { name: 'RESTful APIs', level: 'Intermediate' }
    ],
    projects: [
      { title: 'Library Inventory Management System', technologies: ['Java', 'Spring Boot', 'MySQL'] }
    ],
    earnedBadges: ['Java OOP Certified Engineer']
  }
];

export const INITIAL_EMPLOYER_PROFILE = {
  id: 'usr-employer-01',
  companyName: 'Tata Consultancy Services (TCS)',
  tagline: 'Building on Belief • Global IT Services & Enterprise AI Solutions',
  website: 'https://www.tcs.com',
  industry: 'IT Services & Consulting',
  companySize: '10,000+ Employees',
  headquarters: 'Mumbai / Bengaluru, India',
  about: 'Tata Consultancy Services (TCS) is a global IT services, consulting, and business solutions leader helping enterprises accelerate cloud, React, and AI engineering while mentoring fresh Indian campus talent.',
  logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
  verified: true
};

export const INITIAL_JOBS = [
  {
    id: 'job-101',
    employerId: 'usr-employer-01',
    companyName: 'Tata Consultancy Services (TCS)',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    title: 'Frontend React Developer Intern',
    department: 'Web Engineering',
    jobType: 'Internship', // 'Internship' | 'Full-time'
    workplaceType: 'Hybrid', // 'Remote' | 'On-site' | 'Hybrid'
    location: 'Bengaluru, India',
    experienceLevel: 'Fresher / Entry Level',
    minCgpa: '7.5',
    stipendSalary: '₹22,000 / month (PPO up to ₹5.5 LPA)',
    duration: '6 Months Internship',
    openings: 3,
    deadline: '2026-11-30',
    postedDate: '2026-10-15',
    status: 'Active', // 'Active' | 'Under Review' | 'Closed'
    requiredSkills: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Git & GitHub'
    ],
    preferredSkills: [
      'RESTful APIs',
      'TypeScript',
      'Redux'
    ],
    description: 'We are seeking an enthusiastic Frontend Developer Intern to join our modern web UI team. You will work on real customer-facing web applications using React.js and Tailwind CSS, collaborating closely with senior software engineers.',
    responsibilities: [
      'Build responsive, high-performance UI components using React.js and Tailwind CSS',
      'Integrate client-side interfaces with backend RESTful APIs',
      'Write clean, modular, and maintainable code adhering to best practices',
      'Participate in daily agile standups and code review sessions'
    ],
    qualifications: [
      'Degree or Diploma in Computer Engineering / IT (2025/2026 Batch)',
      'Demonstrated hands-on projects built with React.js and modern JavaScript',
      'Familiarity with Git version control and GitHub workflows',
      'Strong problem-solving mindset and eagerness to learn fast'
    ],
    applicantCount: 14
  },
  {
    id: 'job-102',
    employerId: 'usr-employer-02',
    companyName: 'Infosys',
    companyLogo: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=120&auto=format&fit=crop&q=80',
    title: 'Junior Python & Backend Engineer',
    department: 'Backend Platform',
    jobType: 'Full-time',
    workplaceType: 'Remote',
    location: 'Pune / Remote, India',
    experienceLevel: 'Fresher (0 - 1 Year)',
    minCgpa: '7.0',
    stipendSalary: '₹5.0 - 7.0 LPA',
    duration: 'Permanent Full-Time',
    openings: 2,
    deadline: '2026-12-15',
    postedDate: '2026-10-18',
    status: 'Active',
    requiredSkills: [
      'Python',
      'RESTful APIs',
      'PostgreSQL',
      'Git & GitHub',
      'Data Structures & Algorithms'
    ],
    preferredSkills: [
      'FastAPI',
      'Docker',
      'Linux / Unix'
    ],
    description: 'Infosys is looking for a Junior Python Backend Engineer to build resilient microservices and data pipelines for global enterprise customers.',
    responsibilities: [
      'Develop backend APIs using Python frameworks and PostgreSQL',
      'Optimize database queries and schema migrations',
      'Write comprehensive unit tests for server-side logic',
      'Collaborate with frontend teams for seamless API integration'
    ],
    qualifications: [
      'Degree or Diploma in Computer Science / IT (2025 or 2026 Graduating)',
      'Solid command of Python programming and OOP concepts',
      'Good understanding of relational database queries and SQL joins'
    ],
    applicantCount: 22
  },
  {
    id: 'job-103',
    employerId: 'usr-employer-03',
    companyName: 'Zoho Corporation',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=80',
    title: 'Full Stack Web Development Intern',
    department: 'Product Engineering',
    jobType: 'Internship',
    workplaceType: 'Remote',
    location: 'Hyderabad / Remote, India',
    experienceLevel: 'Fresher / Entry Level',
    minCgpa: '7.5',
    stipendSalary: '₹20,000 / month',
    duration: '4-6 Months',
    openings: 4,
    deadline: '2026-11-20',
    postedDate: '2026-10-20',
    status: 'Active',
    requiredSkills: [
      'React.js',
      'Node.js',
      'Express.js',
      'MySQL',
      'JavaScript',
      'Git & GitHub'
    ],
    preferredSkills: [
      'MongoDB',
      'Tailwind CSS',
      'RESTful APIs'
    ],
    description: 'Exciting internship opportunity at Zoho Corporation for full-stack enthusiasts ready to contribute across our cloud SaaS product suite from database to UI.',
    responsibilities: [
      'Design RESTful web services in Node.js and Express',
      'Build intuitive dashboards in React.js',
      'Assist in troubleshooting production bugs and optimizing performance'
    ],
    qualifications: [
      'CSE / IT Student or Graduate',
      'At least 1-2 deployed full stack web projects on GitHub'
    ],
    applicantCount: 19
  },
  {
    id: 'job-104',
    employerId: 'usr-employer-04',
    companyName: 'Oracle',
    companyLogo: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=120&auto=format&fit=crop&q=80',
    title: 'Database & SQL Trainee',
    department: 'Data Operations',
    jobType: 'Full-time',
    workplaceType: 'On-site',
    location: 'Chennai, India',
    experienceLevel: 'Fresher',
    minCgpa: '7.0',
    stipendSalary: '₹4.8 - 6.5 LPA',
    duration: 'Full-time',
    openings: 2,
    deadline: '2026-12-01',
    postedDate: '2026-10-12',
    status: 'Active',
    requiredSkills: [
      'MySQL',
      'PostgreSQL',
      'SQL',
      'Database Management Systems (SQL)',
      'Linux / Unix'
    ],
    preferredSkills: [
      'Python',
      'Redis'
    ],
    description: 'Join Oracle as a junior database associate with an aptitude for SQL optimization, query tuning, and enterprise schema design.',
    responsibilities: [
      'Write complex analytical SQL queries, views, and stored procedures',
      'Monitor database performance, indexing, and backup integrity',
      'Assist data analysts with automated SQL extracts'
    ],
    qualifications: [
      'Degree or Diploma in CSE / IT or BCA',
      'Excellent grasp of ACID transactions, normalization, and relational algebra'
    ],
    applicantCount: 9
  },
  {
    id: 'job-105',
    employerId: 'usr-employer-05',
    companyName: 'Flipkart',
    companyLogo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=120&auto=format&fit=crop&q=80',
    title: 'Mobile App Developer (Flutter / React Native)',
    department: 'Mobile Engineering',
    jobType: 'Full-time',
    workplaceType: 'Hybrid',
    location: 'Bengaluru, India',
    experienceLevel: 'Fresher to 1 Year',
    minCgpa: '7.0',
    stipendSalary: '₹5.5 - 7.5 LPA',
    duration: 'Full-time',
    openings: 2,
    deadline: '2026-11-25',
    postedDate: '2026-10-16',
    status: 'Active',
    requiredSkills: [
      'Flutter',
      'React Native',
      'JavaScript',
      'RESTful APIs',
      'Git & GitHub'
    ],
    preferredSkills: [
      'Android SDK (Kotlin/Java)',
      'Firebase'
    ],
    description: 'Build high-scale cross-platform mobile commerce experiences for millions of shoppers across India with Flipkart Mobile Engineering.',
    responsibilities: [
      'Develop pixel-perfect cross-platform mobile views',
      'Integrate push notifications, authentication, and offline caching',
      'Publish and test testflight / APK builds'
    ],
    qualifications: [
      'Degree or Diploma in Computer Science',
      'Demonstrated portfolio of mobile apps published or on GitHub'
    ],
    applicantCount: 11
  },
  {
    id: 'job-106',
    employerId: 'usr-employer-06',
    companyName: 'Microsoft',
    companyLogo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&auto=format&fit=crop&q=80',
    title: 'Junior DevOps & Cloud Associate',
    department: 'DevOps & Infrastructure',
    jobType: 'Full-time',
    workplaceType: 'Hybrid',
    location: 'Mumbai / Hyderabad, India',
    experienceLevel: 'Fresher / Entry Level',
    minCgpa: '7.2',
    stipendSalary: '₹6.5 - 9.0 LPA',
    duration: 'Full-time',
    openings: 3,
    deadline: '2026-12-10',
    postedDate: '2026-10-14',
    status: 'Active',
    requiredSkills: [
      'Linux / Unix',
      'Docker',
      'Git & GitHub',
      'AWS',
      'CI/CD Pipelines'
    ],
    preferredSkills: [
      'Kubernetes',
      'Python',
      'Shell Scripting'
    ],
    description: 'Jumpstart your career in cloud engineering, containerization, and automated CI/CD deployments with Microsoft Cloud Engineering.',
    responsibilities: [
      'Containerize applications using Docker and Docker Compose',
      'Configure CI/CD pipelines using GitHub Actions',
      'Maintain cloud infrastructure monitoring and alerts'
    ],
    qualifications: [
      'CSE / IT Degree or Diploma with Linux command line fluency',
      'Hands-on experience with Docker containers and AWS free-tier services'
    ],
    applicantCount: 16
  },
  {
    id: 'job-107',
    employerId: 'usr-employer-07',
    companyName: 'Zomato',
    companyLogo: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=120&auto=format&fit=crop&q=80',
    title: 'AI & Machine Learning Intern',
    department: 'Applied AI Research',
    jobType: 'Internship',
    workplaceType: 'Hybrid',
    location: 'Gurugram, Haryana (Delhi NCR)',
    experienceLevel: 'Fresher / Entry Level',
    minCgpa: '7.5',
    stipendSalary: '₹25,000 / month (PPO up to ₹7.0 LPA)',
    duration: '6 Months Internship',
    openings: 4,
    deadline: '2026-12-20',
    postedDate: '2026-10-22',
    status: 'Active',
    requiredSkills: [
      'Python',
      'Machine Learning',
      'Pandas & NumPy',
      'Data Structures & Algorithms',
      'Git & GitHub'
    ],
    preferredSkills: [
      'RESTful APIs',
      'SQL',
      'TensorFlow'
    ],
    description: 'Join Zomato Gurugram Applied AI team to build intelligent restaurant search, delivery ETA prediction, and recommendation models.',
    responsibilities: [
      'Train and evaluate machine learning models on structured datasets',
      'Build data preprocessing workflows using Python, Pandas, and NumPy',
      'Expose model inference endpoints via lightweight REST APIs'
    ],
    qualifications: [
      'B.Tech / B.E. / Diploma in CSE, IT, or AI & Data Science',
      'Strong Python fundamentals and at least 1 ML project'
    ],
    applicantCount: 24
  },
  {
    id: 'job-108',
    employerId: 'usr-employer-08',
    companyName: 'Razorpay',
    companyLogo: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=120&auto=format&fit=crop&q=80',
    title: 'Junior Java & Spring Boot Developer',
    department: 'Payments Core',
    jobType: 'Full-time',
    workplaceType: 'On-site',
    location: 'Bengaluru / Noida, India',
    experienceLevel: 'Fresher (0 - 1 Year)',
    minCgpa: '7.0',
    stipendSalary: '₹6.0 - 8.5 LPA',
    duration: 'Permanent Full-Time',
    openings: 5,
    deadline: '2026-12-18',
    postedDate: '2026-10-21',
    status: 'Active',
    requiredSkills: [
      'Java',
      'Spring Boot',
      'MySQL',
      'Object-Oriented Programming (OOP)',
      'RESTful APIs'
    ],
    preferredSkills: [
      'Docker',
      'Git & GitHub',
      'Microservices'
    ],
    description: 'Build high-throughput UPI and digital banking backend services at Razorpay’s FinTech engineering campus.',
    responsibilities: [
      'Develop secure Spring Boot microservices with MySQL persistence',
      'Write unit and integration tests for payment APIs',
      'Collaborate with QA and security teams on code reviews'
    ],
    qualifications: [
      'Degree or Diploma in Computer Science / IT',
      'Solid understanding of Java OOP, collections, and relational databases'
    ],
    applicantCount: 18
  },
  {
    id: 'job-109',
    employerId: 'usr-employer-09',
    companyName: 'Adobe',
    companyLogo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=120&auto=format&fit=crop&q=80',
    title: 'Frontend & UI/UX Engineer',
    department: 'Design Engineering',
    jobType: 'Full-time',
    workplaceType: 'Hybrid',
    location: 'Noida / Bengaluru, India',
    experienceLevel: 'Fresher / Entry Level',
    minCgpa: '6.8',
    stipendSalary: '₹6.5 - 8.5 LPA',
    duration: 'Full-time',
    openings: 3,
    deadline: '2026-12-22',
    postedDate: '2026-10-23',
    status: 'Active',
    requiredSkills: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS'
    ],
    preferredSkills: [
      'Figma',
      'TypeScript',
      'Git & GitHub'
    ],
    description: 'Craft accessible, responsive creative web portals and interactive design tools with Adobe’s India Experience Cloud engineering team.',
    responsibilities: [
      'Translate Figma wireframes into reusable React + Tailwind components',
      'Optimize Core Web Vitals and mobile responsiveness',
      'Collaborate with product designers on interactive animations'
    ],
    qualifications: [
      'Any Computer Science, IT, or BCA graduate/diploma holder',
      'Live portfolio or GitHub showcase of frontend projects'
    ],
    applicantCount: 12
  },
  {
    id: 'job-110',
    employerId: 'usr-employer-10',
    companyName: 'Cisco',
    companyLogo: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=120&auto=format&fit=crop&q=80',
    title: 'Cloud & Network Security Trainee',
    department: 'Cloud Operations',
    jobType: 'Internship',
    workplaceType: 'On-site',
    location: 'Bengaluru / Ahmedabad, India',
    experienceLevel: 'Fresher / Entry Level',
    minCgpa: '7.0',
    stipendSalary: '₹24,000 / month',
    duration: '6 Months Internship',
    openings: 3,
    deadline: '2026-12-25',
    postedDate: '2026-10-24',
    status: 'Active',
    requiredSkills: [
      'Linux / Unix',
      'AWS',
      'Docker',
      'Git & GitHub',
      'Technical Communication'
    ],
    preferredSkills: [
      'Python',
      'CI/CD Pipelines',
      'Cybersecurity Fundamentals'
    ],
    description: 'Hands-on cloud infrastructure and network security traineeship with Cisco supporting regulated enterprise cloud deployments.',
    responsibilities: [
      'Monitor AWS VPC, IAM policies, and Linux server health',
      'Assist in automated container vulnerability scanning',
      'Document incident response runbooks'
    ],
    qualifications: [
      'CSE / IT / Cyber Security student or 2026 graduate',
      'Basic familiarity with Linux shell and cloud concepts'
    ],
    applicantCount: 10
  },
  {
    id: 'job-111',
    employerId: 'usr-employer-11',
    companyName: 'Atlassian',
    companyLogo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=120&auto=format&fit=crop&q=80',
    title: 'QA Automation & Software Testing Intern',
    department: 'Quality Engineering',
    jobType: 'Internship',
    workplaceType: 'Hybrid',
    location: 'Bengaluru / Remote, India',
    experienceLevel: 'Fresher / Entry Level',
    minCgpa: '6.5',
    stipendSalary: '₹28,000 / month',
    duration: '4 Months Internship',
    openings: 4,
    deadline: '2026-12-28',
    postedDate: '2026-10-25',
    status: 'Active',
    requiredSkills: [
      'JavaScript',
      'Python',
      'HTML5',
      'Git & GitHub',
      'Team Collaboration'
    ],
    preferredSkills: [
      'RESTful APIs',
      'MySQL',
      'Playwright / Selenium'
    ],
    description: 'Join Atlassian’s Quality Engineering & Testing team to automate end-to-end browser and API regression test suites for Jira and Confluence.',
    responsibilities: [
      'Write automated UI and REST API regression test scripts',
      'Log, reproduce, and verify bug fixes with developers',
      'Maintain test coverage reports across sprints'
    ],
    qualifications: [
      'Diploma / B.Tech / BCA student with strong attention to detail',
      'Basic scripting skills in JavaScript or Python'
    ],
    applicantCount: 15
  },
  {
    id: 'job-112',
    employerId: 'usr-employer-12',
    companyName: 'IBM India',
    companyLogo: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=120&auto=format&fit=crop&q=80',
    title: 'Backend & IoT Telemetry Developer',
    department: 'Smart Systems',
    jobType: 'Full-time',
    workplaceType: 'Hybrid',
    location: 'Kochi, Kerala',
    experienceLevel: 'Fresher (0 - 1 Year)',
    minCgpa: '7.0',
    stipendSalary: '₹4.8 - 6.4 LPA',
    duration: 'Full-time',
    openings: 2,
    deadline: '2026-12-30',
    postedDate: '2026-10-26',
    status: 'Active',
    requiredSkills: [
      'Python',
      'Node.js',
      'PostgreSQL',
      'RESTful APIs',
      'Linux / Unix'
    ],
    preferredSkills: [
      'Docker',
      'React.js',
      'Git & GitHub'
    ],
    description: 'Build real-time enterprise cloud and IoT telemetry ingestion APIs at IBM India’s Kochi Innovation Campus.',
    responsibilities: [
      'Ingest and store high-frequency sensor data in PostgreSQL',
      'Build real-time API endpoints for monitoring dashboards',
      'Optimize Linux edge-to-cloud worker services'
    ],
    qualifications: [
      'B.Tech / Diploma in CSE, IT, or Electronics & Computer Engineering',
      'Experience building REST APIs with Python or Node.js'
    ],
    applicantCount: 8
  },
  {
    id: 'job-113',
    employerId: 'usr-employer-13',
    companyName: 'Swiggy',
    companyLogo: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=120&auto=format&fit=crop&q=80',
    title: 'Junior Data Analyst (SQL & Python)',
    department: 'Business Intelligence',
    jobType: 'Internship',
    workplaceType: 'Remote',
    location: 'Bengaluru / Remote, India',
    experienceLevel: 'Fresher / Entry Level',
    minCgpa: '7.0',
    stipendSalary: '₹22,000 / month',
    duration: '6 Months Internship',
    openings: 3,
    deadline: '2026-12-27',
    postedDate: '2026-10-27',
    status: 'Active',
    requiredSkills: [
      'SQL',
      'MySQL',
      'Python',
      'Pandas & NumPy',
      'Technical Communication'
    ],
    preferredSkills: [
      'PostgreSQL',
      'Machine Learning',
      'Excel / Power BI'
    ],
    description: 'Turn hyperlocal delivery and customer logistics datasets into clear executive dashboards with Swiggy Analytics.',
    responsibilities: [
      'Clean and transform datasets using Python Pandas and SQL',
      'Create weekly KPI reports and cohort retention insights',
      'Collaborate with product managers on A/B test metrics'
    ],
    qualifications: [
      'Strong SQL querying skills and Python data manipulation experience',
      'Clear analytical communication skills'
    ],
    applicantCount: 17
  },
  {
    id: 'job-114',
    employerId: 'usr-employer-14',
    companyName: 'Salesforce',
    companyLogo: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=120&auto=format&fit=crop&q=80',
    title: 'Associate MERN Stack Developer',
    department: 'Digital Products',
    jobType: 'Full-time',
    workplaceType: 'Hybrid',
    location: 'Hyderabad, India',
    experienceLevel: 'Fresher (0 - 1 Year)',
    minCgpa: '6.8',
    stipendSalary: '₹6.5 - 8.5 LPA',
    duration: 'Full-time',
    openings: 4,
    deadline: '2026-12-29',
    postedDate: '2026-10-28',
    status: 'Active',
    requiredSkills: [
      'React.js',
      'Node.js',
      'Express.js',
      'JavaScript',
      'Tailwind CSS',
      'Git & GitHub'
    ],
    preferredSkills: [
      'MongoDB',
      'MySQL',
      'RESTful APIs'
    ],
    description: 'Join Salesforce Hyderabad to engineer modern full-stack SaaS CRM modules and enterprise cloud web applications.',
    responsibilities: [
      'Build responsive React frontends paired with Express/Node.js APIs',
      'Write clean, reusable UI components with Tailwind CSS',
      'Participate in agile sprint planning and deployments'
    ],
    qualifications: [
      'B.Tech / B.E. / Diploma / BCA in Computer Science or IT',
      'Hands-on React and Node.js project portfolio'
    ],
    applicantCount: 21
  },
  {
    id: 'job-115',
    employerId: 'usr-employer-15',
    companyName: 'Google',
    companyLogo: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=120&auto=format&fit=crop&q=80',
    title: 'Software Engineering Intern (Web & React)',
    department: 'Core Web Platforms',
    jobType: 'Internship',
    workplaceType: 'Hybrid',
    location: 'Hyderabad / Bengaluru, India',
    experienceLevel: 'Fresher / Student Intern',
    minCgpa: '7.5',
    stipendSalary: '₹45,000 / month',
    duration: '6 Months Internship',
    openings: 5,
    deadline: '2026-12-30',
    postedDate: '2026-10-29',
    status: 'Active',
    requiredSkills: [
      'JavaScript',
      'React.js',
      'Data Structures & Algorithms',
      'HTML5',
      'Git & GitHub'
    ],
    preferredSkills: [
      'TypeScript',
      'Python',
      'RESTful APIs'
    ],
    description: 'Work alongside Google engineers on high-speed web interfaces, accessibility tooling, and scalable developer experiences.',
    responsibilities: [
      'Design accessible UI workflows in modern JavaScript and React',
      'Write unit and end-to-end automated browser tests',
      'Collaborate across global engineering teams via code reviews'
    ],
    qualifications: [
      'Pursuing B.Tech / B.E. / Diploma in Computer Science or IT',
      'Strong problem-solving foundation and frontend project portfolio'
    ],
    applicantCount: 34
  },
  {
    id: 'job-116',
    employerId: 'usr-employer-16',
    companyName: 'Amazon',
    companyLogo: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=120&auto=format&fit=crop&q=80',
    title: 'Junior Cloud & Backend Developer',
    department: 'AWS & Retail Systems',
    jobType: 'Full-time',
    workplaceType: 'Hybrid',
    location: 'Bengaluru, India',
    experienceLevel: 'Fresher (0 - 1 Year)',
    minCgpa: '7.0',
    stipendSalary: '₹7.5 - 10.0 LPA',
    duration: 'Permanent Full-Time',
    openings: 4,
    deadline: '2026-12-31',
    postedDate: '2026-10-29',
    status: 'Active',
    requiredSkills: [
      'Java',
      'AWS',
      'Data Structures & Algorithms',
      'SQL',
      'RESTful APIs'
    ],
    preferredSkills: [
      'Docker',
      'Python',
      'Linux / Unix'
    ],
    description: 'Build highly available distributed backend services and cloud automation pipelines powering Amazon India.',
    responsibilities: [
      'Develop low-latency backend microservices on AWS infrastructure',
      'Optimize SQL query performance and service observability',
      'Participate in operational excellence reviews'
    ],
    qualifications: [
      'Degree or Diploma in Computer Science / Software Engineering',
      'Solid understanding of algorithms, APIs, and relational databases'
    ],
    applicantCount: 29
  },
  {
    id: 'job-117',
    employerId: 'usr-employer-17',
    companyName: 'NVIDIA',
    companyLogo: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=120&auto=format&fit=crop&q=80',
    title: 'Python & Applied AI Engineering Intern',
    department: 'Accelerated Computing',
    jobType: 'Internship',
    workplaceType: 'Hybrid',
    location: 'Pune, India',
    experienceLevel: 'Fresher / Entry Level',
    minCgpa: '7.5',
    stipendSalary: '₹35,000 / month',
    duration: '6 Months Internship',
    openings: 3,
    deadline: '2026-12-28',
    postedDate: '2026-10-30',
    status: 'Active',
    requiredSkills: [
      'Python',
      'Machine Learning',
      'Pandas & NumPy',
      'Linux / Unix',
      'Git & GitHub'
    ],
    preferredSkills: [
      'Docker',
      'SQL',
      'RESTful APIs'
    ],
    description: 'Accelerate deep learning inference workflows, Python data tooling, and GPU developer benchmarks with NVIDIA Pune.',
    responsibilities: [
      'Benchmark Python ML pipelines and optimize memory efficiency',
      'Automate dataset validation and model evaluation scripts',
      'Document performance findings for engineering teams'
    ],
    qualifications: [
      'Computer Science / AI student with hands-on Python ML projects',
      'Comfortable working in Linux environments'
    ],
    applicantCount: 27
  },
  {
    id: 'job-118',
    employerId: 'usr-employer-18',
    companyName: 'CRED',
    companyLogo: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=120&auto=format&fit=crop&q=80',
    title: 'Product UI & Full-Stack Engineer',
    department: 'Consumer FinTech',
    jobType: 'Full-time',
    workplaceType: 'On-site',
    location: 'Bengaluru, India',
    experienceLevel: 'Fresher (0 - 1 Year)',
    minCgpa: '7.0',
    stipendSalary: '₹7.0 - 9.5 LPA',
    duration: 'Permanent Full-Time',
    openings: 3,
    deadline: '2026-12-30',
    postedDate: '2026-10-30',
    status: 'Active',
    requiredSkills: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'RESTful APIs'
    ],
    preferredSkills: [
      'TypeScript',
      'PostgreSQL',
      'Git & GitHub'
    ],
    description: 'Craft high-craft financial experiences, smooth micro-interactions, and resilient backend APIs with CRED Engineering.',
    responsibilities: [
      'Build responsive, high-frame-rate React product interfaces',
      'Design clean API contracts in Node.js with strong validation',
      'Collaborate closely with design and product leads'
    ],
    qualifications: [
      'Demonstrated portfolio of polished web or mobile applications',
      'Strong command of JavaScript, CSS animations, and React'
    ],
    applicantCount: 25
  }
];

export const INITIAL_APPLICATIONS = [
  {
    id: 'app-001',
    jobId: 'job-101',
    studentId: 'usr-student-01',
    studentName: 'Aarav Sharma',
    studentEmail: 'aarav.sharma@polytechnic.edu',
    jobTitle: 'Frontend React Developer Intern',
    companyName: 'Tata Consultancy Services (TCS)',
    status: 'Shortlisted', // 'Applied' | 'Under Review' | 'Shortlisted' | 'Interview Scheduled' | 'Accepted' | 'Rejected'
    appliedAt: '2026-10-16T14:20:00Z',
    updatedAt: '2026-10-19T09:45:00Z',
    matchPercentage: 92,
    resumeFileName: 'Aarav_Sharma_CSE_Resume.pdf',
    coverNote: 'I have built multiple production-style web apps using React.js and Tailwind CSS, and my capstone project directly aligns with the technical requirements of this internship.',
    employerFeedback: 'Strong project portfolio with clean React component code. Shortlisted for Round 1 Technical Discussion on Oct 25th.'
  },
  {
    id: 'app-002',
    jobId: 'job-103',
    studentId: 'usr-student-01',
    studentName: 'Aarav Sharma',
    studentEmail: 'aarav.sharma@polytechnic.edu',
    jobTitle: 'Full Stack Web Development Intern',
    companyName: 'Zoho Corporation',
    status: 'Interview Scheduled',
    appliedAt: '2026-10-17T11:00:00Z',
    updatedAt: '2026-10-21T16:30:00Z',
    matchPercentage: 86,
    resumeFileName: 'Aarav_Sharma_CSE_Resume.pdf',
    coverNote: 'Experienced in MERN stack development and relational databases. Eager to contribute to product engineering.',
    employerFeedback: 'Scheduled: Live Pair-Programming with Senior Architect on Google Meet (Oct 28, 2:00 PM IST).'
  },
  {
    id: 'app-003',
    jobId: 'job-102',
    studentId: 'usr-student-01',
    studentName: 'Aarav Sharma',
    studentEmail: 'aarav.sharma@polytechnic.edu',
    jobTitle: 'Junior Python & Backend Engineer',
    companyName: 'Infosys',
    status: 'Under Review',
    appliedAt: '2026-10-19T08:15:00Z',
    updatedAt: '2026-10-20T12:00:00Z',
    matchPercentage: 68,
    resumeFileName: 'Aarav_Sharma_CSE_Resume.pdf',
    coverNote: 'Interested in Python microservices and PostgreSQL backend design.',
    employerFeedback: 'Application received and currently under review by technical hiring manager.'
  },
  // Candidate applications for Employer view (Priya Patel at TCS sees job-101 applicants)
  {
    id: 'app-004',
    jobId: 'job-101',
    studentId: 'usr-student-02',
    studentName: 'Sneha Kulkarni',
    studentEmail: 'sneha.k@polytechnic.edu',
    jobTitle: 'Frontend React Developer Intern',
    companyName: 'Tata Consultancy Services (TCS)',
    status: 'Under Review',
    appliedAt: '2026-10-18T15:30:00Z',
    updatedAt: '2026-10-18T15:30:00Z',
    matchPercentage: 58,
    resumeFileName: 'Sneha_Kulkarni_Resume.pdf',
    coverNote: 'Keen to expand from Python ML into frontend web development.',
    employerFeedback: 'Profile reviewed. Strong Python background, evaluating frontend competency.'
  },
  {
    id: 'app-005',
    jobId: 'job-101',
    studentId: 'usr-student-03',
    studentName: 'Rohan Deshmukh',
    studentEmail: 'rohan.d@polytechnic.edu',
    jobTitle: 'Frontend React Developer Intern',
    companyName: 'Tata Consultancy Services (TCS)',
    status: 'Applied',
    appliedAt: '2026-10-21T10:10:00Z',
    updatedAt: '2026-10-21T10:10:00Z',
    matchPercentage: 45,
    resumeFileName: 'Rohan_Deshmukh_Resume.pdf',
    coverNote: 'Interested in full stack and frontend roles.',
    employerFeedback: ''
  }
];

export const INITIAL_AUDIT_LOGS = [
  {
    id: 'log-1',
    action: 'JOB_APPROVED',
    performedBy: 'Prof. Rajesh Verma (Admin)',
    details: 'Approved listing "Frontend React Developer Intern" by Tata Consultancy Services (TCS)',
    timestamp: '2026-10-15T10:00:00Z'
  },
  {
    id: 'log-2',
    action: 'ROLE_VERIFIED',
    performedBy: 'Prof. Rajesh Verma (Admin)',
    details: 'Verified employer account credentials for Tata Consultancy Services (TCS) (Priya Patel)',
    timestamp: '2026-10-15T09:30:00Z'
  },
  {
    id: 'log-3',
    action: 'SKILL_CATALOGUE_UPDATED',
    performedBy: 'Prof. Rajesh Verma (Admin)',
    details: 'Added "Supabase" and "FastAPI" to platform skill catalogue',
    timestamp: '2026-10-14T16:20:00Z'
  }
];
