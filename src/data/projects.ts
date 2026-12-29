export type ProjectCategory =
  | "ai"
  | "automation"
  | "fullstack"
  | "infrastructure";

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  summary: string;
  overview: string;
  problem: string;
  businessContext: string;
  role: string;
  requirements: string[];
  architecture: string[];
  decisions: { title: string; detail: string }[];
  implementation: string[];
  challenges: { challenge: string; solution: string }[];
  stack: string[];
  outcomes: string[];
  lessons: string[];
  featured: boolean;
  accent: string;
  diagramHint: string;
};

export const projectCategories: {
  id: ProjectCategory | "all";
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI Engineering" },
  { id: "automation", label: "Automation" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "infrastructure", label: "Infrastructure" },
];

export const projects: Project[] = [
  {
    slug: "fox-corporate-workspace",
    number: "01",
    title: "Fox Corporate Workspace",
    category: "ai",
    categoryLabel: "Legal AI · RAG · Mailbox Automation",
    summary:
      "A private legal AI workspace with hybrid RAG over client documents and mailbox content, streaming answers, contract review, and human-approved outbound mail.",
    overview:
      "Fox Corporate Workspace is a private legal AI environment that combines document intelligence with mailbox automation. It retrieves across client corpora using hybrid search, streams Ask/RAG responses, supports contract review, and routes consequential outputs through drafts and approvals instead of auto-sending.",
    problem:
      "Legal teams needed a private assistant that could reason over client documents and email history without leaking context across tenants — and without silently sending AI-generated correspondence.",
    businessContext:
      "Law and corporate legal workflows require grounded answers, auditability, and controlled outbound communication. Auto-send is a liability; draft-and-approve is the product requirement.",
    role: "Engineered core AI retrieval, streaming responses, multi-model review, mailbox sync, and approval-gated outbound flows.",
    requirements: [
      "Private, tenant-scoped document and RAG indexes",
      "Hybrid retrieval over documents and mailbox content",
      "Streaming Ask/RAG responses for interactive use",
      "Contract review with secondary model verification",
      "Gmail/Outlook sync with token refresh and scheduled sends",
      "Drafts/Approvals routing instead of auto-send",
      "Weekday morning digests via background workers",
    ],
    architecture: [
      "FastAPI backend serving AI and mailbox orchestration",
      "Next.js client for workspace interaction",
      "PostgreSQL + pgvector for hybrid RAG indexes",
      "Redis + Celery / Celery Beat for sync, scheduling, and digests",
      "AWS S3 for document object storage",
      "OpenAI primary drafting with Anthropic second-pass checks",
      "Gmail and Outlook connectors with encrypted token lifecycle",
    ],
    decisions: [
      {
        title: "Hybrid RAG (pgvector + full-text)",
        detail:
          "Semantic search alone misses precise legal phrasing. Combining vector and full-text retrieval improves groundedness for document work.",
      },
      {
        title: "Second-model Anthropic check",
        detail:
          "OpenAI drafts are verified by a second model before they enter approval paths, reducing single-provider blind spots.",
      },
      {
        title: "Human-in-the-loop outbound",
        detail:
          "Legal outputs go to Drafts/Approvals — never silent auto-send — so consequential mail remains under human control.",
      },
      {
        title: "Tenant-scoped indexes",
        detail:
          "Document and RAG indexes are scoped per tenant to enforce isolation at the data layer.",
      },
    ],
    implementation: [
      "Streaming Ask/RAG response pipeline for interactive Q&A",
      "Contract review flow with dual-model verification",
      "Automated Gmail/Outlook sync and token refresh",
      "Scheduled sends and weekday morning digests via Celery Beat",
      "Approval routing for outbound legal correspondence",
    ],
    challenges: [
      {
        challenge:
          "Mailbox tokens expire and sync jobs can drift without careful refresh and scheduling.",
        solution:
          "Automated token refresh with Celery workers and Beat schedules keeps connectors healthy.",
      },
      {
        challenge:
          "AI-generated legal mail cannot be trusted for unattended send.",
        solution:
          "All consequential outputs land in Drafts/Approvals with human gatekeeping.",
      },
    ],
    stack: [
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Celery",
      "AWS S3",
      "OpenAI",
      "Anthropic",
      "Gmail",
      "Outlook",
    ],
    outcomes: [
      "Private legal AI workspace with grounded document and mailbox retrieval",
      "Streaming interactive Ask/RAG experience",
      "Approval-gated outbound correspondence",
      "Automated mailbox sync and digest workflows",
    ],
    lessons: [
      "For consequential AI actions, drafts beat auto-send.",
      "Hybrid retrieval is often more useful than vectors alone on legal corpora.",
      "Tenant isolation must live in indexes and data paths, not only UI filters.",
    ],
    featured: true,
    accent: "#B8F253",
    diagramHint: "RAG · Mailbox Sync · Approvals",
  },
  {
    slug: "techt-labs-crm",
    number: "02",
    title: "TECHT Labs CRM",
    category: "automation",
    categoryLabel: "Multi-Venture Outreach · Publishing Automation",
    summary:
      "A multi-venture CRM that automates social publishing and outbound sequences across LinkedIn, X, HeyReach, and Instantly — with fail-closed dispatch and Slack ops visibility.",
    overview:
      "TECHT Labs CRM orchestrates outreach and publishing across multiple ventures. It includes a visual workflow runner with wait steps, reply/accept conditions, max-wait branching, and fail-closed dispatch so queued actions are never mistaken for successful sends.",
    problem:
      "Multi-channel outbound and publishing across ventures creates operational chaos when status is ambiguous — especially when providers report queued or uncertain outcomes.",
    businessContext:
      "Growth and venture teams need automated sequences without false confidence. A message that is queued is not a message that was sent; reconciliation and approvals matter.",
    role: "Designed workflow execution semantics, background schedulers, provider integrations, AI reply classification fallback, and Slack operations summaries.",
    requirements: [
      "Multi-venture CRM for outreach and publishing",
      "Visual workflow runner with wait and branch conditions",
      "Integrations with LinkedIn, X, HeyReach, and Instantly",
      "Fail-closed dispatch semantics",
      "Atomic claim-based background scheduling",
      "Approval snapshot checks before send",
      "Manual reconciliation for uncertain provider outcomes",
      "Daily Slack operations summary",
    ],
    architecture: [
      "Next.js application for CRM and workflow UI",
      "FastAPI services for orchestration and integrations",
      "PostgreSQL for ventures, sequences, and execution state",
      "Background schedulers with atomic claims",
      "Provider adapters for LinkedIn, X, HeyReach, Instantly",
      "OpenAI reply classification when Instantly tags are missing",
      "Slack for daily operational rollups",
    ],
    decisions: [
      {
        title: "Fail-closed dispatch",
        detail:
          "Queued is not treated as sent. Uncertain outcomes require reconciliation instead of optimistic success.",
      },
      {
        title: "Atomic claims for schedulers",
        detail:
          "Background workers claim work atomically to avoid double-send under concurrency.",
      },
      {
        title: "Approval snapshot checks",
        detail:
          "Sends validate against approval state at dispatch time, not only at enqueue time.",
      },
      {
        title: "AI classification fallback",
        detail:
          "When Instantly tags are missing, OpenAI reply classification fills the operational gap.",
      },
    ],
    implementation: [
      "Visual workflow runner with wait steps and max-wait branching",
      "Reply/accept condition handling across providers",
      "Background schedulers with atomic claims",
      "Manual reconciliation tooling for uncertain outcomes",
      "Daily Slack operations summary",
    ],
    challenges: [
      {
        challenge:
          "Provider APIs return ambiguous delivery states that break naive automation.",
        solution:
          "Fail-closed semantics plus manual reconciliation keep system truth honest.",
      },
      {
        challenge:
          "Missing Instantly tags left reply handling incomplete.",
        solution:
          "OpenAI reply classification as a fallback restored operational continuity.",
      },
    ],
    stack: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "LinkedIn API",
      "X API",
      "HeyReach",
      "Instantly",
      "OpenAI",
      "Slack",
    ],
    outcomes: [
      "Automated multi-channel outreach and publishing across ventures",
      "Workflow runner with conditional branching and wait logic",
      "Reduced false-positive send assumptions via fail-closed dispatch",
      "Operational visibility through Slack summaries",
    ],
    lessons: [
      "Automation must model uncertainty explicitly.",
      "Dispatch-time approval checks catch stale enqueue decisions.",
      "Ops summaries make automation trustworthy for humans.",
    ],
    featured: true,
    accent: "#5CE1FF",
    diagramHint: "Trigger · Branch · Dispatch · Reconcile",
  },
  {
    slug: "medical-billing-automation",
    number: "03",
    title: "Medical Billing Automation",
    category: "ai",
    categoryLabel: "Healthcare AI · Document Processing",
    summary:
      "An AI-powered system that extracts information from superbill documents to automate medical billing workflows used by 150+ billing associates.",
    overview:
      "Medical Billing Automation focuses on superbill document processing — extracting the fields billing teams need so repetitive manual entry shrinks and throughput improves across a large associate workforce.",
    problem:
      "Billing associates spent excessive time manually reading superbills and entering data — a repetitive, error-prone bottleneck at scale.",
    businessContext:
      "Healthcare billing operations at CareCloud (MTBC) needed AI/ML assistance that plugged into real backend services, not a demo notebook. Accuracy, integration, and documentation for stakeholders all mattered.",
    role: "Junior AI Engineer — developed and deployed models, integrated with backend APIs, and documented performance for stakeholders.",
    requirements: [
      "Extract relevant fields from superbill documents",
      "Integrate models with backend services for real-time processing",
      "Improve processing efficiency for 150+ billing associates",
      "Support evaluation, iteration, and stakeholder documentation",
    ],
    architecture: [
      "Document intake and preprocessing pipeline",
      "Feature extraction and ML inference path",
      "Backend service / API integration for real-time use",
      "Evaluation loop for accuracy and reliability",
      "Documentation of workflows and model performance",
    ],
    decisions: [
      {
        title: "Production integration over isolated models",
        detail:
          "Models were wired into backend services and APIs so extraction results entered real billing workflows.",
      },
      {
        title: "Evaluation-driven iteration",
        detail:
          "Preprocessing, feature engineering, training, and evaluation were treated as a continuous loop, not a one-shot train.",
      },
      {
        title: "Stakeholder documentation",
        detail:
          "Performance and workflow docs made the system operable for analysts, QA, and operations — not only engineers.",
      },
    ],
    implementation: [
      "Data preprocessing and feature extraction for superbills",
      "Model training and evaluation for extraction quality",
      "API-backed real-time document processing integration",
      "Performance optimization for production use",
    ],
    challenges: [
      {
        challenge:
          "Document variability and noisy inputs reduce extraction reliability.",
        solution:
          "Iterative preprocessing, feature engineering, and evaluation improved accuracy for production use.",
      },
      {
        challenge:
          "A model that is not integrated does not reduce associate workload.",
        solution:
          "Backend/API integration put inference into the live billing path.",
      },
    ],
    stack: [
      "Python",
      "Machine Learning",
      "NLP",
      "Document Processing",
      "REST APIs",
      "Backend Integration",
    ],
    outcomes: [
      "Reduced repetitive manual work in medical billing workflows",
      "Improved processing efficiency for workflows used by 150+ billing associates",
      "Documented model performance and technical specifications for stakeholders",
    ],
    lessons: [
      "AI value appears at the integration boundary, not the notebook.",
      "Billing document variance demands continuous evaluation.",
      "Stakeholder documentation is part of shipping AI.",
    ],
    featured: true,
    accent: "#FF9F43",
    diagramHint: "Document → Extract → API → Billing",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
