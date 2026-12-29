import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import { createTestimonial, deleteTestimonial } from "./actions";

export default async function AdminTestimonialsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("testimonials").select("*").order("display_order");
  return (
    <div>
      <PageHeader title="Testimonials" description="Only publish genuine testimonials." />
      <form action={createTestimonial} className="mb-6 grid gap-3 rounded-md border border-border bg-bg-elevated p-5">
        <input name="client_name" required placeholder="Client name" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <input name="client_position" placeholder="Position" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <input name="company" placeholder="Company" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <textarea name="quote" required rows={3} placeholder="Testimonial" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <select name="status" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm">
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
        <button type="submit" className="w-fit rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg">Add</button>
      </form>
      <ul className="space-y-2">
        {(data ?? []).map((row) => (
          <li key={row.id} className="rounded-md border border-border px-4 py-3">
            <div className="flex justify-between gap-3">
              <p className="font-medium">{row.client_name}</p>
              <ConfirmDelete
                action={deleteTestimonial}
                fields={{ id: row.id }}
                itemName={row.client_name}
              />
            </div>
            <p className="mt-1 text-sm text-text-muted">{row.quote}</p>
            <p className="mt-1 text-xs text-text-dim">{row.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
