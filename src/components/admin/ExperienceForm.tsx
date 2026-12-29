import { saveExperience } from "@/app/admin/(panel)/experiences/actions";

export function ExperienceForm({
  experience,
}: {
  experience?: Record<string, unknown> | null;
}) {
  const id = experience?.id ? String(experience.id) : "";
  const responsibilities = Array.isArray(experience?.responsibilities)
    ? (experience?.responsibilities as string[]).join("\n")
    : "";
  const contributions = Array.isArray(experience?.contributions)
    ? (experience?.contributions as string[]).join("\n")
    : "";
  const technologies = Array.isArray(experience?.technologies)
    ? (experience?.technologies as string[]).join(", ")
    : "";

  return (
    <form action={saveExperience} className="max-w-3xl space-y-4 rounded-md border border-border bg-bg-elevated p-5">
      {id ? <input type="hidden" name="id" value={id} /> : null}
      <Input name="role" label="Role" defaultValue={String(experience?.role ?? "")} required />
      <Input name="organization" label="Organization" defaultValue={String(experience?.organization ?? "")} required />
      <Input name="employment_type" label="Employment type" defaultValue={String(experience?.employment_type ?? "")} />
      <Input name="location" label="Location" defaultValue={String(experience?.location ?? "")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="start_date" label="Start date" type="date" defaultValue={String(experience?.start_date ?? "")} />
        <Input name="end_date" label="End date" type="date" defaultValue={String(experience?.end_date ?? "")} />
      </div>
      <label className="flex items-center gap-2 text-sm text-text-muted">
        <input type="checkbox" name="is_current" defaultChecked={Boolean(experience?.is_current)} />
        Currently working here
      </label>
      <TextArea name="summary" label="Summary" defaultValue={String(experience?.summary ?? "")} />
      <TextArea name="responsibilities" label="Responsibilities (one per line)" defaultValue={responsibilities} />
      <TextArea name="contributions" label="Key contributions (one per line)" defaultValue={contributions} />
      <Input name="technologies" label="Technologies (comma-separated)" defaultValue={technologies} />
      <Input name="company_website" label="Company website" defaultValue={String(experience?.company_website ?? "")} />
      <Input name="display_order" label="Display order" defaultValue={String(experience?.display_order ?? 0)} />
      <label className="block text-sm text-text-muted">
        Status
        <select name="status" defaultValue={String(experience?.status ?? "published")} className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2">
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
      </label>
      <label className="flex items-center gap-2 text-sm text-text-muted">
        <input type="checkbox" name="featured" defaultChecked={Boolean(experience?.featured)} />
        Featured
      </label>
      <button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg">
        Save experience
      </button>
    </form>
  );
}

function Input(props: {
  name: string;
  label: string;
  defaultValue?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block text-sm text-text-muted">
      {props.label}
      <input
        name={props.name}
        type={props.type ?? "text"}
        required={props.required}
        defaultValue={props.defaultValue}
        className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-text"
      />
    </label>
  );
}

function TextArea(props: { name: string; label: string; defaultValue?: string }) {
  return (
    <label className="block text-sm text-text-muted">
      {props.label}
      <textarea
        name={props.name}
        rows={4}
        defaultValue={props.defaultValue}
        className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-text"
      />
    </label>
  );
}
