import type { Education, Role } from './types.ts';

/**
 * Timeline, most recent first. Two highlights for recent roles, one for older
 * ones — the case studies carry the depth, so this section exists to show
 * progression at a glance.
 *
 * Source of truth: Resume_TarekElhajjaoui_10_26.pdf (October 2026). Do not add
 * metrics that are not on the resume or independently confirmed, and do not
 * name vendor security tooling.
 */
export const roles: Role[] = [
  {
    id: 'pacific-life-senior',
    company: 'Pacific Life',
    title: 'Senior Fullstack Developer',
    location: 'Newport Beach, CA',
    period: 'March 2024 — Present',
    highlights: [
      'Design and own AWS platforms for underwriting: document extraction, document intelligence, and the event-driven intake path built for 50,000+ concurrent documents.',
      'Technical lead on the Reg60 modernization, mentoring junior engineers through mob programming and review while delivering directly with business stakeholders.',
    ],
    stack: ['Python', 'FastAPI', 'Flask', 'React', 'AWS', 'DocumentDB'],
    caseStudyIds: [
      'bedrock-extraction-platform',
      'document-intelligence',
      'event-driven-intake',
      'reg60-modernization',
    ],
  },
  {
    id: 'choc',
    company: 'Children’s Hospital of Orange County',
    title: 'Machine Learning Research Project',
    location: 'Orange, CA',
    period: 'October — December 2023',
    highlights: [
      'Built an explainable computer-vision experimentation framework for rare-disease research, combining HOG feature engineering, SVM classification, and cross-validated hyperparameter search.',
    ],
    stack: ['Python', 'scikit-learn', 'NumPy', 'Matplotlib'],
    caseStudyIds: ['explainable-computer-vision'],
  },
  {
    id: 'mr-cooper',
    company: 'Mr. Cooper Group (now Rocket Mortgage)',
    title: 'Software Developer',
    location: 'Dallas, TX — Remote',
    period: 'June 2023 — March 2024',
    highlights: [
      'Optimized Python and Snowflake REST APIs with connection pooling, and built Java/Kafka pipelines automating high-volume monthly loan transitions from origination to servicing.',
      'Built a GCP and BigQuery pipeline that turned unstructured chatbot data into queryable datasets for analysis and dashboard reporting.',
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
      // Vendor products deliberately unnamed — see the note at the top of this file.
      'Built a Python and SQL ETL platform that normalized endpoint telemetry from three vendor systems into one reporting model, cutting 20 hours from every monthly reporting cycle.',
    ],
    stack: ['Python', 'SQL', 'SQL Server', 'Power BI'],
  },
  {
    id: 'humanid',
    company: 'humanID',
    title: 'Software Developer Intern',
    location: 'Cambridge, MA — Remote',
    period: 'January 2021 — April 2022',
    highlights: [
      'Built Python and SQL REST APIs with role-based access control, and automated quality checks through GitHub Actions CI/CD.',
    ],
    stack: ['Python', 'SQL', 'AWS', 'GitHub Actions'],
  },
  {
    id: 'pacific-life-intern',
    company: 'Pacific Life',
    title: 'Web Developer Intern',
    location: 'Newport Beach, CA',
    period: 'January 2020 — September 2020',
    highlights: [
      'Built React interfaces over GraphQL and CRM data, including a reusable grid component that cut repeated layout work across the team.',
    ],
    stack: ['React', 'JavaScript', 'GraphQL'],
  },
];

export const education: Education[] = [
  {
    institution: 'University of California, Irvine',
    credential: 'M.S., Data Science',
    period: '2023',
  },
  {
    institution: 'Chapman University',
    credential: 'B.S., Software Engineering',
    period: '2022',
  },
  {
    institution: 'University of San Diego',
    credential: 'B.B.A., Business Administration',
    period: '2018',
  },
];
