/** Projects shown in the Projects train and the case-study dialog. */
export type ProjectFilter = "All" | "GenAI & NLP" | "Healthcare AI" | "Graph ML" | "Systems & Apps";
export const projectFilters: ProjectFilter[] = [
  "All",
  "GenAI & NLP",
  "Healthcare AI",
  "Graph ML",
  "Systems & Apps",
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem?: string;
  approach?: string[];
  metrics?: { value: string; label: string }[];
  stack: string[];
  filters: Exclude<ProjectFilter, "All">[];
  image?: string;
  /** Icon key used for generated covers when there is no image */
  cover?: "heart" | "shield" | "wallet" | "dna" | "scan";
  github?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  /* ---------- Featured case studies ---------- */
  {
    slug: "dark-patterns",
    featured: true,
    title: "AI-Based Dark Pattern Detection",
    tagline: "Fine-tuned BERT · 8-class UI-text classifier · Selenium scraping → Streamlit dashboard.",
    description:
      "An end-to-end NLP pipeline that scrapes live websites and classifies deceptive interface text into eight dark-pattern categories, surfaced through a real-time analytics dashboard.",
    problem:
      "Dark patterns — fake urgency, confirm-shaming, hidden costs — quietly push users into decisions they didn't intend. Auditing them by hand doesn't scale.",
    approach: [
      "Selenium-based scraping to extract dynamic UI text from live pages.",
      "Fine-tuned BERT classifier across eight dark-pattern categories.",
      "Real-time Streamlit dashboard with automated analytics and visualisation.",
    ],
    metrics: [
      { value: "97.5%", label: "accuracy" },
      { value: "0.95", label: "weighted F1" },
      { value: "8", label: "pattern classes" },
    ],
    stack: ["BERT", "Transformers", "Selenium", "Streamlit", "Python"],
    filters: ["GenAI & NLP"],
    image: "/projects/darkpattern.webp",
    github: "https://github.com/keerthana777z/AI_BASED_dark-pattern-detector",
  },
  {
    slug: "legal-rag",
    featured: true,
    title: "Precedent-Aware Legal Verdict Generator",
    tagline: "Retrieval-augmented generation over legal corpora with fine-tuned transformers.",
    description:
      "A Retrieval-Augmented Generation system that retrieves relevant historical precedents and generates context-aware verdict predictions — reducing hallucination by keeping the model anchored to real cases.",
    problem:
      "LLMs are fluent but unreliable for legal reasoning: without grounding they hallucinate citations and outcomes.",
    approach: [
      "Retrieval pipeline over large-scale legal corpora to surface the most relevant precedents.",
      "Fine-tuned transformer models with Hugging Face for verdict generation.",
      "Grounded generation that cites retrieved precedent for explainability.",
    ],
    metrics: [
      { value: "0.87", label: "F1 score" },
      { value: "RAG", label: "grounded generation" },
    ],
    stack: ["RAG", "Hugging Face", "Transformers", "Vector Search", "Python"],
    filters: ["GenAI & NLP"],
    image: "/projects/legalverdict.webp",
    github: "https://github.com/keerthana777z/Precedent-Aware-Legal-Verdict-Generator",
  },
  {
    slug: "drug-repurposing",
    featured: true,
    title: "Graph-Based Drug Repurposing Recommender",
    tagline: "GNN link prediction on a Neo4j drug–protein knowledge graph.",
    description:
      "A healthcare-focused recommender that models drug–protein relationships as a Neo4j knowledge graph and uses GNN link prediction to propose novel drug–target interactions.",
    problem:
      "Bringing a new drug to market takes over a decade. Repurposing approved drugs is faster — if you can find the right candidates in a huge relationship space.",
    approach: [
      "Built a Neo4j knowledge graph of drug–protein relationships for interpretable analysis.",
      "Supervised link prediction with PyTorch Geometric GNNs.",
      "Molecular featurisation with RDKit.",
    ],
    metrics: [
      { value: "84%", label: "accuracy" },
      { value: "0.84", label: "F1 score" },
    ],
    stack: ["GNN", "PyTorch Geometric", "Neo4j", "RDKit", "Python"],
    filters: ["Graph ML", "Healthcare AI"],
    image: "/projects/drugrepurposing.webp",
    github: "https://github.com/keerthana777z/Graph-Based-Drug-Repurposing-Recommender",
  },

  /* ---------- More projects ---------- */
  {
    slug: "chronic-care",
    title: "Risk Prediction Engine for Chronic Care",
    tagline: "Stacked LightGBM / XGBoost / RF + isotonic calibration + SHAP for 90-day risk.",
    description:
      "Predicts 90-day deterioration risk for patients with heart failure, diabetes and COPD using a stacked ensemble with calibrated probabilities, SHAP explanations and a clinician-friendly dashboard.",
    approach: [
      "Engineered trend, aggregate and interaction features from vitals, labs and medication adherence.",
      "Stacked LightGBM, XGBoost and Random Forest with a logistic-regression meta-model.",
      "Platt + isotonic calibration; SHAP & permutation importance for transparency.",
      "Cohort overview and patient-level dashboard for clinicians.",
    ],
    stack: ["LightGBM", "XGBoost", "SHAP", "Calibration", "Dashboard"],
    filters: ["Healthcare AI"],
    image: "/projects/chronic-care.webp",
    github: "https://github.com/keerthana777z/AI-Driven-Risk-Prediction-Engine-for-Chronic-Care-Patients",
  },
  {
    slug: "aml",
    title: "Graph-Based AML Risk Detection",
    tagline: "GraphSAGE + centrality features for account-level AML risk scoring.",
    description:
      "Builds a directed transaction graph, extracts network-behaviour features and scores account risk with an ensemble of Logistic Regression and GraphSAGE — visualised in an analyst dashboard.",
    approach: [
      "Transaction network construction and centrality features with NetworkX.",
      "GraphSAGE GNN + logistic-regression baseline, combined into an ensemble risk score.",
      "Interactive Streamlit dashboard with suspicious-network visualisation.",
    ],
    stack: ["GraphSAGE", "NetworkX", "Streamlit", "Python"],
    filters: ["Graph ML"],
    image: "/projects/aml.webp",
    github: "https://github.com/keerthana777z/Anti-Money-Laundering-Risk-Detection",
  },
  {
    slug: "histoai",
    title: "HistoAI — Breast Cancer Detection",
    tagline: "ResNet50 transfer learning · Flask API · React · Docker · Jenkins CI/CD.",
    description:
      "A full-stack healthcare app that classifies histopathology images with a ResNet50 CNN, served through a Flask API and React frontend, containerised with Docker and shipped via Jenkins CI/CD.",
    metrics: [{ value: "85%", label: "accuracy" }],
    approach: [
      "ResNet50 transfer learning for histopathology image classification.",
      "Flask inference API with a React frontend for real-time results.",
      "Docker Compose + Jenkins pipeline with automated end-to-end tests.",
    ],
    stack: ["ResNet50", "Flask", "React", "Docker", "Jenkins"],
    filters: ["Healthcare AI", "Systems & Apps"],
    image: "/projects/histoai.webp",
    github: "https://github.com/keerthana777z/Breast-Cancer-Detection-Application",
  },
  {
    slug: "parkinsons",
    title: "Multimodal Parkinson's Classification",
    tagline: "Three-stream CNN–LSTM with feature-level fusion of handwriting, gait & speech.",
    description:
      "A research-oriented multimodal deep learning system for early Parkinson's detection — a three-stream CNN–LSTM jointly models handwriting dynamics, gait signals and speech features with feature-level fusion.",
    stack: ["CNN", "LSTM", "TensorFlow", "Keras", "Multimodal Fusion"],
    filters: ["Healthcare AI"],
    image: "/projects/parkinsons.webp",
    github: "https://github.com/keerthana777z/Multimodal-parkinson-Disease-Prediction",
  },
  {
    slug: "mito-pd",
    title: "Mitochondrial Gene Signatures in Parkinson's",
    tagline: "Differential expression + PPI hub-gene analysis across 4 GEO datasets.",
    description:
      "A consensus bioinformatics pipeline that finds mitochondrial gene signatures of Parkinson's disease across blood and brain tissue, validated across microarray and RNA-Seq platforms with PPI network hub-gene analysis.",
    stack: ["Bioinformatics", "GEO", "Differential Expression", "NetworkX", "STRING"],
    filters: ["Healthcare AI", "Graph ML"],
    image: "/projects/mito-pd.webp",
    github: "https://github.com/keerthana777z/Consensus-Based-Mitochondrial-Systems-Analysis-in-Parkinson-s-Disease",
  },
  {
    slug: "smart-lamp",
    title: "Somnolence & Emotion-Adaptive Smart Lamp",
    tagline: "Real-time OpenCV emotion & drowsiness inference driving IoT actuators.",
    description:
      "A real-time computer-vision system for emotion and drowsiness detection, wired to IoT-controlled adaptive lighting and text-to-speech feedback through a modular hardware–software architecture.",
    stack: ["OpenCV", "Emotion AI", "IoT", "Python"],
    filters: ["Systems & Apps"],
    image: "/projects/somnolence.webp",
    github: "https://github.com/keerthana777z/Somnolence-and-Emotion-Detection-Study_lamp-main",
  },
  {
    slug: "impulseiq",
    title: "ImpulseIQ",
    tagline: "Temporal behavioural features + class-weighted Random Forest on imbalanced data.",
    description:
      "A hackathon build that detects impulsive spending in young adults from temporal financial signals — engineered behavioural features like spend deviation, late-night risk and month-end pressure feed an interpretable Random Forest.",
    stack: ["Behavioural Analytics", "Random Forest", "Feature Engineering", "Python"],
    filters: ["Systems & Apps"],
    image: "/projects/impulseiq.webp",
    github: "https://github.com/keerthana777z/ImpulseIQ",
  },
  {
    slug: "anemia",
    title: "Anemia Detection from Blood Smears",
    tagline: "CNN feature extraction for blood-smear image classification.",
    description:
      "A medical-imaging system that detects anemia from blood-smear images using CNN-based feature extraction to support early diagnosis.",
    stack: ["CNN", "Medical Imaging", "Python"],
    filters: ["Healthcare AI"],
    image: "/projects/anemia.webp",
    github: "https://github.com/keerthana777z/Anemia-detection-using-Blood-smear-images-",
  },
  {
    slug: "kafka",
    title: "E-Commerce Kafka Simulation",
    tagline: "Event-driven microservices over Kafka producer/consumer topics.",
    description:
      "A real-time Kafka simulation of an Amazon-like platform demonstrating producer–consumer pipelines for orders, payments and delivery tracking across microservices.",
    stack: ["Apache Kafka", "Microservices", "Python"],
    filters: ["Systems & Apps"],
    image: "/projects/kafka.webp",
    github: "https://github.com/keerthana777z/Amazon-E-Commerce-Kafka-Simulation",
  },
  {
    slug: "campus-connect",
    title: "Campus Connect",
    tagline: "Full-stack campus platform — HTML/CSS/JS frontend with backend services.",
    description:
      "A full-stack campus platform that centralises academic information, improves communication and boosts student engagement.",
    stack: ["Full Stack", "HTML", "CSS", "JavaScript"],
    filters: ["Systems & Apps"],
    image: "/projects/campusconnect.webp",
    github: "https://github.com/keerthana777z/Campus-connect-",
  },
  {
    slug: "mythicon",
    title: "MYTHICON",
    tagline: "Pygame platformer with sprite animation and a MySQL-backed leaderboard.",
    description:
      "A Python pixel-core platform game: guide a dragon out of an enchanted forest past dark-magic clouds. Custom pixel art, soundtrack and MySQL-backed high scores.",
    stack: ["Python", "Pygame", "Tkinter", "MySQL"],
    filters: ["Systems & Apps"],
    image: "/projects/mythicon.webp",
    github: "https://github.com/keerthana777z/MYTHICON",
  },
];
