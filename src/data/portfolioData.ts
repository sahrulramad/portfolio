import { OperatorProfile, LoreDialogue, ProjectDossier, SkillModule, OperationLogItem } from '../types/portfolio';

export const OPERATOR_PROFILE: OperatorProfile = {
  name: 'Syahrul Ramadhon',
  callsign: 'SYAHRUL_RAMAD',
  codename: 'OPERATOR SR-522',
  classType: 'Specialist',
  subClass: 'Data Scientist & Full-Stack Developer',
  rarityStars: 6,
  level: 92,
  currentExp: 3840,
  maxExp: 4000,
  sanity: '135/135',
  trust: '200%',
  location: 'Magelang, Central Java, Indonesia',
  email: 'syahrulram49@gmail.com',
  phone: '+62 856-4731-4783',
  github: 'https://github.com/sahrulramad',
  portfolioUrl: 'https://sahrulramad.github.io/portfolio/',
  statusBadge: 'AVAILABLE FOR DEPLOYMENT // OPEN TO WORK',
  headline: 'Informatics Graduate (S.Kom, Cum Laude) · Machine Learning Engineer & Full-Stack Developer',
  summary: 'I take data and software challenges from raw source to deployed application: from exploratory data analysis and cross-validated ML models, to transparent decision-support engines and interactive React/Flask web systems. Focused on turning complex data intelligence into defensible, business-ready decisions.'
};

export const LORE_DIALOGUES: LoreDialogue[] = [
  {
    speaker: 'PRTS AI // ARCHIVE RECONSTRUCTION',
    paragraph: 'Operator Syahrul Ramadhon completed his Bachelor of Informatics (S.Kom) at Universitas Teknologi Yogyakarta with Cum Laude distinction (GPA 3.53/4.00). His academic and practical doctrine focuses on end-to-end data systems and dependable web engineering.',
    chapterTag: 'DOSSIER CH.01 — ACADEMIC FOUNDATION'
  },
  {
    speaker: 'SYAHRUL RAMADHON // OPERATOR LOG',
    paragraph: 'My research doctrine pairs predictive machine learning with transparent decision-support architectures. In my undergraduate thesis, I developed a 97% accurate Random Forest dominant-intelligence classifier fused with an expert-weighted AHP-SAW engine to recommend university majors without black-box opacity.',
    chapterTag: 'DOSSIER CH.02 — RESEARCH PROTOCOL'
  },
  {
    speaker: 'RHODES ISLAND EMR // TACTICAL ANALYSIS',
    paragraph: 'Beyond academic research, Operator Ramadhon competes in quantitative ML benchmarks — from imbalanced UMKM viability modeling (DSC INFEST26) to hybrid PyTorch and LightGBM ranking pipelines in the CASMI 2026 Molecular ML Kaggle competition — while shipping Flask and React web systems.',
    chapterTag: 'DOSSIER CH.03 — FIELD DEPLOYMENT'
  },
  {
    speaker: 'PRTS TERMINAL // OPERATOR READINESS',
    paragraph: 'Equipped with a creative asset toolkit (Blender 3D, Adobe Premiere Pro, After Effects), Operator Ramadhon converts technical benchmarks into engaging visual storytelling and high-impact product presentations. Currently standing by with 135/135 Sanity for Data Science, ML Engineering, and Full-Stack roles.',
    chapterTag: 'DOSSIER CH.04 — READINESS MATRIX'
  }
];

