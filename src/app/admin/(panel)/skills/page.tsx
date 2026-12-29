import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { createSkill, deleteSkill } from "./actions";

export default async function AdminSkillsPage() {
  const { supabase } = await requireAdmin();
  const [{ data: skills }, { data: categories }] = await Promise.all([
    supabase
      .from("skills")
      .select("*, skill_categories(name)")
      .order("display_order"),
    supabase.from("skill_categories").select("*").order("display_order"),
  ]);

  return (
    <div>
      <PageHeader title="Skills & Technologies" description="Manage skill inventory used across projects." />

      <form action={createSkill} className="mb-8 grid gap-3 rounded-md border border-border bg-bg-elevated p-5 md:grid-cols-2">
        <h2 className="md:col-span-2 text-sm font-semibold">Add skill</h2>
        <input name="name" required placeholder="Name" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <select name="category_id" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm">
          <option value="">No category</option>
          {(categories ?? []).map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input name="description" placeholder="Description" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm md:col-span-2" />
        <button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg md:w-fit">Add skill</button>
      </form>

      <ul className="space-y-2">
        {(skills ?? []).map((skill) => (
          <li key={skill.id} className="flex items-center justify-between gap-3 rounded-md border border-border px-4 py-3">
            <div>
              <p className="font-medium text-text">{skill.name}</p>
              <p className="text-xs text-text-dim">
                {(skill.skill_categories as { name?: string } | null)?.name ?? "Uncategorized"}
                {skill.published ? " · Published" : " · Hidden"}
              </p>
            </div>
            <form action={deleteSkill}>
              <input type="hidden" name="id" value={skill.id} />
              <button type="submit" className="text-xs text-danger">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
