import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { deleteMedia } from "./actions";

export default async function AdminMediaPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("media_assets")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <PageHeader
        title="Media Library"
        description="Files are stored locally under /public/uploads and indexed in Supabase."
      />
      <div className="mb-6">
        <MediaUploader />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {(data ?? []).map((asset) => (
          <article
            key={asset.id}
            className="overflow-hidden rounded-md border border-border bg-bg-elevated"
          >
            <div className="flex aspect-video items-center justify-center bg-bg-soft">
              {String(asset.mime_type).startsWith("image/") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={asset.public_url}
                  alt={asset.alt_text || asset.original_name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <p className="font-mono text-xs text-text-dim">PDF</p>
              )}
            </div>
            <div className="space-y-2 p-3">
              <p className="truncate text-sm text-text">{asset.original_name}</p>
              <p className="truncate font-mono text-[10px] text-text-dim">
                {asset.public_url}
              </p>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={asset.public_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-accent"
                >
                  Open
                </a>
                <form action={deleteMedia}>
                  <input type="hidden" name="id" value={asset.id} />
                  <input type="hidden" name="url" value={asset.public_url} />
                  <button type="submit" className="text-xs text-danger">
                    Delete
                  </button>
                </form>
              </div>
            </div>
          </article>
        ))}
      </div>
      {(data ?? []).length === 0 ? (
        <p className="mt-8 text-sm text-text-dim">No media uploaded yet.</p>
      ) : null}
    </div>
  );
}
