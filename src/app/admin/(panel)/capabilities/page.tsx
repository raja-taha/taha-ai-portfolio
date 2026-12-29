import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import { createCapability, deleteCapability } from "./actions";

export default async function AdminCapabilitiesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("capabilities").select("*").order("display_order");

  return (
    <div>
      <PageHeader title="Capabilities" description="Engineering identity / services blocks." />
      <form action={createCapability} className="mb-6 grid gap-3 rounded-md border border-border bg-bg-elevated p-5">
        <input name="title" required placeholder="Title" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <textarea name="short_description" placeholder="Short description" rows={2} className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <input name="focus_items" placeholder="Focus items (comma-separated)" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <button type="submit" className="w-fit rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg">Add capability</button>
      </form>
      <ul className="space-y-2">
        {(data ?? []).map((item) => (
          <li key={item.id} className="flex items-center justify-between rounded-md border border-border px-4 py-3">
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="text-xs text-text-dim">{item.short_description}</p>
            </div>
            <ConfirmDelete
              action={deleteCapability}
              fields={{ id: item.id }}
              itemName={item.title}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
