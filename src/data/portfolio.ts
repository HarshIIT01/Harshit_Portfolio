export interface ProjectResult {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  num: string;
  title: string;
  category:
    | 'Deep Learning'
    | 'Machine Learning'
    | 'NLP'
    | 'Computer Vision'
    | 'GenAI / FinTech'
    | 'Full Stack / Systems'
    | 'Web / Deployed';
  filterKey: 'dl' | 'ml' | 'nlp' | 'cv' | 'genai' | 'web';
  description: string;
  impact: string;
  metricLabel: string;
  metricValue: string;
  metricPercent?: number;
  tags: string[];
  githubUrl?: string;
  featured?: boolean;
  caseStudy: {
    problem: string;
    approach: string;
    architecture: string;
    results: ProjectResult[];
  };
}

export interface SkillItem {
  name: string;
  level: 'Advanced' | 'Intermediate' | 'Beginner+' | 'Beginner' | 'Emerging';
  percent: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'violet' | 'emerald';
  skills: SkillItem[];
}

export const PROFILE = {
  name: 'Harshit Goswami',
  shortName: 'H.G.',
  handle: 'HarshIIT01',
  role: 'Fullstack & AI/ML Engineer',
  roles: [
    'AI/ML & GenAI Engineer',
    'Research Intern @ IIT Patna',
    'Deep Learning & XAI Specialist',
    'Fullstack Systems Builder',
    'B.Tech CSE (AIML) @ VIT Chennai',
  ],
  location: 'Chennai, Tamil Nadu, India',
  email: 'harshit.goswami.engg@gmail.com',
  phone: '+91 99285 73740',
  phoneHref: 'tel:+919928573740',
  githubUrl: 'https://github.com/HarshIIT01',
  linkedinUrl: 'https://www.linkedin.com/in/harshit-g-625987280/',
  resumeUrl:
    'https://drive.google.com/file/d/1uRko6VBXv7HHOIf9YwzwbjqzLyhHK1Rg/view?usp=sharing',
  availability: 'Open to AI/ML internships, research & collaborations',
  tagline:
    'Building intelligent, scalable AI & fullstack systems — from spacecraft anomaly detection digital twins and AML intelligence platforms to high-precision bond pricing engines and edge-vision pipelines.',
  bioParagraphs: [
    "I'm an AI/ML and Fullstack Engineer pursuing my B.Tech in Computer Science (Artificial Intelligence & Machine Learning) at Vellore Institute of Technology, Chennai. I focus on creating intelligent, scalable systems that solve real-world problems — not just notebooks, but complete deployable solutions.",
    'My work spans Deep Learning, Explainable AI, RAG/GenAI workflows, Computer Vision, NLP, and production Fullstack engineering — from multi-modal spacecraft telemetry digital twins and AML compliance intelligence dashboards to deterministic FinTech engines and secure ML model registries.',
    'During my research internship at IIT Patna under Dr. Somanath Pradhan, I worked on Deep Learning-based Spacecraft Anomaly Detection, strengthening my foundation in experimental rigor, academic documentation, and production-grade ML research.',
  ],
};

export const EDUCATION = {
  degree: 'B.Tech. in Computer Science — Artificial Intelligence & Machine Learning',
  institution: 'Vellore Institute of Technology (VIT), Chennai',
  period: '2023 – 2027 · Expected Graduation',
  highlights: [
    'Core focus in Deep Learning, Linear Algebra, Probability & Statistics',
    'Applied research across Explainable AI (XAI), NLP, RAG & Computer Vision',
  ],
};

