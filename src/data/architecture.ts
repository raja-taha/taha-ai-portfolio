export type ArchNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  explanation: string;
};

export type ArchEdge = {
  from: string;
  to: string;
};

export type ArchitectureDiagram = {
  id: string;
  title: string;
  subtitle: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
};

export const architectureDiagrams: ArchitectureDiagram[] = [
  {
    id: "ai-agent",
    title: "AI Agent Architecture",
    subtitle:
      "Orchestrated reasoning with tools, validation, and controlled responses",
    nodes: [
      {
        id: "user",
        label: "User Input",
        x: 10,
        y: 50,
        explanation:
          "The request enters with intent, context, and constraints from the product surface.",
      },
      {
        id: "orch",
        label: "Orchestrator",
        x: 28,
        y: 50,
        explanation:
          "Routes the request, selects tools, and manages the agent loop and state.",
      },
      {
        id: "llm",
        label: "LLM",
        x: 48,
        y: 26,
        explanation:
          "Performs reasoning, planning, and structured generation against the task prompt.",
      },
      {
        id: "tools",
        label: "Tools",
        x: 48,
        y: 74,
        explanation:
          "Callable capabilities — retrieval, APIs, search, and domain actions.",
      },
      {
        id: "val",
        label: "Validation",
        x: 68,
        y: 26,
        explanation:
          "Schema checks, policy gates, and human approval when actions are consequential.",
      },
      {
        id: "apis",
        label: "External APIs",
        x: 68,
        y: 74,
        explanation:
          "Third-party systems the agent may read from or write to under policy.",
      },
      {
        id: "res",
        label: "Response",
        x: 88,
        y: 50,
        explanation:
          "Final output returned to the user or queued as a draft for review.",
      },
    ],
    edges: [
      { from: "user", to: "orch" },
      { from: "orch", to: "llm" },
      { from: "orch", to: "tools" },
      { from: "llm", to: "val" },
      { from: "tools", to: "apis" },
      { from: "apis", to: "val" },
      { from: "val", to: "res" },
    ],
  },
  {
    id: "multi-tenant",
    title: "Multi-Tenant SaaS Architecture",
    subtitle: "Organization context and data isolation from auth to database",
    nodes: [
      {
        id: "auth",
        label: "Authentication",
        x: 12,
        y: 50,
        explanation:
          "Establishes identity and session before any tenant data is accessible.",
      },
      {
        id: "org",
        label: "Org Context",
        x: 32,
        y: 50,
        explanation:
          "Resolves the active organization for the request and scopes subsequent work.",
      },
      {
        id: "memb",
        label: "Membership",
        x: 52,
        y: 50,
        explanation:
          "Verifies the user belongs to the org and holds the required role.",
      },
      {
        id: "rls",
        label: "RLS / Policies",
        x: 72,
        y: 28,
        explanation:
          "Database-level row policies enforce tenant boundaries even if app logic errs.",
      },
      {
        id: "app",
        label: "Application",
        x: 72,
        y: 72,
        explanation:
          "Product features operate only within the resolved membership context.",
      },
      {
        id: "db",
        label: "Database",
        x: 90,
        y: 50,
        explanation:
          "Persisted entities remain organization-scoped by design.",
      },
    ],
    edges: [
      { from: "auth", to: "org" },
      { from: "org", to: "memb" },
      { from: "memb", to: "rls" },
      { from: "memb", to: "app" },
      { from: "rls", to: "db" },
      { from: "app", to: "db" },
    ],
  },
  {
    id: "automation",
    title: "Business Automation Architecture",
    subtitle: "Trigger → enrich → reason → decide → approve → act → log",
    nodes: [
      {
        id: "trigger",
        label: "Trigger",
        x: 10,
        y: 50,
        explanation:
          "Webhook, schedule, form submit, or mailbox event starts the run.",
      },
      {
        id: "enrich",
        label: "Enrichment",
        x: 28,
        y: 50,
        explanation:
          "Pulls CRM, mailbox, or API context needed for a good decision.",
      },
      {
        id: "ai",
        label: "AI Processing",
        x: 48,
        y: 26,
        explanation:
          "Classifies, drafts, extracts, or reasons over the enriched payload.",
      },
      {
        id: "decision",
        label: "Decision",
        x: 48,
        y: 74,
        explanation:
          "Branching rules choose the next path based on confidence and policy.",
      },
      {
        id: "human",
        label: "Human Approval",
        x: 68,
        y: 50,
        explanation:
          "Consequential actions pause for review before side effects fire.",
      },
      {
        id: "action",
        label: "Action",
        x: 88,
        y: 26,
        explanation:
          "Send, update CRM, notify Slack, or call an external API.",
      },
      {
        id: "log",
        label: "Logging",
        x: 88,
        y: 74,
        explanation:
          "Every run records inputs, decisions, and outcomes for audit and ops.",
      },
    ],
    edges: [
      { from: "trigger", to: "enrich" },
      { from: "enrich", to: "ai" },
      { from: "enrich", to: "decision" },
      { from: "ai", to: "human" },
      { from: "decision", to: "human" },
      { from: "human", to: "action" },
      { from: "human", to: "log" },
      { from: "action", to: "log" },
    ],
  },
];