export const PROJECTS_DATA: ProjectDossier[] = [
  {
    id: 'stage-17-1',
    stageNumber: 'STAGE 17-1',
    title: 'UMKM Success Prediction',
    subtitle: 'Data Science Competition (DSC INFEST26)',
    category: 'AI & Deep Learning',
    difficulty: 'HARD',
    stars: 5,
    status: 'PUBLISHED',
    date: '2026',
    nodePosition: { x: 20, y: 35 },
    summary: 'Binary classifier predicting Indonesian small-business (UMKM) viability with F1-optimized threshold on an imbalanced dataset (~25% positive).',
    description: 'Micro, small, and medium enterprises (UMKM) are the backbone of the economy, but support programs possess limited capital. This project benchmarks 5 ML models (Logistic Regression, Random Forest, HistGradientBoosting, XGBoost, LightGBM) under Stratified 5-Fold Cross-Validation. The winning class-weighted model with out-of-fold F1 threshold tuning extracted permutation feature importance, translating into 4 concrete incubator policy interventions.',
    technicalObjectives: [
      'Analyze 250 enterprise profiles with 12 socioeconomic attributes',
      'Handle extreme class imbalance (~25% positive) via class weighting',
      'Optimize classification threshold from OOF predictions to maximize F1 score',
      'Deliver actionable policy recommendations (Internet adoption, business planning, capital access, financial recordkeeping)'
    ],
    metrics: [
      { label: 'Evaluation Metric', value: 'Highest ROC-AUC & F1' },
      { label: 'Validation Protocol', value: 'Stratified 5-Fold CV' },
      { label: 'Dataset Scope', value: '250 Profiles, 12 Features' },
      { label: 'Policy Impact', value: '4 Concrete Incubator Actions' }
    ],
    techStack: ['Python', 'scikit-learn', 'Pandas', 'Matplotlib', 'Stratified K-Fold', 'Threshold Tuning'],
    githubUrl: 'https://github.com/sahrulramad/dsc-infest26-umkm'
  },
  {
    id: 'stage-17-2',
    stageNumber: 'STAGE 17-2',
    title: 'Dominant-Intelligence & Major DSS',
    subtitle: 'Undergraduate Thesis (S.Kom, Cum Laude)',
    category: 'AI & Deep Learning',
    difficulty: 'HARD',
    stars: 5,
    status: 'COMPLETED',
    date: '2026',
    nodePosition: { x: 42, y: 22 },
    summary: 'Random Forest classifier achieving 97% accuracy on student intelligence profiles, paired with a transparent AHP-SAW decision support system deployed in Flask.',
    description: 'High-school students frequently face high-stakes university major choices without objective guidance. This system solves the problem in two complementary engines: a Random Forest classifier identifying dominant intelligence (IQ, EQ, AQ, SQ) with 97% cross-validated accuracy, and an auditable AHP-SAW multi-criteria evaluation engine that transparently ranks 19 university majors based on expert-calibrated criteria weights.',
    technicalObjectives: [
      'Collect and preprocess 200+ multi-intake student psychometric records',
      'Train Random Forest classifier with score-difference feature engineering',
      'Implement AHP pairwise comparison matrix and SAW ranking algorithm across 19 majors',
      'Deploy full pipeline as an interactive Flask counselor terminal'
    ],
    metrics: [
      { label: 'Classification Accuracy', value: '97% (5-Fold CV)' },
      { label: 'Academic Majors Covered', value: '19 Programs' },
      { label: 'Decision Transparency', value: '100% Auditable SAW' },
      { label: 'Deployment State', value: 'Interactive Flask App' }
    ],
    techStack: ['Python', 'Random Forest', 'scikit-learn', 'Flask', 'AHP-SAW', 'MCDM'],
    githubUrl: 'https://github.com/sahrulramad'
  },
  {
    id: 'stage-17-3',
    stageNumber: 'STAGE 17-3',
    title: 'Indonesian Election C1 Plano Classifier',
    subtitle: 'Document Computer Vision & Verification',
    category: 'AI & Deep Learning',
    difficulty: 'NORMAL',
    stars: 4,
    status: 'COMPLETED',
    date: '2024',
    nodePosition: { x: 82, y: 25 },
    summary: 'Python machine learning pipeline classifying Indonesian election C1 Plano tally forms with end-to-end evaluation.',
    description: 'An open-source computer vision and document classification project developed to verify and classify Indonesian election C1 Plano tally forms. Features an end-to-end workflow covering image preprocessing, alignment, feature extraction, model benchmarking, and metric visualization.',
    technicalObjectives: [
      'Document preprocessing and contour isolation on ballot tally sheets',
      'Model training and comparative classification benchmarking',
      'Detailed metric evaluation report for election integrity transparency'
    ],
    metrics: [
      { label: 'Domain', value: 'Election Document AI' },
      { label: 'Pipeline', value: 'Preprocessing to Evaluation' },
      { label: 'Deliverable', value: 'Open Source Model & Report' }
    ],
    techStack: ['Python', 'Machine Learning', 'Computer Vision', 'Data Preprocessing'],
    githubUrl: 'https://github.com/sahrulramad/Klasifikasi-C1-Plano'
  },
  {
    id: 'stage-17-4',
    stageNumber: 'STAGE 17-4',
    title: 'CASMI 2026 Molecular ML Benchmark',
    subtitle: 'Kaggle International Ranking Pipeline',
    category: 'AI & Deep Learning',
    difficulty: 'ELITE',
    stars: 5,
    status: 'PUBLISHED',
    date: '2026',
    nodePosition: { x: 65, y: 38 },
    summary: 'Hybrid PyTorch deep learning and LightGBM ranking pipeline engineered for the CASMI 2026 Molecular ML benchmark on Kaggle.',
    description: 'Competitive machine learning solution for the CASMI 2026 Molecular ML challenge on Kaggle. Combines neural representation learning in PyTorch with gradient-boosted candidate ranking in LightGBM, validated through structured cross-validation splits and reproducible feature engineering pipelines.',
    technicalObjectives: [
      'Design molecular feature extraction and candidate pair scoring pipelines',
      'Train and ensemble PyTorch neural models with LightGBM rankers',
      'Validate ranking consistency across structured cross-validation folds'
    ],
    metrics: [
      { label: 'Public Leaderboard', value: '0.413 Score' },
      { label: 'Architecture', value: 'PyTorch + LightGBM' },
      { label: 'Platform', value: 'Kaggle Competition' }
    ],
    techStack: ['Python', 'PyTorch', 'LightGBM', 'Ranking ML', 'Jupyter Notebook'],
    liveUrl: 'https://www.kaggle.com/syahrulramadhon'
  },
  {
    id: 'stage-17-5',
    stageNumber: 'STAGE 17-5',
    title: 'Flask User Auth & Data Portal',
    subtitle: 'Session-Authenticated Web System',
    category: 'Web Systems',
    difficulty: 'NORMAL',
    stars: 3,
    status: 'PUBLISHED',
    date: '2024',
    nodePosition: { x: 35, y: 68 },
    summary: 'Full-stack Flask web application featuring session-based authentication and structured user-data management backed by MySQL.',
    description: 'A clean, relational web application built with Python Flask, MySQL, and Bootstrap templates. Implements secure session-based user authentication, protected routes, form validation, and structured CRUD workflows for user account and profile administration.',
    technicalObjectives: [
      'Implement session-based user registration, login, and route guards in Flask',
      'Model relational user and profile tables in MySQL',
      'Build responsive, accessible Bootstrap UI templates'
    ],
    metrics: [
      { label: 'Auth Flow', value: 'Session-Based Guard' },
      { label: 'Database', value: 'MySQL Relational Schema' },
      { label: 'Frontend', value: 'Bootstrap Templates' }
    ],
    techStack: ['Python', 'Flask', 'MySQL', 'Bootstrap', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/sahrulramad/Aplikasi-Web-sederhana-dengan-Otentikas-pengguna-dan-Data-pengguna'
  },
  {
    id: 'stage-17-6',
    stageNumber: 'STAGE 17-6',
    title: 'PRTS Tactical Portfolio Terminal',
    subtitle: 'Interactive React 19 & Canvas Web App',
    category: 'Web Systems',
    difficulty: 'ADVANCED',
    stars: 4,
    status: 'LIVE PRODUCTION',
    date: '2026',
    nodePosition: { x: 68, y: 70 },
    summary: 'High-FPS single-page portfolio inspired by Rhodes Island PRTS, engineered with React 19, TypeScript, Tailwind CSS, and HTML5 Canvas.',
    description: 'Interactive web portfolio combining a custom 60fps HTML5 Canvas particle and code-stream renderer with CSS custom-property mouse parallax, an animated tactical map of project branches, searchable dossier archives, and a direct transmission contact hub deployed on GitHub Pages.',
    technicalObjectives: [
      'Build zero-rerender 60fps mouse parallax using requestAnimationFrame and CSS variables',
      'Implement custom HTML5 Canvas tactical grid, dust embers, and reduced-motion support',
      'Organize project dossiers, skill modules, and operation logs with strict TypeScript types'
    ],
    metrics: [
      { label: 'Rendering', value: '60 FPS Canvas & CSS Vars' },
      { label: 'Stack', value: 'React 19 + TypeScript' },
      { label: 'Hosting', value: 'GitHub Pages CI/CD' }
    ],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML5 Canvas'],
    liveUrl: 'https://sahrulramad.github.io/portfolio/',
    githubUrl: 'https://github.com/sahrulramad'
  }
];

export const SKILL_MODULES: SkillModule[] = [
  // WEAPONS (Languages)
  {
    id: 'lang-python',
    name: 'Python 3',
    category: 'WEAPONS',
    rarity: '★★★★★★',
    tierName: 'EPIC',
    description: 'Primary computational language for data science, ML classification pipelines, scikit-learn modeling, PyTorch, and Flask web apps.',
    statModifiers: [
      { stat: 'Data & ML Mastery', value: '+98' },
      { stat: 'Algorithmic Speed', value: '+92' },
      { stat: 'Pipeline Reliability', value: '+95' }
    ],
    equipped: true,
    iconName: 'Code'
  },
  {
    id: 'lang-ts',
    name: 'TypeScript',
    category: 'WEAPONS',
    rarity: '★★★★★★',
    tierName: 'EPIC',
    description: 'Strict type systems for maintainable React 19 frontends, clean data contracts, and full-stack web architectures.',
    statModifiers: [
      { stat: 'Type Safety', value: '+95' },
      { stat: 'Architecture Rigor', value: '+92' },
      { stat: 'Refactoring Speed', value: '+90' }
    ],
    equipped: true,
    iconName: 'FileCode'
  },
  {
    id: 'lang-js',
    name: 'JavaScript (ESNext)',
    category: 'WEAPONS',
    rarity: '★★★★★',
    tierName: 'ELITE',
    description: 'Comprehensive DOM manipulation, modern async/await patterns, IntersectionObserver, and HTML5 Canvas graphics programming.',
    statModifiers: [
      { stat: 'Async Execution', value: '+94' },
      { stat: 'DOM Fluency', value: '+96' }
    ],
    equipped: true,
    iconName: 'Cpu'
  },
  {
    id: 'lang-sql',
    name: 'SQL (PostgreSQL / MySQL)',
    category: 'WEAPONS',
    rarity: '★★★★★',
    tierName: 'ELITE',
    description: 'Relational data modeling, complex analytical queries, indexing strategies, and transactional schema design.',
    statModifiers: [
      { stat: 'Query Optimization', value: '+92' },
      { stat: 'Relational Integrity', value: '+90' }
    ],
    equipped: true,
    iconName: 'Database'
  },
  {
    id: 'lang-r',
    name: 'R (Integration)',
    category: 'WEAPONS',
    rarity: '★★★★☆',
    tierName: 'ADVANCED',
    description: 'Statistical modeling workflows, exploratory data analysis, and cross-language analytics integration with RapidMiner.',
    statModifiers: [
      { stat: 'Statistical Modeling', value: '+85' },
      { stat: 'Analytical Depth', value: '+88' }
    ],
    equipped: true,
    iconName: 'BarChart'
  },

  // ARMOR (Frameworks)
  {
    id: 'fw-pytorch',
    name: 'PyTorch & LightGBM',
    category: 'ARMOR',
    rarity: '★★★★★★',
    tierName: 'EPIC',
    description: 'Deep neural modeling and gradient-boosted ranking pipelines engineered for tabular and molecular ML benchmarks.',
    statModifiers: [
      { stat: 'Ranking Precision', value: '+95' },
      { stat: 'Model Ensembling', value: '+93' },
      { stat: 'Benchmark Rigor', value: '+94' }
    ],
    equipped: true,
    iconName: 'Layers'
  },
  {
    id: 'fw-react',
    name: 'React 19',
    category: 'ARMOR',
    rarity: '★★★★★★',
    tierName: 'EPIC',
    description: 'Component-driven state architecture, concurrent rendering, custom hooks, and high-performance UI composition.',
    statModifiers: [
      { stat: 'Component Modularity', value: '+95' },
      { stat: 'State Reactivity', value: '+92' }
    ],
    equipped: true,
    iconName: 'Atom'
  },
  {
    id: 'fw-sklearn',
    name: 'scikit-learn',
    category: 'ARMOR',
    rarity: '★★★★★★',
    tierName: 'EPIC',
    description: 'Core ML library for classification, Stratified K-Fold validation, out-of-fold threshold tuning, and permutation importance.',
    statModifiers: [
      { stat: 'Model Optimization', value: '+96' },
      { stat: 'Evaluation Metrics', value: '+94' }
    ],
    equipped: true,
    iconName: 'Binary'
  },
  {
    id: 'fw-pandas',
    name: 'Pandas & NumPy',
    category: 'ARMOR',
    rarity: '★★★★★★',
    tierName: 'EPIC',
    description: 'High-performance vectorized mathematical computation, dataset cleaning, aggregation, and feature transformations.',
    statModifiers: [
      { stat: 'Vector Computation', value: '+98' },
      { stat: 'Data Wrangling', value: '+95' }
    ],
    equipped: true,
    iconName: 'Table'
  },
  {
    id: 'fw-flask',
    name: 'Flask',
    category: 'ARMOR',
    rarity: '★★★★★',
    tierName: 'ELITE',
    description: 'Lightweight WSGI Python web framework ideal for deploying trained scikit-learn models and database web apps.',
    statModifiers: [
      { stat: 'Microservice Agility', value: '+90' },
      { stat: 'ML Inference Serving', value: '+92' }
    ],
    equipped: true,
    iconName: 'Server'
  },
  {
    id: 'fw-tailwind',
    name: 'Tailwind CSS & Bootstrap',
    category: 'ARMOR',
    rarity: '★★★★★',
    tierName: 'ELITE',
    description: 'Utility-first and component styling with custom keyframe animations, responsive breakpoints, and tactile design systems.',
    statModifiers: [
      { stat: 'UI Speed & Polish', value: '+96' },
      { stat: 'Responsive Precision', value: '+92' }
    ],
    equipped: true,
    iconName: 'Palette'
  },

  // KEY ITEMS (Tools & Databases)
  {
    id: 'tool-git',
    name: 'Git & GitHub',
    category: 'KEY ITEMS',
    rarity: '★★★★★',
    tierName: 'ELITE',
    description: 'Version control discipline, atomic commits, branch management, GitHub Pages deployments, and reproducible repositories.',
    statModifiers: [
      { stat: 'Version Control', value: '+96' },
      { stat: 'Collaboration', value: '+92' }
    ],
    equipped: true,
    iconName: 'GitBranch'
  },
  {
    id: 'tool-databases',
    name: 'PostgreSQL & MySQL',
    category: 'KEY ITEMS',
    rarity: '★★★★★',
    tierName: 'ELITE',
    description: 'Relational database schema design, SQL querying, session-backed user data storage, and analytical data pipelines.',
    statModifiers: [
      { stat: 'Database Reliability', value: '+94' },
      { stat: 'Schema Design', value: '+90' }
    ],
    equipped: true,
    iconName: 'Shield'
  },
  {
    id: 'tool-rapidminer',
    name: 'Altair RapidMiner Master',
    category: 'KEY ITEMS',
    rarity: '★★★★★★',
    tierName: 'EPIC',
    description: 'Certified Master in visual predictive modeling workflows, automated feature engineering, and cross-validation pipelines.',
    statModifiers: [
      { stat: 'Workflow Architecture', value: '+98' },
      { stat: 'Predictive Modeling', value: '+94' }
    ],
    equipped: true,
    iconName: 'Award'
  },
  {
    id: 'tool-docker',
    name: 'Docker',
    category: 'KEY ITEMS',
    rarity: '★★★★☆',
    tierName: 'ADVANCED',
    description: 'Containerization ensuring deterministic, isolated runtime environments for Python and Node.js applications.',
    statModifiers: [
      { stat: 'Reproducibility', value: '+88' },
      { stat: 'Environment Isolation', value: '+85' }
    ],
    equipped: true,
    iconName: 'Box'
  },
  {
    id: 'tool-jupyter',
    name: 'Jupyter Notebook',
    category: 'KEY ITEMS',
    rarity: '★★★★★',
    tierName: 'ELITE',
    description: 'Iterative data science research environment for exploratory data analysis, algorithmic experimentation, and model verification.',
    statModifiers: [
      { stat: 'Research Speed', value: '+96' },
      { stat: 'Visualization Depth', value: '+92' }
    ],
    equipped: true,
    iconName: 'BookOpen'
  },

  // ORIGINIUM ARTS (Specialties)
  {
    id: 'spec-ml-class',
    name: 'Predictive Classification & Threshold Tuning',
    category: 'ORIGINIUM ARTS',
    rarity: '★★★★★★',
    tierName: 'EPIC',
    description: 'Strategic calibration of decision thresholds on imbalanced real-world datasets to maximize precision/recall and F1 benchmarks.',
    statModifiers: [
      { stat: 'Imbalance Handling', value: '+98' },
      { stat: 'F1 Maximization', value: '+96' },
      { stat: 'Out-Of-Fold Validation', value: '+95' }
    ],
    equipped: true,
    iconName: 'Sparkles'
  },
  {
    id: 'spec-ahp-saw',
    name: 'AHP-SAW Decision Support Systems',
    category: 'ORIGINIUM ARTS',
    rarity: '★★★★★★',
    tierName: 'EPIC',
    description: 'Multi-Criteria Decision Making (MCDM) pairing expert pairwise comparisons (AHP) with auditable additive weighting (SAW).',
    statModifiers: [
      { stat: 'Auditable Transparency', value: '+98' },
      { stat: 'Multi-Criteria Rigor', value: '+95' }
    ],
    equipped: true,
    iconName: 'Sliders'
  },
  {
    id: 'spec-blender-creative',
    name: 'Blender 3D & Technical Visual Storytelling',
    category: 'ORIGINIUM ARTS',
    rarity: '★★★★★',
    tierName: 'ELITE',
    description: '3D modeling, animation, Premiere Pro editing, and After Effects motion graphics translating complex data into striking demos.',
    statModifiers: [
      { stat: 'Visual Impact', value: '+92' },
      { stat: 'Product Storytelling', value: '+90' }
    ],
    equipped: true,
    iconName: 'Video'
  }
];

export const OPERATION_LOGS: OperationLogItem[] = [
  {
    code: 'OP-EDU-01',
    type: 'MAIN OPERATION',
    category: 'EDUCATION',
    title: 'Bachelor of Informatics (S.Kom, Cum Laude)',
    institution: 'Universitas Teknologi Yogyakarta',
    period: '2022 – 2026 · Graduated Aug 29, 2026',
    progress: '1/1 CLEARED',
    scoreOrAward: 'GPA 3.53 / 4.00 · Cum Laude',
    description: [
      'Successfully graduated with high academic distinction (Cum Laude, Student ID 5220411289) specializing in Software Engineering and Machine Learning.',
      'Undergraduate Thesis: Dominant-intelligence classification using Random Forest (97% cross-validation accuracy) synthesized with an auditable AHP-SAW decision-support system ranking 19 university majors.',
      'Completed comprehensive coursework in Algorithmic Analysis, Database Systems, Object-Oriented Software Engineering, Artificial Intelligence, and Applied Statistics.'
    ],
    rewards: ['S.Kom Degree', 'Cum Laude Honor', 'Thesis Excellence Certification']
  },
  {
    code: 'OP-CERT-01',
    type: 'MAIN OPERATION',
    category: 'CERTIFICATION',
    title: 'Machine Learning Master Certification',
    institution: 'Altair RapidMiner',
    period: '2026',
    progress: '1/1 CLEARED',
    scoreOrAward: 'Altair Certified Master',
    description: [
      'Demonstrated advanced proficiency in complex predictive modeling, hyperparameter optimization, feature engineering, and time-series forecasting.',
      'Mastered rigorous cross-validation protocols, model selection strategies, and seamless bi-directional integration of Python and R analytical workflows.'
    ],
    rewards: ['Master Credential', 'Altair Verified Badge', 'Advanced ML License']
  },
  {
    code: 'OP-CERT-02',
    type: 'MAIN OPERATION',
    category: 'CERTIFICATION',
    title: 'English Proficiency Test (EPT / TOEFL-Equivalent)',
    institution: 'UTY Education, Certification, and Training Center',
    period: 'Feb 2026',
    progress: '1/1 CLEARED',
    scoreOrAward: 'Score: 460 · Certificate ID: 9000260010941',
    description: [
      'Verified English language proficiency across technical documentation, academic writing, and cross-border project collaboration.',
      'Score breakdown: Reading Comprehension 480, Listening Comprehension 460, Structure and Written Expression 440.'
    ],
    rewards: ['Professional Working Proficiency', 'Institutional Verification']
  },
  {
    code: 'OP-COMP-01',
    type: 'SIDE OPERATION',
    category: 'COMPETITION',
    title: 'CASMI 2026 Molecular ML Benchmark',
    institution: 'Kaggle Competition',
    period: '2026',
    progress: '1/1 CLEARED',
    scoreOrAward: 'Public Leaderboard Score: 0.413',
    description: [
      'Built a hybrid PyTorch deep learning and LightGBM ranking pipeline for molecular prediction tasks.',
      'Engineered reproducible feature extraction and cross-validated evaluation workflows in Kaggle.'
    ],
    rewards: ['Kaggle Benchmark', 'PyTorch & LightGBM Pipeline']
  },
  {
    code: 'OP-COMP-02',
    type: 'SIDE OPERATION',
    category: 'COMPETITION',
    title: 'Data Science Competition (DSC INFEST26)',
    institution: 'INFEST Data Science Benchmark',
    period: '2026',
    progress: '1/1 CLEARED',
    scoreOrAward: 'Top Benchmark ROC-AUC & F1',
    description: [
      'Engineered a binary classifier predicting small-business (UMKM) viability across 12 attributes under Stratified 5-Fold Cross-Validation on an imbalanced dataset (~25% positive).',
      'Extracted permutation feature importance into 4 concrete policy interventions for government business incubators.'
    ],
    rewards: ['Competition Benchmark Badge', 'Policy Impact Formulation']
  }
];
