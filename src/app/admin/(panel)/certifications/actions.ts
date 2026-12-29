"use server";

import { revalidateCms } from "@/lib/cms/revalidate";
import { requireAdmin } from "@/lib/admin/auth";

export async function createCertification(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("certifications").insert({
    name: String(formData.get("name") || ""),
    issuing_organization: String(formData.get("issuing_organization") || ""),
    credential_url: String(formData.get("credential_url") || "") || null,
  });
  if (error) throw new Error(error.message);
  revalidateCms("/admin/certifications", "/about");
}

export async function deleteCertification(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("certifications").delete().eq("id", String(formData.get("id") || ""));
  revalidateCms("/admin/certifications");
}
