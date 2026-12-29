import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { deleteProject } from "./actions";

export default async function AdminProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  let query = supabase
    .from("projects")
    .select("*")
    .order("display_order", { ascending: true })
    .order("updated_at", { ascending: false });

  if (sp.status && sp.status !== "all") {
    query = query.eq("status", sp.status);
  }
  if (sp.q) {
    query = query.ilike("title", `%${sp.q}%`);
  }

  const { data: projects } = await query;

  return (
    <div>
      <PageHeader
        title="Projects"
        description="Create, edit, and publish case studies."
        actionHref="/admin/projects/new"
        actionLabel="New project"
      />

      <form className="mb-6 flex flex-wrap gap-2">
        <input
          name="q"
          defaultValue={sp.q}
          placeholder="Search projects…"
          className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm"
        />
        <select
          name="status"
          defaultValue={sp.status ?? "all"}
          className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm"
        >
          <option value="all">All statuses</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
        <button
          type="submit"
          className="rounded-md border border-border px-3 py-2 text-sm text-text-muted hover:text-text"
        >
          Filter
        </button>
      </form>

      <div className="overflow-hidden rounded-md border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-bg-elevated font-mono text-[10px] uppercase tracking-wider text-text-dim">
            <tr>
              <th className="px-4 py-3">Project</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(projects ?? []).length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-text-dim">
                  No projects yet. Create your first case study.
                </td>
              </tr>
            ) : (
              (projects ?? []).map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/projects/${p.id}`}
                      className="font-medium text-text hover:text-accent"
                    >
                      {p.title}
                    </Link>
                    <p className="mt-0.5 max-w-md truncate text-xs text-text-dim">
                      {p.short_description}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-text-muted">{p.category}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-4 py-3 text-text-muted">
                    {p.featured ? "Yes" : "No"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/projects/${p.id}`}
                        className="text-xs text-accent"
                      >
                        Edit
                      </Link>
                      <form action={deleteProject}>
                        <input type="hidden" name="id" value={p.id} />
                        <button
                          type="submit"
                          className="text-xs text-danger"
                          formAction={deleteProject}
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
