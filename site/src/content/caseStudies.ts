import type { CaseStudy } from './types.ts';

/**
 * Five case studies, ordered to tell one story: AWS platform engineering and
 * AI applications first, distributed systems next, then full-stack leadership
 * and applied ML.
 *
 * Each is problem → what I owned → outcome. Professional work is described at
 * a level that respects employer confidentiality: no internal service or
 * product names, storage locations, proprietary schemas, or vendor security
 * tooling. Public links appear only where public code exists.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: 'bedrock-extraction-platform',
    title: 'AI Document Extraction Platform',
    category: 'AI & Platform Engineering',
    context: 'Pacific Life',
    period: '2024 — Present',
    summary:
      'Onboarding a new insurance form meant hand-writing extraction configuration for every version and page. I built a platform that generates the extraction blueprint from the form itself, validates it, and registers it as a versioned artifact.',
    problem:
      'Every new form type, version, and page needed its own extraction configuration, plus ongoing maintenance as forms changed. Onboarding was the bottleneck, not extraction.',
    owned:
      'The platform end to end: the extraction API, page-level document handling, blueprint selection, asynchronous results handling, and a two-stage generative workflow that produces a typed field dictionary and turns it into a blueprint schema.',
    outcome:
      'Form onboarding is largely automated and the pattern is reusable rather than tied to any one form. Generated configuration is structurally validated against expected field keys before it is registered, so model output never reaches production unchecked.',
    stack: ['Python', 'Bedrock Data Automation', 'Lambda', 'S3', 'Boto3'],
    confidential: true,
  },

  {
    id: 'document-intelligence',
    title: 'Underwriting Document Intelligence',
    category: 'AI & Document Intelligence',
    context: 'Pacific Life',
    period: '2024 — Present',
    summary:
      'Underwriters read very long attending-physician statements to extract a handful of decisions. I built a configurable workflow that extracts, masks PII deterministically, and returns structured output — now serving several use cases from one platform.',
    problem:
      'Long clinical documents had to be summarized reliably, and they carry sensitive personal information that has to be handled consistently before any content reaches a generative-AI stage.',
    owned:
      'The orchestration, the extraction and masking stages, and a reusable prompting engine supporting model selection, prompt templates, and structured output schemas.',
    outcome:
      'One configurable platform serves document summarization, field-mapping suggestions, and email workflows. Masking is deterministic — the same value always masks to the same token — so entity identity survives and summaries stay coherent.',
    stack: ['Step Functions', 'Textract', 'Comprehend', 'Bedrock', 'DocumentDB'],
    confidential: true,
  },

  {
    id: 'event-driven-intake',
    title: 'Event-Driven Underwriting Intake',
    category: 'Backend & Distributed Systems',
    context: 'Pacific Life',
    period: '2024 — Present',
    summary:
      'Electronic applications pass through several independent stages before a case exists, and any stage can fail silently. I built the intake platform, the durable workflow state behind it, and the regression harness that exercises the whole pipeline.',
    problem:
      'The primary electronic-submission path was designed for 50,000+ concurrent documents across loosely coupled stages, where "which stage is this case in, and did it fail?" had to be answerable at volume.',
    owned:
      'The backend services and event-driven coordination, a schema-driven ACORD TX121 parser that resolves meaning through type codes, and an automated regression harness that drives test cases through production boundaries.',
    outcome:
      'Workflow state is persisted rather than inferred from queue position, so stage-level status is always queryable. The harness validates the full distributed workflow in about two minutes, which made changing any single stage far cheaper.',
    stack: ['Python', 'FastAPI', 'Lambda', 'SQS', 'DocumentDB'],
    confidential: true,
  },

  {
    id: 'reg60-modernization',
    title: 'Reg60 Operations Modernization',
    category: 'Full-Stack Leadership',
    context: 'Pacific Life',
    period: '2024',
    summary:
      'A regulatory operations workflow was spread across three applications and a hand-populated Excel calculator. As technical lead I consolidated it into one application for data collection, rate calculation, and PDF generation.',
    problem:
      'Getting one case through the process meant moving between systems, re-entering data, and hand-populating a spreadsheet that produced a figure the rest of the workflow depended on.',
    owned:
      'Technical lead: Backend-for-Frontend design, workflow-level state architecture, the polling model for asynchronous PDF generation, and mentoring the junior engineers who built it with me.',
    outcome:
      'Four systems became one. Absorbing the calculator rather than integrating with it removed the manual step and its entire error class — an integration would have automated around the problem while leaving it in place.',
    stack: ['Flask', 'React', 'Redux', 'Python'],
    confidential: true,
  },

  {
    id: 'explainable-computer-vision',
    title: 'Explainable Computer Vision',
    category: 'Applied Machine Learning',
    context: 'Research project · CHOC',
    period: 'Oct — Dec 2023',
    summary:
      'A rare-disease research engagement where a model that could not explain itself was of little use. I built an experimentation framework that searches feature-extraction and model hyperparameters together, then maps learned coefficients back to the image regions driving each classification.',
    problem:
      'Computer-vision research into Juvenile Dermatomyositis needed models researchers could interrogate, not just scores they had to trust.',
    owned:
      'A custom scikit-learn-compatible HOG transformer, reusable pipelines combining feature extraction and SVM classification, GridSearchCV with stratified cross-validation, and the feature-weight visualizations.',
    outcome:
      'Feature extraction, model selection, evaluation, and explanation compose into one pipeline. The linked repository demonstrates the methodology on a public car-versus-bike dataset — it publishes no CHOC medical data, and any metric shown there describes that public dataset, not clinical performance.',
    stack: ['Python', 'scikit-learn', 'HOG', 'SVM', 'GridSearchCV'],
    link: {
      label: 'Methodology repository',
      href: 'https://github.com/tarekel96/Explainable_Computer_Version',
    },
  },
];

export const caseStudyById = (id: string): CaseStudy | undefined =>
  caseStudies.find((study) => study.id === id);
