import type { CaseStudy } from './types.ts';

/**
 * Selected work. Five case studies, ordered by how strongly they represent the
 * current professional identity: AWS/backend platform engineering first,
 * full-stack leadership and applied ML after.
 *
 * Professional case studies are deliberately sanitized: no internal service
 * names, storage paths, proprietary schemas, raw business rules, or production
 * sequence detail. Public links appear only where public code exists.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: 'bedrock-extraction-platform',
    title: 'AI Document Extraction Platform',
    category: 'AI & Platform Engineering',
    context: 'Pacific Life',
    period: '2024 — Present',
    summary:
      'A reusable AI document-extraction platform that generates and validates versioned extraction blueprints, reducing the manual configuration needed to onboard new form types.',
    stack: [
      'Python',
      'AWS Bedrock Data Automation',
      'Lambda',
      'S3',
      'Boto3',
      'Event-driven architecture',
    ],
    confidential: true,
    sections: [
      {
        heading: 'Problem',
        body: [
          'Paper insurance applications carry data that has to become reliable structured output before any downstream system can use it. Every new form type, every new version, and every distinct page ordinarily requires its own extraction configuration — and that configuration then needs ongoing maintenance as forms change.',
          'The cost of that configuration work is what limits how quickly new forms can be supported. The extraction itself was not the hard part; onboarding was.',
        ],
      },
      {
        heading: 'My role',
        body: [
          'I designed and built the platform end to end: the extraction request API, the page-level document handling, the blueprint selection strategy, the asynchronous results handling, and the automated onboarding workflow.',
        ],
      },
      {
        heading: 'Constraints',
        points: [
          'Extraction had to be requested through an API and processed asynchronously rather than blocking a caller.',
          'Blueprint selection had to be deterministic and traceable to a specific form, version, and page.',
          'Generated configuration could not be trusted blindly — it had to be validated before it was registered.',
          'The result had to be a platform other teams could extend, not a script tied to one form.',
        ],
      },
      {
        heading: 'Approach',
        body: [
          'The service accepts an extraction request, separates a multi-page PDF into page-level documents, and selects the correct extraction blueprint based on form, version, and page conventions. An asynchronous results handler processes the extraction result artifacts once they land, so no part of the request path waits on model execution.',
          'The onboarding workflow is the part that removed the most manual effort. It listens for new forms arriving in a designated location, then runs a two-stage generative process: one foundation-model prompt produces a typed field dictionary from the form, and that output is supplied to a second prompt that generates the Bedrock Data Automation blueprint schema.',
          'Before anything is registered, the generated blueprint structure is validated and confirmed to match the expected field keys. Only then is the versioned blueprint registered through AWS APIs.',
        ],
      },
      {
        heading: 'Key engineering decisions',
        points: [
          'Splitting generation into two prompts — field dictionary first, schema second — kept each prompt narrow enough to be reliable and made the intermediate output inspectable.',
          'Treating model output as untrusted input: structural validation and field-key confirmation sit between generation and registration.',
          'Versioning blueprints rather than mutating them, so form changes are additive and traceable.',
          'Page-level decomposition, which let one multi-page document map to several independently-selected blueprints.',
          'Event-driven onboarding, so adding a form is an act of putting a file in a place rather than filing a configuration ticket.',
        ],
      },
      {
        heading: 'Outcome',
        body: [
          'Onboarding a new form type or version became largely automated, and the platform pattern is reusable rather than specific to any one form. The combination of generative AI, schema validation, versioned configuration, asynchronous processing, and event-driven architecture is what makes it a platform capability instead of a one-off extraction job.',
        ],
      },
      {
        heading: 'What I took from it',
        body: [
          'The interesting engineering in a generative-AI feature is usually not the prompt. It is everything around the prompt: what you do when the output is subtly wrong, how you version the thing you generated, and how you prove the generated artifact matches what the rest of the system expects. Validation was the difference between a demo and something that could be trusted to register production configuration.',
        ],
      },
    ],
  },

  {
    // Internal platform and feature names are deliberately not used here; the
    // capability is described instead.
    id: 'document-intelligence',
    title: 'Underwriting Document Intelligence',
    category: 'AI & Document Intelligence',
    context: 'Pacific Life',
    period: '2024 — Present',
    summary:
      'A configurable document-intelligence workflow for large, multi-page attending-physician statements — combining extraction, deterministic PII masking scoped to the sensitivity of each use case, and structured generative-AI outputs.',
    stack: [
      'AWS Step Functions',
      'Lambda',
      'Textract',
      'Comprehend',
      'Bedrock',
      'DocumentDB',
    ],
    confidential: true,
    sections: [
      {
        heading: 'Problem',
        body: [
          'Underwriting work depends on long documents — attending-physician statements, emails, and assorted case material — that people have to read in full to extract a handful of decisions from. Summaries and insights would help, but the documents contain sensitive personal information, and that has to be handled consistently before any content reaches a generative-AI workflow.',
        ],
      },
      {
        heading: 'My role',
        body: [
          'I built the orchestration, the extraction and masking stages, and the reusable prompting engine that the downstream use cases are configured against.',
        ],
      },
      {
        heading: 'Constraints',
        points: [
          'Masking is scoped to the data sensitivity of each use case, and wherever it applies it happens before content reaches any generative-AI stage — never after, and never as a caller responsibility.',
          'Masking had to be repeatable: the same value appearing twice in a document has to mask to the same token, or the summary stops making sense.',
          'One platform had to serve several different use cases without a fork per use case.',
          'Outputs needed to be structured enough for downstream systems to consume, not free-form prose.',
        ],
      },
      {
        heading: 'Approach',
        body: [
          'The workflow accepts either an email or a document summarization request. Documents run through Textract, and page-level extraction results are merged into a normalized JSON representation so that everything downstream works against one shape regardless of source.',
          'Where masking applies, Comprehend detects PII before the content reaches the generative-AI stage. Masked entities use deterministic values derived from the entity type plus a hash of the raw value, so a repeated value stays consistent across the whole document and the resulting summary remains coherent. Mask mappings are persisted for controlled downstream use.',
          'The generative stage runs through a reusable Bedrock prompting engine I developed. It supports model selection, runtime parameters, system prompts, prompt templates, example outputs, output templates, and structured output schemas — which is what allows the same platform to serve document summarization, field-mapping suggestions, and email summaries or suggested responses without separate implementations.',
        ],
      },
      {
        heading: 'Key engineering decisions',
        points: [
          'Deterministic hash-based masking instead of random tokens, so entity identity survives the masking step and summaries stay readable.',
          'Normalizing extraction output into a single JSON representation before any downstream stage, so the AI layer never has to care where content came from.',
          'Making the prompting engine configuration-driven, so a new use case is a configuration rather than a code path.',
          'Step Functions for orchestration, which made the stage boundaries — and the failure points — explicit.',
        ],
      },
      {
        heading: 'Outcome',
        body: [
          'One configurable platform now supports multiple underwriting use cases, with privacy handling built into the pipeline rather than left to each caller. The work demonstrates orchestration across several AWS AI and serverless services, and it reflects a preference for building reusable application platforms over collections of individual prompts.',
        ],
      },
      {
        heading: 'What I took from it',
        body: [
          'Deterministic masking turned out to matter far more than I expected. Random tokens technically protect the data, but they destroy the coreference that makes a summary useful — the model can no longer tell that two mentions are the same person. Getting the masking scheme right was the thing that made the generative output worth reading.',
        ],
      },
    ],
  },

  {
    id: 'event-driven-intake',
    title: 'Event-Driven Underwriting Intake Platform',
    category: 'Backend & Distributed Systems',
    context: 'Pacific Life',
    period: '2024 — Present',
    summary:
      'A multi-stage intake platform designed to manage 50,000+ documents concurrently as the primary electronic-submission path — with persistent workflow state, decoupled services, and the regression harness that validates it end to end.',
    stack: [
      'Python',
      'FastAPI',
      'AWS Lambda',
      'SQS',
      'S3 Events',
      'DocumentDB',
    ],
    confidential: true,
    sections: [
      {
        heading: 'Problem',
        body: [
          'Electronic insurance applications and their attachments have to pass through several independent processing stages before an underwriting case can be created and submitted. Each stage can fail on its own terms. The workflow needed resiliency, stage-level visibility, loose coupling between services, and status reporting that was actually trustworthy.',
          'This is also the primary electronic-submission path rather than a side channel, and the system was designed to manage 50,000+ documents concurrently — so "which stage is this case in, and did it fail?" had to be answerable at volume, not just in principle.',
        ],
      },
      {
        heading: 'My role',
        body: [
          'I built the backend services and the workflow coordination, developed the parser for the incoming industry data format, and built the automated regression harness that exercises the whole platform.',
        ],
      },
      {
        heading: 'Constraints',
        points: [
          'Stages had to remain independently deployable and independently failable — no tight coupling between them.',
          'Overall status and per-stage status both had to be queryable at any point in the workflow.',
          'Incoming data arrives as deeply nested industry-standard XML whose meaning is carried in type codes rather than element names.',
          'Downstream systems expect their own enumerations, not the source values.',
        ],
      },
      {
        heading: 'Approach',
        body: [
          'Intake messages arrive through SQS and reference uploaded application data. A processor creates a record in DocumentDB that tracks both overall and stage-level status for the life of the workflow, which makes the workflow state durable and inspectable rather than implied by which queue a message happens to be sitting in.',
          'S3 events and completion artifacts coordinate the subsequent stages through an orchestrator, so services react to events rather than calling each other directly. Stages cover attachment handling, case initiation, case submission, and agent-attestation processing.',
          'For the incoming ACORD TX121 XML, I developed a schema-driven parser that resolves business meaning through type codes and translates source values into the enumerations downstream systems expect. I also worked with business subject-matter experts and another engineering team to translate conditional agent-attestation requirements into an automated PDF-generation workflow.',
        ],
      },
      {
        heading: 'Validating it end to end',
        body: [
          'Testing individual functions was not going to tell us whether the platform worked, so I built an automated regression system covering electronic-application test cases across different business scenarios.',
          'The harness uses Faker to replace every field that must be unique per test case — identifiers, applicant information — then uploads generated cases to S3, creates presigned references, and submits messages through SQS. Tests therefore enter the platform through the same boundaries production traffic uses.',
          'It then polls DocumentDB for stage-level and overall status and reports success or failure. Normal executions generally resolve in roughly one to two minutes; the harness allows up to five before treating an exceeded timeout as a failed test.',
        ],
      },
      {
        heading: 'Key engineering decisions',
        points: [
          'Persisting workflow state in DocumentDB rather than inferring it from queue position — the difference between "where is this case?" being answerable and not.',
          'Orchestrator-mediated stage transitions via events, keeping services from developing direct knowledge of each other.',
          'A schema-driven parser rather than hand-written traversal, so new type codes are data rather than new branches.',
          'Driving regression tests through production-like boundaries (S3, presigned references, SQS) instead of invoking functions directly.',
          'Treating a timeout as a failure rather than an inconclusive result, which keeps the signal honest.',
        ],
      },
      {
        heading: 'Outcome',
        body: [
          'The platform coordinates multi-stage case processing with durable state and decoupled services at the volume the business actually runs at, and the regression harness validates the full distributed workflow automatically rather than testing isolated pieces. That combination improved team feedback loops, failure visibility, and confidence in changes to any single stage.',
        ],
      },
      {
        heading: 'What I took from it',
        body: [
          'Distributed workflows fail in the seams, and the seams are exactly what unit tests do not cover. Building the harness changed how the team worked more than any individual service did — once you can ask "does the whole thing still work?" and get an answer in two minutes, the cost of changing a stage drops sharply.',
        ],
      },
    ],
  },

  {
    id: 'reg60-modernization',
    title: 'Reg60 Operations Modernization',
    category: 'Full-Stack Leadership',
    context: 'Pacific Life',
    period: '2024',
    summary:
      'Technical lead on a full-stack modernization that replaced three separate applications and a manually populated Excel calculator with one centralized application for data collection, rate calculation, and PDF generation.',
    stack: ['Flask', 'React', 'Redux', 'React Context', 'Python', 'REST APIs'],
    confidential: true,
    sections: [
      {
        heading: 'Problem',
        body: [
          'A regulatory operations workflow was spread across three separate applications plus a manually populated Excel calculator. Getting one case through it meant moving between systems, re-entering the same data more than once, and hand-populating a spreadsheet that produced the rate calculation the rest of the process depended on.',
          'Every one of those handoffs is a place where data can diverge, and the spreadsheet in the middle was the sharpest edge: it was manual, it produced a figure the rest of the process depended on, and it lived outside any of the applications that owned the workflow.',
        ],
      },
      {
        heading: 'My role',
        body: [
          'I was technical lead. I owned the Backend-for-Frontend design and the application state architecture, built across both sides of the stack, mentored the junior engineers on the team, and worked directly with business users to align what we shipped with how the process actually runs.',
        ],
      },
      {
        heading: 'Constraints',
        points: [
          'Three existing applications and a spreadsheet had to collapse into one without losing behavior the business depended on.',
          'Moving the rate calculation out of Excel meant it had to be demonstrably correct against the existing behavior, not merely automated.',
          'Backend contracts were fixed and shaped differently from what the frontend needed.',
          'PDF generation is asynchronous, with no push channel available to the client.',
          'Application state spanned the entire multi-step workflow rather than living inside individual screens.',
          'The team included junior engineers who needed to grow on the project, not just ship on it.',
        ],
      },
      {
        heading: 'Approach',
        body: [
          'We built one centralized application covering the full path: data collection, rate calculation, and PDF generation. Pulling the calculation out of the spreadsheet and into the application was the change that mattered most — it removed the manual population step entirely and made the calculation something the system owned, versioned, and could be tested against.',
          'I designed Backend-for-Frontend services in Flask that translated the existing backend contracts into the structures the React application actually needed. That kept transformation logic on the server instead of scattered through components, and gave the frontend one coherent contract instead of three systems to reconcile.',
          'On the frontend, Redux and React Context/useContext carried the workflow state across steps, and I designed the polling approach for asynchronous PDF-generation status. Most of the genuinely difficult work was at the boundary: race conditions, workflow synchronization, and data-transformation mismatches between frontend and backend.',
          'Alongside the implementation, I mentored several junior engineers, taught coding practices through mob-programming sessions, reviewed pull requests, and pushed knowledge transfer across the team. I demonstrated features to business users throughout and folded their feedback back into the design.',
        ],
      },
      {
        heading: 'Key engineering decisions',
        points: [
          'Absorbing the Excel calculator into the application rather than integrating with it — an integration would have preserved the manual step and the error class that came with it.',
          'One centralized application instead of tighter coupling between the three existing ones, so the workflow had a single owner rather than three partial ones.',
          'A BFF layer, so the frontend consumed one coherent contract and components stayed free of adaptation logic.',
          'Explicit polling with honest state modeling for async PDF status, rather than optimistic UI that could claim completion before it happened.',
          'Workflow-level state in Redux rather than per-screen state, because the process is genuinely multi-step and screen-local state would have re-created the fragmentation we were removing.',
          'Mob programming as the mentoring mechanism, which spread context faster than review comments alone.',
        ],
      },
      {
        heading: 'Outcome',
        body: [
          'Three applications and a manually maintained spreadsheet became one application that handles data collection, rate calculation, and PDF generation end to end. The manual re-entry and the hand-populated calculator are gone, and the operations team works in one place instead of four.',
          'The junior engineers on the team came out of it more independent than they went in. This is the clearest example of my full-stack breadth and technical leadership working on the same project at the same time.',
        ],
      },
      {
        heading: 'What I took from it',
        body: [
          'The instinct on a project like this is to integrate with what exists. The spreadsheet taught me otherwise: integrating with the calculator would have automated the data flow around a manual step while leaving the manual step — and its error class — completely intact. Consolidation was more work up front and the only version that actually removed the problem.',
          'The other lesson was about leading rather than doing. Absorbing the hard tickets myself would have shipped faster once and slower every time after. Spending the time on mob programming and review was the higher-return use of it.',
        ],
      },
    ],
  },

  {
    id: 'explainable-computer-vision',
    title: 'Explainable Computer Vision',
    category: 'Applied Machine Learning',
    // Label confirmed by the October 2026 resume, which lists this under
    // RESEARCH as "Machine Learning Research Project — Explainable Computer
    // Vision" at Children's Hospital of Orange County.
    context: 'Machine Learning Research Project · CHOC',
    period: 'October 2023 — December 2023',
    summary:
      'An explainable computer-vision experimentation framework using HOG feature engineering, SVMs, cross-validated hyperparameter search, multi-metric evaluation, and visualization of learned feature weights.',
    stack: [
      'Python',
      'scikit-learn',
      'NumPy',
      'Matplotlib',
      'HOG',
      'Support Vector Machines',
    ],
    link: {
      label: 'Public methodology repository',
      href: 'https://github.com/tarekel96/Explainable_Computer_Version',
    },
    sections: [
      {
        heading: 'Problem',
        body: [
          'A three-month applied machine-learning research engagement with Children’s Hospital of Orange County, supporting research into Juvenile Dermatomyositis — a rare disease — through computer-vision approaches.',
          'In a clinical research setting, a model that performs well but cannot explain itself is of limited use. Researchers need to see which regions of an image drove a classification, not just the score.',
        ],
      },
      {
        heading: 'My role',
        body: [
          'I built the experimentation framework: feature engineering, the modeling pipeline, the hyperparameter search strategy, evaluation, and the explainability visualizations.',
        ],
      },
      {
        heading: 'A note on the public repository',
        body: [
          'The linked repository demonstrates the methodology using a public car-versus-bike dataset. It does not publish CHOC medical data and does not independently document the clinical engagement. Any performance figure visible in that notebook — including the roughly 0.9195 cross-validated ROC AUC in one displayed experiment — describes the public demonstration dataset, not medical data or clinical performance.',
        ],
      },
      {
        heading: 'Approach',
        points: [
          'Built a custom scikit-learn-compatible HOG feature transformer, so feature extraction composed cleanly with the rest of the pipeline.',
          'Combined HOG feature engineering and SVM classification in reusable scikit-learn pipelines.',
          'Used GridSearchCV with stratified cross-validation to search feature-extraction and SVM hyperparameters together rather than separately.',
          'Evaluated with ROC AUC, precision, recall, F1, overall accuracy, and class-level performance rather than a single headline metric.',
          'Used learned linear-SVM coefficients to identify and visualize influential image regions, making model behavior inspectable.',
        ],
      },
      {
        heading: 'Key engineering decisions',
        points: [
          'Making the HOG step a proper scikit-learn transformer, which is what allowed feature-extraction parameters into the same grid search as the model parameters.',
          'Stratified cross-validation, given class balance concerns typical of rare-disease data.',
          'A linear SVM specifically because its coefficients are directly interpretable as spatial feature weights.',
          'Multi-metric evaluation, since a single aggregate metric hides class-level failure.',
        ],
      },
      {
        heading: 'Outcome',
        body: [
          'A reusable experimentation framework where feature extraction, model selection, evaluation, and explanation are one composable pipeline — and where the resulting model can show its work.',
        ],
      },
      {
        heading: 'What I took from it',
        body: [
          'Choosing an interpretable model was a design decision with real consequences, not a fallback. A linear SVM over engineered features gave up some ceiling in exchange for coefficients that map back to image regions — and in a research context, the explanation was the deliverable.',
        ],
      },
    ],
  },
];

export const caseStudyById = (id: string): CaseStudy | undefined =>
  caseStudies.find((study) => study.id === id);
