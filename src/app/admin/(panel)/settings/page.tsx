import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { saveSettings } from "./actions";

export default async function AdminSettingsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("site_settings").select("*").limit(1).maybeSingle();

  return (
    <div>
      <PageHeader title="Site Settings" />
      <form action={saveSettings} className="max-w-2xl space-y-4 rounded-md border border-border bg-bg-elevated p-5">
        <input type="hidden" name="id" value={data?.id ?? ""} />
        <label className="block text-sm text-text-muted">Website name<input name="website_name" defaultValue={data?.website_name ?? ""} className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2" /></label>
        <label className="block text-sm text-text-muted">Tagline<textarea name="tagline" rows={2} defaultValue={data?.tagline ?? ""} className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2" /></label>
        <label className="block text-sm text-text-muted">Contact email<input name="contact_email" defaultValue={data?.contact_email ?? ""} className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2" /></label>
        <label className="block text-sm text-text-muted">Copyright text<input name="copyright_text" defaultValue={data?.copyright_text ?? ""} className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2" /></label>
        <label className="block text-sm text-text-muted">Footer blurb<textarea name="footer_blurb" rows={3} defaultValue={data?.footer_blurb ?? ""} className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2" /></label>
        <label className="block text-sm text-text-muted">Default theme
          <select name="theme_default" defaultValue={data?.theme_default ?? "light"} className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2">
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
        <button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg">Save settings</button>
      </form>
    </div>
  );
}
