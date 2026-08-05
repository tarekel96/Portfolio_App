import type { Capability, Profile } from './types.ts';

export const profile: Profile = {
  name: 'Tarek El-Hajjaoui',
  title: 'Senior Fullstack Developer',
  location: 'Southern California',
  email: 'tarekel96@gmail.com',

  headline:
    'Senior full-stack software engineer building cloud-native platforms, AI-powered workflows, and reliable data systems.',
  subheadline:
    'I design backend-heavy systems on AWS and bring full-stack, data engineering, and applied machine-learning experience to complex product problems.',

  bio: [
    'I am a Senior Fullstack Developer who builds cloud-native applications, distributed backend systems, and AI-powered workflows. My recent work has focused on event-driven platforms and document-intelligence systems on AWS, including reusable extraction services, configurable generative-AI workflows, workflow observability, and automated end-to-end validation.',
    'My background extends across the full application and data lifecycle. I have designed high-throughput APIs and Kafka pipelines, built Python/SQL ETL systems and analytics platforms, led full-stack modernizations spanning Flask services and React/frontend development, and completed a Master of Data Science with applied computer-vision research. That range helps me connect architecture, implementation, data, and user experience rather than treating them as separate concerns.',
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
  // `public/` and set this to its path — the header, hero, and contact buttons
  // all appear automatically.
  resumeUrl: null,

  // Set to null to render the hero without a portrait.
  photoUrl: '/assets/tarek.jpg',
};

/**
 * The restrained set of highlighted capabilities on the home page.
 * Ordered to match the narrative hierarchy: backend/AWS first, breadth after.
 */
export const capabilities: Capability[] = [
  {
    icon: 'cloud',
    title: 'AWS & Serverless Architecture',
    description:
      'Event-driven systems built on Lambda, S3, SQS, Step Functions, EventBridge, and DocumentDB, with persistent workflow state and stage-level observability.',
  },
  {
    icon: 'backend',
    title: 'Backend & Distributed Systems',
    description:
      'Python and FastAPI services, REST API design, schema-driven transformation of complex industry data, and asynchronous coordination across decoupled stages.',
  },
  {
    icon: 'ai',
    title: 'AI Application Platforms',
    description:
      'Document intelligence with Bedrock, Textract, and Comprehend — reusable prompting engines, structured output schemas, and validated generated configuration.',
  },
  {
    icon: 'data',
    title: 'Data Engineering',
    description:
      'ETL pipelines, dimensional and normalized data modeling, Kafka streaming, and analytics platforms across Snowflake, BigQuery, Databricks, and SQL Server.',
  },
  {
    icon: 'frontend',
    title: 'Full-Stack Delivery',
    description:
      'React applications with Redux and Context, Backend-for-Frontend design, asynchronous UI workflows, and GraphQL data integration.',
  },
  {
    icon: 'leadership',
    title: 'Technical Leadership',
    description:
      'Technical lead on compliance modernization, mentoring junior engineers, mob programming, code review, and requirements work directly with business stakeholders.',
  },
];
