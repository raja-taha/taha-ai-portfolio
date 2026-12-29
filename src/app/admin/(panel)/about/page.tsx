import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { saveProfile } from "./actions";

export default async function AdminAboutPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("profiles").select("*").limit(1).maybeSingle();

  return (
    <div>
      <PageHeader title="About Me" description="Public profile and positioning." />
      <form action={saveProfile} className="max-w-3xl space-y-4 rounded-md border border-border bg-bg-elevated p-5">
        <input type="hidden" name="id" value={data?.id ?? ""} />
        <Field name="full_name" label="Full name" defaultValue={data?.full_name} />
        <Field name="professional_headline" label="Professional headline" defaultValue={data?.professional_headline} />
        <Area name="short_bio" label="Short bio" defaultValue={data?.short_bio} />
        <Area name="long_bio" label="Long biography" defaultValue={data?.long_bio} />
        <Field name="location" label="Location" defaultValue={data?.location} />
        <Field name="email" label="Email" defaultValue={data?.email} />
        <Field name="phone" label="Phone" defaultValue={data?.phone} />
        <Field name="linkedin_url" label="LinkedIn URL" defaultValue={data?.linkedin_url} />
        <Field name="github_url" label="GitHub URL" defaultValue={data?.github_url} />
        <Field name="website_url" label="Website URL" defaultValue={data?.website_url} />
        <Field name="profile_image_url" label="Profile image URL" defaultValue={data?.profile_image_url} />
        <label className="block text-sm text-text-muted">
          Availability status
          <select
            name="availability_status"
            defaultValue={data?.availability_status ?? "available"}
            className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2"
          >
            <option value="available">Available</option>
            <option value="limited">Limited</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </label>
        <Field name="availability_label" label="Availability label" defaultValue={data?.availability_label} />
        <Area name="availability_detail" label="Availability detail" defaultValue={data?.availability_detail} />
        <Area name="engineering_philosophy" label="Engineering philosophy" defaultValue={data?.engineering_philosophy} />
        <Area name="personal_introduction" label="Personal introduction" defaultValue={data?.personal_introduction} />
        <button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg">
          Save profile
        </button>
      </form>
    </div>
  );
}

function Field({
  name,
  label,
  defaultValue,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
}) {
  return (
    <label className="block text-sm text-text-muted">
      {label}
      <input
        name={name}
        defaultValue={defaultValue ?? ""}
        className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-text"
      />
    </label>
  );
}

function Area({
  name,
  label,
  defaultValue,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
}) {
  return (
    <label className="block text-sm text-text-muted">
      {label}
      <textarea
        name={name}
        rows={4}
        defaultValue={defaultValue ?? ""}
        className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-text"
      />
    </label>
  );
}
