# Muhammad Taha — Engineering Portfolio

Personal site for a **Forward Deployed Engineer** building AI systems, automation, and full-stack products end to end.

**[muhammadtaha.dev](https://muhammadtaha.dev)** · [LinkedIn](https://www.linkedin.com/in/raja-taha/) · [GitHub](https://github.com/raja-taha/) · [Email](mailto:rajataha062@gmail.com)

---

## About

I design, engineer, and deploy intelligent software that turns messy business problems into working systems — LLMs and RAG, workflow automation, and production web platforms.

| Focus | What I ship |
| --- | --- |
| Forward Deployed Engineering | Requirements → architecture → delivery with stakeholders |
| AI & Automation | RAG, agentic workflows, mailbox/ops automation |
| Full-Stack Software | Next.js, FastAPI, Postgres, auth, cloud deploys |

---

## Featured work

| Project | Stack highlight |
| --- | --- |
| **Fox Corporate Workspace** — private legal AI with hybrid RAG and approval-gated mail | FastAPI · Next.js · pgvector · Celery · OpenAI · Anthropic |
| **TECHT Labs CRM** — multi-venture outreach & publishing with fail-closed dispatch | Next.js · FastAPI · LinkedIn/X · HeyReach · Instantly · Slack |
| **Medical Billing Automation** — superbill extraction for 150+ associates | Python · ML/NLP · production API integration |

Case studies live under `/projects`. Architecture diagrams under `/engineering`.

---

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** · **Motion** · **GSAP**
- **Supabase** (Auth + Postgres CMS) · local media uploads
- Deployed on **Vercel**

---

## Features

- Light/dark theme with brand-first landing composition
- Role-specific resume downloads (FDE / AI & Automation / Software Engineer)
- Interactive architecture diagrams for selected systems
- Contact form with optional webhook + CMS inquiry inbox
- `/admin` CMS for projects, experience, skills, resumes, SEO, and more
- Public site falls back to `src/data/*` when Supabase is unset

---

## Local development

```bash
npm install
cp .env.example .env.local   # fill keys if using CMS
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # ESLint
```

### Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser auth / public client |
| `SUPABASE_SECRET_KEY` | Server-only admin operations |
| `CONTACT_WEBHOOK_URL` | Optional contact form forward |

Legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` are also supported.

### Admin CMS

1. Apply `supabase/migrations/*.sql` and `supabase/seed.sql`
2. Create an Auth user and insert into `admin_users`
3. Sign in at `/admin/login`

Details: [docs/CMS.md](docs/CMS.md)

Without Supabase, the public portfolio still runs from static content in `src/data/`.

---

## Project layout

```text
src/
  app/           # routes (public + /admin)
  components/    # UI, home sections, architecture
  data/          # static portfolio content (fallback)
  lib/           # supabase, cms, uploads
public/
  resumes/       # PDF resumes
supabase/        # schema + seed
docs/CMS.md      # CMS setup guide
```

---

## Contact

Open to full-time roles and select engineering engagements.

**Rawalpindi, Pakistan · Working worldwide**  
[rajataha062@gmail.com](mailto:rajataha062@gmail.com)
