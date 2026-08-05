import type { Role } from './types.ts';

/**
 * Career timeline, most recent first.
 *
 * Source of truth: Resume_TarekElhajjaoui_10_26.pdf (October 2026).
 * Only publish claims that are confirmed. Anything flagged as "verify before
 * publishing" is either omitted or marked with a TODO below — do not add it
 * back without confirmation.
 */
export const roles: Role[] = [
  {
    id: 'pacific-life-senior',
    company: 'Pacific Life',
    title: 'Senior Fullstack Developer',
    location: 'Newport Beach, California',
    period: 'March 2024 — Present',
    startedOn: '2024-03',
    summary:
      'Backend-leaning full-stack engineer and technical lead building AWS-based applications for life-insurance underwriting and business operations.',
    highlights: [
      'Built a reusable Bedrock Data Automation platform that generates and validates versioned extraction blueprints, reducing the manual effort to onboard new insurance forms and enabling structured data extraction across form versions.',
      'Developed a document-intelligence platform that processes large, multi-page attending-physician statements and supports several downstream workflows — combining Textract, deterministic PII masking with Comprehend and hashing, configurable models and prompts, and structured outputs.',
      'Engineered a scalable event-driven underwriting platform with FastAPI and AWS serverless services, designed to manage 50,000+ documents concurrently as the primary electronic-submission intake path, with persistent multi-stage workflow visibility.',
      'Built a schema-driven ACORD TX121 transformation engine that parses complex application data and normalizes it into clean, consistent records for automated policy-case submission and downstream systems.',
      'Automated end-to-end regression testing across multiple scenarios in the complete underwriting pipeline, validating system behavior and increasing quality and delivery confidence across changes.',
      'Led the Reg60 full-stack modernization that replaced an operations workflow spread across three separate applications and a manually populated Excel calculator with one centralized application for data collection, rate calculation, and PDF generation — owning BFF design and complex state management, mentoring junior engineers, and aligning delivery with business users.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'Flask',
      'React',
      'AWS Lambda',
      'Step Functions',
      'SQS',
      'S3',
      'Bedrock',
      'Textract',
      'Comprehend',
      'DocumentDB',
    ],
    caseStudyIds: [
      'bedrock-extraction-platform',
      'document-intelligence',
      'event-driven-intake',
      'reg60-modernization',
    ],
  },
  {
    id: 'mr-cooper',
    company: 'Mr. Cooper Group (now Rocket Mortgage)',
    title: 'Software Developer',
    location: 'Dallas, Texas (Remote)',
    period: 'June 2023 — March 2024',
    startedOn: '2023-06',
    summary:
      'High-volume event streaming, API performance work, and cloud data platform engineering across the originations-to-servicing pipeline.',
    highlights: [
      'Optimized Python and Snowflake REST APIs and introduced connection pooling to improve response times and support higher-throughput workloads.',
      'Developed a GCP and BigQuery pipeline that transformed unstructured internal chatbot data into queryable datasets for analysis and dashboard reporting.',
      'Built Java and Kafka pipelines that automated high-volume monthly loan transitions from origination to servicing.',
    ],
    stack: [
      'Python',
      'Java',
      'Kafka',
      'Snowflake',
      'GCP',
      'BigQuery',
      'REST APIs',
    ],
  },
  {
    id: 'pacific-life-etl',
    company: 'Pacific Life',
    title: 'ETL Developer',
    location: 'Newport Beach, California',
    period: 'May 2022 — June 2023',
    startedOn: '2022-05',
    summary:
      'An end-to-end endpoint reporting platform: API ingestion, normalized storage, Python/SQL transformation, and analytics for the security team.',
    highlights: [
      // Deliberately does not name the vendor products. Naming a financial
      // firm's endpoint-security stack on a public site is reconnaissance
      // material; the engineering story reads the same without it.
      'Built a Python and SQL ETL platform that normalized endpoint management and security telemetry from three separate vendor systems into a single reporting model.',
      'Reduced monthly reporting effort by 20 hours and gave the security team one consolidated view for coverage and remediation reporting.',
      'Used ER modeling and normalization to accommodate source systems with very different shapes, and surfaced the results through interactive dashboards.',
    ],
    stack: [
      'Python',
      'SQL',
      'Microsoft SQL Server',
      'Power BI',
      'REST APIs',
      'ETL',
    ],
  },
  {
    id: 'humanid',
    company: 'humanID',
    title: 'Software Developer Intern',
    location: 'Cambridge, Massachusetts (Remote)',
    period: 'January 2021 — April 2022',
    startedOn: '2021-01',
    summary:
      'Early backend development, access control, database performance work, and CI/CD automation.',
    highlights: [
      'Developed Python and SQL REST APIs with role-based access controls enforced through relational data models and application logic.',
      'Took the initiative to automate quality checks through GitHub Actions CI/CD, improving data quality and release confidence.',
      'Improved database performance through query and index tuning, measured in CloudWatch.',
    ],
    stack: ['Python', 'SQL', 'AWS EC2', 'S3', 'CloudWatch', 'GitHub Actions'],
  },
  {
    id: 'pacific-life-intern',
    company: 'Pacific Life',
    title: 'Web Developer Intern',
    location: 'Newport Beach, California',
    period: 'January 2020 — September 2020',
    startedOn: '2020-01',
    // Cut from the October 2026 resume for space; kept here because the site has
    // room and it shows the frontend experience predates the recent full-stack
    // leadership work. Remove this role if you'd rather match the resume exactly.
    summary:
      'First professional frontend work, building internal React interfaces over GraphQL and CRM data.',
    highlights: [
      'Built React and JavaScript UI pages that queried GraphQL data and integrated CRM information into an internal application.',
      'Created a reusable, configurable React grid component that reduced repeated layout work across the team.',
    ],
    stack: ['React', 'JavaScript', 'GraphQL'],
  },
];
