import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { saveHomepageSection } from "./actions";

export default async function AdminHomepagePage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("homepage_sections")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <div>
      <PageHeader
        title="Homepage"
        description="Enable/disable sections and edit section copy."
      />
      <div className="space-y-4">
        {(data ?? []).map((section) => (
          <form
            key={section.id}
            action={saveHomepageSection}
            className="rounded-md border border-border bg-bg-elevated p-5"
          >
            <input type="hidden" name="id" value={section.id} />
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
                {section.section_key}
              </h2>
              <label className="flex items-center gap-2 text-xs text-text-muted">
                <input
                  type="checkbox"
                  name="enabled"
                  defaultChecked={section.enabled}
                />
                Enabled
              </label>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <label className="block text-sm text-text-muted">
                Title
                <input
                  name="title"
                  defaultValue={section.title ?? ""}
                  className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2"
                />
              </label>
              <label className="block text-sm text-text-muted">
                Subtitle
                <input
                  name="subtitle"
                  defaultValue={section.subtitle ?? ""}
                  className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2"
                />
              </label>
              <label className="block text-sm text-text-muted md:col-span-2">
                Body
                <textarea
                  name="body"
                  rows={3}
                  defaultValue={section.body ?? ""}
                  className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2"
                />
              </label>
              <label className="block text-sm text-text-muted">
                Display order
                <input
                  name="display_order"
                  defaultValue={section.display_order ?? 0}
                  className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-4 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg"
            >
              Save section
            </button>
          </form>
        ))}
        {(data ?? []).length === 0 ? (
          <p className="text-sm text-text-dim">
            No homepage sections found. Run supabase/seed.sql after migration.
          </p>
        ) : null}
      </div>
    </div>
  );
}
