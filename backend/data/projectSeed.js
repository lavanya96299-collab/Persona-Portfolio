import Project from '../models/Project.js';

const initialProjects = [
  {
    id: 'grievance-portal',
    title: 'Multilingual Public Grievance Redressal Portal',
    category: 'Digital India Initiative',
    shortDescription:
      'A Digital India aligned citizen service platform enabling multilingual complaint submission with automated semantic ticket routing and department-based assignment.',
    technologies: ['Multilingual NLP', 'Semantic Routing', 'Web Portal', 'Database'],
    githubUrl: 'https://github.com/lavanya96299-collab',
    highlights: [
      'Digital India aligned workflow designed to improve citizen accessibility across regional languages.',
      'Multilingual complaint submission so users can file grievances in their preferred language.',
      'Automated semantic ticket routing to classify issues by context and intent.',
      'Department-based complaint assignment for faster tracking and structured resolution.',
    ],
    architectureNote:
      'Focuses on reducing manual triage bottlenecks by pairing language-inclusive intake forms with semantic categorization and department-level routing.',
    order: 1,
  },
  {
    id: 'video-moderation',
    title: 'AI-Powered Real-Time Video Content Moderation',
    category: 'AI & Safety Engineering',
    shortDescription:
      'An intelligent video safety monitoring system built for real-time AI-based content analysis, automated classification, and proactive policy safety checks.',
    technologies: ['AI Analysis', 'Video Processing', 'Classification', 'Safety Monitoring'],
    githubUrl: 'https://github.com/lavanya96299-collab',
    highlights: [
      'AI-based video content analysis pipeline for inspecting incoming video streams.',
      'Automated content classification to distinguish safe media from flagged categories.',
      'Real-time safety monitoring alerts to support timely moderation decisions.',
    ],
    architectureNote:
      'Designed around continuous frame/segment evaluation and automated classification flags to keep digital media platforms safer.',
    order: 2,
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    category: 'Full Stack Web Application',
    shortDescription:
      'A responsive, modern full-stack developer portfolio featuring a React frontend, Express REST API, input validation, and MongoDB persistence for contact inquiries.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'CSS3'],
    githubUrl: 'https://github.com/lavanya96299-collab',
    highlights: [
      'Responsive React single-page interface with glassmorphism UI, smooth navigation, and project modals.',
      'RESTful Node.js and Express backend with Helmet security headers, CORS, and rate limiting.',
      'MongoDB and Mongoose schema validation for storing real contact submissions safely.',
    ],
    architectureNote:
      'Built end-to-end with clean separation of concerns between React sections, API services, Express controllers, and Mongoose models.',
    order: 3,
  },
];

export async function seedProjectsIfEmpty() {
  if ((await Project.estimatedDocumentCount()) > 0) return;
  await Project.insertMany(initialProjects);
  console.log(`Seeded ${initialProjects.length} portfolio projects.`);
}
