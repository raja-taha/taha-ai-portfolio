export type CapabilityGroup = {
  id: string;
  title: string;
  description: string;
  items: { label: string; detail: string }[];
};

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "ai",
    title: "AI Engineering",
    description:
      "LLM integrations, RAG systems, and human-in-the-loop agentic workflows built for production reliability.",
    items: [
      {
        label: "LLM integrations",
        detail: "OpenAI, Anthropic, and provider-agnostic application layers.",
      },
      {
        label: "RAG & hybrid search",
        detail: "pgvector + full-text retrieval over private corpora.",
      },
      {
        label: "AI agents & tool calling",
        detail: "Orchestrated reasoning with structured tool use.",
      },
      {
        label: "Prompt engineering",
        detail: "Task-specific prompting with evaluation loops.",
      },
      {
        label: "Structured outputs",
        detail: "Validated model responses for downstream systems.",
      },
      {
        label: "Human-in-the-loop",
        detail: "Drafts/approvals instead of silent auto-actions.",
      },
      {
        label: "Model evaluation",
        detail: "Accuracy, reliability, and workflow performance checks.",
      },
      {
        label: "Frameworks",
        detail: "LangChain, LangGraph, CrewAI where they earn their place.",
      },
    ],
  },
  {
    id: "automation",
    title: "Automation Engineering",
    description:
      "Orchestrated workflows that connect triggers, AI reasoning, validations, and external actions.",
    items: [
      {
        label: "Workflow orchestration",
        detail: "n8n, Make, Celery, and custom runners.",
      },
      {
        label: "API integrations",
        detail: "LinkedIn, X, Gmail, Outlook, Slack, Instantly, HeyReach.",
      },
      {
        label: "Webhook architectures",
        detail: "Event-driven sync between platforms.",
      },
      {
        label: "CRM & outreach automation",
        detail: "Sequences, publishing, and reply handling.",
      },
      {
        label: "Email automation",
        detail: "Sync, scheduling, digests, and approval gates.",
      },
      {
        label: "Background jobs",
        detail: "Atomic claims, retries, and fail-closed dispatch.",
      },
      {
        label: "Data synchronization",
        detail: "Reliable movement of state across systems.",
      },
      {
        label: "Error handling",
        detail: "Reconciliation for uncertain provider outcomes.",
      },
    ],
  },
  {
    id: "software",
    title: "Software Engineering",
    description:
      "Full-stack product engineering — APIs, auth, data models, and interfaces that ship.",
    items: [
      {
        label: "React & Next.js",
        detail: "Production web applications and App Router architectures.",
      },
      {
        label: "Node.js & Nest.js",
        detail: "Service layers and API backends.",
      },
      {
        label: "Python & FastAPI",
        detail: "High-performance async APIs and AI backends.",
      },
      {
        label: "TypeScript",
        detail: "Typed end-to-end application code.",
      },
      {
        label: "REST APIs",
        detail: "Documented, integrable service contracts.",
      },
      {
        label: "Databases",
        detail: "PostgreSQL, MySQL, MongoDB, Redis, Supabase.",
      },
      {
        label: "Authentication & RBAC",
        detail: "Secure access control for multi-user systems.",
      },
      {
        label: "Multi-tenant patterns",
        detail: "Tenant-scoped indexes, data, and workflows.",
      },
    ],
  },
  {
    id: "infra",
    title: "Infrastructure & DevOps",
    description:
      "Deploying and operating systems with Docker, AWS, and CI/CD — not just writing them.",
    items: [
      {
        label: "AWS",
        detail: "Application hosting, S3, and production deployments.",
      },
      {
        label: "Docker",
        detail: "Containerized services for consistent releases.",
      },
      {
        label: "CI/CD",
        detail: "Automated pipelines for reliable shipping.",
      },
      {
        label: "Linux operations",
        detail: "Process management and production debugging.",
      },
      {
        label: "Monitoring",
        detail: "Observability for deployed applications.",
      },
      {
        label: "Azure",
        detail: "Cloud familiarity from production and learning work.",
      },
      {
        label: "Git workflows",
        detail: "Collaborative delivery with reviews and branching.",
      },
      {
        label: "Production troubleshooting",
        detail: "Diagnosing real failures under load and time pressure.",
      },
    ],
  },
];

