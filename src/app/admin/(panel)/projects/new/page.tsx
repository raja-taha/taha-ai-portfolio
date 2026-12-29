import { PageHeader } from "@/components/admin/PageHeader";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { requireAdmin } from "@/lib/admin/auth";

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <div>
      <PageHeader
        title="New project"
        description="Create a draft case study. Publish when ready."
      />
      <ProjectForm />
    </div>
  );
}
