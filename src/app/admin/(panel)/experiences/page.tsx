import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import { deleteExperience } from "./actions";

export default async function AdminExperiencesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("experiences")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <div>
      <PageHeader
        title="Experiences"
        description="Professional timeline entries."
        actionHref="/admin/experiences/new"
        actionLabel="Add experience"
      />
      <div className="space-y-3">
        {(data ?? []).map((item) => (
          <article
            key={item.id}
            className="flex flex-col gap-3 rounded-md border border-border bg-bg-elevated p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2 className="font-medium text-text">{item.role}</h2>
              <p className="text-sm text-text-muted">
                {item.organization}
                {item.location ? ` · ${item.location}` : ""}
              </p>
              <div className="mt-2">
                <StatusBadge status={item.status} />
              </div>
            </div>
            <div className="flex gap-3 text-xs">
              <Link href={`/admin/experiences/${item.id}`} className="text-accent">
                Edit
              </Link>
              <ConfirmDelete
                action={deleteExperience}
                fields={{ id: item.id }}
                itemName={`${item.role} · ${item.organization}`}
                className="text-danger"
              />
            </div>
          </article>
        ))}
        {(data ?? []).length === 0 ? (
          <p className="text-sm text-text-dim">No experiences yet.</p>
        ) : null}
      </div>
    </div>
  );
}
