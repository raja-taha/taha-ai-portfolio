export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "vorixa",
    role: "Software Engineer",
    organization: "Vorixa Solutions",
    location: "Islamabad",
    start: "Jan 2026",
    end: "Present",
    current: true,
    summary:
      "Delivering full-stack applications and AI-enabled features end to end — from API design and integrations through AWS deployment.",
    responsibilities: [
      "Delivered full-stack applications end to end using Python, Node.js, React, and Next.js across the complete SDLC.",
      "Built and documented RESTful APIs and third-party integrations that connect systems and move data between them.",
      "Integrated LLM, RAG, and machine learning features into production applications to automate workflows.",
      "Deployed and monitored applications on AWS using Docker and CI/CD pipelines for reliable releases.",
      "Worked with product, UI/UX, and QA teams through sprint planning, code reviews, and Agile ceremonies.",
      "Debugged and optimized application performance, backed by unit and integration tests.",
    ],
    technologies: [
      "Python",
      "Node.js",
      "React",
      "Next.js",
      "LLMs",
      "RAG",
      "AWS",
      "Docker",
      "CI/CD",
    ],
    contributions: [
      "End-to-end product delivery across the SDLC",
      "Production LLM/RAG feature integration",
      "AWS + Docker deployment pipelines",
    ],
  },
  {
    id: "carecloud",
    role: "Junior AI Engineer",
    organization: "CareCloud (MTBC)",
    location: "Bagh, AJ&K",
    start: "Jun 2025",
    end: "Jan 2026",
    summary:
      "Translated healthcare billing requirements into AI/ML solutions used by 150+ billing associates for document processing and workflow automation.",
    responsibilities: [
      "Worked with business analysts, developers, and QA teams to turn business requirements into technical AI solutions.",
      "Developed and deployed AI/ML models to automate healthcare billing workflows, reducing manual effort for 150+ billing associates.",
      "Integrated ML models with backend services and APIs for real-time document processing and data extraction.",
      "Performed data preprocessing, feature engineering, model training, and evaluation to improve model accuracy and reliability.",
      "Documented model performance, workflows, and technical specifications for stakeholders and team members.",
    ],
    technologies: [
      "Python",
      "ML",
      "NLP",
      "APIs",
      "Document Processing",
      "Healthcare Billing",
    ],
    contributions: [
      "AI models deployed into billing workflows",
      "Manual effort reduced for 150+ associates",
      "Stakeholder-ready technical documentation",
    ],
  },
  {
    id: "cortechsols",
    role: "Full Stack Engineer",
    organization: "CortechSols",
    location: "Islamabad",
    start: "Jan 2025",
    end: "Jun 2025",
    summary:
      "Built MERN-stack applications with secure authentication, optimized APIs, and production-ready delivery in Agile teams.",
    responsibilities: [
      "Built responsive, high-performance MERN stack applications using React.js, Node.js, Express.js, and MongoDB.",
      "Designed and optimized database schemas, queries, and REST APIs for speed and scalability.",
      "Implemented authentication, authorization, and role-based access control (RBAC) for secure applications.",
      "Used Git and GitHub for version control and delivered features on schedule in Agile teams.",
      "Tested and deployed applications, resolving bugs and improving cross-browser and mobile responsiveness.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "RBAC",
      "Git",
    ],
    contributions: [
      "MERN applications with RBAC security",
      "Schema and API performance work",
      "Agile feature delivery",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Software Engineering",
  institution: "National University of Modern Languages (NUML), Islamabad",
  start: "Sep 2021",
  end: "Jun 2025",
  highlights: [
    "Awarded Gold Medal for academic excellence, graduating at the top of the Software Engineering class.",
    "Active member of the MLSA Student Club, participating in technical activities and the developer community.",
  ],
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Systems",
    "Operating Systems",
    "Software Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "Web Engineering",
    "Software Quality Assurance",
  ],
};

export const certifications = [
  {
    name: "Meta Front-End Developer",
    issuer: "Meta (Coursera)",
    period: "Sep 2023 – Jan 2024",
  },
  {
    name: "Azure Seekho Challenge",
    issuer: "Microsoft Learn",
    period: "Jan 2024 – Feb 2024",
  },
];

export const languages = [
  {
    name: "English",
    level: "Professional proficiency — IELTS Academic 7.5",
  },
  {
    name: "Urdu",
    level: "Native",
  },
];
