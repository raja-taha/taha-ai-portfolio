import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { ExperienceForm } from "@/components/admin/ExperienceForm";
import { requireAdmin } from "@/lib/admin/auth";

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("experiences")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();
  return (
    <div>
      <PageHeader title={`Edit · ${data.role}`} />
      <ExperienceForm experience={data} />
    </div>
  );
}
