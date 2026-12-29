import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { createResumeFromUpload, deleteResume, setActiveResume, toggleResumePublic } from "./actions";

export default async function AdminResumesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("resumes")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <div>
      <PageHeader
        title="Resumes"
        description="Upload PDFs locally and control which versions are publicly downloadable."
      />

      <div className="mb-8 rounded-md border border-border bg-bg-elevated p-5">
        <h2 className="text-sm font-semibold">Upload resume PDF</h2>
        <p className="mt-1 text-xs text-text-dim">
          Upload stores the file under /public/uploads/resumes, then register it below.
        </p>
        <form action={createResumeFromUpload} className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="block text-sm text-text-muted md:col-span-2">
            Title
            <input
              name="title"
              required
              placeholder="Forward Deployed Engineer"
              className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2"
            />
          </label>
          <label className="block text-sm text-text-muted">
            Category
            <input
              name="category"
              defaultValue="Forward Deployed Engineer"
              className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2"
            />
          </label>
          <label className="block text-sm text-text-muted">
            Version
            <input
              name="version"
              defaultValue="1.0"
              className="focus-ring mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2"
            />
          </label>
          <label className="block text-sm text-text-muted md:col-span-2">
            PDF file
            <input
              type="file"
              name="file"
              accept="application/pdf"
              required
              className="mt-1.5 block w-full text-sm"
            />
          </label>
          <button
            type="submit"
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg md:col-span-2 md:w-fit"
          >
            Upload & register
          </button>
        </form>
        <div className="mt-4 border-t border-border pt-4">
          <p className="mb-2 text-xs text-text-dim">Or upload via media library:</p>
          <MediaUploader folder="resumes" accept="application/pdf" />
        </div>
      </div>

      <div className="space-y-3">
        {(data ?? []).map((resume) => (
          <article
            key={resume.id}
            className="flex flex-col gap-3 rounded-md border border-border bg-bg-elevated p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2 className="font-medium text-text">{resume.title}</h2>
              <p className="text-xs text-text-muted">
                {resume.category} · v{resume.version || "—"} ·{" "}
                {resume.is_active ? "Active" : "Inactive"} ·{" "}
                {resume.public_download ? "Public" : "Private"}
              </p>
              <a href={resume.public_url} className="mt-1 inline-block text-xs text-accent">
                {resume.public_url}
              </a>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <form action={setActiveResume}>
                <input type="hidden" name="id" value={resume.id} />
                <button type="submit" className="rounded border border-border px-2 py-1">
                  Set active
                </button>
              </form>
              <form action={toggleResumePublic}>
                <input type="hidden" name="id" value={resume.id} />
                <input
                  type="hidden"
                  name="public_download"
                  value={resume.public_download ? "0" : "1"}
                />
                <button type="submit" className="rounded border border-border px-2 py-1">
                  {resume.public_download ? "Make private" : "Make public"}
                </button>
              </form>
              <form action={deleteResume}>
                <input type="hidden" name="id" value={resume.id} />
                <input type="hidden" name="url" value={resume.public_url} />
                <button type="submit" className="rounded border border-danger/40 px-2 py-1 text-danger">
                  Delete
                </button>
              </form>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
