import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function AdminOverviewPage() {
  const { supabase } = await requireAdmin();

  const [
    projectsAll,
    projectsPublished,
    projectsDraft,
    experiences,
    skills,
    blog,
    media,
    resumes,
    activity,
    missingThumbs,
    missingDesc,
  ] = await Promise.all([
    supabase.from("projects").select("id", { count: "exact", head: true }),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("status", "draft"),
    supabase.from("experiences").select("id", { count: "exact", head: true }),
    supabase.from("skills").select("id", { count: "exact", head: true }),
    supabase
      .from("blog_posts")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),
    supabase.from("media_assets").select("id", { count: "exact", head: true }),
    supabase.from("resumes").select("id", { count: "exact", head: true }),
    supabase
      .from("activity_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .or("thumbnail_url.is.null,thumbnail_url.eq."),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .or("short_description.is.null,short_description.eq."),
  ]);

  const stats = [
    { label: "Total projects", value: projectsAll.count ?? 0 },
    { label: "Published projects", value: projectsPublished.count ?? 0 },
    { label: "Draft projects", value: projectsDraft.count ?? 0 },
    { label: "Experiences", value: experiences.count ?? 0 },
    { label: "Skills", value: skills.count ?? 0 },
    { label: "Published articles", value: blog.count ?? 0 },
    { label: "Media files", value: media.count ?? 0 },
    { label: "Resume versions", value: resumes.count ?? 0 },
  ];

  const actions = [
    { href: "/admin/projects/new", label: "Add project" },
    { href: "/admin/experiences/new", label: "Add experience" },
    { href: "/admin/skills", label: "Add skill" },
    { href: "/admin/resumes", label: "Upload resume" },
    { href: "/admin/media", label: "Upload media" },
    { href: "/admin/homepage", label: "Edit homepage" },
  ];

  return (
    <div>
      <PageHeader
        title="Overview"
        description="Live CMS statistics, quick actions, and content health."
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-md border border-border bg-bg-elevated p-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-dim">
              {stat.label}
            </p>
            <p className="mt-2 text-3xl font-semibold text-text">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-md border border-border bg-bg-elevated p-5">
          <h2 className="text-sm font-semibold text-text">Quick actions</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {actions.map((a) => (
              <li key={a.href}>
                <Link
                  href={a.href}
                  className="block rounded-md border border-border px-3 py-2 text-sm text-text-muted transition hover:border-accent/40 hover:text-text"
                >
                  {a.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md border border-border bg-bg-elevated p-5">
          <h2 className="text-sm font-semibold text-text">Content health</h2>
          <ul className="mt-4 space-y-2 text-sm text-text-muted">
            <li>Projects missing thumbnails: {missingThumbs.count ?? 0}</li>
            <li>Projects missing descriptions: {missingDesc.count ?? 0}</li>
            <li>
              Resume library:{" "}
              {(resumes.count ?? 0) === 0 ? "No resumes uploaded" : "OK"}
            </li>
            <li>
              Draft projects waiting: {projectsDraft.count ?? 0}
            </li>
          </ul>
        </section>
      </div>

      <section className="mt-8 rounded-md border border-border bg-bg-elevated p-5">
        <h2 className="text-sm font-semibold text-text">Recent activity</h2>
        <ul className="mt-4 divide-y divide-border">
          {(activity.data ?? []).length === 0 ? (
            <li className="py-6 text-sm text-text-dim">No activity yet.</li>
          ) : (
            (activity.data ?? []).map((row) => (
              <li
                key={row.id}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm text-text">{row.summary}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-dim">
                    {row.entity_type} · {row.action}
                  </p>
                </div>
                <StatusBadge status={row.action} />
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}