export const processSteps = [
  {
    id: "01",
    title: "Understand",
    description:
      "Analyze the business problem, user requirements, and existing systems before choosing tools.",
  },
  {
    id: "02",
    title: "Architect",
    description:
      "Define system architecture, data models, integrations, and the technical decisions that matter.",
  },
  {
    id: "03",
    title: "Engineer",
    description:
      "Develop the application, backend, AI systems, and automation workflows as a coherent whole.",
  },
  {
    id: "04",
    title: "Integrate",
    description:
      "Connect APIs, external platforms, databases, and services with clear failure modes.",
  },
  {
    id: "05",
    title: "Validate",
    description:
      "Test functionality, security, reliability, and edge cases — including human approval paths.",
  },
  {
    id: "06",
    title: "Deploy",
    description:
      "Release the solution and establish monitoring, maintenance, and iteration loops.",
  },
];

export const principles = [
  {
    title: "Build for real-world problems",
    description:
      "Technology choices follow the business constraint, not the other way around.",
  },
  {
    title: "Prefer maintainable architecture",
    description:
      "Unnecessary complexity is a liability. Clarity compounds.",
  },
  {
    title: "Security is part of the design",
    description:
      "Auth, tenant boundaries, and token handling are designed in — not patched later.",
  },
  {
    title: "Automate repetitive processes",
    description:
      "If a human repeats it daily, a system should own it — with observability.",
  },
  {
    title: "Human approval for consequential AI",
    description:
      "Drafts and approvals beat silent auto-send when outcomes matter.",
  },
  {
    title: "Build systems that can evolve",
    description:
      "Provider abstraction, clear interfaces, and data models that survive change.",
  },
  {
    title: "Measure actual outcomes",
    description:
      "Shipping is not success. Reduced effort, reliability, and usable results are.",
  },
  {
    title: "Understand the business first",
    description:
      "Stakeholders, workflows, and constraints come before framework debates.",
  },
];

export const identityPillars = [
  {
    id: "fde",
    label: "01",
    title: "Forward Deployed Engineering",
    description:
      "I work at the intersection of software engineering, customer problems, and business outcomes. I translate real-world requirements into technical implementations and deliver complete working solutions.",
    focus: [
      "Requirements → systems",
      "Stakeholder collaboration",
      "End-to-end delivery",
    ],
  },
  {
    id: "ai",
    label: "02",
    title: "AI & Automation Engineering",
    description:
      "I build AI-powered systems, agentic workflows, API integrations, and business automation pipelines that reduce repetitive work and improve operational efficiency.",
    focus: ["LLM / RAG systems", "Workflow orchestration", "API integrations"],
  },
  {
    id: "swe",
    label: "03",
    title: "Full-Stack Software Engineering",
    description:
      "I design and develop scalable web applications, APIs, databases, authentication systems, and production-ready software architectures.",
    focus: ["APIs & data models", "Auth & RBAC", "Production deployment"],
  },
];

export const beyondCode = [
  {
    title: "Exploring new AI technologies",
    description:
      "Evaluating models, agent patterns, and retrieval approaches against real product constraints.",
  },
  {
    title: "Building side systems",
    description:
      "Small experiments that test architecture ideas before they enter production work.",
  },
  {
    title: "Learning system architecture",
    description:
      "Studying how durable products handle tenancy, jobs, failure, and growth.",
  },
  {
    title: "Automation experiments",
    description:
      "Connecting tools, webhooks, and AI steps into reliable operational loops.",
  },
];
