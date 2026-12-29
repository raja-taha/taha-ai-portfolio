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
    subtitle: "Orchestrated reasoning with tools, validation, and controlled responses",
    nodes: [
      {
        id: "user",
        label: "User Input",
        x: 8,
        y: 50,
        explanation:
          "The request enters with intent, context, and constraints from the product surface.",
      },
      {
        id: "orch",
        label: "Orchestrator",
        x: 24,
        y: 50,
        explanation:
          "Routes the request, selects tools, and manages the agent loop and state.",
      },
      {
        id: "llm",
        label: "LLM",
        x: 40,
        y: 28,
        explanation:
          "Performs reasoning, planning, and structured generation against the task prompt.",
      },
      {
        id: "tools",
        label: "Tools",
        x: 40,
        y: 72,
        explanation:
          "Callable capabilities — retrieval, APIs, search, and domain actions.",
      },
      {
        id: "apis",
        label: "External APIs",
        x: 58,
        y: 72,
        explanation:
          "Third-party systems the agent may read from or write to under policy.",
      },
      {
        id: "val",
        label: "Validation",
        x: 58,
        y: 28,
        explanation:
          "Schema checks, policy gates, and human approval when actions are consequential.",
      },
      {
        id: "res",
        label: "Response",
        x: 76,
        y: 50,
        explanation:
          "Final output returned to the user or queued as a draft for review.",
      },
    ],
    edges: [
      { from: "user", to: "orch" },
      { from: "orch", to: "llm" },
      { from: "orch", to: "tools" },
      { from: "tools", to: "apis" },
      { from: "llm", to: "val" },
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
        x: 10,
        y: 50,
        explanation:
          "Establishes identity and session before any tenant data is accessible.",
      },
      {
        id: "org",
        label: "Org Context",
        x: 26,
        y: 50,
        explanation:
          "Resolves the active organization for the request and scopes subsequent work.",
      },
      {
        id: "memb",
        label: "Membership",
        x: 42,
        y: 50,
        explanation:
          "Verifies the user belongs to the org and holds the required role.",
      },
      {
        id: "rls",
        label: "RLS / Policies",
        x: 58,
        y: 32,
        explanation:
          "Database-level row policies enforce tenant boundaries even if app logic errs.",
      },
      {
        id: "db",
        label: "Database",
        x: 74,
        y: 32,
        explanation:
          "Persisted entities remain organization-scoped by design.",
      },
      {
        id: "app",
        label: "Application",
        x: 58,
        y: 68,
        explanation:
          "Product features operate only within the resolved membership context.",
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
        x: 8,
        y: 50,
        explanation:
          "Webhook, schedule, form submit, or mailbox event starts the run.",
      },
      {
        id: "enrich",
        label: "Enrichment",
        x: 22,
        y: 50,
        explanation:
          "Pulls CRM, mailbox, or API context needed for a good decision.",
      },
      {
        id: "ai",
        label: "AI Processing",
        x: 38,
        y: 32,
        explanation:
          "Classifies, drafts, extracts, or reasons over the enriched payload.",
      },
      {
        id: "decision",
        label: "Decision",
        x: 38,
        y: 68,
        explanation:
          "Branching rules choose the next path based on confidence and policy.",
      },
      {
        id: "human",
        label: "Human Approval",
        x: 56,
        y: 50,
        explanation:
          "Consequential actions pause for review before side effects fire.",
      },
      {
        id: "action",
        label: "Action",
        x: 72,
        y: 32,
        explanation:
          "Send, update CRM, notify Slack, or call an external API.",
      },
      {
        id: "log",
        label: "Logging",
        x: 72,
        y: 68,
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
