// ─────────────────────────────────────────────
// FILL IN THESE PLACEHOLDERS BEFORE DEPLOYING
// ─────────────────────────────────────────────
export const RESUME_PDF_LINK = "/resume.pdf";

// ─────────────────────────────────────────────
// PERSONAL INFO
// ─────────────────────────────────────────────
export const personal = {
  name: "Om Mundada",
  tagline: "AI/ML & Full-Stack Developer — I build and ship intelligent, production-ready systems.",
  intro:
    "Final-year Computer Engineering student building AI-powered applications, RAG systems, and full-stack products.",
  about: `I'm a final-year B.Tech Computer Engineering student at PCCOE, Pune (CGPA 7.97). I focus on applied AI/ML — LLMs, RAG, and AI agents — alongside full-stack web development and cloud/DevOps. I like owning features end to end and building things that are reliable, not just demos. All my work is open-source with detailed documentation.`,
  email: "ommundada16@gmail.com",
  github: "https://github.com/ommundada16",
  linkedin: "https://linkedin.com/in/om-mundada-370aa0282",
  resumeLink: RESUME_PDF_LINK,
};

// ─────────────────────────────────────────────
// SKILLS
// ─────────────────────────────────────────────
export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "C++", "C", "SQL"],
  },
  {
    category: "AI / ML",
    skills: [
      "RAG",
      "LLM Integration",
      "AI Agents",
      "Prompt Engineering",
      "Embeddings",
      "Vector Search (pgvector)",
      "LangChain",
      "scikit-learn",
      "Pandas",
    ],
  },
  {
    category: "Frontend",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "Flask", "REST APIs", "JWT Auth"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "SQL"],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      "AWS Lambda",
      "AWS S3",
      "AWS EC2",
      "AWS IAM",
      "Docker",
      "Git",
      "GitHub",
      "Linux",
      "AWS SAM (IaC)",
    ],
  },
];

// ─────────────────────────────────────────────
// PROJECTS
// ─────────────────────────────────────────────
export type ProjectCategory = "AI/ML" | "Full-Stack" | "Cloud/DevOps" | "Security";

export type Project = {
  title: string;
  summary: string;
  description: string;
  tech: string[];
  categories: ProjectCategory[];
  github: string;
};

