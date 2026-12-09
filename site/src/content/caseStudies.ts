import type { CaseStudy } from './types.ts';

export const caseStudies: CaseStudy[] = [
  {
    id: 'bedrock-extraction-platform',
    title: 'AI Document Extraction Platform',
    category: 'AI & Platform Engineering',
    context: 'Pacific Life',
    period: '2024 — Present',
    summary:
      'I built a reusable platform for extracting structured data from forms with Amazon Bedrock Data Automation.',
    problem:
      'Adding new forms required manual setup, and entering data from those forms took time away from review.',
    owned:
      'I developed a reusable extraction capability with configurable schemas and validation checks. It supports different forms and lets teams adapt extraction as requirements change.',
    outcome:
      'Automated extraction and AI-assisted field suggestions reduced manual entry and helped teams focus on checking extracted data.',
    stack: ['Python', 'Amazon Bedrock', 'Bedrock Data Automation'],
  },
  {
    id: 'document-intelligence',
    title: 'Medical Document Intelligence',
    category: 'AI & Document Intelligence',
    context: 'Pacific Life',
    period: '2024 — Present',
    summary:
      'I built an in-house capability to summarize medical documents and return structured information for review.',
    problem:
      'Long medical documents took time to review, and any automation needed to account for the sensitivity of the source material.',
    owned:
      'I developed document processing with OCR, configurable language models, and privacy controls. I also built AI-assisted field mapping and corrections, along with email thread summaries, suggested replies, and follow-up recommendations.',
    outcome:
      'Structured summaries helped reviewers find relevant information and reduced reliance on external services. Field suggestions supported review and validation across documents.',
    stack: ['Amazon Bedrock', 'Amazon Textract', 'Amazon Comprehend'],
  },
  {
    id: 'event-driven-intake',
    title: 'Event-Driven Document Intake',
    category: 'Backend & Distributed Systems',
    context: 'Pacific Life',
    period: '2024 — Present',
    summary:
      'I designed Python and AWS services to process high volumes of incoming documents and normalize data for downstream applications.',
    problem:
      'Processing large volumes of submissions meant coordinating independent services and making inconsistent source data usable across applications.',
    owned:
      'I built FastAPI services with asynchronous messaging and workflow orchestration. I also developed schema-driven transformations to standardize complex input data.',
    outcome:
      'The platform supported high-volume processing, made it easier to track progress, and produced consistent records for downstream services.',
    stack: ['Python', 'FastAPI', 'AWS Lambda', 'Amazon SQS'],
  },
  {
    id: 'full-stack-modernization',
    title: 'Full-Stack Application Modernization',
    category: 'Full-Stack Leadership',
    context: 'Pacific Life',
    period: '2024',
    summary:
      'I led the modernization of an operations workflow that had been spread across several tools and manual steps.',
    problem:
      'Users had to move between tools and re-enter information to complete their work.',
    owned:
      'I led architectural design and full-stack delivery, worked with business partners to clarify requirements, and mentored junior engineers through implementation and review.',
    outcome:
      'The consolidated application reduced duplicate data entry and simplified the workflow for users.',
    stack: ['Python', 'Flask', 'React', 'Redux'],
  },
  {
    id: 'explainable-computer-vision',
    title: 'Explainable Computer Vision',
    category: 'Applied Machine Learning',
    context: 'Research project · CHOC',
    period: 'October — December 2023',
    summary:
      'I developed and evaluated an interpretable computer vision pipeline for a completed research project at Children’s Hospital of Orange County.',
    problem:
      'Researchers needed to evaluate model performance and inspect which parts of an image contributed to a prediction.',
    owned:
      'I built a scikit-learn pipeline that combined histogram of oriented gradients (HOG) feature extraction with a support vector machine (SVM). I tuned feature and model hyperparameters with grid search and stratified cross-validation.',
    outcome:
      'I mapped learned SVM coefficients back to image regions and evaluated predictions using ROC AUC, F1, precision, recall, and accuracy. The public repository demonstrates the method on a car-versus-bicycle dataset.',
    stack: ['Python', 'scikit-learn', 'HOG', 'SVM', 'GridSearchCV'],
    link: {
      label: 'Methodology repository',
      href: 'https://github.com/tarekel96/Explainable_Computer_Version',
    },
  },
];

export const caseStudyById = (id: string): CaseStudy | undefined =>
  caseStudies.find((study) => study.id === id);
