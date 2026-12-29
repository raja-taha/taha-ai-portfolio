import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import {
  createCategory,
  createSkill,
  deleteCategory,
  deleteSkill,
} from "./actions";

export default async function AdminSkillsPage() {
  const { supabase } = await requireAdmin();
  const [{ data: skills }, { data: categories }] = await Promise.all([
    supabase
      .from("skills")
      .select("*, skill_categories(name)")
      .order("display_order"),
    supabase.from("skill_categories").select("*").order("display_order"),
  ]);

  const skillsByCategory = new Map<string, number>();
  for (const skill of skills ?? []) {
    const key = skill.category_id ?? "none";
    skillsByCategory.set(key, (skillsByCategory.get(key) ?? 0) + 1);
  }

  return (
    <div>
      <PageHeader
        title="Skills & Technologies"
        description="Manage skill inventory used across projects. Categories match resume Core Skills sections."
      />

      <form
        action={createCategory}
        className="mb-6 grid gap-3 rounded-md border border-border bg-bg-elevated p-5 md:grid-cols-2"
      >
        <h2 className="md:col-span-2 text-sm font-semibold">Add category</h2>
        <input
          name="name"
          required
          placeholder="Category name (e.g. Observability)"
          className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm"
        />
        <input
          name="description"
          placeholder="Optional description"
          className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg md:w-fit"
        >
          Add category
        </button>
      </form>

      {(categories ?? []).length > 0 ? (
        <ul className="mb-8 flex flex-wrap gap-2">
          {(categories ?? []).map((c) => (
            <li
              key={c.id}
              className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm"
            >
              <span className="text-text">{c.name}</span>
              <span className="text-xs text-text-dim">
                {skillsByCategory.get(c.id) ?? 0}
              </span>
              <form action={deleteCategory}>
                <input type="hidden" name="id" value={c.id} />
                <button
                  type="submit"
                  className="text-xs text-danger"
                  title="Delete category (skills become uncategorized)"
                >
                  ×
                </button>
              </form>
            </li>
          ))}
        </ul>
      ) : null}

      <form
        action={createSkill}
        className="mb-8 grid gap-3 rounded-md border border-border bg-bg-elevated p-5 md:grid-cols-2"
      >
        <h2 className="md:col-span-2 text-sm font-semibold">Add skill</h2>
        <input
          name="name"
          required
          placeholder="Name"
          className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm"
        />
        <select
          name="category_id"
          className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm"
        >
          <option value="">No category</option>
          {(categories ?? []).map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          name="description"
          placeholder="Description"
          className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm md:col-span-2"
        />
        <button
          type="submit"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg md:w-fit"
        >
          Add skill
        </button>
      </form>

      <ul className="space-y-2">
        {(skills ?? []).map((skill) => (
          <li
            key={skill.id}
            className="flex items-center justify-between gap-3 rounded-md border border-border px-4 py-3"
          >
            <div>
              <p className="font-medium text-text">{skill.name}</p>
              <p className="text-xs text-text-dim">
                {(skill.skill_categories as { name?: string } | null)?.name ??
                  "Uncategorized"}
                {skill.published ? " · Published" : " · Hidden"}
              </p>
            </div>
            <form action={deleteSkill}>
              <input type="hidden" name="id" value={skill.id} />
              <button type="submit" className="text-xs text-danger">
                Delete
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