export const EXPERIENCE = [
  {
    title: 'Research Intern',
    organization: 'Indian Institute of Technology (IIT), Patna',
    badge: 'Research Internship',
    mentor: 'Dr. Somanath Pradhan',
    topic: 'Anomaly Detection in Spacecraft Using Deep Learning',
    description:
      'Worked under Dr. Somanath Pradhan on "Anomaly Detection in Spacecraft Using Deep Learning." Contributed to applied ML/DL research by handling telemetry data analysis, multi-model experimentation (GNN-VAE, Transformers, LSTM-AE), explainability, and performance evaluation for mission-critical anomaly detection.',
    highlights: [
      'GNN-VAE achieved F1 = 0.971, closely matching STGLR benchmark (F1 ≈ 0.98)',
      'Multi-modal fusion reduced detection delay from 5.2 to 3.1 steps',
      'All deep models outperformed classical baselines by >20 F1 points',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ml-dl',
    title: 'Machine Learning & Deep Learning',
    subtitle: 'Model architectures, training & optimization',
    accent: 'cyan',
    skills: [
      { name: 'Scikit-learn', level: 'Advanced', percent: 85 },
      { name: 'TensorFlow', level: 'Advanced', percent: 82 },
      { name: 'Keras', level: 'Advanced', percent: 78 },
      { name: 'PyTorch', level: 'Intermediate', percent: 70 },
      { name: 'XGBoost', level: 'Intermediate', percent: 61 },
    ],
  },
  {
    id: 'specialized',
    title: 'Specialized AI Domains',
    subtitle: 'Research & applied intelligence',
    accent: 'violet',
    skills: [
      { name: 'Anomaly Detection', level: 'Advanced', percent: 85 },
      { name: 'Explainable AI (XAI)', level: 'Advanced', percent: 81 },
      { name: 'Computer Vision', level: 'Intermediate', percent: 75 },
      { name: 'NLP', level: 'Intermediate', percent: 72 },
      { name: 'Agentic AI', level: 'Emerging', percent: 27 },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core systems & application engineering',
    accent: 'emerald',
    skills: [
      { name: 'Python', level: 'Advanced', percent: 92 },
      { name: 'Web Dev', level: 'Advanced', percent: 89 },
      { name: 'C / C++', level: 'Intermediate', percent: 72 },
      { name: 'Java', level: 'Intermediate', percent: 65 },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science & Transformers',
    subtitle: 'Wrangling, numerical computing & embeddings',
    accent: 'cyan',
    skills: [
      { name: 'Pandas', level: 'Advanced', percent: 88 },
      { name: 'NumPy', level: 'Advanced', percent: 88 },
      { name: 'Matplotlib', level: 'Advanced', percent: 80 },
      { name: 'Transformers', level: 'Beginner+', percent: 51 },
    ],
  },
  {
    id: 'web-deploy',
    title: 'Web & Deployment',
    subtitle: 'APIs, inference serving & version control',
    accent: 'violet',
    skills: [
      { name: 'Git / GitHub', level: 'Advanced', percent: 80 },
      { name: 'Flask', level: 'Intermediate', percent: 70 },
      { name: 'HTML / CSS / JS', level: 'Beginner+', percent: 60 },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    subtitle: 'Relational & NoSQL data layers',
    accent: 'emerald',
    skills: [
      { name: 'MySQL', level: 'Intermediate', percent: 68 },
      { name: 'PostgreSQL', level: 'Beginner+', percent: 59 },
      { name: 'MongoDB', level: 'Beginner+', percent: 55 },
      { name: 'DynamoDB', level: 'Beginner', percent: 42 },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    num: '01',
    title: 'Spacecraft Anomaly Detection — Explainable Multi-Modal Digital Twin',
    category: 'Deep Learning',
    filterKey: 'dl',
    featured: true,
    description:
      'End-to-end research pipeline for detecting anomalies in spacecraft telemetry, combining Graph Neural Networks, Transformers, multi-modal fusion, XAI attribution, and a generative digital twin visualiser.',
    impact:
      'GNN-VAE achieves F1 = 0.971 (matching STGLR ≈ 0.98). Multi-modal fusion cuts detection delay from 5.2 to 3.1 steps, outperforming classical baselines by >20 F1 points.',
    metricLabel: 'Test Accuracy',
    metricValue: '89% · F1 0.971',
    metricPercent: 89,
    tags: ['GNN-VAE', 'Transformer', 'LSTM-AE', 'Isolation Forest', 'Keras', 'XAI'],
    githubUrl: 'https://github.com/HarshIIT01/XAI-SPACECRAFT-ANOMALY-DETECTION-MULTI-MODEL-SYSTEM',
    caseStudy: {
      problem:
        'Spacecraft telemetry generates thousands of multivariate sensor readings per second. Manual anomaly inspection is error-prone and delayed. The goal was real-time, high-precision anomaly detection paired with explainability and a visual digital twin.',
      approach:
        'Implemented a multi-model pipeline: GNN-VAE for spatial-graph anomaly detection, Transformer for temporal sequence modeling, and LSTM-AE for reconstruction error analysis. Fused multi-modal features with attention and built a generative digital twin using GANs.',
      architecture:
        'GNN-VAE (3 GCN layers, latent_dim=64) + Transformer (4 layers, 8 heads, d_model=128) + LSTM-AE (2-layer encoder-decoder, latent_dim=32) → Multi-Modal Attention Fusion → DCGAN Digital Twin Visualizer',
      results: [
        { value: '0.971', label: 'GNN-VAE F1 Score' },
        { value: '3.1 steps', label: 'Detection Delay (vs 5.2)' },
        { value: '10K+', label: 'Telemetry Samples' },
      ],
    },
  },
  {
    id: 'gh-aegis',
    num: '02',
    title: 'Aegis — AML Intelligence Platform',
    category: 'GenAI / FinTech',
    filterKey: 'genai',
    featured: true,
    description:
      'Streamlit-based Anti-Money Laundering (AML) investigation dashboard for compliance analysts featuring natural language queries, transaction network graph visualization, and AI-assisted investigation workflows.',
    impact:
      'Provides a standalone, pluggable enterprise investigation UI with in-memory synthetic transaction graphs ready to wire into live LLM/agent pipelines.',
    metricLabel: 'Workflow',
    metricValue: 'NLQ + Graph AI',
    tags: ['Python', 'Streamlit', 'Network Graphs', 'NLQ', 'AML Compliance', 'Agentic AI'],
    githubUrl: 'https://github.com/HarshIIT01/AML-Intelligence-Platform-',
    caseStudy: {
      problem:
        'Compliance analysts investigating suspicious financial activity need to correlate complex transaction graphs and query patterns quickly without writing raw SQL or Cypher.',
      approach:
        'Engineered Aegis, an interactive Streamlit investigation platform with natural language query translation, interactive network graph exploration, and modular AI-assisted investigation workflows backed by clean synthetic/mocked data adapters.',
      architecture:
        'Streamlit Dark Glassmorphic UI → NL Query Router & AI Workflow Engine → Transaction Network Graph Analyzer → Pluggable Data/LLM Adapter Layer',
      results: [
        { value: 'NLQ', label: 'Natural Language Queries' },
        { value: 'Graph', label: 'Network Visualization' },
        { value: 'Modular', label: 'LLM-Ready Backend' },
      ],
    },
  },
  {
    id: 'gh-yieldforge',
    num: '03',
    title: 'YieldForge — Bond Pricing & Demand Engine',
    category: 'GenAI / FinTech',
    filterKey: 'genai',
    featured: true,
    description:
      'Deterministic, high-throughput, auditable bond pricing engine and primary-issuance demand-elasticity analyzer built for the Yubi Engineering Campus Challenge with FastAPI REST APIs and a Fixed-Income Terminal UI.',
    impact:
      'Combines Decimal precision=40 reference pricing with a parity-tested vectorized NumPy fast path and ProcessPoolExecutor parallelism with incremental SHA-256 audit manifests.',
    metricLabel: 'Numerical Precision',
    metricValue: '40-Digit + Vectorized',
    tags: ['Python', 'FastAPI', 'NumPy', 'ProcessPoolExecutor', 'SHA-256', 'FinTech'],
    githubUrl: 'https://github.com/HarshIIT01/YieldForge',
    caseStudy: {
      problem:
        'Institutional bond pricing and primary-issuance demand elasticity require both ultra-high numerical precision for auditability and vectorized speed for large batch runs.',
      approach:
        'Designed a dual-path architecture: a pure Decimal (prec=40) reference domain engine alongside a parity-tested NumPy float64 vectorized fast path, orchestrated with ProcessPoolExecutor and incremental SHA-256 run manifests.',
      architecture:
        'CLI / FastAPI (/v1/*) / Terminal UI → Application Services (ProcessPoolExecutor + SHA-256 Manifests) → Pure Decimal (prec=40) Engine & Vectorized NumPy Fast Path',
      results: [
        { value: 'prec=40', label: 'Reference Precision' },
        { value: 'FastAPI', label: '/v1/* REST Endpoints' },
        { value: 'SHA-256', label: 'Auditable Manifests' },
      ],
    },
  },
  {
    id: 'gh-secure-registry',
    num: '04',
    title: 'Secure Registry — AI Model Supply Chain Security',
    category: 'Full Stack / Systems',
    filterKey: 'web',
    featured: true,
    description:
      'Secure ML model registry engineered to guarantee weight integrity, non-repudiation, and copyright traceability across base models, fine-tuned variants, and quantized weights.',
    impact:
      'Eliminates false tamper alarms from ZIP/container metadata changes while detecting weight perturbations, Trojan backdoors, and unauthorized model ownership claims.',
    metricLabel: 'Supply Chain Integrity',
    metricValue: 'Tamper + Traceability',
    tags: ['Python', 'MLOps', 'Model Security', 'Cryptographic Hashing', 'Integrity'],
    githubUrl: 'https://github.com/HarshIIT01/Secure-Registry',
    caseStudy: {
      problem:
        'Standard file hashes (like raw SHA-256 on archives) fail on harmless container re-compression while failing to provide cryptographic provenance and copyright traceability for ML weights.',
      approach:
        'Built Secure Registry to separate weight-level cryptographic verification from container metadata, enabling tamper detection against backdoors/perturbations and verifiable ownership tracking across multi-tenant deployments.',
      architecture:
        'Model Artifact → Weight Tensor Extractor → Cryptographic Fingerprinting & Provenance Ledger → Non-Repudiation & Tamper Verification Gate',
      results: [
        { value: 'Zero', label: 'Metadata False Alarms' },
        { value: 'Weight-Level', label: 'Tamper Detection' },
        { value: 'Traceable', label: 'Model Provenance' },
      ],
    },
  },
  {
    id: 'p5',
    num: '05',
    title: 'Real-Time Object Detection & Classification System',
    category: 'Computer Vision',
    filterKey: 'cv',
    featured: true,
    description:
      'Dual-pipeline computer vision system using YOLOv8, EfficientNet, and MobileNetV2 with Mosaic/MixUp augmentation, cosine LR scheduling, and ONNX/TFLite export for low-latency edge-AI inference.',
    impact:
      'Delivers 91% Top-5 classification accuracy at 30 FPS real-time inference for surveillance, smart monitoring, and edge-AI deployments.',
    metricLabel: 'Classification Acc.',
    metricValue: '91% · 30 FPS',
    metricPercent: 91,
    tags: ['YOLOv8', 'EfficientNet', 'MobileNetV2', 'TensorFlow', 'OpenCV', 'ONNX / TFLite'],
    githubUrl: 'https://github.com/HarshIIT01/Real-Time-Object-Detection-Classification-System',
    caseStudy: {
      problem:
        'Real-time object detection and classification often trade off accuracy against latency on consumer and edge hardware.',
      approach:
        'Built a dual-pipeline deep learning architecture: YOLOv8 with Mosaic, MixUp, and Copy-Paste augmentation for detection, plus transfer learning with MobileNetV2 and EfficientNet using warmup + cosine annealing LR scheduling and ONNX/TFLite optimization.',
      architecture:
        'Input Stream → Mosaic/MixUp/CutMix Augmentation → YOLOv8 (Detection) + MobileNetV2/EfficientNet (Classification) → Cosine LR Fine-Tuning → Grad-CAM → ONNX / TFLite Edge Export',
      results: [
        { value: '91%', label: 'Top-5 Accuracy' },
        { value: '30 FPS', label: 'Real-Time Inference' },
        { value: '2K+', label: 'Training Images' },
      ],
    },
  },
  {
    id: 'p3',
    num: '06',
    title: 'Hinglish-to-Devanagari Transliteration Engine',
    category: 'NLP',
    filterKey: 'nlp',
    featured: true,
    description:
      'Hybrid neural transliteration pipeline converting Romanized Hindi (Hinglish) into Devanagari script in real time while preserving phonetic pronunciation across Indic and Latin scripts.',
    impact:
      'Achieved 88.1% accuracy with INT8 quantization and ONNX export, enabling low-latency multilingual NLP for chat platforms, search, and regional assistants.',
    metricLabel: 'Stage Accuracy',
    metricValue: '88.1%',
    metricPercent: 88,
    tags: ['PyTorch', 'BiGRU Seq2Seq', 'Bahdanau Attention', 'BPE', 'ONNX INT8', 'FastAPI'],
    githubUrl: 'https://github.com/HarshIIT01/Transliteration-Engire',
    caseStudy: {
      problem:
        'Romanized Hindi (Hinglish) exhibits massive spelling variation without standard orthography, making rule-based conversion brittle for real-time Indic NLP applications.',
      approach:
        'Combined language detection, Roman text normalization, dictionary backoff, BPE tokenization, and a lightweight BiGRU Seq2Seq model with Bahdanau Attention trained via 3-stage curriculum learning on Aksharantar and Dakshina datasets, then quantized to INT8 ONNX.',
      architecture:
        'Roman Input → Normalization & Dictionary Backoff + BPE → BiGRU Encoder (256 units, 128-D emb) → Bahdanau Attention → GRU Decoder → Devanagari Output (ONNX INT8)',
      results: [
        { value: '88.1%', label: 'Model Accuracy' },
        { value: 'INT8', label: 'ONNX Quantized' },
        { value: '3-Stage', label: 'Curriculum Learning' },
      ],
    },
  },
  {
    id: 'gh-society',
    num: '07',
    title: 'Society Maintenance Tracker (Fullstack)',
    category: 'Full Stack / Systems',
    filterKey: 'web',
    description:
      'End-to-end apartment maintenance platform built with Node/Express, PostgreSQL, and React SPA featuring photo complaints, priority triage, pinned notice boards, email alerts, and RBAC.',
    impact:
      'Includes complete complaint audit trails, automated overdue escalation, and production deployment configs for Docker Compose, Render, and Vercel.',
    metricLabel: 'Architecture',
    metricValue: 'React + Express + PG',
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'RBAC'],
    githubUrl: 'https://github.com/HarshIIT01/Society-Maintenance-System',
    caseStudy: {
      problem:
        'Apartment societies often rely on fragmented chat groups to track maintenance issues, leading to lost complaints, missing audit trails, and delayed escalations.',
      approach:
        'Built a full-stack React SPA + Node/Express + PostgreSQL platform with role-based access control, photo uploads, priority/category triage, automatic overdue surfacing, and email notifications.',
      architecture:
        'React SPA (Vercel) → Node.js / Express REST API (RBAC + Audit Trail) → PostgreSQL Database → Docker Compose / Render Deployment',
      results: [
        { value: 'RBAC', label: 'Role-Based Auth' },
        { value: 'Audit', label: 'Full Event Trail' },
        { value: 'Docker', label: 'Compose Ready' },
      ],
    },
  },
  {
    id: 'p2',
    num: '08',
    title: 'Electricity Consumption Prediction',
    category: 'Machine Learning',
    filterKey: 'ml',
    description:
      'Regression Tree forecasting pipeline to predict electricity demand spikes and optimize power distribution using temporal and environmental feature engineering.',
    impact:
      'Improved baseline prediction accuracy by 15% through systematic feature engineering and grid-search hyperparameter tuning.',
    metricLabel: 'Test Accuracy',
    metricValue: '67% (+15% gain)',
    metricPercent: 67,
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'GridSearchCV'],
    caseStudy: {
      problem:
        'Unpredictable consumption spikes complicate power distribution and grid balancing, leading to waste or outages.',
      approach:
        'Engineered temporal and proxy environmental features (hour, season, temperature proxy), applied scaling, and tuned a Decision Tree Regressor via GridSearchCV.',
      architecture:
        'Historical Load Data → Temporal Feature Engineering → StandardScaler → Decision Tree Regressor (max_depth=8, min_samples_split=20) → MAE / RMSE / R² Evaluation',
      results: [
        { value: '67%', label: 'Test Accuracy' },
        { value: '+15%', label: 'Accuracy Gain' },
        { value: '5K+', label: 'Records Analyzed' },
      ],
    },
  },
];

export const AI_KB: Array<{ keywords: string[]; answer: string }> = [
  {
    keywords: ['project', 'built', 'work', 'portfolio', 'github', 'repo'],
    answer:
      'Harshit has built 8 AI/ML and Fullstack systems on GitHub (github.com/HarshIIT01), including: Spacecraft Anomaly Detection Digital Twin (GNN-VAE F1=0.971), Aegis AML Intelligence Platform, YieldForge Bond Pricing Engine, Secure AI Model Registry, Real-Time YOLOv8 Object Detection (91% Acc, 30 FPS), Hinglish-to-Devanagari Transliteration Engine (88.1%), Society Maintenance Tracker, and Electricity Consumption Prediction.',
  },
  {
    keywords: ['iit', 'patna', 'intern', 'research', 'somanath'],
    answer:
      'At IIT Patna, Harshit worked as a Research Intern under Dr. Somanath Pradhan on "Anomaly Detection in Spacecraft Using Deep Learning." His GNN-VAE model reached F1 = 0.971 and multi-modal fusion reduced detection delay from 5.2 to 3.1 steps.',
  },
  {
    keywords: ['skill', 'stack', 'tech', 'python', 'pytorch', 'tensorflow', 'fastapi', 'react'],
    answer:
      'His stack spans Python, TypeScript/React, FastAPI, Flask, Express, PostgreSQL, TensorFlow, PyTorch, Scikit-learn, YOLOv8, Transformers, and Docker — specializing in Deep Learning, Explainable AI (XAI), GenAI/AML workflows, Computer Vision, and NLP.',
  },
  {
    keywords: ['education', 'vit', 'college', 'degree', 'cgpa', 'study'],
    answer:
      'Harshit is pursuing a B.Tech in Computer Science (AI & Machine Learning) at VIT Chennai (2023–2027), building strong foundations in Deep Learning, Linear Algebra, Statistics, and production ML systems.',
  },
  {
    keywords: ['contact', 'collab', 'hire', 'email', 'phone', 'reach', 'linkedin'],
    answer:
      'You can reach Harshit at harshit.goswami.engg@gmail.com or +91 99285 73740. His GitHub is github.com/HarshIIT01 and LinkedIn is linkedin.com/in/harshit-g-625987280. He is actively open to AI/ML & Fullstack internships and research collaborations!',
  },
];
