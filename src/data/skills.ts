/** "What I am good at" cards, tech stack tabs and CS fundamentals. */
export const strengths = [
  {
    icon: "sparkles",
    title: "GenAI & LLMs",
    points: ["RAG pipelines", "Fine-tuning (HF)", "LLM automation", "Prompt engineering"],
  },
  {
    icon: "brain",
    title: "Deep Learning",
    points: ["Transformers / BERT", "CNN · LSTM · ResNet", "Multimodal fusion", "Computer vision"],
  },
  {
    icon: "network",
    title: "Graph ML",
    points: ["GNNs · GraphSAGE", "Link prediction", "Knowledge graphs", "Neo4j"],
  },
  {
    icon: "server",
    title: "MLOps & Deployment",
    points: ["Flask inference APIs", "Docker", "Jenkins CI/CD", "AWS (EC2, S3)"],
  },
] as const;

// `icon` = devicon path (https://devicon.dev). Items without an icon show a monogram.

export type TechItem = { name: string; icon?: string };
export type TechCategory = { id: string; label: string; blurb: string; items: TechItem[] };

export const techStack: TechCategory[] = [
  {
    id: "languages",
    label: "Languages",
    blurb: "Languages I write production and research code in.",
    items: [
      { name: "Python", icon: "python/python-original" },
      { name: "Java", icon: "java/java-original" },
      { name: "C", icon: "c/c-original" },
      { name: "C++", icon: "cplusplus/cplusplus-original" },
      { name: "R", icon: "r/r-original" },
      { name: "SQL", icon: "azuresqldatabase/azuresqldatabase-original" },
      { name: "JavaScript", icon: "javascript/javascript-original" },
      { name: "TypeScript", icon: "typescript/typescript-original" },
      { name: "HTML5", icon: "html5/html5-original" },
      { name: "CSS3", icon: "css3/css3-original" },
      { name: "Bash", icon: "bash/bash-original" },
    ],
  },
  {
    id: "ai",
    label: "AI / ML",
    blurb: "Modelling, GenAI and deep-learning frameworks.",
    items: [
      { name: "PyTorch", icon: "pytorch/pytorch-original" },
      { name: "TensorFlow", icon: "tensorflow/tensorflow-original" },
      { name: "Keras", icon: "keras/keras-original" },
      { name: "Scikit-learn", icon: "scikitlearn/scikitlearn-original" },
      { name: "Hugging Face" },
      { name: "PyTorch Geometric" },
      { name: "OpenCV", icon: "opencv/opencv-original" },
      { name: "XGBoost" },
      { name: "LightGBM" },
      { name: "SHAP" },
      { name: "RAG / LLMs" },
      { name: "Prompt Engineering" },
    ],
  },
  {
    id: "data",
    label: "Data & Databases",
    blurb: "Wrangling, analysing, visualising and storing data.",
    items: [
      { name: "Pandas", icon: "pandas/pandas-original" },
      { name: "NumPy", icon: "numpy/numpy-original" },
      { name: "Matplotlib", icon: "matplotlib/matplotlib-original" },
      { name: "Jupyter", icon: "jupyter/jupyter-original" },
      { name: "MySQL", icon: "mysql/mysql-original" },
      { name: "MongoDB", icon: "mongodb/mongodb-original" },
      { name: "Neo4j", icon: "neo4j/neo4j-original" },
      { name: "Tableau" },
      { name: "Power BI" },
    ],
  },
  {
    id: "devops",
    label: "Cloud, DevOps & Tools",
    blurb: "Shipping models: APIs, containers, pipelines and cloud.",
    items: [
      { name: "Docker", icon: "docker/docker-original" },
      { name: "Jenkins", icon: "jenkins/jenkins-original" },
      { name: "AWS", icon: "amazonwebservices/amazonwebservices-original-wordmark" },
      { name: "Apache Kafka", icon: "apachekafka/apachekafka-original" },
      { name: "Flask", icon: "flask/flask-original" },
      { name: "Streamlit", icon: "streamlit/streamlit-original" },
      { name: "React", icon: "react/react-original" },
      { name: "Git", icon: "git/git-original" },
      { name: "GitHub", icon: "github/github-original" },
      { name: "Linux", icon: "linux/linux-original" },
      { name: "Postman", icon: "postman/postman-original" },
      { name: "VS Code", icon: "vscode/vscode-original" },
    ],
  },
];

export const csFundamentals = [
  { name: "Data Structures & Algorithms", note: "Complexity analysis, trees, graphs, DP" },
  { name: "Object-Oriented Programming", note: "SOLID, design patterns, Java & C++" },
  { name: "Operating Systems", note: "Processes, threads, scheduling, memory" },
  { name: "Computer Networks", note: "TCP/IP, HTTP, DNS, REST, sockets" },
  { name: "DBMS", note: "Normalisation, indexing, transactions, SQL" },
  { name: "System Design", note: "Scalability, caching, load balancing, queues" },
  { name: "Distributed Systems", note: "Event streaming, microservices, Kafka" },
  { name: "Software Engineering", note: "Testing, CI/CD, version control, Agile" },
];
