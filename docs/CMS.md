# Portfolio CMS Guide

Admin dashboard: `/admin`  
Auth: Supabase Auth + `admin_users` table  
Images/PDFs: stored locally in `public/uploads/`  
Database: Supabase Postgres

## Setup

1. Create a Supabase project.
2. In the SQL editor, run:
   - `supabase/migrations/001_cms_schema.sql`
   - `supabase/seed.sql`
3. Create an Auth user (Email/Password) in Supabase Dashboard → Authentication.
4. Insert admin authorization:

```sql
insert into public.admin_users (id, email, full_name, role)
values (
  'YOUR_AUTH_USER_UUID',
  'rajataha062@gmail.com',
  'Muhammad Taha',
  'admin'
);
```

5. Copy `.env.example` → `.env.local` and fill:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
```

Legacy names (`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) still work.

6. Restart `npm run dev` and open `/admin/login`.

## Architecture

| Concern | Implementation |
|---|---|
| Auth | Supabase email/password |
| Authorization | `admin_users` + RLS `is_admin()` |
| Middleware | Protects `/admin/*` and `/api/admin/*` |
| Uploads | `POST /api/admin/upload` → `public/uploads/{folder}` + `media_assets` row |
| Public content | `src/lib/cms/public.ts` reads published rows; falls back to `src/data/*` if Supabase unset/empty |
| Contact form | Writes to `contact_inquiries` when configured |

## Admin modules

- Overview dashboard (live counts + activity + health)
- Homepage sections
- About / profile
- Projects (full create/edit/publish)
- Experiences
- Skills
- Capabilities
- Resumes (local PDF upload)
- Education / Certifications
- Testimonials
- Blog posts
- Media library
- Inquiries
- SEO metadata
- Site settings

## Security notes

- Never expose `SUPABASE_SECRET_KEY` / `SUPABASE_SERVICE_ROLE_KEY` to the browser.
- Draft/archived projects are blocked by RLS for anonymous readers.
- Admin mutations require authenticated `admin_users` membership (middleware + server actions).
- Uploads validate MIME type and size server-side.
- Media delete checks project URL references before removal.

## Local uploads

Files land in:

```
public/uploads/general/
public/uploads/resumes/
public/uploads/projects/
```

Git ignores uploaded binaries; `.gitkeep` preserves folders.

## Remaining enhancements (optional)

- Rich-text editor for case-study section blocks
- Drag-and-drop reorder UI
- Authenticated draft preview tokens
- Public `/blog` route rendering published posts
- Image optimization pipeline / responsive variants
