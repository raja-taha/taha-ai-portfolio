-- Portfolio CMS schema
-- Run in Supabase SQL editor or via supabase db push

create extension if not exists "pgcrypto";

-- Admin authorization
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'admin' check (role in ('admin', 'editor')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null default '',
  professional_headline text not null default '',
  short_bio text not null default '',
  long_bio text not null default '',
  profile_image_url text,
  location text,
  email text,
  phone text,
  linkedin_url text,
  github_url text,
  website_url text,
  availability_status text not null default 'available'
    check (availability_status in ('available', 'limited', 'unavailable')),
  availability_label text not null default 'Open to opportunities',
  availability_detail text,
  engineering_philosophy text,
  personal_introduction text,
  professional_interests text[] default '{}',
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  website_name text not null default 'Portfolio',
  tagline text,
  logo_url text,
  favicon_url text,
  copyright_text text,
  footer_blurb text,
  nav_links jsonb not null default '[]'::jsonb,
  social_links jsonb not null default '{}'::jsonb,
  resume_download_mode text not null default 'primary'
    check (resume_download_mode in ('primary', 'menu', 'all')),
  theme_default text not null default 'light' check (theme_default in ('light', 'dark')),
  contact_email text,
  updated_at timestamptz not null default now()
);

create table if not exists public.seo_metadata (
  id uuid primary key default gen_random_uuid(),
  page_key text not null unique,
  title text,
  description text,
  og_image_url text,
  canonical_url text,
  no_index boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.homepage_sections (
  id uuid primary key default gen_random_uuid(),
  section_key text not null unique,
  title text,
  subtitle text,
  body text,
  content jsonb not null default '{}'::jsonb,
  enabled boolean not null default true,
  display_order int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  original_name text not null,
  mime_type text not null,
  size_bytes bigint not null default 0,
  width int,
  height int,
  alt_text text,
  caption text,
  local_path text not null,
  public_url text not null,
  folder text not null default 'general',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.skill_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category_id uuid references public.skill_categories(id) on delete set null,
  description text,
  icon_url text,
  proficiency_level text,
  years_experience numeric(4,1),
  display_order int not null default 0,
  featured boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text not null default '',
  full_description text not null default '',
  category text not null default 'fullstack',
  industry text,
  project_type text,
  client_name text,
  project_url text,
  github_url text,
  start_date date,
  end_date date,
  role text,
  team_size int,
  overview text,
  problem_statement text,
  business_context text,
  objectives text,
  responsibilities text,
  challenges jsonb not null default '[]'::jsonb,
  solutions text,
  implementation_details jsonb not null default '[]'::jsonb,
  architecture jsonb not null default '[]'::jsonb,
  decisions jsonb not null default '[]'::jsonb,
  key_achievements jsonb not null default '[]'::jsonb,
  results jsonb not null default '[]'::jsonb,
  lessons_learned jsonb not null default '[]'::jsonb,
  tech_stack text[] not null default '{}',
  thumbnail_url text,
  hero_image_url text,
  cover_image_url text,
  accent_color text default '#4d7c0f',
  diagram_hint text,
  seo_title text,
  seo_description text,
  og_image_url text,
  canonical_url text,
  no_index boolean not null default false,
  featured boolean not null default false,
  display_order int not null default 0,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  media_id uuid references public.media_assets(id) on delete set null,
  url text not null,
  alt_text text,
  caption text,
  image_type text not null default 'gallery'
    check (image_type in ('thumbnail', 'hero', 'cover', 'gallery', 'architecture', 'workflow', 'mobile', 'dashboard')),
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.project_features (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  description text,
  icon text,
  screenshot_url text,
  display_order int not null default 0
);

create table if not exists public.project_case_study_sections (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  section_type text not null default 'rich_text',
  title text,
  content jsonb not null default '{}'::jsonb,
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_skills (
  project_id uuid not null references public.projects(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete cascade,
  primary key (project_id, skill_id)
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  organization text not null,
  employment_type text,
  location text,
  start_date date,
  end_date date,
  is_current boolean not null default false,
  summary text,
  responsibilities jsonb not null default '[]'::jsonb,
  contributions jsonb not null default '[]'::jsonb,
  technologies text[] not null default '{}',
  company_logo_url text,
  company_website text,
  display_order int not null default 0,
  featured boolean not null default false,
  status text not null default 'published'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.capabilities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text,
  detailed_description text,
  icon text,
  cover_image_url text,
  technologies text[] not null default '{}',
  focus_items text[] not null default '{}',
  display_order int not null default 0,
  featured boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'general',
  description text,
  version text,
  file_name text not null,
  mime_type text not null default 'application/pdf',
  size_bytes bigint not null default 0,
  local_path text not null,
  public_url text not null,
  is_active boolean not null default false,
  public_download boolean not null default true,
  display_order int not null default 0,
  uploaded_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  degree text not null,
  field_of_study text,
  start_date date,
  end_date date,
  description text,
  highlights jsonb not null default '[]'::jsonb,
  coursework text[] not null default '{}',
  institution_logo_url text,
  location text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  issuing_organization text not null,
  issue_date date,
  expiry_date date,
  credential_id text,
  credential_url text,
  certificate_url text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_position text,
  company text,
  quote text not null,
  client_photo_url text,
  company_logo_url text,
  project_id uuid references public.projects(id) on delete set null,
  rating numeric(2,1),
  display_order int not null default 0,
  featured boolean not null default false,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  cover_image_url text,
  categories text[] not null default '{}',
  tags text[] not null default '{}',
  author text,
  reading_time_minutes int,
  seo_title text,
  seo_description text,
  og_image_url text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  project_type text,
  budget text,
  subject text,
  message text not null,
  status text not null default 'new'
    check (status in ('new', 'in_progress', 'responded', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  summary text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.engineering_principles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon text,
  display_order int not null default 0,
  published boolean not null default true
);

-- Indexes
create index if not exists idx_projects_status on public.projects(status);
create index if not exists idx_projects_featured on public.projects(featured);
create index if not exists idx_projects_slug on public.projects(slug);
create index if not exists idx_experiences_status on public.experiences(status);
create index if not exists idx_skills_slug on public.skills(slug);
create index if not exists idx_media_folder on public.media_assets(folder);
create index if not exists idx_inquiries_status on public.contact_inquiries(status);
create index if not exists idx_activity_created on public.activity_logs(created_at desc);

-- Helper: is current user an admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users au where au.id = auth.uid()
  );
$$;

-- RLS
alter table public.admin_users enable row level security;
alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.seo_metadata enable row level security;
alter table public.homepage_sections enable row level security;
alter table public.media_assets enable row level security;
alter table public.skill_categories enable row level security;
alter table public.skills enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.project_features enable row level security;
alter table public.project_case_study_sections enable row level security;
alter table public.project_skills enable row level security;
alter table public.experiences enable row level security;
alter table public.capabilities enable row level security;
alter table public.resumes enable row level security;
alter table public.education enable row level security;
alter table public.certifications enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_posts enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.activity_logs enable row level security;
alter table public.engineering_principles enable row level security;

-- Public read policies (published only)
create policy "Public read published projects"
  on public.projects for select
  using (status = 'published' or public.is_admin());

create policy "Public read project images"
  on public.project_images for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.projects p
      where p.id = project_id and p.status = 'published'
    )
  );

create policy "Public read project features"
  on public.project_features for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.projects p
      where p.id = project_id and p.status = 'published'
    )
  );

create policy "Public read case sections"
  on public.project_case_study_sections for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.projects p
      where p.id = project_id and p.status = 'published'
    )
  );

