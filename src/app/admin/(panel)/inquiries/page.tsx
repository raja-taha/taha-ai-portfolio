import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import { updateInquiryStatus, deleteInquiry } from "./actions";

export default async function AdminInquiriesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("contact_inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <PageHeader
        title="Inquiries"
        description="Contact form submissions from the public site."
      />
      <div className="space-y-3">
        {(data ?? []).map((item) => (
          <article
            key={item.id}
            className="rounded-md border border-border bg-bg-elevated p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-medium text-text">
                  {item.name} · {item.email}
                </h2>
                <p className="text-xs text-text-dim">
                  {item.company || "No company"} · {item.project_type || "General"} ·{" "}
                  {new Date(item.created_at).toLocaleString()}
                </p>
              </div>
              <StatusBadge status={item.status} />
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm text-text-muted">
              {item.message}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(["new", "in_progress", "responded", "archived"] as const).map(
                (status) => (
                  <form key={status} action={updateInquiryStatus}>
                    <input type="hidden" name="id" value={item.id} />
                    <input type="hidden" name="status" value={status} />
                    <button
                      type="submit"
                      className="rounded border border-border px-2 py-1 text-xs text-text-muted"
                    >
                      Mark {status.replace("_", " ")}
                    </button>
                  </form>
                ),
              )}
              <ConfirmDelete
                action={deleteInquiry}
                fields={{ id: item.id }}
                itemName={`${item.name} · ${item.email}`}
                className="rounded border border-danger/40 px-2 py-1 text-xs text-danger"
              />
            </div>
          </article>
        ))}
        {(data ?? []).length === 0 ? (
          <p className="text-sm text-text-dim">No inquiries yet.</p>
        ) : null}
      </div>
    </div>
  );
}
