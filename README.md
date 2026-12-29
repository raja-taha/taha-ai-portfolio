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
