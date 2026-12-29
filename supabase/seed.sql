-- Seed CMS from current portfolio content
-- Prerequisites: run 001_cms_schema.sql first
-- Then create an Auth user in Supabase Dashboard and run:
--   insert into public.admin_users (id, email, full_name, role)
--   values ('YOUR_AUTH_USER_UUID', 'rajataha062@gmail.com', 'Muhammad Taha', 'admin');

-- Skill categories
insert into public.skill_categories (name, slug, description, display_order) values
  ('AI Engineering', 'ai', 'LLM integrations, RAG, and agentic workflows', 1),
  ('Automation', 'automation', 'Workflow orchestration and API automation', 2),
  ('Software Engineering', 'software', 'Full-stack product engineering', 3),
  ('Infrastructure & DevOps', 'infra', 'Deploy and operate production systems', 4)
on conflict (slug) do nothing;

-- Skills (sample)
insert into public.skills (name, slug, category_id, description, display_order, featured, published)
select v.name, v.slug, c.id, v.description, v.ord, true, true
from (values
  ('LLM integrations', 'llm-integrations', 'ai', 'OpenAI, Anthropic, provider abstraction', 1),
  ('RAG & hybrid search', 'rag-hybrid-search', 'ai', 'pgvector + full-text retrieval', 2),
  ('n8n / Make', 'n8n-make', 'automation', 'Workflow orchestration platforms', 1),
  ('Next.js', 'nextjs', 'software', 'App Router production apps', 1),
  ('FastAPI', 'fastapi', 'software', 'Async Python APIs', 2),
  ('PostgreSQL', 'postgresql', 'software', 'Relational data modeling', 3),
  ('AWS', 'aws', 'infra', 'Hosting, S3, deployments', 1),
  ('Docker', 'docker', 'infra', 'Containerized releases', 2)
) as v(name, slug, cat, description, ord)
join public.skill_categories c on c.slug = v.cat
on conflict (slug) do nothing;

-- Homepage sections
insert into public.homepage_sections (section_key, title, subtitle, body, content, enabled, display_order) values
  ('hero', 'Hero', null, 'I build intelligent systems that turn complex problems into working products.',
    '{"eyebrow":"SOFTWARE ENGINEERING × AI × AUTOMATION","primaryCta":"Explore My Work","primaryHref":"/projects","secondaryCta":"Let''s Talk","secondaryHref":"/contact"}'::jsonb,
    true, 1),
  ('identity', 'Engineering Identity', 'Three connected ways of working', null, '{}'::jsonb, true, 2),
  ('projects', 'Selected Projects', 'Case studies in applied engineering', null, '{}'::jsonb, true, 3),
  ('capabilities', 'What I Engineer', 'Capabilities organized by practice', null, '{}'::jsonb, true, 4),
  ('process', 'How I Solve Problems', null, null, '{}'::jsonb, true, 5),
  ('architecture', 'Technical Architecture Lab', null, null, '{}'::jsonb, true, 6),
  ('experience', 'Experience', null, null, '{}'::jsonb, true, 7),
  ('principles', 'Engineering Principles', null, null, '{}'::jsonb, true, 8),
  ('cta', 'Final CTA', 'Have a complex problem? Let''s engineer the solution.',
    'Whether it''s an AI-powered product, a business automation system, or a scalable software platform, I''m interested in building solutions that make a real difference.',
    '{"buttonText":"Start a Conversation","buttonHref":"/contact"}'::jsonb, true, 9)
on conflict (section_key) do update set title = excluded.title, body = excluded.body, content = excluded.content;

-- Profile
update public.profiles set
  full_name = 'Muhammad Taha',
  professional_headline = 'Forward Deployed Engineer',
  short_bio = 'I design, engineer, and deploy intelligent software systems that solve real business problems — combining full-stack development, AI engineering, automation, and system integration.',
  long_bio = 'From AI-powered applications and autonomous workflows to scalable full-stack platforms, I engineer solutions that connect technology with real business outcomes.',
  location = 'Rawalpindi, Pakistan',
  email = 'rajataha062@gmail.com',
  phone = '+92-348-0105269',
  linkedin_url = 'https://www.linkedin.com/in/raja-taha/',
  github_url = 'https://github.com/raja-taha/',
  availability_status = 'available',
  availability_label = 'Open to opportunities',
  availability_detail = 'Available for full-time roles and select engineering engagements.',
  engineering_philosophy = 'Build for real-world problems. Prefer maintainable architecture. Security is part of the design. Human approval matters for consequential AI actions.'
where id = (select id from public.profiles limit 1);

-- Site settings
update public.site_settings set
  website_name = 'Muhammad Taha',
  tagline = 'Forward Deployed Engineer · AI & Automation · Software Engineer',
  copyright_text = '© 2027 Muhammad Taha. Built with care for real engineering work.',
  contact_email = 'rajataha062@gmail.com',
  social_links = '{"linkedin":"https://www.linkedin.com/in/raja-taha/","github":"https://github.com/raja-taha/"}'::jsonb,
  nav_links = '[
    {"label":"Home","href":"/"},
    {"label":"About","href":"/about"},
    {"label":"Projects","href":"/projects"},
    {"label":"Engineering","href":"/engineering"},
    {"label":"Experience","href":"/experience"},
    {"label":"Contact","href":"/contact"}
  ]'::jsonb
