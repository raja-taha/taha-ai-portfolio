"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";

export async function createCertification(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("certifications").insert({
    name: String(formData.get("name") || ""),
    issuing_organization: String(formData.get("issuing_organization") || ""),
    credential_url: String(formData.get("credential_url") || "") || null,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/admin/certifications");
  revalidatePath("/about");
}

export async function deleteCertification(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("certifications").delete().eq("id", String(formData.get("id") || ""));
  revalidatePath("/admin/certifications");
}