export const projects: Project[] = [
  {
    title: "Financial Research AI Agent",
    summary: "AI agent for Indian-market financial news with real RAG and LLM sentiment analysis.",
    description:
      "An AI agent for Indian-market financial news: ingests per-ticker headlines, embeds them into a PostgreSQL/pgvector vector store, retrieves related prior context by cosine similarity (real RAG), and grounds an LLM sentiment/impact analysis before delivering a daily digest.",
    tech: ["Python", "n8n", "PostgreSQL", "pgvector", "Ollama", "Groq LLM", "RAG", "Docker"],
    categories: ["AI/ML"],
    github: "https://github.com/ommundada16/Financial_news_daily_digest",
  },
  {
    title: "The Auditor — AI Compliance Checker",
    summary: "Clause-by-clause EU MDR compliance auditor with hallucination-filtered RAG pipeline.",
    description:
      "An AI tool that audits medical-device (EU MDR) compliance documents clause by clause using a RAG pipeline over the regulation text. Runs a local LLM (Ollama), returns severity-scored, clause-linked findings with a readiness score, and filters out any AI finding not grounded in the source to prevent hallucinations.",
    tech: ["Python", "RAG", "Ollama", "Pydantic", "SentenceTransformers", "Streamlit"],
    categories: ["AI/ML"],
    github: "https://github.com/ommundada16/ai_compliance_checker_ethosh-ignite-",
  },
  {
    title: "EcoCycle — Full-Stack Recycling Platform",
    summary: "MERN app for scheduling plastic-waste pickups, earning coins, and redeeming rewards.",
    description:
      "A MERN app for scheduling plastic-waste pickups, earning reward coins, and redeeming them in a marketplace. React (Vite, Tailwind, Zustand) frontend on a Node/Express REST API with MongoDB, OTP + JWT authentication, bcrypt, and input sanitization.",
    tech: ["React", "JavaScript", "Node.js", "Express", "MongoDB", "JWT", "Tailwind"],
    categories: ["Full-Stack"],
    github: "https://github.com/ommundada16/plastic_waste_web",
  },
  {
    title: "Mini-IAM — Identity & Access Management System",
    summary: "Enterprise-grade RBAC with full identity lifecycle, SoD, audit logging, and short-lived JWTs.",
    description:
      "A role-based access control system demonstrating enterprise IAM: authentication vs authorization, least privilege, full identity lifecycle (Joiner-Mover-Leaver), access recertification, Separation of Duties, audit logging, brute-force lockout, and short-lived JWTs with refresh — with a browser UI over a Flask REST API.",
    tech: ["Python", "Flask", "JWT", "SQLite", "bcrypt"],
    categories: ["Full-Stack", "Security"],
    github: "https://github.com/ommundada16/role_based_access_control_system",
  },
  {
    title: "Student Performance Indicator",
    summary: "End-to-end ML pipeline predicting math scores across 9 regression models (Ridge R²=0.881).",
    description:
      "An end-to-end ML pipeline predicting a student's math score: data ingestion, preprocessing/feature engineering, training and comparing 9 regression models (best: Ridge Regression, 0.881 R²), served through a Flask web app and containerized with Docker.",
    tech: ["Python", "scikit-learn", "Pandas", "Flask", "Docker", "AWS"],
    categories: ["AI/ML"],
    github: "https://github.com/ommundada16/student_performance_indicator",
  },
  {
    title: "AWS Serverless Image Compressor",
    summary: "Event-driven serverless pipeline: S3 → Lambda → 90%+ compression → SNS, IaC with AWS SAM.",
    description:
      "An event-driven serverless pipeline: browser uploads via pre-signed URLs to S3, which triggers a Lambda that compresses the image (~90%+ size reduction) and notifies via SNS. Entire stack defined as infrastructure-as-code with AWS SAM and least-privilege IAM.",
    tech: ["Python", "AWS Lambda", "S3", "SNS", "IAM", "AWS SAM"],
    categories: ["Cloud/DevOps"],
    github: "https://github.com/ommundada16/image_compressor_aws",
  },
  {
    title: "Household Energy Efficiency Analysis",
    summary: "EDA + regression + Random Forest (86.1% acc) + K-means clustering on 1,000 households.",
    description:
      "A data-analytics project on 1,000 households: EDA, feature engineering, IQR outlier removal, regression (R² 0.738), Random Forest classification (86.1% accuracy, with target-leakage prevention), and K-means clustering into 3 consumption profiles.",
    tech: ["Python", "Pandas", "scikit-learn", "Jupyter"],
    categories: ["AI/ML"],
    github: "https://github.com/ommundada16/household_energy_efficiency",
  },
  {
    title: "Terminal Password Manager",
    summary: "CLI vault with AES/Fernet encryption, hashed master password, and secure key management.",
    description:
      "A CLI password vault with AES encryption (Fernet), a hashed master password, and secure key management — credentials are encrypted at rest and decrypted only after authentication. Includes strong password generation.",
    tech: ["Python", "Cryptography (Fernet/AES)"],
    categories: ["Security"],
    github: "https://github.com/ommundada16/password-manager",
  },
];

// ─────────────────────────────────────────────
// EXPERIENCE
// ─────────────────────────────────────────────
export type Experience = {
  role: string;
  org: string;
  program?: string;
  period: string;
  location: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Google Student Ambassador — Gemini AI",
    org: "Google",
    program: "Campus Leadership Program",
    period: "Aug 2025 – Dec 2025",
    location: "Pune",
    bullets: [
      "Led AI-tools workshops for 100+ students.",
      "Created documentation and troubleshooting guides for Gemini AI tools.",
    ],
  },
  {
    role: "AR/VR Intern",
    org: "Tamizan Skills",
    period: "Jun 2025 – Jul 2025",
    location: "Remote",
    bullets: [
      "Built and tested two AR application prototypes using Unity, ARCore, and Vuforia.",
      "Debugged and documented defects across multiple test cycles.",
    ],
  },
];

// ─────────────────────────────────────────────
// ACHIEVEMENTS
// ─────────────────────────────────────────────
export const achievements: string[] = [
  'Top 6 teams at Ignite 2026 Hackathon (by ethosh) for \u201cThe Auditor\u201d.',
  "Filed a copyright for IoT Soil Moisture Monitor logic.",
  "Ranked 14/40 at Neurathon.",
  "Certifications: Machine Learning using Python, DSA (C++), DBMS, Software Conceptual Design.",
];
