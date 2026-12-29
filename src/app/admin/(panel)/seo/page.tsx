import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { saveSeo } from "./actions";

export default async function AdminSeoPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("seo_metadata").select("*").order("page_key");

  return (
    <div>
      <PageHeader title="SEO Settings" description="Page-level metadata overrides." />
      <div className="space-y-4">
        {(data ?? []).map((row) => (
          <form key={row.id} action={saveSeo} className="rounded-md border border-border bg-bg-elevated p-5">
            <input type="hidden" name="id" value={row.id} />
            <p className="font-mono text-xs uppercase tracking-wider text-accent">{row.page_key}</p>
            <div className="mt-3 grid gap-3">
              <input name="title" defaultValue={row.title ?? ""} placeholder="SEO title" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
              <textarea name="description" rows={2} defaultValue={row.description ?? ""} placeholder="Meta description" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
              <input name="og_image_url" defaultValue={row.og_image_url ?? ""} placeholder="OG image URL" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
              <label className="flex items-center gap-2 text-xs text-text-muted">
                <input type="checkbox" name="no_index" defaultChecked={row.no_index} />
                noindex
              </label>
            </div>
            <button type="submit" className="mt-3 rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-accent-fg">Save</button>
          </form>
        ))}
        {(data ?? []).length === 0 ? <p className="text-sm text-text-dim">No SEO rows. Run seed.sql.</p> : null}
      </div>
    </div>
  );
}
