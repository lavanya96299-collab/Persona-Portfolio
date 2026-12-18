// Configurable contact email placeholder - update VITE_CONTACT_EMAIL in .env or change the fallback below.
export const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || 'lavanya.cse@example.com';

export const PERSONAL_INFO = {
  name: 'Lavanya',
  role: 'Aspiring Full Stack Developer',
  subtitle: 'Building Ideas into Digital Solutions.',
  heroIntro:
    'Third-year Computer Science and Engineering student at Bannari Amman Institute of Technology, passionate about crafting scalable web applications with clean interfaces and reliable backend architectures.',
  college: 'Bannari Amman Institute of Technology',
  department: 'Computer Science and Engineering',
  degree: 'B.E. Computer Science and Engineering',
  graduationYear: '2028',
  cgpa: '6.0',
  school: 'KG Girls Higher Secondary School',
  tenthPercentage: '84.4%',
  twelfthPercentage: '84%',
  linkedin: 'https://linkedin.com/in/lavanya-a-353447355',
  github: 'https://github.com/lavanya96299-collab',
  email: CONTACT_EMAIL,
  resumeFile: '/Lavanya_Resume.pdf',
  location: 'Tamil Nadu, India',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SKILLS = [
  {
    id: 'java',
    name: 'Java',
    category: 'Backend & OOP',
    description:
      'Object-oriented programming, data structures, problem solving, and modular application logic.',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Relational Databases',
    description:
      'Schema design, complex queries, joins, constraints, and structured relational data management.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Semantic Markup',
    description:
      'Accessible, SEO-friendly document structure using modern HTML5 standards and landmarks.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Responsive Styling',
    description:
      'Modern Flexbox, Grid, animations, glassmorphism, and mobile-first responsive layouts.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Full Stack Language',
    description:
      'ES6+ syntax, asynchronous API integration, DOM interactions, and full-stack application logic.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'NoSQL Database',
    description:
      'Document-oriented data modeling, Mongoose schemas, validation, and persistent API storage.',
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'college',
    period: '2024 – 2028 (3rd Year)',
    institution: PERSONAL_INFO.college,
    qualification: PERSONAL_INFO.degree,
    scoreLabel: 'CGPA',
    scoreValue: PERSONAL_INFO.cgpa,
    details:
      'Pursuing undergraduate studies in Computer Science and Engineering with core focus on programming fundamentals, database management, and full-stack web development.',
  },
  {
    id: 'school-12',
    period: 'Higher Secondary (12th Grade)',
    institution: PERSONAL_INFO.school,
    qualification: 'Higher Secondary Certificate (HSC)',
    scoreLabel: 'Percentage',
    scoreValue: PERSONAL_INFO.twelfthPercentage,
    details:
      'Completed higher secondary education with strong analytical and problem-solving foundations.',
  },
  {
    id: 'school-10',
    period: 'Secondary School (10th Grade)',
    institution: PERSONAL_INFO.school,
    qualification: 'Secondary School Leaving Certificate (SSLC)',
    scoreLabel: 'Percentage',
    scoreValue: PERSONAL_INFO.tenthPercentage,
    details:
      'Completed secondary education with consistent academic performance.',
  },
];
