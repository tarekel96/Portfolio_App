import type { ExpertiseArea, Profile } from './types.ts';

export const profile: Profile = {
  name: 'Tarek El-Hajjaoui',
  title: 'Senior Full-Stack Developer',
  location: 'Southern California',
  email: 'tarekel96@gmail.com',

  headline: 'Senior Full-Stack Software Engineer',
  subheadline:
    'I build backend services, distributed systems, and AI-powered applications on AWS.',

  bio: [
    'I’m a Senior Full-Stack Developer at Pacific Life. I design cloud-native applications on AWS, from backend APIs and distributed, event-driven systems to the interfaces people use to review their results. A focus of my work is building production AI applications that turn unstructured documents into data people can validate and use.',
    'I lead technical design, work with business partners, and mentor junior engineers. I hold a Master of Data Science from the University of California, Irvine, and a bachelor’s degree in Software Engineering from Chapman University. My data science training helps me evaluate model behavior and design better checks for AI-assisted workflows.',
  ],

  links: [
    { label: 'GitHub', href: 'https://github.com/tarekel96', icon: 'github' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/tarek-e-0a2b1a132/',
      icon: 'linkedin',
    },
    { label: 'Email', href: 'mailto:tarekel96@gmail.com', icon: 'email' },
  ],

  // No public resume download by choice. To offer one later, drop the PDF in
  // `public/` and set this to its path — the hero, header, contact, and
  // mobile-drawer links all appear automatically.
  resumeUrl: null,

  photoUrl: '/assets/tarek.jpg',
};

export const expertise: ExpertiseArea[] = [
  {
    icon: 'fullstack',
    title: 'Languages, Frameworks & Databases',
    technologies: ['Python', 'JavaScript', 'SQL', 'FastAPI', 'Flask', 'React', 'MongoDB (Amazon DocumentDB)'],
  },
  {
    icon: 'cloud',
    title: 'Cloud & Infrastructure',
    technologies: [
      'AWS Lambda',
      'AWS Step Functions',
      'Amazon S3',
      'Amazon SNS',
      'Amazon SQS',
      'Amazon ECS Fargate',
      'Docker',
      'Terraform',
    ],
  },
  {
    icon: 'ai',
    title: 'AI Engineering',
    technologies: [
      'Amazon Bedrock',
      'Bedrock Data Automation',
      'LLM Integration',
      'Prompt Engineering',
      'Document Intelligence',
      'Structured Data Extraction',
      'Amazon Textract',
      'Amazon Comprehend',
    ],
  },
  {
    icon: 'data',
    title: 'Architecture & Developer Tools',
    technologies: [
      'Distributed Systems',
      'Event-Driven Systems',
      'REST APIs',
      'CI/CD',
      'Azure DevOps',
      'Claude Code',
      'Codex',
    ],
  },
];
