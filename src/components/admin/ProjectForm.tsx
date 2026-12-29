import { saveProject } from "@/app/admin/(panel)/projects/actions";

type ProjectRow = Record<string, unknown>;

function asText(value: unknown) {
  if (Array.isArray(value)) return value.join("\n");
  return typeof value === "string" ? value : "";
}

function asCsv(value: unknown) {
  if (Array.isArray(value)) return value.join(", ");
  return typeof value === "string" ? value : "";
}

export function ProjectForm({ project }: { project?: ProjectRow | null }) {
  const id = project?.id ? String(project.id) : "";

  return (
    <form action={saveProject} className="space-y-8">
      {id ? <input type="hidden" name="id" value={id} /> : null}

      <section className="rounded-md border border-border bg-bg-elevated p-5">
        <h2 className="text-sm font-semibold">Basic information</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Title" name="title" required defaultValue={String(project?.title ?? "")} />
          <Field label="Slug" name="slug" defaultValue={String(project?.slug ?? "")} hint="Leave blank to auto-generate" />
          <Field label="Category" name="category" defaultValue={String(project?.category ?? "fullstack")} />
          <Field label="Project type label" name="project_type" defaultValue={String(project?.project_type ?? "")} />
          <Field label="Industry" name="industry" defaultValue={String(project?.industry ?? "")} />
          <Field label="Client name" name="client_name" defaultValue={String(project?.client_name ?? "")} />
          <Field label="Project URL" name="project_url" defaultValue={String(project?.project_url ?? "")} />
          <Field label="GitHub URL" name="github_url" defaultValue={String(project?.github_url ?? "")} />
          <Field label="My role" name="role" defaultValue={String(project?.role ?? "")} />
          <Field label="Accent color" name="accent_color" defaultValue={String(project?.accent_color ?? "#4d7c0f")} />
          <label className="block text-sm text-text-muted md:col-span-2">
            Short description
            <textarea
              name="short_description"
              rows={3}
              defaultValue={String(project?.short_description ?? "")}
              className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-text"
            />
          </label>
          <label className="block text-sm text-text-muted md:col-span-2">
            Full description
            <textarea
              name="full_description"
              rows={5}
              defaultValue={String(project?.full_description ?? "")}
              className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-text"
            />
          </label>
        </div>
      </section>

      <section className="rounded-md border border-border bg-bg-elevated p-5">
        <h2 className="text-sm font-semibold">Case study content</h2>
        <div className="mt-4 grid gap-4">
          <Area label="Overview" name="overview" defaultValue={String(project?.overview ?? "")} />
          <Area label="Problem statement" name="problem_statement" defaultValue={String(project?.problem_statement ?? "")} />
          <Area label="Business context" name="business_context" defaultValue={String(project?.business_context ?? "")} />
          <Area label="Objectives / requirements (one per line)" name="objectives" defaultValue={String(project?.objectives ?? "")} />
          <Area label="Architecture (one per line)" name="architecture" defaultValue={asText(project?.architecture)} />
          <Area label="Implementation details (one per line)" name="implementation_details" defaultValue={asText(project?.implementation_details)} />
          <Area label="Results / outcomes (one per line)" name="results" defaultValue={asText(project?.results)} />
          <Area label="Lessons learned (one per line)" name="lessons_learned" defaultValue={asText(project?.lessons_learned)} />
          <Field label="Technology stack (comma-separated)" name="tech_stack" defaultValue={asCsv(project?.tech_stack)} />
          <Field label="Diagram hint" name="diagram_hint" defaultValue={String(project?.diagram_hint ?? "")} />
        </div>
      </section>

      <section className="rounded-md border border-border bg-bg-elevated p-5">
        <h2 className="text-sm font-semibold">Visuals & SEO</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Thumbnail URL" name="thumbnail_url" defaultValue={String(project?.thumbnail_url ?? "")} hint="Upload in Media Library, then paste /uploads/..." />
          <Field label="Hero image URL" name="hero_image_url" defaultValue={String(project?.hero_image_url ?? "")} />
          <Field label="SEO title" name="seo_title" defaultValue={String(project?.seo_title ?? "")} />
          <Field label="SEO description" name="seo_description" defaultValue={String(project?.seo_description ?? "")} />
          <Field label="Display order" name="display_order" defaultValue={String(project?.display_order ?? 0)} />
          <label className="block text-sm text-text-muted">
            Status
            <select
              name="status"
              defaultValue={String(project?.status ?? "draft")}
              className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-text"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm text-text-muted md:col-span-2">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={Boolean(project?.featured)}
              className="size-4"
            />
            Featured on homepage
          </label>
        </div>
      </section>

      <button
        type="submit"
        className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg"
      >
        {id ? "Save project" : "Create project"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  hint?: string;
}) {
  return (
    <label className="block text-sm text-text-muted">
      {label}
      <input
        name={name}
        required={required}
        defaultValue={defaultValue}
        className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-text"
      />
      {hint ? <span className="mt-1 block text-xs text-text-dim">{hint}</span> : null}
    </label>
  );
}

function Area({
  label,
  name,
  defaultValue,
}: {
  label: string;
  name: string;
  defaultValue?: string;
}) {
  return (
    <label className="block text-sm text-text-muted">
      {label}
      <textarea
        name={name}
        rows={4}
        defaultValue={defaultValue}
        className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-text"
      />
    </label>
  );
}
