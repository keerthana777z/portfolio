/** Work experience timeline. */
export type Experience = {
  role: string;
  company: string;
  companyNote?: string;
  period: string;
  location?: string;
  current?: boolean;
  summary: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "AI/ML Intern",
    company: "Welldoc",
    companyNote: "Digital health · AI-driven chronic care",
    period: "Present",
    current: true,
    summary:
      "LLM-driven automation and AI feature development for a digital-health platform supporting chronic-condition care.",
    points: [
      "Building LLM-powered automation pipelines that replace repetitive manual workflows — prompt design, structured-output parsing and integration with internal services.",
      "Developing AI features end-to-end: rapid prototyping, evaluation against test sets, and hardening into production-grade Python services.",
      "Applying responsible-AI practices — validation, error analysis and human-in-the-loop review — in a regulated healthcare environment.",
    ],
    tags: ["LLMs", "Prompt Engineering", "AI Automation", "Python", "Digital Health"],
  },
  {
    role: "Data Science Specialist Intern",
    company: "GUVI Geek Network",
    companyNote: "IIT Madras Research Park",
    period: "Jun 2024 — Aug 2024",
    location: "Chennai",
    summary:
      "End-to-end ML/DL pipelines for production NLP and computer-vision use cases.",
    points: [
      "Built ML/DL pipelines for NLP and CV tasks — ingestion, preprocessing, feature engineering, training and evaluation.",
      "Optimised models on large-scale datasets through hyperparameter tuning and error analysis.",
      "Focused on deployment readiness: reproducible workflows, performance tuning and production-oriented model packaging.",
    ],
    tags: ["Scikit-learn", "TensorFlow", "NLP", "Computer Vision", "Feature Engineering"],
  },
];
