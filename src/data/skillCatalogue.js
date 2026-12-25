// Master Skill Catalogue with categories, aliases, and popular related tags
export const SKILL_CATEGORIES = [
  'Programming Languages',
  'Frontend Development',
  'Backend Development',
  'Databases & Storage',
  'Cloud & DevOps',
  'Mobile App Development',
  'AI & Machine Learning',
  'Cybersecurity & Networking',
  'Core Computer Science',
  'Soft Skills & Management'
];

export const INITIAL_SKILLS = [
  // Programming Languages
  { id: 'sk-c', name: 'C', category: 'Programming Languages', aliases: ['c programming', 'c lang'] },
  { id: 'sk-cpp', name: 'C++', category: 'Programming Languages', aliases: ['cpp', 'c plus plus'] },
  { id: 'sk-java', name: 'Java', category: 'Programming Languages', aliases: ['core java', 'java se', 'j2se'] },
  { id: 'sk-python', name: 'Python', category: 'Programming Languages', aliases: ['python3', 'py'] },
  { id: 'sk-javascript', name: 'JavaScript', category: 'Programming Languages', aliases: ['js', 'ecmascript', 'es6'] },
  { id: 'sk-typescript', name: 'TypeScript', category: 'Programming Languages', aliases: ['ts'] },
  { id: 'sk-php', name: 'PHP', category: 'Programming Languages', aliases: ['php7', 'php8'] },
  { id: 'sk-csharp', name: 'C#', category: 'Programming Languages', aliases: ['c sharp', 'c-sharp', '.net c#'] },

  // Frontend Development
  { id: 'sk-html', name: 'HTML5', category: 'Frontend Development', aliases: ['html', 'semantic html'] },
  { id: 'sk-css', name: 'CSS3', category: 'Frontend Development', aliases: ['css', 'css styling'] },
  { id: 'sk-react', name: 'React.js', category: 'Frontend Development', aliases: ['react', 'reactjs'] },
  { id: 'sk-nextjs', name: 'Next.js', category: 'Frontend Development', aliases: ['nextjs', 'next'] },
  { id: 'sk-vue', name: 'Vue.js', category: 'Frontend Development', aliases: ['vue', 'vuejs'] },
  { id: 'sk-angular', name: 'Angular', category: 'Frontend Development', aliases: ['angularjs', 'angular 2+'] },
  { id: 'sk-tailwind', name: 'Tailwind CSS', category: 'Frontend Development', aliases: ['tailwind', 'tailwindcss'] },
  { id: 'sk-bootstrap', name: 'Bootstrap', category: 'Frontend Development', aliases: ['bootstrap 5', 'bootstrap 4'] },
  { id: 'sk-redux', name: 'Redux', category: 'Frontend Development', aliases: ['redux toolkit', 'rtk'] },

  // Backend Development
  { id: 'sk-nodejs', name: 'Node.js', category: 'Backend Development', aliases: ['node', 'nodejs'] },
  { id: 'sk-express', name: 'Express.js', category: 'Backend Development', aliases: ['express', 'expressjs'] },
  { id: 'sk-django', name: 'Django', category: 'Backend Development', aliases: ['django framework'] },
  { id: 'sk-flask', name: 'Flask', category: 'Backend Development', aliases: ['flask framework'] },
  { id: 'sk-fastapi', name: 'FastAPI', category: 'Backend Development', aliases: ['fast api'] },
  { id: 'sk-springboot', name: 'Spring Boot', category: 'Backend Development', aliases: ['spring', 'springboot'] },
  { id: 'sk-aspnet', name: 'ASP.NET Core', category: 'Backend Development', aliases: ['asp.net', '.net core'] },
  { id: 'sk-restapi', name: 'RESTful APIs', category: 'Backend Development', aliases: ['rest api', 'api development', 'restful services'] },
  { id: 'sk-graphql', name: 'GraphQL', category: 'Backend Development', aliases: ['gql'] },

  // Databases & Storage
  { id: 'sk-mysql', name: 'MySQL', category: 'Databases & Storage', aliases: ['mysql database'] },
  { id: 'sk-postgresql', name: 'PostgreSQL', category: 'Databases & Storage', aliases: ['postgres', 'postgresql database'] },
  { id: 'sk-mongodb', name: 'MongoDB', category: 'Databases & Storage', aliases: ['mongo', 'mongodb database'] },
  { id: 'sk-sqlite', name: 'SQLite', category: 'Databases & Storage', aliases: ['sqlite3'] },
  { id: 'sk-redis', name: 'Redis', category: 'Databases & Storage', aliases: ['redis cache'] },
  { id: 'sk-supabase', name: 'Supabase', category: 'Databases & Storage', aliases: ['supabase db'] },
  { id: 'sk-sql', name: 'SQL', category: 'Databases & Storage', aliases: ['structured query language', 'rdbms'] },

  // Cloud & DevOps
  { id: 'sk-git', name: 'Git & GitHub', category: 'Cloud & DevOps', aliases: ['git', 'github', 'version control', 'gitlab'] },
  { id: 'sk-docker', name: 'Docker', category: 'Cloud & DevOps', aliases: ['containerization', 'docker compose'] },
  { id: 'sk-kubernetes', name: 'Kubernetes', category: 'Cloud & DevOps', aliases: ['k8s'] },
  { id: 'sk-aws', name: 'AWS', category: 'Cloud & DevOps', aliases: ['amazon web services', 'ec2', 's3', 'lambda'] },
  { id: 'sk-azure', name: 'Microsoft Azure', category: 'Cloud & DevOps', aliases: ['azure', 'azure cloud'] },
  { id: 'sk-gcp', name: 'Google Cloud Platform', category: 'Cloud & DevOps', aliases: ['gcp', 'google cloud'] },
  { id: 'sk-linux', name: 'Linux / Unix', category: 'Cloud & DevOps', aliases: ['linux commands', 'ubuntu', 'bash', 'shell scripting'] },
  { id: 'sk-cicd', name: 'CI/CD Pipelines', category: 'Cloud & DevOps', aliases: ['ci/cd', 'github actions', 'jenkins'] },

  // Mobile App Development
  { id: 'sk-flutter', name: 'Flutter', category: 'Mobile App Development', aliases: ['flutter dart', 'dart'] },
  { id: 'sk-reactnative', name: 'React Native', category: 'Mobile App Development', aliases: ['react-native'] },
  { id: 'sk-android', name: 'Android SDK (Kotlin/Java)', category: 'Mobile App Development', aliases: ['android', 'kotlin', 'android studio'] },

  // AI & Machine Learning
  { id: 'sk-ml', name: 'Machine Learning', category: 'AI & Machine Learning', aliases: ['ml', 'scikit-learn', 'data modeling'] },
  { id: 'sk-deeplearning', name: 'Deep Learning', category: 'AI & Machine Learning', aliases: ['neural networks', 'dl'] },
  { id: 'sk-tensorflow', name: 'TensorFlow', category: 'AI & Machine Learning', aliases: ['tf'] },
  { id: 'sk-pytorch', name: 'PyTorch', category: 'AI & Machine Learning', aliases: ['torch'] },
  { id: 'sk-nlp', name: 'Natural Language Processing', category: 'AI & Machine Learning', aliases: ['nlp', 'text processing'] },
  { id: 'sk-pandas', name: 'Pandas & NumPy', category: 'AI & Machine Learning', aliases: ['pandas', 'numpy', 'data analysis'] },

  // Cybersecurity & Networking
  { id: 'sk-cybersec', name: 'Cybersecurity Fundamentals', category: 'Cybersecurity & Networking', aliases: ['infosec', 'security'] },
  { id: 'sk-networking', name: 'Computer Networks', category: 'Cybersecurity & Networking', aliases: ['networking', 'tcp/ip', 'dns', 'http/https'] },
  { id: 'sk-ethicalhacking', name: 'Ethical Hacking & Penetration Testing', category: 'Cybersecurity & Networking', aliases: ['ethical hacking', 'pen testing', 'vulnerability assessment'] },

  // Core Computer Science
  { id: 'sk-dsa', name: 'Data Structures & Algorithms', category: 'Core Computer Science', aliases: ['dsa', 'algorithms', 'data structures'] },
  { id: 'sk-oops', name: 'Object-Oriented Programming (OOP)', category: 'Core Computer Science', aliases: ['oops', 'oop', 'object oriented'] },
  { id: 'sk-os', name: 'Operating Systems', category: 'Core Computer Science', aliases: ['os concepts', 'process scheduling', 'concurrency'] },
  { id: 'sk-sdlc', name: 'Software Engineering & SDLC', category: 'Core Computer Science', aliases: ['sdlc', 'agile', 'scrum'] },

  // Soft Skills & Management
  { id: 'sk-communication', name: 'Technical Communication', category: 'Soft Skills & Management', aliases: ['communication', 'presentation'] },
  { id: 'sk-teamwork', name: 'Team Collaboration', category: 'Soft Skills & Management', aliases: ['team player', 'collaboration'] },
  { id: 'sk-problemsolving', name: 'Analytical & Problem Solving', category: 'Soft Skills & Management', aliases: ['problem solving', 'troubleshooting'] },
  { id: 'sk-timemanagement', name: 'Time Management', category: 'Soft Skills & Management', aliases: ['time management', 'prioritization'] }
];
