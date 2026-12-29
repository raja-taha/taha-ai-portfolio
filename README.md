# Muhammad Taha — Engineering Portfolio

Personal portfolio for a Forward Deployed Engineer / AI & Automation Engineer / Software Engineer.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Motion (Framer Motion)
- Lucide icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Admin CMS (`/admin`)

Content management uses **Supabase** (Auth + Postgres) with **local file uploads** under `public/uploads/`.

See [docs/CMS.md](docs/CMS.md) for:

1. Running `supabase/migrations/001_cms_schema.sql` + `supabase/seed.sql`
2. Creating an Auth user and `admin_users` row
3. Required `.env.local` variables

Without Supabase configured, the public site continues to use static data in `src/data/`.

## Editable content

All portfolio copy lives in `src/data/`:

- `site.ts` — name, availability, social links, resumes, nav
- `projects.ts` — case studies
- `experience.ts` — roles, education, certifications
- `capabilities.ts` — skills, process, principles
- `architecture.ts` — interactive diagrams

Resumes (PDF) are in `public/resumes/`.

## Contact form

`POST /api/contact` validates submissions. For production delivery, set:

```env
CONTACT_WEBHOOK_URL=https://your-webhook-endpoint
```

See `.env.example`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
