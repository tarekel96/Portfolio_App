import { profile } from './profile.ts';
import type { Education, Role } from './types.ts';

export const roles: Role[] = [
  {
    id: 'pacific-life-senior',
    company: 'Pacific Life',
    title: profile.title,
    location: 'Newport Beach, CA',
    period: 'March 2024 — Present',
    highlights: [
      'Built reusable document extraction with Amazon Bedrock Data Automation and configurable schemas, making it easier to onboard new forms and reducing manual data entry.',
      'Developed in-house medical document summarization with OCR, configurable LLMs, privacy-preserving processing, and structured outputs, reducing reliance on third-party services.',
      'Used LLMs to map unstructured information across documents to structured fields and suggest schema-aware corrections, shifting work toward review and validation.',
      'Built AI-assisted email features that summarize threads, suggest contextual replies, and recommend follow-up actions.',
      'Designed Python and FastAPI services for high-volume workloads on AWS, using asynchronous messaging and workflow orchestration to coordinate distributed processing.',
      'Built schema-driven transformations that normalize complex data into consistent records for downstream applications.',
      'Led a full-stack modernization, owning architectural decisions, collaborating with business partners, and mentoring junior engineers.',
    ],
    stack: ['Python', 'FastAPI', 'Flask', 'React', 'AWS', 'Amazon Bedrock'],
  },
  {
    id: 'mr-cooper',
    company: 'Mr. Cooper Group (now Rocket Mortgage)',
    title: 'Software Developer',
    location: 'Dallas, TX (remote)',
    period: 'June 2023 — March 2024',
    highlights: [
      'Introduced connection pooling for Python and Snowflake REST APIs to improve response times and support higher throughput.',
      'Built a GCP pipeline that transformed unstructured chatbot data into queryable BigQuery datasets for analysis and reporting.',
      'Built Java and Kafka pipelines that automated the transition of loans from origination to servicing.',
    ],
    stack: ['Python', 'Java', 'Kafka', 'Snowflake', 'GCP', 'BigQuery'],
  },
  {
    id: 'pacific-life-etl',
    company: 'Pacific Life',
    title: 'ETL Developer',
    location: 'Newport Beach, CA',
    period: 'May 2022 — June 2023',
    highlights: [
      'Built a Python and SQL ETL platform that unified endpoint data from multiple sources, reduced manual reporting, and helped security analysts identify gaps in endpoint coverage.',
    ],
    stack: ['Python', 'SQL', 'SQL Server', 'Power BI'],
  },
  {
    id: 'humanid',
    company: 'humanID',
    title: 'Software Developer Intern',
    location: 'Cambridge, MA (remote)',
    period: 'January 2021 — April 2022',
    highlights: [
      'Built Python and SQL REST APIs with role-based access controls, improved database performance through query and index tuning, and automated quality checks with GitHub Actions.',
    ],
    stack: ['Python', 'SQL', 'AWS', 'GitHub Actions'],
  },
];

export const research = {
  institution: 'Children’s Hospital of Orange County (CHOC)',
  title: 'Explainable Computer Vision',
  period: 'October — December 2023',
  description:
    'Built a reproducible computer vision pipeline with histogram of oriented gradients (HOG) features and a support vector machine (SVM). Used grid search and stratified cross-validation to tune feature and model hyperparameters. Mapped learned SVM coefficients to influential image regions and evaluated models using ROC AUC, F1, precision, recall, and accuracy.',
  caseStudyPath: '/work/explainable-computer-vision',
};

export const education: Education[] = [
  {
    institution: 'University of California, Irvine',
    credential: 'Master of Data Science',
    period: '2023',
  },
  {
    institution: 'Chapman University',
    credential: 'B.S., Software Engineering',
    period: '2022',
    honors: ['Cum Laude', 'Provost’s List'],
  },
  {
    institution: 'University of San Diego',
    credential: 'B.B.A., Business Administration',
    period: '2018',
    honors: ['Academic Excellence in Business Administration', 'Departmental Honors in Business Administration'],
  },
];
