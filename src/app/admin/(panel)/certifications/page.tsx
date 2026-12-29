import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/PageHeader";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import { createCertification, deleteCertification } from "./actions";

export default async function AdminCertificationsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("certifications").select("*").order("display_order");
  return (
    <div>
      <PageHeader title="Certifications" />
      <form action={createCertification} className="mb-6 grid gap-3 rounded-md border border-border bg-bg-elevated p-5 md:grid-cols-2">
        <input name="name" required placeholder="Certification name" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <input name="issuing_organization" required placeholder="Issuer" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm" />
        <input name="credential_url" placeholder="Credential URL" className="focus-ring rounded-md border border-border bg-bg px-3 py-2 text-sm md:col-span-2" />
        <button type="submit" className="w-fit rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg">Add</button>
      </form>
      <ul className="space-y-2">
        {(data ?? []).map((row) => (
          <li key={row.id} className="flex justify-between rounded-md border border-border px-4 py-3">
            <div>
              <p className="font-medium">{row.name}</p>
              <p className="text-xs text-text-dim">{row.issuing_organization}</p>
            </div>
            <ConfirmDelete
              action={deleteCertification}
              fields={{ id: row.id }}
              itemName={row.name}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