where id = (select id from public.site_settings limit 1);

-- SEO defaults
insert into public.seo_metadata (page_key, title, description) values
  ('home', 'Muhammad Taha — Forward Deployed Engineer', 'AI systems, automation, and full-stack engineering.'),
  ('about', 'About · Muhammad Taha', 'Engineering philosophy and career journey.'),
  ('projects', 'Projects · Muhammad Taha', 'Case studies in AI, automation, and software.'),
  ('contact', 'Contact · Muhammad Taha', 'Start a conversation about engineering work.')
on conflict (page_key) do nothing;

-- Principles
insert into public.engineering_principles (title, description, display_order)
select * from (values
  ('Build for real-world problems', 'Technology choices follow the business constraint.', 1),
  ('Prefer maintainable architecture', 'Unnecessary complexity is a liability.', 2),
  ('Security is part of the design', 'Auth and tenant boundaries are designed in.', 3),
  ('Human approval for consequential AI', 'Drafts and approvals beat silent auto-send.', 4)
) as v(title, description, display_order)
where not exists (select 1 from public.engineering_principles limit 1);

-- Experiences
insert into public.experiences (
  role, organization, location, start_date, end_date, is_current, summary,
  responsibilities, contributions, technologies, display_order, status
) values
(
  'Software Engineer', 'Vorixa Solutions', 'Islamabad', '2026-01-01', null, true,
  'Delivering full-stack applications and AI-enabled features end to end.',
  '["Delivered full-stack applications end to end using Python, Node.js, React, and Next.js.","Built RESTful APIs and third-party integrations.","Integrated LLM, RAG, and ML features into production applications.","Deployed and monitored applications on AWS using Docker and CI/CD."]'::jsonb,
  '["End-to-end product delivery","Production LLM/RAG integration","AWS + Docker pipelines"]'::jsonb,
  array['Python','Node.js','React','Next.js','LLMs','RAG','AWS','Docker'],
  1, 'published'
),
(
  'Junior AI Engineer', 'CareCloud (MTBC)', 'Bagh, AJ&K', '2025-06-01', '2026-01-01', false,
  'Translated healthcare billing requirements into AI/ML solutions used by 150+ billing associates.',
  '["Developed and deployed AI/ML models for healthcare billing workflows.","Integrated ML models with backend services for document processing.","Documented model performance for stakeholders."]'::jsonb,
  '["AI models in billing workflows","Reduced manual effort for 150+ associates"]'::jsonb,
  array['Python','ML','NLP','APIs'],
  2, 'published'
),
(
  'Full Stack Engineer', 'CortechSols', 'Islamabad', '2025-01-01', '2025-06-01', false,
  'Built MERN-stack applications with secure authentication and optimized APIs.',
  '["Built MERN stack applications.","Implemented authentication and RBAC.","Optimized schemas and REST APIs."]'::jsonb,
  '["MERN with RBAC","API performance work"]'::jsonb,
  array['React.js','Node.js','Express.js','MongoDB'],
  3, 'published'
);

