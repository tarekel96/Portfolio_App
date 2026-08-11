import type { ExpertiseArea, Profile } from './types.ts';

export const profile: Profile = {
  name: 'Tarek El-Hajjaoui',
  title: 'Senior Fullstack Developer',
  location: 'Southern California',
  email: 'tarekel96@gmail.com',

  headline: 'Senior Full-Stack Software Engineer',
  subheadline:
    'I build reliable cloud, data, and AI-enabled platforms on AWS — the backend services, the distributed workflows, and the interfaces on top.',

  // ~95 words. Connects the four threads without retelling the timeline below.
  bio: 'I am a Senior Fullstack Developer at Pacific Life, where I design event-driven platforms and document-intelligence systems on AWS. Most of my work is backend — Python services, distributed workflows, and the tooling that makes them observable — but I have led full-stack delivery through React and owned the data layer underneath it: ETL, normalization, and streaming at volume. An M.S. in Data Science and applied computer-vision research at CHOC give me a working understanding of the ML side, which matters more now that the AI platforms I build are production systems.',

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

/**
 * Four areas, one sentence each. This replaced a six-card capability grid plus
 * a separate six-group skills section that said much of the same thing twice.
 * Technologies are representative, not an inventory.
 */
export const expertise: ExpertiseArea[] = [
  {
    icon: 'fullstack',
    title: 'Full-Stack Engineering',
    description:
      'Python services and REST APIs on the backend, React on the front, and the Backend-for-Frontend layer that keeps the contract between them honest.',
    technologies: ['Python', 'FastAPI', 'Flask', 'React', 'Redux', 'REST APIs'],
  },
  {
    icon: 'cloud',
    title: 'AWS & Cloud Platforms',
    description:
      'Event-driven serverless architecture with durable workflow state, built so you can always answer where a job is and why it failed.',
    technologies: [
      'Lambda',
      'Step Functions',
      'SQS',
      'S3',
      'DocumentDB',
      'CloudWatch',
    ],
  },
  {
    icon: 'data',
    title: 'Data Engineering',
    description:
      'ETL and normalization across source systems that disagree with each other, plus high-volume streaming and warehouse work.',
    technologies: [
      'SQL',
      'Kafka',
      'Snowflake',
      'BigQuery',
      'SQL Server',
      'Power BI',
    ],
  },
  {
    icon: 'ai',
    title: 'Applied AI & Machine Learning',
    description:
      'Document intelligence and generative-AI workflows in production, grounded in an M.S. in Data Science and hands-on model experimentation.',
    technologies: [
      'Bedrock',
      'Bedrock Data Automation',
      'Textract',
      'Comprehend',
      'scikit-learn',
      'pandas',
    ],
  },
];
