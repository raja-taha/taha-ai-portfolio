import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { createEducation, deleteEducation } from "./actions";

export default async function AdminEducationPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("education").select("*").order("display_order");
  return (
    <div>
      <PageHeader title="Education" />
      <form action={createEducation} className="mb-6 grid gap-3 rounded-md border border-border bg-bg-elevated p-5 md:grid-cols-2">
        <input name="institution" required placeholder="Institution" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <input name="degree" required placeholder="Degree" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <input name="field_of_study" placeholder="Field of study" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <input name="location" placeholder="Location" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <button type="submit" className="w-fit rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg">Add</button>
      </form>
      <ul className="space-y-2">
        {(data ?? []).map((row) => (
          <li key={row.id} className="flex justify-between rounded-md border border-border px-4 py-3">
            <div>
              <p className="font-medium">{row.degree}</p>
              <p className="text-xs text-text-dim">{row.institution}</p>
            </div>
            <form action={deleteEducation}>
              <input type="hidden" name="id" value={row.id} />
              <button className="text-xs text-danger">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