-- Projects
insert into public.projects (
  title, slug, short_description, full_description, category, project_type, role,
  overview, problem_statement, business_context,
  architecture, decisions, implementation_details, challenges, results, lessons_learned,
  tech_stack, accent_color, diagram_hint, featured, display_order, status, published_at
) values
(
  'Fox Corporate Workspace', 'fox-corporate-workspace',
  'A private legal AI workspace with hybrid RAG over client documents and mailbox content.',
  'Private legal AI environment combining document intelligence with mailbox automation.',
  'ai', 'Legal AI · RAG · Mailbox Automation',
  'Engineered core AI retrieval, streaming responses, multi-model review, and approval-gated outbound flows.',
  'Private legal AI workspace with hybrid RAG, streaming Ask/RAG, contract review, and human-approved outbound mail.',
  'Legal teams needed a private assistant over client documents and email without silent auto-send.',
  'Law workflows require grounded answers, auditability, and controlled outbound communication.',
  '["FastAPI backend","Next.js client","PostgreSQL + pgvector","Redis + Celery","AWS S3","OpenAI + Anthropic","Gmail/Outlook connectors"]'::jsonb,
  '[{"title":"Hybrid RAG","detail":"Vector + full-text retrieval for legal phrasing."},{"title":"Human-in-the-loop outbound","detail":"Drafts/Approvals instead of auto-send."}]'::jsonb,
  '["Streaming Ask/RAG pipeline","Contract review with dual-model verification","Mailbox sync and digests"]'::jsonb,
  '[{"challenge":"Mailbox token refresh drift","solution":"Celery workers with automated refresh"},{"challenge":"AI legal mail risk","solution":"Approval-gated outbound"}]'::jsonb,
  '["Private legal AI workspace","Streaming Ask/RAG","Approval-gated correspondence"]'::jsonb,
  '["Drafts beat auto-send","Hybrid retrieval beats vectors alone","Tenant isolation in indexes"]'::jsonb,
  array['FastAPI','Next.js','PostgreSQL','pgvector','Redis','Celery','AWS S3','OpenAI','Anthropic'],
  '#B8F253', 'RAG · Mailbox Sync · Approvals', true, 1, 'published', now()
),
(
  'TECHT Labs CRM', 'techt-labs-crm',
  'Multi-venture CRM automating outreach and publishing across LinkedIn, X, HeyReach, and Instantly.',
  'Visual workflow runner with fail-closed dispatch and Slack ops visibility.',
  'automation', 'Multi-Venture Outreach · Publishing Automation',
  'Designed workflow execution semantics, schedulers, integrations, and ops summaries.',
  'Orchestrates outreach and publishing across ventures with fail-closed dispatch.',
  'Multi-channel outbound creates chaos when status is ambiguous.',
  'Growth teams need automation without false confidence about sends.',
  '["Next.js CRM UI","FastAPI orchestration","PostgreSQL","Provider adapters","OpenAI classification","Slack summaries"]'::jsonb,
  '[{"title":"Fail-closed dispatch","detail":"Queued is not treated as sent."},{"title":"Atomic claims","detail":"Avoid double-send under concurrency."}]'::jsonb,
  '["Visual workflow runner","Atomic claim schedulers","Slack daily summary"]'::jsonb,
  '[{"challenge":"Ambiguous provider states","solution":"Fail-closed + reconciliation"},{"challenge":"Missing Instantly tags","solution":"OpenAI reply classification fallback"}]'::jsonb,
  '["Multi-channel automation","Conditional workflow runner","Ops visibility via Slack"]'::jsonb,
  '["Model uncertainty explicitly","Dispatch-time approval checks","Ops summaries build trust"]'::jsonb,
  array['Next.js','FastAPI','PostgreSQL','LinkedIn API','X API','HeyReach','Instantly','OpenAI','Slack'],
  '#5CE1FF', 'Trigger · Branch · Dispatch · Reconcile', true, 2, 'published', now()
),
(
  'Medical Billing Automation', 'medical-billing-automation',
  'AI system extracting information from superbills for billing workflows used by 150+ associates.',
  'Document processing for healthcare billing at CareCloud (MTBC).',
  'ai', 'Healthcare AI · Document Processing',
  'Junior AI Engineer — models, API integration, stakeholder documentation.',
  'Superbill extraction to shrink repetitive manual entry.',
  'Associates spent excessive time manually reading superbills.',
  'Billing ops needed AI that plugged into real backend services.',
  '["Document preprocessing","ML inference","Backend API integration","Evaluation loop"]'::jsonb,
  '[{"title":"Production integration","detail":"Models wired into live billing path."}]'::jsonb,
  '["Preprocessing and feature extraction","API-backed real-time processing"]'::jsonb,
  '[{"challenge":"Document variability","solution":"Iterative evaluation loop"}]'::jsonb,
  '["Reduced repetitive manual work","Improved efficiency for 150+ associates"]'::jsonb,
  '["AI value appears at the integration boundary","Document variance needs continuous evaluation"]'::jsonb,
  array['Python','Machine Learning','NLP','REST APIs'],
  '#FF9F43', 'Document → Extract → API → Billing', true, 3, 'published', now()
);

-- Capabilities
insert into public.capabilities (title, slug, short_description, focus_items, display_order, featured, published) values
  ('Forward Deployed Engineering', 'fde', 'Translate real-world requirements into complete working solutions.', array['Requirements → systems','Stakeholder collaboration','End-to-end delivery'], 1, true, true),
  ('AI & Automation Engineering', 'ai', 'AI-powered systems, agentic workflows, and business automation pipelines.', array['LLM / RAG systems','Workflow orchestration','API integrations'], 2, true, true),
  ('Full-Stack Software Engineering', 'swe', 'Scalable web applications, APIs, databases, and production architectures.', array['APIs & data models','Auth & RBAC','Production deployment'], 3, true, true)
on conflict (slug) do nothing;

-- Education
insert into public.education (institution, degree, field_of_study, start_date, end_date, highlights, coursework, location, display_order)
values (
  'National University of Modern Languages (NUML), Islamabad',
  'Bachelor of Science in Software Engineering',
  'Software Engineering',
  '2021-09-01', '2025-06-01',
  '["Awarded Gold Medal for academic excellence.","Active member of the MLSA Student Club."]'::jsonb,
  array['Data Structures & Algorithms','Database Systems','Artificial Intelligence','Machine Learning','Web Engineering'],
  'Islamabad', 1
);

insert into public.certifications (name, issuing_organization, issue_date, expiry_date, display_order) values
  ('Meta Front-End Developer', 'Meta (Coursera)', '2023-09-01', '2024-01-01', 1),
  ('Azure Seekho Challenge', 'Microsoft Learn', '2024-01-01', '2024-02-01', 2);