create policy "Public read project skills"
  on public.project_skills for select using (true);

create policy "Public read published experiences"
  on public.experiences for select
  using (status = 'published' or public.is_admin());

create policy "Public read published skills"
  on public.skills for select
  using (published = true or public.is_admin());

create policy "Public read skill categories"
  on public.skill_categories for select using (true);

create policy "Public read published capabilities"
  on public.capabilities for select
  using (published = true or public.is_admin());

create policy "Public read public resumes"
  on public.resumes for select
  using (public_download = true or public.is_admin());

create policy "Public read education"
  on public.education for select using (true);

create policy "Public read certifications"
  on public.certifications for select using (true);

create policy "Public read published testimonials"
  on public.testimonials for select
  using (status = 'published' or public.is_admin());

create policy "Public read published blog"
  on public.blog_posts for select
  using (status = 'published' or public.is_admin());

create policy "Public read homepage"
  on public.homepage_sections for select
  using (enabled = true or public.is_admin());

create policy "Public read profiles"
  on public.profiles for select using (true);

create policy "Public read settings"
  on public.site_settings for select using (true);

create policy "Public read seo"
  on public.seo_metadata for select using (true);

create policy "Public read principles"
  on public.engineering_principles for select
  using (published = true or public.is_admin());

create policy "Public read media"
  on public.media_assets for select using (true);

create policy "Anyone can insert inquiries"
  on public.contact_inquiries for insert
  with check (true);

-- Admin full access policies
do $$
declare
  t text;
begin
  foreach t in array array[
    'admin_users','profiles','site_settings','seo_metadata','homepage_sections',
    'media_assets','skill_categories','skills','projects','project_images',
    'project_features','project_case_study_sections','project_skills','experiences',
    'capabilities','resumes','education','certifications','testimonials',
    'blog_posts','contact_inquiries','activity_logs','engineering_principles'
  ]
  loop
    execute format(
      'create policy "Admins manage %1$s" on public.%1$s for all using (public.is_admin()) with check (public.is_admin())',
      t
    );
  end loop;
end $$;

-- Authenticated users can read their own admin row (login check)
create policy "Users read own admin row"
  on public.admin_users for select
  using (id = auth.uid());

-- Table privileges (required in addition to RLS)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on all tables in schema public to anon;
grant insert on public.contact_inquiries to anon;
grant usage, select on all sequences in schema public to anon, authenticated;

-- Seed single empty profile + settings rows
insert into public.profiles (full_name, professional_headline)
select 'Muhammad Taha', 'Forward Deployed Engineer'
where not exists (select 1 from public.profiles);

insert into public.site_settings (website_name, tagline)
select 'Muhammad Taha', 'Forward Deployed Engineer · AI & Automation · Software Engineer'
where not exists (select 1 from public.site_settings);
