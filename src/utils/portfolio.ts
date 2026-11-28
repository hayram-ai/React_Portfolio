export const portfolioProfile = {
  name: "Hayram",
  location: "Chennai, Tamil Nadu",
  phone: "+91 9087356083",
  email: "hayram.aiengineer@gmail.com",
  resume: `${import.meta.env.BASE_URL}Resume.pdf`,
  role: "Python Developer | Generative AI Engineer",
  image: `${import.meta.env.BASE_URL}images/profile1.jpg`,
  links: [
    { label: "GitHub", short: "GH", url: "https://github.com/hayram-ai" },
    { label: "LinkedIn", short: "in", url: "https://linkedin.com/in/hayram-ai" },
    { label: "LeetCode", short: "LC", url: "https://leetcode.com/u/HayRam" },
  ],
};

export const portfolioProjects = [
  {
    name: "ProConnect",
    title: "AI Logistics Intelligence Platform",
    year: "2026",
    type: "Forecasting / Data pipelines",
    description: "Automated forecasting and analytics pipelines for inventory planning, processing 10,000+ inventory records.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Airflow", "RAG", "GCP"],
    url: "https://proconnect.co.in",
    visual: "proconnect",
  },
  {
    name: "Taskflow Pro",
    title: "AI Field Service Automation",
    year: "2025",
    type: "Agentic AI / Workflow automation",
    description: "An agentic system connecting relational data to LLM workflows for assignment, technician allocation, rescheduling, and risk monitoring.",
    stack: ["PHP", "MySQL", "LLMs", "MCP", "AWS Bedrock"],
    url: "https://taskflowpro.com",
    visual: "taskflow",
  },
  {
    name: "EzyTake",
    title: "AI E-Commerce Recommendation System",
    year: "2024",
    type: "Machine learning / Commerce",
    description: "Personalized recommendations and targeted festival promotions based on purchase history, customer behavior, and seasonal sales.",
    stack: ["Python", "XGBoost", "SQL", "GCP"],
    url: "https://github.com/hayram-ai",
    visual: "ezytake",
  },
  {
    name: "FindingNearby",
    title: "Agentic AI Service-Booking Platform",
    year: "2023",
    type: "Generative AI / Conversational AI",
    description: "A service-booking assistant with tool-calling workflows for vendor discovery, customer requests, and booking.",
    stack: ["Python", "Bedrock", "LangChain", "MCP", "FastAPI"],
    url: "https://findingnearby.com",
    visual: "findingnearby",
  },
];

export const githubProjects = [
  {
    name: "Chatterbox",
    repo: "CHATTER-BOT-ChatGpt-Django",
    description: "Django chat application integrating ChatGPT, account verification, and conversation storage.",
    language: "Python · Django",
  },
  {
    name: "Vue + Flask Library",
    repo: "VUE.js-FLASK-library-management",
    description: "Library management system with a Vue frontend and Flask API backend.",
    language: "Vue · Python · Flask",
  },
  {
    name: "Bitcoin Prediction Model",
    repo: "Python-Bitcoin-Prediction-Model",
    description: "Python project exploring Bitcoin price history with plotted prediction results.",
    language: "Python · Machine learning",
  },
  {
    name: "Resort Booking",
    repo: "HTML-MYSQL-Resort-Booking-Web",
    description: "Resort booking website built with HTML, CSS, Bootstrap, and MySQL.",
    language: "HTML · CSS · MySQL",
  },
  {
    name: "Daily Day Attendance",
    repo: "Flutter-Daily-Day-Attendance",
    description: "Cross-platform attendance tracking application built with Flutter.",
    language: "Flutter · Dart",
  },
  {
    name: "Agaram Milk Dairy",
    repo: "Flutter-Agaram-Milk-Dairy",
    description: "Flutter application for dairy operations and product management.",
    language: "Flutter · Dart",
  },
].map((project) => ({
  ...project,
  url: `https://github.com/hayram-ai/${project.repo}`,
}));

export const medicalAiProjects = [
  {
    title: "Heart Risk from Retinal Images",
    description: "Django project exploring retinal image processing and a decision-tree model for heart-risk assessment.",
    stack: ["Python", "Django", "Image processing", "Decision tree"],
    url: "https://github.com/hayram-ai/Django-Heart-Diease-Prediction-Rectinal-Eyes",
  },
  {
    title: "Liver Disease Analysis",
    description: "Django analysis project covering liver-disease data, feature relationships, and model metrics.",
    stack: ["Python", "Django", "Data analysis", "Machine learning"],
    url: "https://github.com/hayram-ai/Django-LiverDiease-Analysis-Model",
  },
  {
    title: "Heart Disease Analysis",
    description: "A Django application for heart-disease risk analysis, prediction, and model visualizations.",
    stack: ["Python", "Django", "Classification", "Model evaluation"],
    url: "https://github.com/hayram-ai/Django-Heartdiease-Analysis",
  },
  {
    title: "MedSympToVision",
    description: "A Django machine-learning project combining symptom-based and image-based disease prediction demos.",
    stack: ["Python", "Django", "Naive Bayes", "Random forest", "XGBoost"],
    url: "https://github.com/hayram-ai/Django-MedSympToVision-Models-Doctor",
  },
];

export const portfolioExperience = [
  {
    period: "Jun 2025 — Jun 2026",
    role: "AI / ML Engineer",
    company: "Coherent Pixels · Chennai",
    description: "Built LLM and RAG applications, tool-using AI agents, and model-serving APIs with FastAPI, TensorFlow, and PyTorch.",
  },
  {
    period: "Jan 2024 — Feb 2025",
    role: "AI / ML Engineer",
    company: "Ezytake.com · Ekatiyze, Chennai",
    description: "Developed recommendation and XGBoost classification models, then deployed personalization workflows on Google Cloud Platform.",
  },
  {
    period: "Mar 2023 — Jan 2024",
    role: "Generative AI Engineer",
    company: "FindingNearby · Ekatiyze, Chennai",
    description: "Created a service-booking chatbot using AWS Bedrock and LangChain, integrating agent tools with APIs and MySQL services.",
  },
  {
    period: "Jan 2021 — Feb 2023",
    role: "Python Backend Developer",
    company: "SSS Global Technology · Chennai",
    description: "Designed FastAPI and Django services, REST APIs, database workflows, and deployed machine-learning applications.",
  },
];

export const skillGroups = [
  { title: "Generative AI", items: ["LLMs", "RAG", "AI agents", "MCP", "Tool calling", "LangChain", "Prompt engineering", "Embeddings"] },
  { title: "Python & APIs", items: ["Python", "SQL", "C++", "FastAPI", "Django", "Flask", "REST APIs", "Microservices", "Model serving"] },
  { title: "Machine learning", items: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "NumPy", "Pandas", "NLP"] },
  { title: "Cloud & data", items: ["Vertex AI", "Google Cloud", "AWS Bedrock", "Airflow", "Docker", "PostgreSQL", "MySQL", "Firebase", "FAISS", "Pinecone", "Git", "Linux"] },
];

export const portfolioBase = import.meta.env.BASE_URL;

export const assetPath = (path: string) =>
  path.startsWith("http") ? path : `${portfolioBase}${path.replace(/^\/+/, "")}`;
