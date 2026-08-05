import type { Education, SkillGroup } from './types.ts';

/**
 * Skills are grouped by how they are used, not dumped as one list.
 * `primary` is always visible; `supporting` sits behind a toggle.
 *
 * No proficiency percentages, no progress bars — the case studies carry the
 * evidence. Every entry here should trace back to real professional or academic
 * work; do not add a technology just because it is popular.
 */
export const skillGroups: SkillGroup[] = [
  {
    name: 'Backend',
    primary: [
      'Python',
      'FastAPI',
      'Flask',
      'REST API design',
      'Event-driven architecture',
      'Backend-for-Frontend design',
    ],
    supporting: [
      'Java',
      'JavaScript',
      'SQL',
      'GraphQL',
      'Python unit testing',
      'Schema-driven XML parsing',
    ],
  },
  {
    name: 'AWS & Cloud',
    primary: [
      'AWS Lambda',
      'S3',
      'SQS',
      'Step Functions',
      'DocumentDB',
      'CloudWatch',
      'Event-driven architecture',
      'Workflow orchestration',
    ],
    supporting: ['EC2', 'ECS', 'SNS', 'EventBridge', 'Google Cloud Platform'],
  },
  {
    name: 'AI & Machine Learning',
    primary: [
      'AWS Bedrock',
      'Bedrock Data Automation',
      'Textract',
      'Comprehend',
      'Prompt engineering',
      'Structured output schemas',
    ],
    supporting: [
      'scikit-learn',
      'Support Vector Machines',
      'Histogram of Oriented Gradients',
      'GridSearchCV & stratified cross-validation',
      'Model evaluation & explainability',
      'TensorFlow / Keras',
      'NumPy',
      'pandas',
      'Matplotlib',
    ],
  },
  {
    name: 'Data Engineering',
    primary: [
      'SQL',
      'ETL pipeline design',
      'ER modeling & normalization',
      'Snowflake',
      'Microsoft SQL Server',
    ],
    supporting: [
      'Kafka',
      'BigQuery',
      'Databricks',
      'PySpark',
      'Power BI',
      'MySQL',
      'R',
    ],
  },
  {
    name: 'Frontend',
    primary: ['React', 'JavaScript', 'Redux', 'React Context API'],
    // TypeScript and Material UI stay in `supporting`: they are not on the
    // October 2026 resume, so the site should not imply depth in them purely
    // because it happens to be built with them. Promote if that changes.
    supporting: [
      'TypeScript',
      'Material UI',
      'HTML & CSS',
      'Next.js',
      'Vite',
      'Electron',
    ],
  },
  {
    name: 'Delivery & Leadership',
    primary: [
      'Technical leadership',
      'Mentoring',
      'Code review',
      'Automated regression testing',
      'CI/CD',
    ],
    supporting: [
      'GitHub Actions',
      'Azure DevOps',
      'Mob programming',
      'Cross-team design',
      'Stakeholder demos',
      'Requirements gathering',
    ],
  },
];

export const education: Education[] = [
  {
    institution: 'University of California, Irvine',
    credential: 'Master of Data Science',
    period: 'September 2022 — December 2023',
  },
  {
    institution: 'Chapman University',
    credential: 'B.S. in Software Engineering',
    period: 'September 2019 — May 2022',
  },
  {
    institution: 'University of San Diego',
    credential: 'B.B.A. in Business Administration',
    period: 'September 2014 — May 2018',
  },
];
