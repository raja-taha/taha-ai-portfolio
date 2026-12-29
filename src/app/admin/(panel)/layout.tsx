import { Toaster } from "sonner";
import { requireAdmin } from "@/lib/admin/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { admin } = await requireAdmin();

  return (
    <AdminShell adminEmail={admin.email}>
      {children}
      <Toaster richColors position="top-right" />
    </AdminShell>
  );
}
