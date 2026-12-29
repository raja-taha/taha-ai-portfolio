-- Table privileges (RLS alone is not enough)
grant usage on schema public to anon, authenticated;

grant select on public.admin_users to authenticated;
grant all on public.admin_users to authenticated;

grant select on table
  public.profiles,
  public.site_settings,
  public.seo_metadata,
  public.homepage_sections,
  public.media_assets,
  public.skill_categories,
  public.skills,
  public.projects,
  public.project_images,
  public.project_features,
  public.project_case_study_sections,
  public.project_skills,
  public.experiences,
  public.capabilities,
  public.resumes,
  public.education,
  public.certifications,
  public.testimonials,
  public.blog_posts,
  public.contact_inquiries,
  public.activity_logs,
  public.engineering_principles
to anon, authenticated;

grant insert, update, delete on table
  public.profiles,
  public.site_settings,
  public.seo_metadata,
  public.homepage_sections,
  public.media_assets,
  public.skill_categories,
  public.skills,
  public.projects,
  public.project_images,
  public.project_features,
  public.project_case_study_sections,
  public.project_skills,
  public.experiences,
  public.capabilities,
  public.resumes,
  public.education,
  public.certifications,
  public.testimonials,
  public.blog_posts,
  public.contact_inquiries,
  public.activity_logs,
  public.engineering_principles
to authenticated;

grant insert on public.contact_inquiries to anon, authenticated;

grant usage, select on all sequences in schema public to authenticated;
grant usage, select on all sequences in schema public to anon;

-- Allow an authenticated user to read their own admin row
-- (avoids chicken-and-egg with is_admin()-only policies)
drop policy if exists "Users read own admin row" on public.admin_users;
create policy "Users read own admin row"
  on public.admin_users for select
  using (id = auth.uid());
