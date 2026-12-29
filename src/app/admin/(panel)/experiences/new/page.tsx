import { PageHeader } from "@/components/admin/PageHeader";
import { ExperienceForm } from "@/components/admin/ExperienceForm";
import { requireAdmin } from "@/lib/admin/auth";

export default async function NewExperiencePage() {
  await requireAdmin();
  return (
    <div>
      <PageHeader title="New experience" />
      <ExperienceForm />
    </div>
  );
}
